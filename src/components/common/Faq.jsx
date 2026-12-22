import { useState } from 'react';
import { faqs } from '../../constants/site.js';
import { Icon } from '../../assets/icons/icons.jsx';
import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';
export default function Faq({ heading = true }) {
  const [open, setOpen] = useState(0);
  return (
    <section className="mx-auto max-w-4xl px-4 py-16 lg:px-8 lg:py-24">
      {heading && <SectionHeading eyebrow="Questions" title="Frequently asked" accent="questions" sub="Honest answers — including what still needs confirming with the clinic." />}
      <div className="mt-10 space-y-3">
        {faqs.map((f, i) => (
          <Reveal key={f.q} delay={i * 0.04}>
            <div className="overflow-hidden rounded-2xl border border-brand/10 bg-white shadow-card">
              <button className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-bold text-brand-deep" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
                {f.q}
                <span className={`shrink-0 text-gold-dark transition-transform ${open === i ? 'rotate-90' : ''}`}><Icon name="chevron" className="h-5 w-5" /></span>
              </button>
              {open === i && <p className="border-t border-brand/10 px-5 py-4 leading-relaxed text-slate-600">{f.a}</p>}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
