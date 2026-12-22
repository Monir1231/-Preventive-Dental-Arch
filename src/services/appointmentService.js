import { bookingMessage, whatsappLink } from '../utils/whatsapp.js';
// Appointments are delivered via WhatsApp (no backend yet).
export const buildAppointmentLink = (form) => whatsappLink(bookingMessage(form));
export const submitAppointment = async (form) => ({ ok: true, link: buildAppointmentLink(form) });
