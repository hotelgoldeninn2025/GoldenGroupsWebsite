"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";

export type ArcItem = { slug: string; name: string; locality: string; image?: string };

const SPAN = (85 * Math.PI) / 180; // how far the arc curves (bigger = rounder)
const LOOP_S = 30; // seconds for one photo to travel the whole arc (lower = faster)
const GOING_UP = true; // false = photos travel downward

export default function HeroArc({ items }: { items: ArcItem[] }) {
  const box = useRef<HTMLDivElement>(null);
  const paused = useRef(false);
  const tRef = useRef(0); // animation clock, kept between resizes
  const [size, setSize] = useState({ w: 0, h: 0 });

  // measure the space available, so the arc fits any screen
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const read = () => setSize({ w: el.clientWidth, h: el.clientHeight });
    read();
    const ro = new ResizeObserver(read);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const geo = useMemo(() => {
    const { w, h } = size;
    const D = Math.max(110, Math.min(170, h * 0.35)); // photo size
    let R = (h / 2 - D * 0.3) / Math.sin(SPAN); // arc radius
    R = Math.max(80, Math.min(R, (w - 14 - D * 0.56) * 0.9));
    return { D, R, cx: w - 14 - D * 0.56 - R, cy: h / 2, ready: w > 0 && h > 0 };
  }, [size]);

  // move the photos along the arc
  useEffect(() => {
    const root = box.current;
    if (!root || !geo.ready) return;
    const els = Array.from(root.querySelectorAll<HTMLElement>("[data-arc]"));
    const n = els.length;
    if (!n) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) tRef.current = 0.5 / n; // still, evenly spaced
    let raf = 0;
    let last = performance.now();

    const place = () => {
      const t = tRef.current;
      els.forEach((el, i) => {
        const u = (((t + i / n) % 1) + 1) % 1; // 0 -> 1 along the arc
        const phi = GOING_UP ? SPAN - 2 * SPAN * u : -SPAN + 2 * SPAN * u;
        const x = geo.cx + geo.R * Math.cos(phi);
        const y = geo.cy + geo.R * Math.sin(phi);
        const w = Math.sin(Math.PI * u); // 0 at the ends, 1 in the middle
        el.style.transform = `translate3d(${x - geo.D / 2}px, ${y - geo.D / 2}px, 0) scale(${0.6 + 0.52 * w})`;
        el.style.opacity = String(Math.min(1, w * 2.6));
        el.style.zIndex = String(Math.round(w * 100));
        el.style.pointerEvents = w > 0.25 ? "auto" : "none";
        el.style.setProperty("--lw", String(Math.max(0, Math.min(1, (w - 0.8) / 0.18)))); // name label fades in at the middle
      });
    };

    const tick = (now: number) => {
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      if (!paused.current) tRef.current += dt / LOOP_S;
      place();
      raf = requestAnimationFrame(tick);
    };

    place();
    if (!reduced) raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [geo, items.length]);

  // the curved guide lines
  const arcPath = (r: number) => {
    const x = geo.cx + r * Math.cos(SPAN);
    const dy = r * Math.sin(SPAN);
    return `M ${x} ${geo.cy - dy} A ${r} ${r} 0 0 1 ${x} ${geo.cy + dy}`;
  };

  return (
    <div
      ref={box}
      className="hero-arc"
      role="group"
      aria-label="Our hotels"
      style={{ ["--d" as string]: `${geo.D}px` } as React.CSSProperties}
      // onMouseEnter={() => (paused.current = true)}
      // onMouseLeave={() => (paused.current = false)}
      // onFocus={() => (paused.current = true)}
      // onBlur={() => (paused.current = false)}
    >
      {geo.ready && (
        <svg className="arc-line" width={size.w} height={size.h} viewBox={`0 0 ${size.w} ${size.h}`} aria-hidden="true">
          <defs>
            <linearGradient
              id="arc-fade"
              gradientUnits="userSpaceOnUse"
              x1="0"
              x2="0"
              y1={geo.cy - geo.R * Math.sin(SPAN)}
              y2={geo.cy + geo.R * Math.sin(SPAN)}
            >
              <stop offset="0" stopColor="#e9cf85" stopOpacity="0" />
              <stop offset="0.28" stopColor="#e9cf85" stopOpacity="0.95" />
              <stop offset="0.72" stopColor="#e9cf85" stopOpacity="0.95" />
              <stop offset="1" stopColor="#e9cf85" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={arcPath(geo.R)} fill="none" stroke="url(#arc-fade)" strokeWidth="1.6" strokeLinecap="round" />
          <path d={arcPath(geo.R * 0.86)} fill="none" stroke="url(#arc-fade)" strokeWidth="1.2" strokeDasharray="2 9" strokeLinecap="round" opacity="0.5" />
        </svg>
      )}

      {items.map((it, i) => (
        <button
          key={`${it.slug}-${i}`}
          type="button"
          data-arc
          className="arc-item"
          onClick={() => window.dispatchEvent(new CustomEvent("select-stay", { detail: it.slug }))}
          aria-label={`Select ${it.name} in the booking bar`}
        >
          <span className="arc-photo">
            {it.image ? (
              <Image src={it.image} alt="" fill sizes="140px" quality={75} />
            ) : (
              <span className="arc-initial" aria-hidden="true">
                {it.name.charAt(0)}
              </span>
            )}
          </span>
          <span className="arc-label">
            <strong>{it.name}</strong>
            <small>{it.locality}</small>
          </span>
        </button>
      ))}
    </div>
  );
}
