import { Link } from 'react-router';
import { services } from '../../constants/site.js';
import ServiceCard from '../cards/ServiceCard.jsx';
import SectionHeading from './SectionHeading.jsx';
export default function Services({ limit = 6 }) {
  return (
    <section className="bg-brand-soft py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionHeading eyebrow="Our Services" title="Care for every" accent="smile" sub="From smile design and aligners to implants and everyday dentistry. No prices are published here — your plan and cost are explained after examination." />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.slice(0, limit).map((s, i) => <ServiceCard key={s.id} service={s} index={i} />)}
        </div>
        <div className="mt-10 text-center"><Link to="/services" className="btn-gold">View All Services</Link></div>
      </div>
    </section>
  );
}
