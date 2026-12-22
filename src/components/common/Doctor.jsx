import { Link } from 'react-router';
import { doctor, whyChooseUs, clinic } from '../../constants/site.js';
import SectionHeading from './SectionHeading.jsx';
import { ToothIcon, ClockIcon, PinIcon, WhatsAppIcon, ShieldCheckIcon, SocialIcon, ArrowRight } from '../../assets/icons/icons.jsx';


const whyIcons = {
  clock: <ClockIcon size={26} />,
  pin: <PinIcon size={26} />,
  whatsapp: <WhatsAppIcon size={24} />,
  shield: <ShieldCheckIcon size={26} />,
};

export default function Doctor() {
  return (
    <section id="doctor" className="py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading eyebrow="Meet Your Doctor" title="Care by Dr. Mimuna Ahmed Mishu"
          sub="Oral and Dental Surgeon at Preventive Dental Arch, Khilgaon." />

        <div className="mx-auto mt-10 grid max-w-5xl gap-6 lg:grid-cols-[380px_1fr]">
          <article className="overflow-hidden rounded-3xl border border-brand-light bg-white shadow-card">
            
              
             
              <img src={doctor.image} className=' w-full h-fit'/>
            
            <div className="p-6 text-center">
              <h3 className="text-xl font-extrabold">{doctor.name}</h3>
              <p className="mt-1 text-sm font-bold text-brand">{doctor.role}</p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{doctor.note}</p>
              <blockquote className="mt-4 rounded-2xl bg-brand-light px-4 py-3 text-left">
                <p className="text-sm font-semibold italic leading-relaxed text-brand-deep">“{doctor.quote}”</p>
                <cite className="mt-1.5 block text-[12px] font-bold not-italic text-brand">
                  — {doctor.name} · via Facebook
                </cite>
              </blockquote>
              <div className="mt-5 grid gap-2.5">
                <a href={clinic.whatsappHref} target="_blank" rel="noopener noreferrer" data-testid="doctor-whatsapp" className="btn-whatsapp w-full">
                  <WhatsAppIcon size={17} /> Book Appointment via WhatsApp
                </a>
                <a href={doctor.facebook} target="_blank" rel="noopener noreferrer" className="btn-outline w-full">
                  <SocialIcon name="facebook" size={16} /> Follow on Facebook
                </a>
              </div>
            </div>
          </article>

          <div>
            <h3 className="text-2xl font-extrabold tracking-tight">Why Patients Choose Us</h3>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              {whyChooseUs.map((w) => (
                <article key={w.title}
                  className="group rounded-3xl border border-brand-light bg-white p-6 shadow-card transition duration-300 hover:-translate-y-1.5 hover:shadow-lift">
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-light text-brand transition group-hover:bg-brand group-hover:text-white">
                    {whyIcons[w.icon]}
                  </span>
                  <h4 className="mt-4 font-extrabold">{w.title}</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-500">{w.desc}</p>
                </article>
              ))}
            </div>
            <Link to="/appointment" className="mt-6 inline-flex items-center gap-1.5 font-extrabold text-brand hover:gap-2.5 transition-all">
              Book your visit today <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
