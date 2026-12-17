import { ArrowUp } from "lucide-react";
import Logo from "./Logo";
import { brand, properties } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-about">
          <Logo />
          <p>{brand.tagline}.</p>
          {brand.social.length > 0 && (
            <ul className="footer-social">
              {brand.social.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div>
          <h3>Our stays</h3>
          <ul>
            {properties.map((p) => (
              <li key={p.slug}>
                <a href="#locations">{p.name}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3>Quick links</h3>
          <ul>
            <li><a href="#about">About</a></li>
            <li><a href="#amenities">Amenities</a></li>
            <li><a href="#faq">Good to know</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>
          &copy; {new Date().getFullYear()} {brand.name}. All rights reserved.
        </span>
        <a href="#home" className="to-top">
          Back to top <ArrowUp size={15} aria-hidden />
        </a>
      </div>
    </footer>
  );
}
