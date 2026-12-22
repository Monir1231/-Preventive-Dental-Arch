import PageHero from '../../components/common/PageHero.jsx';
import MapSection from '../../components/common/MapSection.jsx';
import BookingForm from '../../components/forms/BookingForm.jsx';
import { clinic } from '../../constants/site.js';
import { Icon } from '../../assets/icons/icons.jsx';
import WhatsAppButton from '../../components/buttons/WhatsAppButton.jsx';
import Reveal from '../../components/common/Reveal.jsx';
import usePageTitle from '../../hooks/usePageTitle.js';
export default function Contact() {
  usePageTitle('Contact');
  const cards = [
    { icon: 'pin', title: 'Visit Us', lines: [clinic.address], action: { label: 'Get Directions', href: clinic.directionsHref } },
    { icon: 'phone', title: 'Call / WhatsApp', lines: clinic.phones, action: { label: 'Call Now', href: clinic.phoneHref } },
    { icon: 'clock', title: 'Opening Hours', lines: clinic.hours.map((h) => `${h.days}: ${h.time}`), note: clinic.hoursNote },
    { icon: 'facebook', title: 'Follow Us', lines: ['Real photos and updates on our Facebook page.'], action: { label: 'Open Facebook', href: clinic.facebook } },
  ];
  return (
    <>
      <PageHero eyebrow="Contact" title="Find us in" accent={clinic.area} sub={`${clinic.addressShort} — message on WhatsApp or call to book.`} crumb={[{ label: 'Home', href: '/' }, { label: 'Contact' }]} />
      <section className="mx-auto max-w-7xl px-4 py-14 lg:px-8 lg:py-20">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.06} className="h-full">
              <article className="flex h-full flex-col rounded-[1.75rem] border border-brand/10 bg-white p-6 shadow-card">
                <span className="flex h-12 w-12 items-center justify-center rounded-t-full rounded-b-xl bg-brand-light text-brand"><Icon name={c.icon} className="h-6 w-6" /></span>
                <h2 className="mt-4 font-display text-xl font-semibold text-brand-deep">{c.title}</h2>
                {c.lines.map((l) => <p key={l} className="mt-1.5 text-sm leading-relaxed text-slate-600">{l}</p>)}
                {c.note && <p className="mt-2 text-xs leading-relaxed text-gold-dark">{c.note}</p>}
                {c.action && <a href={c.action.href} target={c.action.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-bold text-brand hover:text-gold-dark">{c.action.label}<Icon name="arrow" className="h-4 w-4" /></a>}
              </article>
            </Reveal>
          ))}
        </div>
        <div className="mt-10"><MapSection /></div>
        <div className="mt-12 grid items-start gap-8 lg:grid-cols-[1fr_380px]">
          <BookingForm />
          <div className="rounded-[2rem] bg-brand-deep p-7 text-cream shadow-card">
            <h2 className="font-display text-2xl font-semibold">Fastest way to book</h2>
            <p className="mt-2.5 leading-relaxed text-cream/75">Send one WhatsApp message with your name, service and preferred time — the clinic can confirm your serial directly.</p>
            <WhatsAppButton href={clinic.whatsappHref} className="mt-6 w-full">Chat on WhatsApp</WhatsAppButton>
            <a href={clinic.officialWebsite} target="_blank" rel="noreferrer" className="mt-4 flex items-center gap-2 text-sm font-bold text-gold hover:underline"><Icon name="globe" className="h-4 w-4" />Existing official website</a>
          </div>
        </div>
      </section>
    </>
  );
}
