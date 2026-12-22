import { WhatsAppIcon } from '../../assets/icons/icons.jsx';
export default function WhatsAppButton({ href, children = 'Book on WhatsApp', className = '' }) {
  return <a href={href} target="_blank" rel="noreferrer" className={`btn-whatsapp ${className}`}><WhatsAppIcon className="h-5 w-5" />{children}</a>;
}
