import { clinic } from '../../constants/site.js';
import SectionHeading from './SectionHeading.jsx';
import { SocialIcon, PlayIcon, ArrowRight } from '../../assets/icons/icons.jsx';

// Facebook Page plugin (timeline tab) + always-visible fallback
// buttons, so the section still works if the plugin is blocked
// by the visitor's browser / ad-blocker / Facebook login wall.
const PLUGIN_SRC =
  'https://www.facebook.com/plugins/page.php?href=' +
  encodeURIComponent('https://www.facebook.com/Drmimunamishu') +
  '&tabs=timeline&width=500&height=560&small_header=false&adapt_container_width=true&hide_cover=false&show_facepile=true';

export default function Videos() {
  return (
    <section id="videos" className="py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Watch"
          title="Facebook Videos & Updates"
          sub="Dental tips, clinic updates and videos from Dr. Mimuna Ahmed Mishu — straight from the clinic’s Facebook page."
        />

        <div className="mx-auto mt-10 grid max-w-5xl items-start gap-6 lg:grid-cols-[1fr_500px]">
          <div className="rounded-3xl border border-brand-light bg-brand-soft p-6 shadow-card sm:p-8">
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[#1877F2] text-white shadow-card">
              <PlayIcon size={22} />
            </span>
            <h3 className="mt-4 text-2xl font-extrabold tracking-tight">হাসুন আত্মবিশ্বাসের সাথে</h3>
            <p className="mt-2 leading-relaxed text-slate-600">
              Smile with confidence. Follow the clinic on Facebook for oral-care tips
              (including Ramadan tips), opening-hour updates and new videos — and
              message the page any time to book your serial.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={clinic.facebookVideos} target="_blank" rel="noopener noreferrer" className="btn-primary !bg-[#1877F2] hover:!bg-[#1463cc]">
                <PlayIcon size={15} /> Watch Videos on Facebook <ArrowRight size={15} />
              </a>
              <a href={clinic.facebook} target="_blank" rel="noopener noreferrer" className="btn-outline">
                <SocialIcon name="facebook" size={16} /> Visit Facebook Page
              </a>
            </div>
            <p className="mt-4 text-[13px] font-semibold text-slate-400">
              If the Facebook feed beside this does not load, use the buttons above.
            </p>
          </div>

          <div className="overflow-hidden rounded-3xl border border-brand-light bg-white shadow-card">
            <iframe
              title="Preventive Dental Arch on Facebook"
              src={PLUGIN_SRC}
              width="500"
              height="560"
              loading="lazy"
              className="h-[560px] w-full border-0"
              scrolling="no"
              frameBorder="0"
              allowFullScreen
              allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
