import { Link } from 'react-router';
import { doctor } from '../../constants/site.js';
import { Icon } from '../../assets/icons/icons.jsx';
import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';
export function DoctorAvatar({ initials, size = 'h-36 w-36 text-4xl' }) {
  return <span className={`flex ${size} items-center justify-center rounded-t-full rounded-b-3xl bg-gradient-to-b from-brand to-brand-deep font-display font-bold text-gold shadow-lift`} aria-hidden="true">{initials}</span>;
}
export default function Doctor() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8 lg:py-24">
      <SectionHeading eyebrow="Lead Doctor" title="Meet your" accent="dentist" />
      <Reveal className="mx-auto mt-12 max-w-3xl">
        <article className="flex flex-col items-center gap-7 rounded-[2rem] border border-gold/40 bg-white p-8 text-center shadow-card sm:flex-row sm:text-left">
          <DoctorAvatar initials={doctor.initials} />
          <div>
            <h3 className="font-display text-2xl font-semibold text-brand-deep">{doctor.name}</h3>
            <p className="mt-1 text-sm font-extrabold uppercase tracking-[0.16em] text-gold-dark">{doctor.role}</p>
            <p className="mt-3 leading-relaxed text-slate-600">{doctor.note}</p>
            <div className="mt-5 flex flex-wrap justify-center gap-3 sm:justify-start">
              <Link to={`/doctors/${doctor.id}`} className="btn-primary">Doctor Profile</Link>
              <Link to="/appointment" className="btn-outline"><Icon name="calendar" className="h-4 w-4" />Book Appointment</Link>
            </div>
          </div>
        </article>
      </Reveal>
    </section>
  );
}
