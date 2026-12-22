import { clinic } from '../../constants/site.js';
import { WhatsAppIcon } from '../../assets/icons/icons.jsx';
export default function FloatingWhatsApp() {
  return (
    <a href={clinic.whatsappHref} target="_blank" rel="noreferrer" aria-label="Book appointment on WhatsApp"
      className="fixed bottom-24 right-4 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_16px_36px_-10px_rgba(37,211,102,.9)] transition hover:scale-105 lg:bottom-6 lg:right-6">
      <span className="animate-wa-ping absolute inset-0 rounded-full bg-[#25D366]" aria-hidden="true" />
      <WhatsAppIcon className="relative h-7 w-7" />
    </a>
  );
}
