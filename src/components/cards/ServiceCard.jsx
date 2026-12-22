import { useDispatch } from "react-redux";
import { useNavigate, useLocation } from "react-router";
import { setSelectedService } from "../../redux/slices/appointmentSlice.js";
import { serviceWhatsappLink } from "../../utils/whatsapp.js";
import {
  serviceIcons,
  ArrowRight,
  WhatsAppIcon,
} from "../../assets/icons/icons.jsx";
export default function ServiceCard({ service }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const select = () => {
    dispatch(setSelectedService(service.name));
    const el = document.getElementById("booking");
    if (location.pathname === "/" && el)
      el.scrollIntoView({ behavior: "smooth" });
    else navigate("/appointment");
  };
  return (
    <article className="group rounded-3xl border border-brand-light bg-white p-5 shadow-card transition duration-300 hover:-translate-y-1.5 hover:shadow-lift">
      <span className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-light text-brand transition group-hover:bg-brand group-hover:text-white">
        {serviceIcons[service.icon]}
      </span>
      <h3 className="mt-4 font-extrabold leading-snug">{service.name}</h3>
      <p className="mt-1.5 text-[13px] leading-relaxed text-slate-500">
        {service.desc}
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
        <button
          type="button"
          onClick={select}
          className="inline-flex items-center gap-1.5 text-[13px] font-extrabold text-brand hover:gap-2.5 transition-all"
        >
          Learn More <ArrowRight size={14} />
        </button>
        <a
          href={serviceWhatsappLink(service.name)}
          target="_blank"
          rel="noopener noreferrer"
          data-testid="service-whatsapp"
          aria-label={`Book ${service.name} via WhatsApp`}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366]/15 px-3 py-1.5 text-[13px] font-extrabold text-[#128C4B] transition hover:bg-[#25D366] hover:text-white hover:-translate-y-0.5"
        >
          <WhatsAppIcon size={14} /> WhatsApp
        </a>
      </div>
    </article>
  );
}
