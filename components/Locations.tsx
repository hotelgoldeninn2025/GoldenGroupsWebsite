import { MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import PropertyMedia from "./PropertyMedia";
import Reveal from "./Reveal";
import { brand, properties } from "@/lib/data";
import { getImages } from "@/lib/images";
import { telHref, waHref } from "@/lib/format";

export default function Locations() {
  return (
    <section id="locations" className="section section-sand">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">Our stays</p>
          <h2>
            Find your <em>Golden Stay</em>
          </h2>
          <p className="lead">Same warm welcome, different neighbourhoods. Choose the one closest to your plans.</p>
        </Reveal>

        <div className="loc-grid">
          {properties.map((p, i) => (
            <Reveal key={p.slug} delay={i * 110} className="loc-reveal">
              <article className="loc-card">
                <PropertyMedia name={p.name} locality={p.locality} images={getImages(p.slug)} tone={(i % 3) + 1} />

                <div className="loc-body">
                  <h3>{p.name}</h3>
                  <p className="loc-area">
                    <MapPin size={15} aria-hidden /> {p.locality}, {p.city}
                  </p>
                  <p className="loc-blurb">{p.blurb}</p>

                  {p.priceFrom && (
                    <p className="loc-price">
                      From <strong>₹{p.priceFrom.toLocaleString("en-IN")}</strong> / night
                    </p>
                  )}

                  <div className="loc-actions">
                    <a className="btn btn-dark btn-sm" href={telHref(p.phone)}>
                      <Phone size={15} aria-hidden /> Call
                    </a>
                    <a
                      className="btn btn-outline btn-sm"
                      href={waHref(p.whatsapp ?? brand.whatsapp, `Hi ${brand.name}! I'd like to know more about ${p.name}.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle size={15} aria-hidden /> WhatsApp
                    </a>
                    <a className="btn btn-outline btn-sm" href={p.mapUrl} target="_blank" rel="noopener noreferrer">
                      <Navigation size={15} aria-hidden /> Map
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
