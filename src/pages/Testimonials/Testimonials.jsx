import PageHero from '../../components/common/PageHero.jsx';
import WhyChoose from '../../components/common/WhyChoose.jsx';
import Faq from '../../components/common/Faq.jsx';
import CtaBand from '../../components/common/CtaBand.jsx';
import { clinic, testimonials, testimonialsNote } from '../../constants/site.js';
import { Icon } from '../../assets/icons/icons.jsx';
import usePageTitle from '../../hooks/usePageTitle.js';
// Honest by design: no verified reviews exist yet, so this page
// shows Why Choose + FAQ instead of invented testimonials.
export default function Testimonials() {
  usePageTitle('Why Choose Us & FAQ');
  return (
    <>
      <PageHero eyebrow="Why Choose Us" title="Honest care," accent="no fake reviews" sub={testimonialsNote} crumb={[{ label: 'Home', href: '/' }, { label: 'Why Choose Us' }]} />
      {testimonials.length > 0 ? (
        <section className="mx-auto grid max-w-7xl gap-6 px-4 py-14 sm:grid-cols-2 lg:grid-cols-3 lg:px-8">
          {testimonials.map((t) => (
            <article key={t.name} className="rounded-[1.75rem] border border-brand/10 bg-white p-6 shadow-card">
              <p className="leading-relaxed text-slate-600">“{t.text}”</p>
              <p className="mt-4 font-bold text-brand-deep">{t.name}</p>
            </article>
          ))}
        </section>
      ) : (
        <section className="mx-auto max-w-4xl px-4 pt-14 lg:px-8">
          <div className="flex gap-4 rounded-[1.75rem] border border-gold/50 bg-white p-6 shadow-card">
            <Icon name="badge" className="h-8 w-8 shrink-0 text-gold-dark" />
            <div>
              <h2 className="font-display text-2xl font-semibold text-brand-deep">Reviews coming soon — the real ones</h2>
              <p className="mt-2 leading-relaxed text-slate-600">We would rather show you nothing than invent praise. Once the clinic confirms its Google and Facebook reviews, they will appear here. Meanwhile, see real posts on <a className="font-bold text-brand underline" href={clinic.facebook} target="_blank" rel="noreferrer">our Facebook page</a>.</p>
            </div>
          </div>
        </section>
      )}
      <WhyChoose />
      <Faq />
      <CtaBand />
    </>
  );
}
