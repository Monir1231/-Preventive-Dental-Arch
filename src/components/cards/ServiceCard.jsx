import { Link } from 'react-router';
import { useDispatch } from 'react-redux';
import { Icon } from '../../assets/icons/icons.jsx';
import { setSelectedService } from '../../redux/slices/appointmentSlice.js';
import { serviceWhatsappLink } from '../../utils/whatsapp.js';
import Reveal from '../common/Reveal.jsx';
export default function ServiceCard({ service, index = 0 }) {
  const dispatch = useDispatch();
  return (
    <Reveal delay={(index % 3) * 0.08} className="h-full">
      <article className="group flex h-full flex-col rounded-[1.75rem] border border-brand/10 bg-white p-6 shadow-card transition hover:-translate-y-1 hover:border-gold/60">
        <span className="flex h-14 w-14 items-center justify-center rounded-t-full rounded-b-2xl bg-brand-light text-brand transition group-hover:bg-brand group-hover:text-gold">
          <Icon name={service.icon} className="h-7 w-7" />
        </span>
        <p className="mt-4 text-[11px] font-extrabold uppercase tracking-[0.18em] text-gold-dark">{service.category}</p>
        <h3 className="mt-1 font-display text-xl font-semibold text-brand-deep">{service.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{service.desc}</p>
        <ul className="mt-4 space-y-1.5 text-sm text-slate-600">
          {service.points.map((p) => <li key={p} className="flex gap-2"><Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />{p}</li>)}
        </ul>
        <div className="mt-5 flex gap-2">
          <Link to="/appointment" onClick={() => dispatch(setSelectedService(service.name))} className="btn-primary flex-1 !px-4 !py-2.5">Book</Link>
          <a href={serviceWhatsappLink(service.name)} target="_blank" rel="noreferrer" className="btn-outline flex-1 !px-4 !py-2.5">WhatsApp</a>
        </div>
      </article>
    </Reveal>
  );
}
