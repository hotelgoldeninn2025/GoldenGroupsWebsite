"use client";

import { useEffect, useState } from "react";
import { brand } from "@/lib/data";

export default function Intro() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // skip on repeat visits in the same session, or for reduced motion
    if (reduced || root.classList.contains("seen")) {
      setDone(true);
      return;
    }

    root.style.overflow = "hidden"; // lock scrolling while it plays
    const t = setTimeout(() => setDone(true), 3200); // safety net
    return () => {
      clearTimeout(t);
      root.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    if (!done) return;
    document.documentElement.style.overflow = "";
    try {
      sessionStorage.setItem("gi-intro", "1");
    } catch {}
  }, [done]);

  if (done) return null;

  const [first, ...rest] = brand.name.split(" ");

  return (
    <div
      className="intro"
      aria-hidden="true"
      onAnimationEnd={(e) => {
        if (e.animationName === "intro-out") setDone(true);
      }}
    >
      <div className="intro-inner">
        <div className="intro-word">
          <span className="intro-gold">{first}</span>
          <span className="intro-cream">{rest.join(" ")}</span>
        </div>
        <span className="intro-line" />
        <span className="intro-sub">{brand.descriptor}</span>
      </div>
    </div>
  );
}
