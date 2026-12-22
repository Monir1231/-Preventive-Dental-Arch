import { Link, useParams } from "react-router";
import PageHero from "../../components/common/PageHero.jsx";
import WhatsAppButton from "../../components/buttons/WhatsAppButton.jsx";
import { doctorService } from "../../services/doctorService.js";
import { clinic } from "../../constants/site.js";
import {
  ToothIcon,
  SocialIcon,
  ArrowRight,
} from "../../assets/icons/icons.jsx";
export default function DoctorDetails() {
  const { id } = useParams();
  const doctor = doctorService.getDoctorById(id);
  if (!doctor) 
  

  return (
    <>
      <PageHero
        eyebrow="Doctors"
        title="Doctor Not Found"
        sub="We could not find that doctor profile."
      />
      <div className="pb-16 text-center">
        <Link to="/doctors" className="btn-primary">
          Back to Doctors
        </Link>
      </div>
    </>
  );
  return (
    <>
      <PageHero
        eyebrow="Doctor Profile"
        title={doctor.name}
        sub={`${doctor.role} at Preventive Dental Arch, Khilgaon.`}
      />
      <section className="py-14 lg:py-20">
        <div className="mx-auto grid max-w-5xl gap-6 px-4 sm:px-6 lg:grid-cols-[360px_1fr]">
          <article className="overflow-hidden rounded-3xl border border-brand-light bg-white shadow-card">
           
             
               <img src={doctor.image} className=' w-full h-fit'/>
          
            <div className="p-6 text-center">
              <h2 className="text-xl font-extrabold">{doctor.name}</h2>
              <p className="mt-1 text-sm font-bold text-brand">{doctor.role}</p>
            </div>
          </article>
          <div className="rounded-3xl border border-brand-light bg-white p-7 shadow-card">
            <h2 className="text-2xl font-extrabold">About {doctor.name}</h2>
            <p className="mt-3 leading-relaxed text-slate-600">{doctor.note}</p>
            <blockquote className="mt-5 rounded-2xl bg-brand-light px-5 py-4">
              <p className="font-semibold italic text-brand-deep">
                “{doctor.quote}”
              </p>
              <cite className="mt-1.5 block text-[12px] font-bold not-italic text-brand">
                — {doctor.name} · via Facebook
              </cite>
            </blockquote>
            <ul className="mt-5 grid gap-2 text-sm font-semibold text-slate-600">
              <li>Clinic: Preventive Dental Arch, {clinic.address}</li>
              <li>Hours: Every day 10:00 AM – 10:00 PM</li>
              <li>Phone / WhatsApp: {clinic.phoneDisplay}</li>
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <WhatsAppButton data-testid="doctor-details-whatsapp" />
              <a
                href={doctor.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                <SocialIcon name="facebook" size={16} /> Facebook
              </a>
              <Link to="/appointment" className="btn-primary">
                Book Serial <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
