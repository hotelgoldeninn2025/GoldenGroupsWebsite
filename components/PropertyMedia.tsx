"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Images, X } from "lucide-react";

const SLIDE_MS = 3500; // how long each photo stays on a hotel card (milliseconds)

type Props = { name: string; locality: string; images: string[]; tone: number };

export default function PropertyMedia({ name, locality, images, tone }: Props) {
  const [failed, setFailed] = useState<string[]>([]);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [galleryAt, setGalleryAt] = useState<number | null>(null);

  // a photo that fails to load is skipped, so a missing file never breaks the card
  const list = images.filter((src) => !failed.includes(src));
  const count = list.length;
  const current = count ? active % count : 0;

  const closeGallery = useCallback(() => setGalleryAt(null), []);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  // auto change; pauses on hover, while the gallery is open, or for reduced motion
  useEffect(() => {
    if (count < 2 || paused || reduced || galleryAt !== null) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % count), SLIDE_MS);
    return () => clearTimeout(t);
  }, [active, count, paused, reduced, galleryAt]);

  return (
    <div
      className={`loc-img tone-${tone}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {list.map((src, i) => (
        <Image
          key={src}
          src={src}
          alt={i === current ? `${name}, ${locality}` : ""}
          aria-hidden={i !== current}
          fill
          sizes="(max-width: 700px) 92vw, (max-width: 1100px) 46vw, 380px"
          className={`slide ${i === current ? "is-active" : ""}`}
          onError={() => setFailed((f) => [...f, src])}
        />
      ))}

      <span className="loc-tag">{locality}</span>

      {count > 0 && (
        <button
          type="button"
          className="gallery-btn"
          onClick={() => setGalleryAt(current)}
          aria-label={`View gallery of ${name}`}
        >
          <Images size={14} aria-hidden /> View gallery
        </button>
      )}

      {galleryAt !== null && <Lightbox name={name} images={list} start={galleryAt} onClose={closeGallery} />}
    </div>
  );
}

function Lightbox({
  name,
  images,
  start,
  onClose,
}: {
  name: string;
  images: string[];
  start: number;
  onClose: () => void;
}) {
  const [i, setI] = useState(start);
  const n = images.length;
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchX = useRef<number | null>(null);

  const prev = useCallback(() => setI((x) => (x - 1 + n) % n), [n]);
  const next = useCallback(() => setI((x) => (x + 1) % n), [n]);

  // lock page scroll and focus the close button
  useEffect(() => {
    const before = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = before;
    };
  }, []);

  // keyboard: Esc closes, arrows move
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose, prev, next]);

  return createPortal(
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={`${name} gallery`} onClick={onClose}>
      <div className="lb-inner" onClick={(e) => e.stopPropagation()}>
        <button ref={closeRef} type="button" className="lb-close" onClick={onClose} aria-label="Close gallery">
          <X size={22} />
        </button>

        <div
          className="lb-stage"
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            touchX.current = null;
            if (Math.abs(dx) > 50) (dx > 0 ? prev : next)(); // swipe on phones
          }}
        >
          {n > 1 && (
            <button type="button" className="lb-nav lb-prev" onClick={prev} aria-label="Previous photo">
              <ChevronLeft size={26} />
            </button>
          )}
          <Image
            key={images[i]}
            src={images[i]}
            alt={`${name}, photo ${i + 1} of ${n}`}
            fill
            sizes="(max-width: 1000px) 100vw, 1000px"
            className="lb-img"
            quality={85}
          />
          {n > 1 && (
            <button type="button" className="lb-nav lb-next" onClick={next} aria-label="Next photo">
              <ChevronRight size={26} />
            </button>
          )}
        </div>

        <p className="lb-count">
          {name} &middot; {i + 1} / {n}
        </p>

        {n > 1 && (
          <div className="lb-thumbs">
            {images.map((src, idx) => (
              <button
                key={src}
                type="button"
                className={idx === i ? "is-active" : ""}
                onClick={() => setI(idx)}
                aria-label={`Show photo ${idx + 1}`}
              >
                <Image src={src} alt="" fill sizes="72px" />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}
