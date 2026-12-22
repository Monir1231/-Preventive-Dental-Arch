import { useState } from 'react';
import { Link, NavLink } from 'react-router';
import { clinic, navLinks } from '../../constants/site.js';
import { Icon, ToothIcon } from '../../assets/icons/icons.jsx';
import WhatsAppButton from '../buttons/WhatsAppButton.jsx';
export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-gold/25 bg-cream/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 lg:px-8">
        <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="flex h-11 w-11 items-center justify-center rounded-t-full rounded-b-xl bg-brand-deep text-gold"><ToothIcon className="h-6 w-6" /></span>
          <span className="leading-tight">
            <span className="block font-display text-xl font-bold text-brand-deep">{clinic.name} <span className="text-brand">{clinic.nameAccent}</span></span>
            <span className="block text-[11px] font-bold uppercase tracking-[0.18em] text-gold-dark">{clinic.area}, {clinic.city}</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
          {navLinks.map((l) => <NavLink key={l.href} to={l.href} end={l.href === '/'} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>{l.label}</NavLink>)}
        </nav>
        <div className="hidden lg:block"><WhatsAppButton href={clinic.whatsappHref}>Book Appointment</WhatsAppButton></div>
        <button className="rounded-xl border border-brand/20 bg-white p-2.5 text-brand-deep lg:hidden" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <Icon name={open ? 'close' : 'menu'} className="h-6 w-6" />
        </button>
      </div>
      {open && (
        <nav className="border-t border-gold/20 bg-cream px-4 pb-5 pt-2 lg:hidden" aria-label="Mobile">
          {navLinks.map((l) => (
            <NavLink key={l.href} to={l.href} end={l.href === '/'} onClick={() => setOpen(false)}
              className={({ isActive }) => `block rounded-xl px-3 py-3 font-semibold ${isActive ? 'bg-brand-light text-brand' : 'text-brand-deep/80'}`}>{l.label}</NavLink>
          ))}
          <WhatsAppButton href={clinic.whatsappHref} className="mt-3 w-full">Book Appointment</WhatsAppButton>
        </nav>
      )}
    </header>
  );
}
