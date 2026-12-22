import PageHero from '../../components/common/PageHero.jsx';
import BookingForm from '../../components/forms/BookingForm.jsx';
import { clinic } from '../../constants/site.js';
import { Icon } from '../../assets/icons/icons.jsx';
import usePageTitle from '../../hooks/usePageTitle.js';
export default function Appointment() {
  usePageTitle('Book Appointment');
  return (
    <>
      <PageHero eyebrow="Appointment" title="Book your" accent="visit" sub="One form, one WhatsApp message — no account, no waiting on hold." crumb={[{ label: 'Home', href: '/' }, { label: 'Appointment' }]} />
      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-14 lg:grid-cols-[1fr_380px] lg:px-8 lg:py-20">
        <BookingForm />
        <aside className="space-y-5">
          <div className="rounded-[2rem] bg-brand-deep p-7 text-cream shadow-card">
            <h2 className="font-display text-2xl font-semibold">Clinic hours</h2>
            {clinic.hours.map((h) => <p key={h.days} className="mt-3 flex justify-between gap-4 border-b border-cream/15 pb-3 text-sm"><span className="text-cream/70">{h.days}</span><span className="font-bold text-gold">{h.time}</span></p>)}
            <p className="mt-4 text-xs leading-relaxed text-cream/65">{clinic.hoursNote}</p>
          </div>
          <div className="rounded-[2rem] border border-brand/10 bg-white p-7 shadow-card">
            <h2 className="font-display text-2xl font-semibold text-brand-deep">Prefer to call?</h2>
            {clinic.phones.map((p) => <a key={p} href={`tel:${p.replace(/[^+\d]/g, '')}`} className="mt-3 flex items-center gap-2.5 font-bold text-brand hover:text-gold-dark"><Icon name="phone" className="h-5 w-5" />{p}</a>)}
            <p className="mt-4 flex gap-2.5 text-sm leading-relaxed text-slate-600"><Icon name="pin" className="mt-0.5 h-5 w-5 shrink-0 text-brand" />{clinic.address}</p>
          </div>
        </aside>
      </section>
    </>
  );
}
