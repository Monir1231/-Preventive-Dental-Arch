import { Link } from 'react-router';
import { clinic } from '../../constants/site.js';
import WhatsAppButton from '../buttons/WhatsAppButton.jsx';
import Reveal from './Reveal.jsx';
export default function CtaBand() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-20 lg:px-8">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2.5rem] bg-brand-deep px-6 py-12 text-center sm:px-12">
          <div className="pointer-events-none absolute -left-16 top-0 h-56 w-56 rounded-full bg-gold/20 blur-3xl" aria-hidden="true" />
          <h2 className="relative font-display text-3xl font-semibold text-cream sm:text-4xl">Ready to start your <em className="text-gold">smile journey?</em></h2>
          <p className="relative mx-auto mt-3 max-w-xl leading-relaxed text-cream/75">{clinic.hours[0].days}, {clinic.hours[0].time} · {clinic.addressShort}</p>
          <div className="relative mt-7 flex flex-wrap justify-center gap-3">
            <WhatsAppButton href={clinic.whatsappHref}>Book on WhatsApp</WhatsAppButton>
            <Link to="/appointment" className="btn-gold">Appointment Form</Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
