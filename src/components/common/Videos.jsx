import { clinic } from '../../constants/site.js';
import { Icon } from '../../assets/icons/icons.jsx';
import Reveal from './Reveal.jsx';
// Honest social CTA — links to the clinic's real Facebook page
// instead of embedding invented video content.
export default function Videos() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
      <Reveal>
        <div className="flex flex-col items-center gap-6 rounded-[2rem] border border-gold/40 bg-white p-8 text-center shadow-card sm:flex-row sm:text-left">
          <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-t-full rounded-b-2xl bg-brand-light text-brand"><Icon name="facebook" className="h-8 w-8" /></span>
          <div className="flex-1">
            <h2 className="font-display text-2xl font-semibold text-brand-deep">See the real clinic on Facebook</h2>
            <p className="mt-1.5 leading-relaxed text-slate-600">Real photos, posts and updates live on the clinic's Facebook page — this demo uses stock photos only.</p>
          </div>
          <a href={clinic.facebook} target="_blank" rel="noreferrer" className="btn-primary shrink-0">Open Facebook Page</a>
        </div>
      </Reveal>
    </section>
  );
}
