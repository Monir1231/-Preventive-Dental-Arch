import { clinic } from '../constants/site.js';
export const whatsappLink = (text) => `https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(text)}`;
export const serviceWhatsappLink = (service) => whatsappLink(`Assalamu alaikum ${clinic.fullName},\n\nI would like to book an appointment for ${service}. Please let me know the available time.`);
export const bookingMessage = ({ name, phone, service, doctor, date, time, message }) =>
  [`Assalamu alaikum ${clinic.fullName},`, '', 'I would like to book an appointment.', '',
   `Patient Name: ${name}`, `Phone: ${phone}`, `Service: ${service}`,
   `Preferred Doctor: ${doctor}`, `Preferred Date: ${date}`, `Preferred Time: ${time}`,
   message ? `Message: ${message}` : null].filter(Boolean).join('\n');
