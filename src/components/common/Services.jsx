import { services } from '../../constants/site.js';
import SectionHeading from './SectionHeading.jsx';
import ServiceCard from '../cards/ServiceCard.jsx';
export default function Services() {
  return (
    <section id="services" className="py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading eyebrow="Our Services" title="Dental Care Services" sub="From routine check-ups to tooth pain relief — tap Learn More to book that service on WhatsApp." />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {services.map((s) => <ServiceCard key={s.name} service={s} />)}
        </div>
        <p className="mt-6 text-center text-[12px] font-semibold text-slate-400">Demo service list — final services to be confirmed with the clinic.</p>
      </div>
    </section>
  );
}
