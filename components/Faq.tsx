import JsonLd from './JsonLd';
import Icon from './Icon';
import { faqSchema } from '@/lib/seo';

export default function Faq({ faqs, title = 'Frequently asked questions', intro }: { faqs: { q: string; a: string }[]; title?: string; intro?: string }) {
  return (
    <section className="section">
      <div className="container faq-layout">
        <JsonLd data={faqSchema(faqs)} />
        <div>
          <span className="eyebrow">FAQ</span>
          <h2>{title}</h2>
          <p className="muted mt-2">{intro ?? 'Can’t find your answer? Call or WhatsApp us and a technician will reply within minutes.'}</p>
        </div>
        <div className="faq">
          {faqs.map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary>{f.q}<Icon name="chevron" size={18} /></summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
