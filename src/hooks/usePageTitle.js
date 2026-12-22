import { useEffect } from 'react';
import { clinic } from '../constants/site.js';
export default function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | ${clinic.fullName}, ${clinic.area}` : `${clinic.fullName}, ${clinic.area} — Smile Design, Orthodontics & WhatsApp Booking`;
  }, [title]);
}
