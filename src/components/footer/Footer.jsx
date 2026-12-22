import { Link } from 'react-router';
import { clinic, meta, navLinks, services } from '../../constants/site.js';
import { Icon, ToothIcon } from '../../assets/icons/icons.jsx';
export default function Footer() {
  return (
    <footer className="bg-brand-deep pb-24 pt-14 text-cream/80 lg:pb-8">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-t-full rounded-b-xl bg-cream/10 text-gold"><ToothIcon className="h-6 w-6" /></span>
            <p className="font-display text-xl font-bold text-cream">{clinic.name} <span className="text-gold">{clinic.nameAccent}</span></p>
          </div>
          <p className="mt-4 text-sm leading-relaxed">{clinic.description}</p>
          {meta.demoConcept && <p className="mt-4 rounded-xl border border-gold/40 bg-cream/5 p-3 text-xs leading-relaxed text-gold">Demo redesign concept — the clinic already has an official website. Please confirm details with the clinic.</p>}
        </div>
        <div>
          <h3 className="font-display text-lg font-semibold text-cream">Quick Links</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {navLinks.map((l) => <li key={l.href}><Link className="hover:text-gold" to={l.href}>{l.label}</Link></li>)}
            <li><Link className="hover:text-gold" to="/appointment">Book Appointment</Link></li>
            <li><Link className="hover:text-gold" to="/testimonials">Why Choose Us & FAQ</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-display text-lg font-semibold text-cream">Services</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {services.slice(0, 6).map((s) => <li key={s.id}><Link className="hover:text-gold" to="/services">{s.name}</Link></li>)}
          </ul>
        </div>
        <div>
          <h3 className="font-display text-lg font-semibold text-cream">Visit Us</h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex gap-2"><Icon name="pin" className="mt-0.5 h-4 w-4 shrink-0 text-gold" />{clinic.address}</li>
            {clinic.phones.map((p) => <li key={p}><a className="flex gap-2 hover:text-gold" href={`tel:${p.replace(/[^+\d]/g, '')}`}><Icon name="phone" className="mt-0.5 h-4 w-4 shrink-0 text-gold" />{p}</a></li>)}
            {clinic.hours.map((h) => <li key={h.days} className="flex gap-2"><Icon name="clock" className="mt-0.5 h-4 w-4 shrink-0 text-gold" />{h.days}: {h.time}</li>)}
            <li><a className="flex gap-2 hover:text-gold" href={clinic.facebook} target="_blank" rel="noreferrer"><Icon name="facebook" className="mt-0.5 h-4 w-4 shrink-0 text-gold" />Facebook Page</a></li>
            <li><a className="flex gap-2 hover:text-gold" href={clinic.officialWebsite} target="_blank" rel="noreferrer"><Icon name="globe" className="mt-0.5 h-4 w-4 shrink-0 text-gold" />Existing Official Website</a></li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-10 flex max-w-7xl flex-wrap items-center justify-between gap-2 border-t border-cream/15 px-4 pt-6 text-xs lg:px-8">
        <p>© {new Date().getFullYear()} {clinic.fullName}, {clinic.area}. Demo concept website.</p>
        <p>Sources: {meta.sources.join(' · ')} · Verified {meta.verifiedDate}</p>
      </div>
    </footer>
  );
}
