import Icon from "./Icon";
import Reveal from "./Reveal";
import { amenities } from "@/lib/data";

export default function Amenities() {
  return (
    <section id="amenities" className="section section-ink">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow eyebrow-light">Amenities</p>
          <h2>
            Everything for a <em>comfortable</em> stay
          </h2>
          <p className="lead">What you can expect at our hotels.</p>
        </Reveal>

        <ul className="amen-grid">
          {amenities.map((a, i) => (
            <li key={a.label}>
              <Reveal delay={(i % 4) * 70} className="amen-reveal">
                <span className="amen-icon">
                  <Icon name={a.icon} size={22} />
                </span>
                <span>{a.label}</span>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
