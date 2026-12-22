import { clinic } from '../../constants/site.js';
import { Icon } from '../../assets/icons/icons.jsx';
import Reveal from './Reveal.jsx';
export default function MapSection() {
  return (
    <Reveal>
      <div className="overflow-hidden rounded-[2rem] border border-brand/10 bg-white shadow-card">
        <iframe title={`Map — ${clinic.fullName}, ${clinic.address}`} src={clinic.mapsEmbedHref} className="h-80 w-full border-0 sm:h-96" loading="lazy" allowFullScreen referrerPolicy="no-referrer-when-downgrade" />
        <div className="flex flex-wrap items-center justify-between gap-4 p-5">
          <p className="flex max-w-xl gap-2.5 font-semibold text-brand-deep"><Icon name="pin" className="mt-0.5 h-5 w-5 shrink-0 text-brand" />{clinic.address}</p>
          <a href={clinic.directionsHref} target="_blank" rel="noreferrer" className="btn-gold"><Icon name="navigation" className="h-4 w-4" />Get Directions</a>
        </div>
      </div>
    </Reveal>
  );
}
