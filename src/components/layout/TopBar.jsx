import { clinic, meta } from '../../constants/site.js';
import { Icon } from '../../assets/icons/icons.jsx';
import useOpenStatus from '../../hooks/useOpenStatus.js';
export default function TopBar() {
  const open = useOpenStatus();
  return (
    <div className="bg-brand-deep text-cream/90">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-6 gap-y-1 px-4 py-2 text-xs font-semibold sm:justify-between lg:px-8">
        <p className="flex items-center gap-2">
          <span className={`h-2 w-2 rounded-full ${open ? 'bg-emerald-400' : 'bg-red-400'}`} />
          {open ? 'Open now' : 'Closed now'} · {clinic.hours[0].days} {clinic.hours[0].time} · Fri closed
        </p>
        <div className="flex items-center gap-5">
          <a href={clinic.phoneHref} className="flex items-center gap-1.5 hover:text-gold"><Icon name="phone" className="h-3.5 w-3.5" />{clinic.phoneDisplay}</a>
          <a href={clinic.facebook} target="_blank" rel="noreferrer" className="hidden items-center gap-1.5 hover:text-gold sm:flex"><Icon name="facebook" className="h-3.5 w-3.5" />Facebook</a>
          {meta.demoConcept && <span className="rounded-full border border-gold/60 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-widest text-gold">Demo Concept</span>}
        </div>
      </div>
    </div>
  );
}
