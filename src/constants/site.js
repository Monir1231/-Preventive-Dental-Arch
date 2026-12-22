// ============================================================
// Single source of truth: src/data/data.json
// Edit clinic info THERE — this file only derives links/images
// and re-exports. Components must not hardcode clinic facts.
// ============================================================
import data from '../data/data.json';
import heroDentist from '../assets/images/hero-dentist.jpg';
import clinicInterior from '../assets/images/clinic-interior.jpg';
import blog1 from '../assets/images/blog-1.jpg';
import blog2 from '../assets/images/blog-2.jpg';
import blog3 from '../assets/images/blog-3.jpg';
import galleryInterior1 from '../assets/images/gallery-interior-1.jpg';
import galleryTreatment from '../assets/images/gallery-treatment.jpg';
import galleryConsult from '../assets/images/gallery-consult.jpg';
import galleryXray from '../assets/images/gallery-xray.jpg';
import galleryInterior2 from '../assets/images/gallery-interior-2.jpg';
import galleryTools from '../assets/images/gallery-tools.jpg';
import galleryAligner from '../assets/images/gallery-aligner.jpg';
import galleryInterior3 from '../assets/images/gallery-interior-3.jpg';
// Photos: generic stock (bundled) — NOT the clinic or its doctors.

export const meta = data.meta;
const c = data.clinic;
const mapQuery = encodeURIComponent(`${c.fullName}, ${c.address}`);
export const clinic = {
  ...c,
  phoneDisplay: c.phones[0],
  phoneHref: `tel:${c.phones[0].replace(/[^+\d]/g, '')}`,
  whatsappHref: `https://wa.me/${c.whatsapp}?text=${encodeURIComponent(`Assalamu alaikum, ami ${c.fullName} e ekta appointment nite chai.`)}`,
  mapsHref: `https://www.google.com/maps/search/?api=1&query=${mapQuery}`,
  mapsEmbedHref: `https://www.google.com/maps?q=${mapQuery}&z=16&output=embed`,
  directionsHref: `https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`,
};
export const navLinks = data.navLinks;
export const heroTrust = data.heroTrust;
export const serviceCategories = data.serviceCategories;
export const services = data.services;
export const aboutPoints = data.aboutPoints;
export const doctorsList = data.doctors;
export const doctor = data.doctors[0];
export const doctors = data.doctorOptions;
export const whyChooseUs = data.whyChooseUs;
export const faqs = data.faqs;
export const testimonials = data.testimonials;
export const testimonialsNote = data.testimonialsNote;
export const galleryNote = data.galleryNote;
export const timeSlots = data.timeSlots;

const images = { heroDentist, clinicInterior, blog1, blog2, blog3, galleryInterior1, galleryTreatment, galleryConsult, galleryXray, galleryInterior2, galleryTools, galleryAligner, galleryInterior3 };
export const heroImage = heroDentist;
export const aboutImage = clinicInterior;
export const articles = data.articles.map((a) => ({ ...a, image: images[a.imageKey] }));
export const galleryImages = data.gallery.map((g) => ({ ...g, src: images[g.imageKey], note: data.galleryNote }));

export const whatsappLink = (text) => `https://wa.me/${c.whatsapp}?text=${encodeURIComponent(text)}`;
export default data;
