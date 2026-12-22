import { useEffect, useState } from "react";
import { clinic } from "../constants/site.js";
// Open-now status in Asia/Dhaka, clinic open daily 10 AM – 10 PM.
export default function useOpenStatus() {
  const compute = () => {
    const parts = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Dhaka",
      hour: "numeric",
      minute: "numeric",
      hour12: false,
    }).formatToParts(new Date());
    const hour = Number(parts.find((p) => p.type === "hour").value) % 24;
    const minute = Number(parts.find((p) => p.type === "minute").value);
    const mins = hour * 60 + minute;
    return mins >= clinic.openHour * 60 && mins < clinic.closeHour * 60;
  };
  const [open, setOpen] = useState(compute);
  useEffect(() => {
    const id = setInterval(() => setOpen(compute()), 60000);
    return () => clearInterval(id);
  }, []);
  return open;
}
