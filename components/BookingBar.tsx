"use client";

import { useEffect, useRef, useState } from "react";
import { Minus, Phone, Plus, Search, MessageCircle } from "lucide-react";
import { brand, properties } from "@/lib/data";
import { nightsBetween, prettyDate, telHref, todayISO, waHref } from "@/lib/format";

export default function BookingBar() {
  const [slug, setSlug] = useState(properties[0].slug);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(2);
  const [minDate, setMinDate] = useState(""); // set after load so server and browser agree
  const [error, setError] = useState("");
  const inRef = useRef<HTMLInputElement>(null);
  const outRef = useRef<HTMLInputElement>(null);

  useEffect(() => setMinDate(todayISO()), []);

  // clicking a hotel photo on the hero arc selects that hotel here
  useEffect(() => {
    const onPick = (e: Event) => {
      const picked = (e as CustomEvent<string>).detail;
      if (properties.some((x) => x.slug === picked)) setSlug(picked);
    };
    window.addEventListener("select-stay", onPick);
    return () => window.removeEventListener("select-stay", onPick);
  }, []);

  const p = properties.find((x) => x.slug === slug) ?? properties[0];
  const validDates = !!checkIn && !!checkOut && checkOut >= checkIn;
  const nights = validDates ? nightsBetween(checkIn, checkOut) : 0;

  // Google price-compare link (uses the stay's own link if you set one)
  const q = encodeURIComponent(`hotel ${p.name} ${p.locality}`).replace(/%20/g, "+");
  const compareHref =
    p.compareUrl ??
    `https://www.google.com/search?q=${q}${checkIn ? `#ahotel_dates=${checkIn},${Math.max(1, nights)}` : ""}`;

  function onCheckIn(value: string) {
    setCheckIn(value);
    setError("");
    if (checkOut && checkOut < value) setCheckOut(value); // never leave check-out before check-in
  }

  function book(e: React.FormEvent) {
    e.preventDefault();
    if (!checkIn) {
      setError("Please choose your check-in date.");
      inRef.current?.focus();
      return;
    }
    if (!checkOut) {
      setError("Please choose your check-out date.");
      outRef.current?.focus();
      return;
    }
    if (checkOut < checkIn) {
      setError("Check-out can't be before check-in.");
      return;
    }
    setError("");

    const stay = nights === 0 ? "same-day stay" : `${nights} night${nights > 1 ? "s" : ""}`;
    const msg =
      `Hi ${brand.name}! I'd like to book a room.\n\n` +
      `*${p.name}* (${p.locality})\n` +
      `Check-in: ${prettyDate(checkIn)}\n` +
      `Check-out: ${prettyDate(checkOut)} (${stay})\n` +
      `Guests: ${guests}`;

    window.open(waHref(p.whatsapp ?? brand.whatsapp, msg), "_blank", "noopener,noreferrer");
  }

  // one line is always reserved for this note, so the bar never changes height or jumps
  const note = error
    ? error
    : validDates
      ? nights === 0
        ? "Same-day stay"
        : `${nights} night${nights > 1 ? "s" : ""} · ${guests} guest${guests > 1 ? "s" : ""}`
      : "Pick your dates to enquire or compare prices.";

  return (
    <form className="booking" onSubmit={book} noValidate aria-label="Booking enquiry">
      <label className="bk-field bk-stay">
        <span>Stay</span>
        <select value={slug} onChange={(e) => setSlug(e.target.value)}>
          {properties.map((x) => (
            <option key={x.slug} value={x.slug}>
              {x.name}
            </option>
          ))}
        </select>
      </label>

      <label className="bk-field">
        <span>Check-in</span>
        <input
          ref={inRef}
          type="date"
          min={minDate}
          value={checkIn}
          onChange={(e) => onCheckIn(e.target.value)}
        />
      </label>

      <label className="bk-field">
        <span>Check-out</span>
        <input
          ref={outRef}
          type="date"
          min={checkIn || minDate}
          value={checkOut}
          onChange={(e) => {
            setCheckOut(e.target.value);
            setError("");
          }}
        />
      </label>

      <div className="bk-field bk-guests">
        <span id="guests-label">Guests</span>
        <div className="stepper" role="group" aria-labelledby="guests-label">
          <button
            type="button"
            onClick={() => setGuests((g) => Math.max(1, g - 1))}
            aria-label="Fewer guests"
            disabled={guests <= 1}
          >
            <Minus size={16} aria-hidden />
          </button>
          <output aria-live="polite">{guests}</output>
          <button
            type="button"
            onClick={() => setGuests((g) => Math.min(10, g + 1))}
            aria-label="More guests"
            disabled={guests >= 10}
          >
            <Plus size={16} aria-hidden />
          </button>
        </div>
      </div>

      <div className="bk-bottom">
        <p className={`bk-note ${error ? "is-error" : ""}`} role={error ? "alert" : undefined}>
          {note}
        </p>

        <div className="bk-actions">
          <button type="submit" className="btn btn-whatsapp">
            <MessageCircle size={17} aria-hidden /> Book on WhatsApp
          </button>

          <a href={telHref(p.phone)} className="btn btn-gold">
            <Phone size={16} aria-hidden /> Call to book
            {brand.callDiscount > 0 && <span className="badge-off">upto {brand.callDiscount}% off</span>}
          </a>

          <a href={compareHref} target="_blank" rel="noopener noreferrer" className="btn btn-glass">
            <Search size={16} aria-hidden /> Compare prices
          </a>
        </div>
      </div>
    </form>
  );
}
