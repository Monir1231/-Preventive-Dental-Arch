import { useState } from 'react';
import { useSelector } from 'react-redux';
import { clinic, doctors, services, timeSlots } from '../../constants/site.js';
import { bookingMessage, whatsappLink } from '../../utils/whatsapp.js';
import { Icon, WhatsAppIcon } from '../../assets/icons/icons.jsx';

const today = () => new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Dhaka' });

export default function BookingForm() {
  const preset = useSelector((s) => s.appointment.selectedService);
  const [form, setForm] = useState({ name: '', phone: '', service: preset || '', doctor: doctors[0], date: '', time: '', message: '' });
  const [errors, setErrors] = useState({});
  const [sentLink, setSentLink] = useState('');
  const set = (k) => (e) => { setForm({ ...form, [k]: e.target.value }); setErrors({ ...errors, [k]: '' }); };

  const validate = () => {
    const e = {};
    if (form.name.trim().length < 3) e.name = 'Please enter the patient name.';
    if (!/^(\+?880|0)1[3-9]\d{8}$/.test(form.phone.replace(/[\s-]/g, ''))) e.phone = 'Enter a valid Bangladeshi mobile number (e.g. 01XXXXXXXXX).';
    if (!form.service) e.service = 'Please choose a service.';
    if (!form.doctor) e.doctor = 'Please choose a doctor.';
    if (!form.date) e.date = 'Please choose a date.';
    else if (form.date < today()) e.date = 'Date cannot be in the past.';
    else if (new Date(`${form.date}T00:00:00`).getDay() === 5) e.date = 'The clinic is closed on Fridays — please pick another day.';
    if (!form.time) e.time = 'Please choose a time.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    const link = whatsappLink(bookingMessage(form));
    setSentLink(link);
    window.open(link, '_blank', 'noreferrer');
  };

  const field = (label, key, control) => (
    <label className="block">
      <span className="mb-1.5 block text-sm font-bold text-brand-deep">{label}</span>
      {control}
      {errors[key] && <span className="mt-1.5 block text-sm font-semibold text-red-600" role="alert">{errors[key]}</span>}
    </label>
  );
  const cls = (key) => `input ${errors[key] ? 'input-error' : ''}`;

  return (
    <form onSubmit={submit} noValidate className="rounded-[2rem] border border-brand/10 bg-white p-6 shadow-card sm:p-8">
      <h2 className="font-display text-2xl font-semibold text-brand-deep">Book via WhatsApp</h2>
      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">Fill this in and we will open WhatsApp with your appointment request ready to send to {clinic.fullName} ({clinic.phoneDisplay}).</p>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {field('Patient Name *', 'name', <input className={cls('name')} value={form.name} onChange={set('name')} placeholder="Your full name" autoComplete="name" />)}
        {field('Phone / WhatsApp Number *', 'phone', <input className={cls('phone')} value={form.phone} onChange={set('phone')} placeholder="01XXXXXXXXX" inputMode="tel" autoComplete="tel" />)}
        {field('Service *', 'service', (
          <select className={cls('service')} value={form.service} onChange={set('service')}>
            <option value="">Select a service</option>
            {services.map((s) => <option key={s.id} value={s.name}>{s.name}</option>)}
            <option value="Not sure — need consultation">Not sure — need consultation</option>
          </select>))}
        {field('Preferred Doctor *', 'doctor', (
          <select className={cls('doctor')} value={form.doctor} onChange={set('doctor')}>
            {doctors.map((d) => <option key={d} value={d}>{d}</option>)}
          </select>))}
        {field('Preferred Date *', 'date', <input type="date" min={today()} className={cls('date')} value={form.date} onChange={set('date')} />)}
        {field('Preferred Time *', 'time', (
          <select className={cls('time')} value={form.time} onChange={set('time')}>
            <option value="">Select a time</option>
            {timeSlots.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>))}
      </div>
      <div className="mt-5">
        {field('Message (optional)', 'message', <textarea className={cls('message')} rows="3" value={form.message} onChange={set('message')} placeholder="Briefly describe your dental problem…" />)}
      </div>
      <p className="mt-4 flex gap-2 rounded-xl bg-brand-soft p-3.5 text-xs leading-relaxed text-slate-600">
        <Icon name="info" className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
        {clinic.hoursNote}
      </p>
      <button type="submit" className="btn-whatsapp mt-6 w-full !py-3.5 text-base"><WhatsAppIcon className="h-5 w-5" />Send Appointment on WhatsApp</button>
      {sentLink && (
        <p className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-sm font-semibold text-emerald-800">
          WhatsApp should have opened with your request. If it did not, <a className="underline" href={sentLink} target="_blank" rel="noreferrer">tap here to open it</a>.
        </p>
      )}
    </form>
  );
}
