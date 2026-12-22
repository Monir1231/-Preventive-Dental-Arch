import { Link } from 'react-router';
import PageHero from '../../components/common/PageHero.jsx';
import { DoctorAvatar } from '../../components/common/Doctor.jsx';
import CtaBand from '../../components/common/CtaBand.jsx';
import Reveal from '../../components/common/Reveal.jsx';
import { doctorsList } from '../../constants/site.js';
import usePageTitle from '../../hooks/usePageTitle.js';
export default function Doctors() {
  usePageTitle('Doctors');
  return (
    <>
      <PageHero eyebrow="Our Doctor" title="Meet the" accent="lead doctor" sub="Only verified public information is shown. Credentials and photos will be added once the clinic confirms them — nothing is invented." crumb={[{ label: 'Home', href: '/' }, { label: 'Doctors' }]} />
      <section className="mx-auto max-w-7xl px-4 py-14 lg:px-8 lg:py-20">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {doctorsList.map((d, i) => (
            <Reveal key={d.id} delay={i * 0.08} className="h-full">
              <article className="flex h-full flex-col items-center rounded-[2rem] border border-gold/40 bg-white p-8 text-center shadow-card transition hover:-translate-y-1">
                <DoctorAvatar initials={d.initials} />
                <h2 className="mt-5 font-display text-2xl font-semibold text-brand-deep">{d.name}</h2>
                <p className="mt-1 text-sm font-extrabold uppercase tracking-[0.16em] text-gold-dark">{d.role}</p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">{d.note}</p>
                <div className="mt-6 flex gap-2">
                  <Link to={`/doctors/${d.id}`} className="btn-primary !px-5">Profile</Link>
                  <Link to="/appointment" className="btn-outline !px-5">Book</Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
