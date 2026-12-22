import { useState } from 'react';
import { galleryImages, galleryNote } from '../../constants/site.js';
import { Icon } from '../../assets/icons/icons.jsx';
import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';
export default function Gallery() {
  const [lightbox, setLightbox] = useState(null);
  return (
    <section className="bg-brand-deep py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionHeading dark eyebrow="Gallery" title="Inside the" accent="clinic" sub={galleryNote} />
        <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-3">
          {galleryImages.map((g, i) => (
            <Reveal key={g.caption} delay={(i % 3) * 0.06}>
              <button onClick={() => setLightbox(g)} className="group relative block w-full overflow-hidden rounded-t-[6rem] rounded-b-3xl text-left" aria-label={`View photo: ${g.caption}`}>
                <img src={g.src} alt={g.caption} className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-deep/90 to-transparent p-4 pt-10 text-sm font-bold text-cream">{g.caption}</span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
      {lightbox && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-brand-deep/90 p-4" role="dialog" aria-modal="true" aria-label={lightbox.caption} onClick={() => setLightbox(null)}>
          <figure className="max-w-3xl" onClick={(e) => e.stopPropagation()}>
            <img src={lightbox.src} alt={lightbox.caption} className="max-h-[78vh] w-full rounded-3xl object-contain" />
            <figcaption className="mt-3 flex items-center justify-between gap-4 text-cream"><span className="font-bold">{lightbox.caption}</span><span className="text-xs text-gold">{lightbox.note}</span></figcaption>
          </figure>
          <button className="absolute right-4 top-4 rounded-full bg-cream p-2.5 text-brand-deep" aria-label="Close photo" onClick={() => setLightbox(null)}><Icon name="close" className="h-6 w-6" /></button>
        </div>
      )}
    </section>
  );
}
