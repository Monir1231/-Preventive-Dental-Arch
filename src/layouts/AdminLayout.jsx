import { Link, Outlet } from 'react-router';
import { clinic } from '../constants/site.js';
import { ToothIcon } from '../assets/icons/icons.jsx';
export default function AdminLayout() {
  return (
    <div className="min-h-screen bg-brand-soft">
      <header className="bg-brand-deep text-cream">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 lg:px-8">
          <p className="flex items-center gap-3 font-display text-lg font-bold"><span className="flex h-10 w-10 items-center justify-center rounded-t-full rounded-b-xl bg-cream/10 text-gold"><ToothIcon className="h-5 w-5" /></span>{clinic.fullName} — Admin (Demo)</p>
          <Link to="/" className="text-sm font-bold text-gold hover:underline">View Website</Link>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-10 lg:px-8"><Outlet /></main>
    </div>
  );
}
