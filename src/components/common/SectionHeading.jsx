import Reveal from './Reveal.jsx';
export default function SectionHeading({ eyebrow, title, accent, sub, dark = false, align = 'center' }) {
  const alignCls = align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';
  return (
    <Reveal className={`flex max-w-2xl flex-col ${alignCls}`}>
      {eyebrow && <span className="eyebrow"><span className="h-px w-8 bg-gold" />{eyebrow}{align === 'center' && <span className="h-px w-8 bg-gold" />}</span>}
      <h2 className={`mt-3 font-display text-3xl font-semibold leading-tight sm:text-4xl ${dark ? 'text-cream' : 'text-brand-deep'}`}>
        {title} {accent && <em className="text-gold-dark">{accent}</em>}
      </h2>
      {sub && <p className={`mt-3 leading-relaxed ${dark ? 'text-cream/70' : 'text-slate-600'}`}>{sub}</p>}
    </Reveal>
  );
}
