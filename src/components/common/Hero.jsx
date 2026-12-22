import { Link } from 'react-router';
import { motion, useReducedMotion } from 'framer-motion';
import { clinic, heroImage, heroTrust, meta } from '../../constants/site.js';
import { Icon } from '../../assets/icons/icons.jsx';
import WhatsAppButton from '../buttons/WhatsAppButton.jsx';
export default function Hero() {
  const reduce = useReducedMotion();
  const anim = reduce ? {} : { initial: { opacity: 0, y: 26 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.65, ease: 'easeOut' } };
  return (
    <section className="relative overflow-hidden bg-brand-deep">
      <div className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-brand/50 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-gold/20 blur-3xl" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-14 lg:grid-cols-2 lg:px-8 lg:pb-24 lg:pt-20">
        <motion.div {...anim}>
          <span className="eyebrow"><span className="h-px w-8 bg-gold" />{clinic.area}, {clinic.city} · Cosmetic Dentistry</span>
          <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.12] text-cream sm:text-5xl lg:text-6xl">
            {clinic.tagline.split('confident')[0]}<em className="text-gold">confident smile</em>
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-cream/75">{clinic.description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <WhatsAppButton href={clinic.whatsappHref}>Book on WhatsApp</WhatsAppButton>
            <Link to="/services" className="btn-gold">Explore Services <Icon name="arrow" className="h-4 w-4" /></Link>
            <a href={clinic.phoneHref} className="inline-flex items-center gap-2 rounded-full border-2 border-cream/30 px-6 py-3 text-sm font-bold text-cream transition hover:border-gold hover:text-gold"><Icon name="phone" className="h-4 w-4" />{clinic.phoneDisplay}</a>
          </div>
          {meta.demoConcept && <p className="mt-6 inline-block max-w-[78%] rounded-2xl border border-gold/50 sm:max-w-none sm:rounded-full px-3.5 py-1.5 text-xs font-bold text-gold">Demo redesign concept — existing official website linked in footer</p>}
        </motion.div>
        <motion.div {...anim} transition={{ duration: 0.65, delay: 0.15, ease: 'easeOut' }} className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="absolute inset-4 rounded-t-[999px] rounded-b-[2rem] border-2 border-gold/50" aria-hidden="true" />
          <img src={heroImage} alt="Dental care at a modern clinic (demo photo)" className="relative aspect-[4/5] w-full rounded-t-[999px] rounded-b-[2rem] object-cover shadow-lift sm:aspect-[5/5]" />
          <div className="animate-floaty absolute -bottom-5 left-1/2 w-[92%] -translate-x-1/2 rounded-2xl bg-cream p-4 shadow-card sm:left-6 sm:w-auto sm:translate-x-0">
            <p className="flex items-center gap-2 text-sm font-extrabold text-brand-deep"><Icon name="calendar" className="h-5 w-5 text-brand" />Next step: one WhatsApp message</p>
            <p className="mt-1 text-xs text-slate-600">{clinic.hours[0].days} · {clinic.hours[0].time}</p>
          </div>
        </motion.div>
      </div>
      <div className="relative border-t border-cream/10 bg-brand-deep/60">
        <div className="mx-auto grid max-w-7xl gap-4 px-4 py-6 sm:grid-cols-3 lg:px-8">
          {heroTrust.map((t) => (
            <div key={t.value} className="flex items-center gap-3.5">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-t-full rounded-b-xl bg-cream/10 text-gold"><Icon name={t.icon} className="h-6 w-6" /></span>
              <span><span className="block font-bold text-cream">{t.value}</span><span className="block text-sm text-cream/65">{t.label}</span></span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
