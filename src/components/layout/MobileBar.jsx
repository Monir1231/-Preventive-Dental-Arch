import { Link } from 'react-router';
import { clinic } from '../../constants/site.js';
import { Icon, WhatsAppIcon } from '../../assets/icons/icons.jsx';
export default function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-gold/30 bg-white/95 text-center text-xs font-bold text-brand-deep backdrop-blur lg:hidden">
      <a href={clinic.phoneHref} className="flex flex-col items-center gap-1 py-2.5"><Icon name="phone" className="h-5 w-5 text-brand" />Call</a>
      <a href={clinic.whatsappHref} target="_blank" rel="noreferrer" className="flex flex-col items-center gap-1 bg-[#25D366] py-2.5 text-white"><WhatsAppIcon className="h-5 w-5" />WhatsApp</a>
      <Link to="/appointment" className="flex flex-col items-center gap-1 py-2.5"><Icon name="calendar" className="h-5 w-5 text-brand" />Book</Link>
    </div>
  );
}
