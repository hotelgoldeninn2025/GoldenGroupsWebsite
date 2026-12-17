import { ArrowDown } from "lucide-react";
import HeroScene from "./HeroScene";
import HeroArc, { type ArcItem } from "./HeroArc";
import BookingBar from "./BookingBar";
import { getImages } from "@/lib/images";
import { hero, properties } from "@/lib/data";

const ARC_MAX = 6; // most photos shown on the arc at once

// Takes the first photo of every hotel, then second photos, and so on,
// so the arc always has enough pictures to keep moving.
function buildArcItems(): ArcItem[] {
  const lists = properties.map((p) => ({ p, imgs: getImages(p.slug) }));
  const rounds = Math.max(1, ...lists.map((l) => l.imgs.length));
  const out: ArcItem[] = [];
  for (let r = 0; r < rounds && out.length < ARC_MAX; r++) {
    for (const { p, imgs } of lists) {
      if (out.length >= ARC_MAX) break;
      if (r === 0 || imgs[r]) out.push({ slug: p.slug, name: p.name, locality: p.locality, image: imgs[r] });
    }
  }
  return out;
}

export default function Hero() {
  const images = getImages("hero"); // reads public/images/hero/
  const arcItems = buildArcItems();

  return (
    <section id="home" className="hero">
      <HeroScene images={images} />

      <div className="container hero-content">
        <div className="glass">
          <p className="eyebrow eyebrow-light hero-in" style={{ ["--i" as string]: 0 } as React.CSSProperties}>
            {hero.eyebrow}
          </p>

          <h1 className="hero-title">
            <span className="line">
              <span style={{ ["--i" as string]: 1 } as React.CSSProperties}>{hero.titleTop}</span>
            </span>
            <span className="line">
              <em style={{ ["--i" as string]: 2 } as React.CSSProperties}>{hero.titleAccent}</em>
            </span>
          </h1>

          <p className="hero-text hero-in" style={{ ["--i" as string]: 3 } as React.CSSProperties}>
            {hero.text}
          </p>

          <div className="hero-cta hero-in" style={{ ["--i" as string]: 4 } as React.CSSProperties}>
            <a href="#book" className="btn btn-gold">
              Check availability
            </a>
            <a href="#locations" className="btn btn-glass">
              Explore our stays
            </a>
          </div>
        </div>

        <HeroArc items={arcItems} />
      </div>

      <div className="container hero-book" id="book">
        <BookingBar />
      </div>

      <a href="#about" className="scroll-cue" aria-label="Scroll to content">
        <ArrowDown size={18} aria-hidden />
      </a>
    </section>
  );
}
