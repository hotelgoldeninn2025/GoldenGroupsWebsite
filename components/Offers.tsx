import OffersRow from "./OffersRow";
import Reveal from "./Reveal";
import { offerCopy } from "@/lib/data";

export default function Offers({ images }: { images: string[] }) {
  if (images.length === 0) return null; // no photos in /public/images/offers/ = section hidden

  const items = images.map((src, i) => ({ src, ...offerCopy[i] }));

  return (
    <section id="offers" className="section section-ink section-tight">
      <div className="container">
        <Reveal className="offers-head">
          <span className="chip">Offers</span>
          <h2>
            Stay more, <em>pay less.</em>
          </h2>
        </Reveal>

        <OffersRow items={items} />
      </div>
    </section>
  );
}
