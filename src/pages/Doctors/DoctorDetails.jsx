import { Link, useParams } from 'react-router';
import PageHero from '../../components/common/PageHero.jsx';
import { DoctorAvatar } from '../../components/common/Doctor.jsx';
import CtaBand from '../../components/common/CtaBand.jsx';
import { clinic, doctorsList } from '../../constants/site.js';
import { Icon } from '../../assets/icons/icons.jsx';
import WhatsAppButton from '../../components/buttons/WhatsAppButton.jsx';
import usePageTitle from '../../hooks/usePageTitle.js';
export default function DoctorDetails() {
  const { id } = useParams();
  const d = doctorsList.find((x) => x.id === id);
  usePageTitle(d ? d.name : 'Doctor');
  if (!d) return (
    <section className="mx-auto max-w-3xl px-4 py-24 text-center">
      <h1 className="font-display text-4xl font-semibold text-brand-deep">Doctor not found</h1>
      <Link to="/doctors" className="btn-primary mt-6">Back to Doctors</Link>
    </section>
  );
  return (
    <>
      <PageHero eyebrow={d.role} title={d.name} crumb={[{ label: 'Home', href: '/' }, { label: 'Doctors', href: '/doctors' }, { label: d.name }]} />
      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-14 lg:grid-cols-[auto_1fr] lg:px-8 lg:py-20">
        <div className="mx-auto"><DoctorAvatar initials={d.initials} size="h-56 w-56 text-6xl" />
          <p className="mt-3 text-center text-xs text-slate-500">Initials placeholder — real photo to be added by the clinic.</p></div>
        <div>
          <h2 className="font-display text-3xl font-semibold text-brand-deep">{d.name}</h2>
          <p className="mt-1 text-sm font-extrabold uppercase tracking-[0.16em] text-gold-dark">{d.role} · {clinic.fullName}</p>
          <p className="mt-4 max-w-2xl leading-relaxed text-slate-600">{d.note}</p>
          <ul className="mt-6 space-y-3 font-semibold text-brand-deep/90">
            <li className="flex gap-2.5"><Icon name="pin" className="mt-0.5 h-5 w-5 shrink-0 text-brand" />{clinic.address}</li>
            <li className="flex gap-2.5"><Icon name="clock" className="mt-0.5 h-5 w-5 shrink-0 text-brand" />{clinic.hours.map((h) => `${h.days}: ${h.time}`).join(' · ')}</li>
            <li className="flex gap-2.5"><Icon name="phone" className="mt-0.5 h-5 w-5 shrink-0 text-brand" />{clinic.phones.join(' · ')}</li>
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <WhatsAppButton href={clinic.whatsappHref}>Book on WhatsApp</WhatsAppButton>
            <Link to="/appointment" className="btn-gold">Appointment Form</Link>
            <a href={d.facebook} target="_blank" rel="noreferrer" className="btn-outline"><Icon name="facebook" className="h-4 w-4" />Facebook</a>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
