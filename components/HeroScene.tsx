"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const SLIDE_MS = 5500; // how long each hero photo stays (milliseconds)

// Fixed values so the server and the browser render exactly the same thing
const motes = Array.from({ length: 18 }, (_, i) => ({
  left: (i * 53) % 100,
  size: 2 + (i % 4) * 1.5,
  delay: -(i * 1.9),
  dur: 16 + (i % 5) * 3,
}));

export default function HeroScene({ images = [] }: { images?: string[] }) {
  const [active, setActive] = useState(0);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (images.length < 2 || reduced) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % images.length), SLIDE_MS);
    return () => clearTimeout(t);
  }, [active, images.length, reduced]);

  return (
    <div className="scene" aria-hidden="true">
      {images.length > 0 ? (
        images.map((src, i) => (
          <div key={src} className={`scene-slide ${i === active ? "is-active" : ""}`}>
            <Image src={src} alt="" fill sizes="100vw" priority={i === 0} quality={80} />
          </div>
        ))
      ) : (
        <div className="scene-fallback" />
      )}

      <div className="scene-tint" />
      <div className="scene-rays" />
      <div className="scene-lamp" />

      {motes.map((m, i) => (
        <span
          key={i}
          className="mote"
          style={{
            left: `${m.left}%`,
            width: m.size,
            height: m.size,
            animationDuration: `${m.dur}s`,
            animationDelay: `${m.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
