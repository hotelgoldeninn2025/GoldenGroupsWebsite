import Icon from "./Icon";
import Reveal from "./Reveal";
import { highlights } from "@/lib/data";

export default function Highlights() {
  return (
    <section className="highlights" aria-label="Why stay with us">
      <div className="container highlights-grid">
        {highlights.map((h, i) => (
          <Reveal key={h.title} delay={i * 80} className="hl-item">
            <span className="hl-icon">
              <Icon name={h.icon} size={22} />
            </span>
            <div>
              <h3>{h.title}</h3>
              <p>{h.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
