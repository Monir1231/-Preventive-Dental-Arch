import { whyChooseUs } from '../../constants/site.js';
import { Icon } from '../../assets/icons/icons.jsx';
import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';
export default function WhyChoose() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8 lg:py-24">
      <SectionHeading eyebrow="Why Choose Us" title="Reasons patients" accent="smile here" />
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {whyChooseUs.map((wItem, i) => (
          <Reveal key={wItem.title} delay={i * 0.07} className="h-full">
            <article className="h-full rounded-[1.75rem] border border-brand/10 bg-white p-6 text-center shadow-card transition hover:-translate-y-1 hover:border-gold/60">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-t-full rounded-b-2xl bg-brand-light text-brand"><Icon name={wItem.icon} className="h-7 w-7" /></span>
              <h3 className="mt-4 font-display text-lg font-semibold text-brand-deep">{wItem.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{wItem.desc}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
