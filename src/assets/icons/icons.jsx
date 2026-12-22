import { Sparkles, Layers, Sun, AlignHorizontalJustifyCenter, Anchor, Activity, Crown, ShieldCheck, Stethoscope, Clock, MapPin, Phone, Mail, CalendarCheck, ChevronRight, ArrowRight, Check, Star, Heart, Menu, X, Globe, Navigation, MessageCircle, BadgeCheck, Info } from 'lucide-react';

function FacebookIcon({ className = 'h-5 w-5' }) {
  return (<svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true"><path d="M13.5 21v-7h2.4l.4-3h-2.8V9.1c0-.9.3-1.5 1.6-1.5h1.3V4.9c-.3 0-1.1-.1-2-.1-2 0-3.4 1.2-3.4 3.5V11H8.5v3H11v7h2.5Z"/></svg>);
}
const map = {
  sparkles: Sparkles, layers: Layers, sun: Sun, align: AlignHorizontalJustifyCenter,
  anchor: Anchor, activity: Activity, crown: Crown, shield: ShieldCheck,
  checkup: Stethoscope, clock: Clock, pin: MapPin, phone: Phone, mail: Mail,
  calendar: CalendarCheck, chevron: ChevronRight, arrow: ArrowRight, check: Check,
  star: Star, heart: Heart, menu: Menu, close: X, facebook: FacebookIcon, globe: Globe,
  navigation: Navigation, message: MessageCircle, badge: BadgeCheck, info: Info,
  whatsapp: MessageCircle,
};
export function Icon({ name, className = 'h-5 w-5' }) {
  const C = map[name] || Sparkles;
  return <C className={className} aria-hidden="true" />;
}
// Accurate molar tooth: crown, neck, two roots.
export function ToothIcon({ className = 'h-6 w-6' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M6.8 3.6C5 3.8 3.9 5.4 4.1 7.6c.2 2 .9 3.4 1.3 5.2.4 2 .7 4.6 1.2 6.8.4 1.3 2 1.5 2.6.3.6-1.4 1.1-3.5 2.8-3.5s2.2 2.1 2.8 3.5c.6 1.2 2.2 1 2.6-.3.5-2.2.8-4.8 1.2-6.8.4-1.8 1.1-3.2 1.3-5.2.2-2.2-.9-3.8-2.7-4C15.4 3.4 14 5 12 5S8.6 3.4 6.8 3.6Z" />
    </svg>
  );
}
export function WhatsAppIcon({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22c5.46 0 9.9-4.45 9.9-9.91C21.94 6.45 17.5 2 12.04 2Zm0 18.13a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 1 1 6.98 3.86Zm4.52-6.14c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.24-.64.8-.78.97-.14.16-.29.18-.54.06-.25-.13-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.13-.56-1.35-.77-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.47-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.29Z"/>
    </svg>
  );
}
export default Icon;
