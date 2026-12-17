import { Plus } from "lucide-react";
import Reveal from "./Reveal";
import { faqs } from "@/lib/data";

export default function Faq() {
  if (faqs.length === 0) return null;

  return (
    <section id="faq" className="section">
      <div className="container faq-grid">
        <Reveal className="section-head">
          <p className="eyebrow">Good to know</p>
          <h2>
            Quick <em>answers</em>
          </h2>
        </Reveal>

        <Reveal delay={100}>
          <div className="faq-list">
            {faqs.map((f) => (
              <details key={f.q} className="faq-item">
                <summary>
                  <span>{f.q}</span>
                  <Plus size={20} aria-hidden />
                </summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
