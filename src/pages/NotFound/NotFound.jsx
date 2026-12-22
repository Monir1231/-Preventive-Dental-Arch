import { Link } from 'react-router';
import { ToothIcon } from '../../assets/icons/icons.jsx';
import usePageTitle from '../../hooks/usePageTitle.js';
export default function NotFound() {
  usePageTitle('Page Not Found');
  return (
    <section className="mx-auto max-w-3xl px-4 py-24 text-center">
      <span className="mx-auto flex h-24 w-24 items-center justify-center rounded-t-full rounded-b-3xl bg-brand-light text-brand"><ToothIcon className="h-12 w-12" /></span>
      <h1 className="mt-7 font-display text-5xl font-semibold text-brand-deep">404 — this tooth is <em className="text-gold-dark">missing</em></h1>
      <p className="mx-auto mt-4 max-w-md leading-relaxed text-slate-600">The page you are looking for could not be found. Head back home or book an appointment instead.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link to="/" className="btn-primary">Back to Home</Link>
        <Link to="/appointment" className="btn-gold">Book Appointment</Link>
      </div>
    </section>
  );
}
