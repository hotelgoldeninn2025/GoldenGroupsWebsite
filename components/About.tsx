/* eslint-disable @next/next/no-img-element */
import Image from "next/image";
import Reveal from "./Reveal";
import { aboutPoints, brand, properties } from "@/lib/data";

export default function About({ image }: { image?: string }) {
  return (
    <section id="about" className="section">
      <div className="container about-grid">
        <Reveal>
          <p className="eyebrow">About {brand.name}</p>
          <h2>
            Warm welcomes, <em>golden</em> standards.
          </h2>
          <p className="lead">
            {brand.description} With {properties.length} hotel{properties.length > 1 ? "s" : ""} to choose
            from, there is always a Golden Stay that fits your trip.
          </p>
        </Reveal>

        <Reveal delay={120} className="about-art-wrap">
          <div className="about-art">
            {image ? (
              <Image src={image} alt={`${brand.name}`} fill sizes="(max-width: 900px) 90vw, 480px" />
            ) : brand.logo ? (
              <img src={brand.logo} alt={`${brand.name} logo`} className="about-logo" />
            ) : (
              <span className="about-mono" aria-hidden="true">
                G
              </span>
            )}
          </div>
        </Reveal>
      </div>

      <div className="container about-points">
        {aboutPoints.map((a, i) => (
          <Reveal key={a.title} delay={i * 100} className="about-point">
            <span className="about-num">{String(i + 1).padStart(2, "0")}</span>
            <h3>{a.title}</h3>
            <p>{a.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}