import Image from "next/image";
import { Star } from "lucide-react";
import Reveal from "./Reveal";
import { reviews } from "@/lib/data";

const SECONDS_PER_IMAGE = 5; // lower = faster scroll

export default function Reviews({ images }: { images: string[] }) {
  if (images.length === 0 && reviews.length === 0) return null; // nothing to show yet

  // repeat the set so the strip is wider than the screen, then double it for a seamless loop
  const reps = images.length ? Math.max(1, Math.ceil(8 / images.length)) : 0;
  const half = Array.from({ length: reps }, () => images).flat();
  const track = [...half, ...half];

  return (
    <section id="reviews" className="section">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">Reviews</p>
          <h2>
            Voices of our <em>guests</em>
          </h2>
        </Reveal>
      </div>

      {images.length > 0 ? (
        <div className="rev-marquee" aria-label="Guest reviews">
          <div className="rev-track" style={{ ["--dur" as string]: `${half.length * SECONDS_PER_IMAGE}s` } as React.CSSProperties}>
            {track.map((src, i) => (
              <div key={i} className="rev-img" aria-hidden={i >= half.length}>
                <Image
                  src={src}
                  alt={i < half.length ? `Guest review ${(i % images.length) + 1}` : ""}
                  fill
                  sizes="340px"
                />
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="container">
          <div className="rev-row" tabIndex={0} aria-label="Guest reviews">
            {reviews.map((r, i) => (
              <figure key={i} className="rev-card">
                <div className="rev-stars" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} size={16} fill="currentColor" aria-hidden />
                  ))}
                </div>
                <blockquote>{r.text}</blockquote>
                <figcaption>
                  <span className="avatar" aria-hidden>
                    {r.name.charAt(0)}
                  </span>
                  <span>
                    <strong>{r.name}</strong>
                    <small>{r.stay}</small>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
