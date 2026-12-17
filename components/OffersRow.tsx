"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

type Item = { src: string; title?: string; text?: string };

export default function OffersRow({ items }: { items: Item[] }) {
  const row = useRef<HTMLDivElement>(null);
  const [canScroll, setCanScroll] = useState(false);

  // arrows appear only when the cards don't all fit on screen
  useEffect(() => {
    const el = row.current;
    if (!el) return;
    const check = () => setCanScroll(el.scrollWidth > el.clientWidth + 2);
    check();
    const ro = new ResizeObserver(check);
    ro.observe(el);
    return () => ro.disconnect();
  }, [items.length]);

  function scroll(dir: 1 | -1) {
    row.current?.scrollBy({ left: dir * (row.current?.clientWidth ?? 300) * 0.7, behavior: "smooth" });
  }

  return (
    <div className="offers-wrap">
      <div className="offers-row" ref={row} tabIndex={0} aria-label="Special offers">
        {items.map((o, i) => (
          <div key={o.src} className="offer-item">
            <div className="offer-card">
              <Image
                src={o.src}
                alt={o.title ?? `Offer ${i + 1}`}
                fill
                sizes="(max-width: 700px) 160px, 220px"
              />
            </div>
            {(o.title || o.text) && (
              <div className="offer-info">
                {o.title && <h3>{o.title}</h3>}
                {o.text && <p>{o.text}</p>}
              </div>
            )}
          </div>
        ))}
      </div>

      {canScroll && (
        <>
          <button type="button" className="offers-arrow offers-prev" onClick={() => scroll(-1)} aria-label="Previous offers">
            <ChevronLeft size={18} />
          </button>
          <button type="button" className="offers-arrow offers-next" onClick={() => scroll(1)} aria-label="Next offers">
            <ChevronRight size={18} />
          </button>
        </>
      )}
    </div>
  );
}
