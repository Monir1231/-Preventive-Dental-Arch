import { useEffect, useState } from 'react';
import { clinic } from '../constants/site.js';
// Open-now in Asia/Dhaka: Sat–Thu 10 AM–9 PM, Friday closed (from data.json).
export default function useOpenStatus() {
  const compute = () => {
    const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Dhaka', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false }).formatToParts(new Date());
    const wd = parts.find((p) => p.type === 'weekday').value;
    if (wd === 'Fri') return false;
    const mins = (Number(parts.find((p) => p.type === 'hour').value) % 24) * 60 + Number(parts.find((p) => p.type === 'minute').value);
    return mins >= clinic.openHour * 60 && mins < clinic.closeHour * 60;
  };
  const [open, setOpen] = useState(compute);
  useEffect(() => { const id = setInterval(() => setOpen(compute()), 60000); return () => clearInterval(id); }, []);
  return open;
}
