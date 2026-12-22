import PageHero from '../../components/common/PageHero.jsx';
import AboutSection from '../../components/common/About.jsx';
import WhyChoose from '../../components/common/WhyChoose.jsx';
import Gallery from '../../components/common/Gallery.jsx';
import MapSection from '../../components/common/MapSection.jsx';
import CtaBand from '../../components/common/CtaBand.jsx';
import { clinic, meta } from '../../constants/site.js';
import { Icon } from '../../assets/icons/icons.jsx';
import usePageTitle from '../../hooks/usePageTitle.js';
export default function About() {
  usePageTitle('About');
  return (
    <>
      <PageHero eyebrow="About Us" title="The art of" accent="the smile" sub={clinic.description} crumb={[{ label: 'Home', href: '/' }, { label: 'About' }]} />
      <AboutSection />
      <section className="mx-auto max-w-7xl px-4 pb-16 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { icon: 'sparkles', title: 'Cosmetic Focus', text: 'Smile design, veneers and whitening planned around your face — natural first, always.' },
            { icon: 'align', title: 'Orthodontics & Implants', text: 'Braces, clear aligners and dental implants for alignment and missing teeth.' },
            { icon: 'shield', title: 'Everyday Dentistry', text: 'Scaling, fillings, root canal, crown and bridge to keep your natural teeth healthy.' },
          ].map((c) => (
            <article key={c.title} className="rounded-[1.75rem] border border-brand/10 bg-white p-6 shadow-card">
              <span className="flex h-12 w-12 items-center justify-center rounded-t-full rounded-b-xl bg-brand-light text-brand"><Icon name={c.icon} className="h-6 w-6" /></span>
              <h2 className="mt-4 font-display text-xl font-semibold text-brand-deep">{c.title}</h2>
              <p className="mt-2 leading-relaxed text-slate-600">{c.text}</p>
            </article>
          ))}
        </div>
        <div className="mt-8 rounded-[1.75rem] border border-gold/50 bg-cream p-6">
          <h2 className="flex items-center gap-2 font-display text-xl font-semibold text-brand-deep"><Icon name="info" className="h-5 w-5 text-gold-dark" />About this demo</h2>
          <p className="mt-2 leading-relaxed text-slate-600">{meta.demoNote} Existing official website: <a className="font-bold text-brand underline" href={clinic.officialWebsite} target="_blank" rel="noreferrer">{clinic.officialWebsite}</a> · Facebook: <a className="font-bold text-brand underline" href={clinic.facebook} target="_blank" rel="noreferrer">Facebook page</a></p>
        </div>
      </section>
      <WhyChoose />
      <Gallery />
      <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8"><MapSection /></section>
      <CtaBand />
    </>
  );
}
