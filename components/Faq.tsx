import { guides } from '@/data/guides';
import { faq } from '@/data/faq';
import { GuideLinks } from './GuideLinks';

/** Always-visible Q&A (matches the FAQPage JSON-LD; answer engines quote these). */
export function Faq() {
  return (
    <section id="faq" className="faq" aria-labelledby="faq-title">
      <div className="section-head">
        <div className="eyebrow">FAQ</div>
        <h2 id="faq-title" className="h2">
          Good to know
        </h2>
      </div>
      <div className="faq-list">
        {faq.map((f) => (
          <div key={f.q} className="faq-item">
            <h3 className="faq-q">{f.q}</h3>
            <p className="faq-a">{f.a}</p>
          </div>
        ))}
      </div>
      <GuideLinks title="Food guides" guides={guides} />
    </section>
  );
}
