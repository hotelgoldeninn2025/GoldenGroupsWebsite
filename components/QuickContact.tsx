"use client";

import { useEffect, useRef, useState } from "react";
import { MessageCircle, Phone, X } from "lucide-react";
import { brand, properties } from "@/lib/data";
import { telHref, waHref } from "@/lib/format";

/** Floating chat/call button. Shows after the visitor scrolls past the first screen. */
export default function QuickContact() {
  const [show, setShow] = useState(false);
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 520);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (box.current && !box.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <div ref={box} className={`fab ${show ? "is-visible" : ""}`}>
      {open && (
        <div className="fab-pop" role="menu">
          <p className="fab-title">Chat or call</p>
          {properties.map((p) => (
            <div key={p.slug} className="fab-row" role="none">
              <span>{p.name}</span>
              <div>
                <a href={telHref(p.phone)} aria-label={`Call ${p.name}`} role="menuitem">
                  <Phone size={16} />
                </a>
                <a
                  href={waHref(p.whatsapp ?? brand.whatsapp, `Hi ${brand.name}! I'd like to enquire about ${p.name}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`WhatsApp ${p.name}`}
                  role="menuitem"
                  className="is-wa"
                >
                  <MessageCircle size={16} />
                </a>
              </div>
            </div>
          ))}
        </div>
      )}

      <button
        type="button"
        className="fab-btn"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={open ? "Close contact options" : "Chat or call us"}
        tabIndex={show ? 0 : -1}
      >
        {open ? <X size={22} /> : <MessageCircle size={22} />}
      </button>
    </div>
  );
}
