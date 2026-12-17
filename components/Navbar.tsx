"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import Logo from "./Logo";
import { properties } from "@/lib/data";
import { telHref } from "@/lib/format";

type NavLink = { href: string; label: string };

export default function Navbar({ links }: { links: NavLink[] }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [callOpen, setCallOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#home");
  const progress = useRef<HTMLDivElement>(null);
  const callRef = useRef<HTMLDivElement>(null);

  // solid bar after scrolling + thin gold reading-progress line
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      setScrolled(y > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.current?.style.setProperty("--p", String(max > 0 ? Math.min(1, y / max) : 0));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // highlight the link of the section in the middle of the screen
  useEffect(() => {
    const els = links
      .map((l) => document.querySelector<HTMLElement>(l.href))
      .filter((el): el is HTMLElement => !!el);
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [links]);

  // close the call dropdown on outside click or Esc; Esc also closes the mobile menu
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (callRef.current && !callRef.current.contains(e.target as Node)) setCallOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setCallOpen(false);
        setMenuOpen(false);
      }
    };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  // lock page scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header className={`nav ${scrolled || menuOpen ? "is-scrolled" : ""}`}>
      <div className="container nav-inner">
        <a href="#home" className="nav-logo" aria-label="Golden Inns home" onClick={() => setMenuOpen(false)}>
          <Logo />
        </a>

        <nav className="nav-links" aria-label="Main">
          {links.map((l) => (
            <a key={l.href} href={l.href} className={active === l.href ? "is-active" : ""}>
              {l.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <div className="call-menu" ref={callRef}>
            <button
              type="button"
              className="btn btn-gold btn-sm"
              aria-expanded={callOpen}
              aria-haspopup="true"
              onClick={() => setCallOpen((o) => !o)}
            >
              <Phone size={15} aria-hidden /> <span className="call-label">Call us</span>
              <ChevronDown size={15} aria-hidden className={callOpen ? "flip" : ""} />
            </button>

            {callOpen && (
              <ul className="call-pop">
                {properties.map((p) => (
                  <li key={p.slug}>
                    <a href={telHref(p.phone)} onClick={() => setCallOpen(false)}>
                      <strong>{p.name}</strong>
                      <span>{p.phone}</span>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <button
            type="button"
            className="menu-btn"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* full-screen mobile menu */}
      <div className={`mnav ${menuOpen ? "is-open" : ""}`} aria-hidden={!menuOpen}>
        <nav aria-label="Mobile">
          {links.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              style={{ ["--i" as string]: i } as React.CSSProperties}
              onClick={() => setMenuOpen(false)}
              tabIndex={menuOpen ? 0 : -1}
            >
              {l.label}
            </a>
          ))}
        </nav>
      </div>

      <div className="nav-progress" ref={progress} aria-hidden="true" />
    </header>
  );
}
