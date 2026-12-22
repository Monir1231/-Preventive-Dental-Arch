import { Link } from 'react-router';
import { aboutImage, aboutPoints, clinic } from '../../constants/site.js';
import { Icon } from '../../assets/icons/icons.jsx';
import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';
export default function About() {
  return (
    <section className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 lg:grid-cols-2 lg:px-8 lg:py-24">
      <Reveal className="relative mx-auto w-full max-w-md lg:max-w-none">
        <div className="absolute -left-4 -top-4 h-full w-full rounded-t-[999px] rounded-b-[2rem] bg-gold/25" aria-hidden="true" />
        <img src={aboutImage} alt="Modern dental clinic interior (demo photo)" className="relative aspect-[4/5] w-full rounded-t-[999px] rounded-b-[2rem] object-cover shadow-card sm:aspect-square" loading="lazy" />
        <p className="relative mt-3 text-center text-xs text-slate-500">Demo photo — replace with the clinic's own photo.</p>
      </Reveal>
      <div>
        <SectionHeading align="left" eyebrow="Welcome" title="Dentistry with an" accent="artist's eye" sub={`${clinic.fullName} brings cosmetic and general dentistry together at ${clinic.addressShort} — smile design, orthodontics, implants and everyday care, explained honestly before treatment begins.`} />
        <ul className="mt-7 space-y-3">
          {aboutPoints.map((p) => <li key={p} className="flex gap-3 font-semibold text-brand-deep/90"><span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-light text-brand"><Icon name="check" className="h-4 w-4" /></span>{p}</li>)}
        </ul>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/about" className="btn-primary">More About Us</Link>
          <Link to="/doctors" className="btn-outline">Meet the Doctor</Link>
        </div>
      </div>
    </section>
  );
}
