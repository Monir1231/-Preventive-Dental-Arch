import Breadcrumb from './Breadcrumb.jsx';
import Reveal from './Reveal.jsx';
export default function PageHero({ eyebrow, title, accent, sub, crumb }) {
  return (
    <section className="relative overflow-hidden bg-brand-deep">
      <div className="pointer-events-none absolute -right-24 top-0 h-72 w-72 rounded-full bg-gold/20 blur-3xl" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 py-14 lg:px-8 lg:py-20">
        <Reveal>
          {crumb && <Breadcrumb items={crumb} />}
          {eyebrow && <span className="eyebrow mt-4"><span className="h-px w-8 bg-gold" />{eyebrow}</span>}
          <h1 className="mt-3 font-display text-4xl font-semibold text-cream sm:text-5xl">{title} {accent && <em className="text-gold">{accent}</em>}</h1>
          {sub && <p className="mt-4 max-w-2xl text-lg leading-relaxed text-cream/75">{sub}</p>}
        </Reveal>
      </div>
    </section>
  );
}
