import { useState } from 'react';
import PageHero from '../../components/common/PageHero.jsx';
import ServiceCard from '../../components/cards/ServiceCard.jsx';
import CtaBand from '../../components/common/CtaBand.jsx';
import { serviceCategories, services } from '../../constants/site.js';
import usePageTitle from '../../hooks/usePageTitle.js';
export default function Services() {
  usePageTitle('Services');
  const [cat, setCat] = useState('All');
  const shown = cat === 'All' ? services : services.filter((s) => s.category === cat);
  return (
    <>
      <PageHero eyebrow="Our Services" title="Treatments for a" accent="confident smile" sub="Cosmetic, orthodontic, implant and general dentistry. Prices are confirmed after examination — nothing is invented here." crumb={[{ label: 'Home', href: '/' }, { label: 'Services' }]} />
      <section className="mx-auto max-w-7xl px-4 py-14 lg:px-8 lg:py-20">
        <div className="flex flex-wrap justify-center gap-2.5" role="tablist" aria-label="Filter services">
          {serviceCategories.map((c) => (
            <button key={c} role="tab" aria-selected={cat === c} onClick={() => setCat(c)}
              className={`rounded-full px-5 py-2.5 text-sm font-bold transition ${cat === c ? 'bg-brand-deep text-gold shadow-lift' : 'border border-brand/20 bg-white text-brand-deep hover:border-gold'}`}>{c}</button>
          ))}
        </div>
        <p className="mt-6 text-center text-sm font-semibold text-slate-500">Showing {shown.length} service{shown.length === 1 ? '' : 's'}{cat !== 'All' ? ` in ${cat}` : ''}</p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((s, i) => <ServiceCard key={s.id} service={s} index={i} />)}
        </div>
        <div className="mx-auto mt-14 max-w-4xl space-y-5">
          {shown.map((s) => (
            <article key={`${s.id}-detail`} className="rounded-[1.75rem] border border-brand/10 bg-white p-6 shadow-card sm:p-7">
              <h2 className="font-display text-2xl font-semibold text-brand-deep">{s.name}</h2>
              <p className="mt-2.5 leading-relaxed text-slate-600">{s.detail}</p>
            </article>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
