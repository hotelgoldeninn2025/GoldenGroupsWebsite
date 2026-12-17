import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import Reveal from "./Reveal";
import { brand, properties } from "@/lib/data";
import { telHref, waHref } from "@/lib/format";

export default function Contact() {
  return (
    <section id="contact" className="section section-sand">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">Contact</p>
          <h2>
            Talk to <em>Us</em>
          </h2>
          <p className="lead">Call or message the hotel you are interested in. We reply quickly.</p>
        </Reveal>

        <ul className="contact-list">
          {properties.map((p, i) => {
            const email = p.email ?? brand.email;
            return (
              <li key={p.slug}>
                <Reveal delay={i * 100} className="contact-reveal">
                  <div className="contact-item">
                    <h3>{p.name}</h3>
                    <p className="contact-addr">
                      <MapPin size={16} aria-hidden /> {p.address}
                    </p>

                    <a className="contact-line contact-phone" href={telHref(p.phone)}>
                      <Phone size={17} aria-hidden /> {p.phone}
                    </a>
                    <a className="contact-line" href={`mailto:${email}`}>
                      <Mail size={17} aria-hidden /> {email}
                    </a>

                    <div className="contact-actions">
                      <a
                        className="btn btn-whatsapp btn-sm"
                        href={waHref(p.whatsapp ?? brand.whatsapp, `Hi ${brand.name}! I'd like to enquire about ${p.name}.`)}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <MessageCircle size={15} aria-hidden /> WhatsApp
                      </a>
                      <a className="btn btn-outline btn-sm" href={p.mapUrl} target="_blank" rel="noopener noreferrer">
                        Directions
                      </a>
                    </div>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
