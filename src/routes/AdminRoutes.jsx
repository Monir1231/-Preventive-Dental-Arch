import { Route } from 'react-router';
import AdminLayout from '../layouts/AdminLayout.jsx';
import { clinic, doctorsList, services } from '../constants/site.js';
function AdminDashboard() {
  const cards = [
    { title: 'Appointments', text: 'Requests currently arrive through WhatsApp. A full booking dashboard can be connected here.' },
    { title: `Doctors (${doctorsList.length})`, text: doctorsList.map((d) => d.name).join(', ') },
    { title: `Services (${services.length})`, text: 'Edit services in src/data/data.json — the site updates automatically.' },
  ];
  return (
    <section className="rounded-[2rem] bg-white p-8 shadow-card">
      <h1 className="font-display text-3xl font-semibold text-brand-deep">Admin Dashboard (Demo Shell)</h1>
      <p className="mt-3 max-w-2xl leading-relaxed text-slate-600">Placeholder for a future clinic admin panel for {clinic.fullName}. No auth backend is connected and there is no real patient data here.</p>
      <div className="mt-7 grid gap-4 sm:grid-cols-3">
        {cards.map((c) => (
          <div key={c.title} className="rounded-3xl bg-brand-soft p-5">
            <p className="font-display text-lg font-semibold text-brand-deep">{c.title}</p>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{c.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
export const adminRoutes = (
  <Route path="/admin" element={<AdminLayout />}>
    <Route index element={<AdminDashboard />} />
  </Route>
);
export default adminRoutes;
