

import heroDentist from '../assets/images/hero-dentist.png';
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
import doctorImage from '../assets/images/doctor-img.jpg'
// Photos: generic Unsplash stock (bundled in src/assets/images/) —
// NOT photos of Dr. Mishu or the actual clinic interior.

const PHONE_INTL = '8801881520006';
const ADDRESS = 'Khilgaon Paka Masjid Market Complex, Level-2, Shop 173, Khilgaon, Dhaka 1219';

export const clinic = {
  name: 'Preventive',
  nameAccent: 'Dental Arch',
  suffix: 'Khilgaon, Dhaka',
  // Tagline from the clinic wall/logo on their Facebook page.
  tagline: 'Preventing Problems, Preserving Smiles',
  // Description from their Facebook page.
  description: 'We care about your smile, from root to crown. Your dental health is our top priority.',
  facebookVideos: 'https://www.facebook.com/Drmimunamishu/videos',
  phoneDisplay: '+880 1881-520006',
  phoneHref: `tel:+${PHONE_INTL}`,
  whatsapp: PHONE_INTL,
  whatsappHref: `https://wa.me/${PHONE_INTL}?text=${encodeURIComponent('Assalamu alaikum, ami Preventive Dental Arch e ekta serial nite chai.')}`,
  email: 'drmishu9@gmail.com',
  address: ADDRESS,
  addressShort: 'Khilgaon Paka Masjid Market Complex, Dhaka 1219',
  mapsHref: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Preventive Dental Arch, ${ADDRESS}`)}`,
  // Embedded map pin + directions use the clinic's exact address above.
  mapsEmbedHref: `https://www.google.com/maps?q=${encodeURIComponent(`Preventive Dental Arch, ${ADDRESS}`)}&z=16&output=embed`,
  directionsHref: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`Preventive Dental Arch, ${ADDRESS}`)}`,
  facebook: 'https://www.facebook.com/Drmimunamishu',
  hours: [{ days: 'Every Day (Sat – Fri)', time: '10:00 AM – 10:00 PM' }],
  openHour: 10,
  closeHour: 22,
};

export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Doctors', href: '/doctors' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

export const heroImage = heroDentist;
export const aboutImage = clinicInterior;

export const heroTrust = [
  { icon: 'clock', value: 'Open Every Day', label: '10:00 AM – 10:00 PM' },
  { icon: 'pin', value: 'Khilgaon, Dhaka', label: 'Paka Masjid Market Complex' },
  { icon: 'whatsapp', value: 'WhatsApp Booking', label: 'Serial in one message' },
];

export const services = [
  { icon: 'checkup', name: 'Dental Check-up', desc: 'Full mouth check-up and honest treatment advice' },
  { icon: 'cleaning', name: 'Cleaning & Polishing', desc: 'Remove plaque and stains for a fresh, healthy smile' },
  { icon: 'filling', name: 'Tooth-Coloured Filling', desc: 'Natural-looking filling for cavities and chipped teeth' },
  { icon: 'rootCanal', name: 'Root Canal Treatment', desc: 'Save your natural tooth and stop deep tooth pain' },
  { icon: 'pain', name: 'Tooth Pain Relief', desc: 'Urgent care when tooth pain will not let you wait' },
  { icon: 'consult', name: 'Not Sure? Consult First', desc: 'Describe your problem — we will guide the next step' },
];

export const aboutPoints = [
  'Open every day, 10 AM – 10 PM',
  'Easy WhatsApp serial booking',
  'Convenient Khilgaon location',
  'Prevention-first dental care',
];

export const doctor = {
  id: 'mimuna-ahmed-mishu',
  name: 'Dr. Mimuna Ahmed Mishu',
  image:doctorImage,
  role: 'Oral and Dental Surgeon',
  initials: 'MM',
  note: 'Lead doctor at Preventive Dental Arch, Khilgaon. Message on WhatsApp or Facebook to book your serial with Dr. Mishu.',
  // From Dr. Mishu's Facebook post, 10 Jul 2026.
  quote: 'Every smile begins with care. Committed to providing gentle, ethical, and quality dental care.',
  facebook: 'https://www.facebook.com/Drmimunamishu',
};

export const whyChooseUs = [
  { icon: 'clock', title: 'Open 12 Hours Daily', desc: 'Every day 10:00 AM – 10:00 PM, so treatment fits your schedule — even after office.' },
  { icon: 'whatsapp', title: 'Serial on WhatsApp', desc: 'No waiting on hold. Send one WhatsApp message and your serial request is done.' },
  { icon: 'pin', title: 'Easy to Reach', desc: 'Inside Khilgaon Paka Masjid Market Complex, Level-2 — easy for Khilgaon, Rampura & Banasree patients.' },
  { icon: 'shield', title: 'Prevention First', desc: 'Regular check-up and cleaning catch small problems early, before they become costly.' },
];

export const faqs = [
  {
    q: 'Serial kivabe nibo? (How do I book a serial?)',
    a: 'WhatsApp e message pathan +880 1881-520006 number e, ba ei page er booking form fill korun — form ta apnar details shoho clinic er WhatsApp khule dibe. Call koreo serial nite paren.',
  },
  {
    q: 'Clinic kokhon khola thake? (Opening hours)',
    a: 'Preventive Dental Arch protidin khola — sokal 10:00 AM theke raat 10:00 PM porjonto, soptaher 7 din e.',
  },
  {
    q: 'Clinic ta kothay? (Where is the clinic?)',
    a: 'Khilgaon Paka Masjid Market Complex, Level-2, Shop 173, Khilgaon, Dhaka 1219. Page er "Get Directions" button e click korle Google Maps e location dekhte parben.',
  },
  {
    q: 'Walk-in patient ki neya hoy? (Can I walk in?)',
    a: 'Hya, clinic khola thakle sorasori esheo dekhate paren. Tobe serial age theke WhatsApp e niye ele opekkha kom hobe.',
  },
  {
    q: 'Daat betha hole ki korbo? (I have tooth pain — what should I do?)',
    a: 'Betha niye opekkha korben na — WhatsApp ba call e janiye din, clinic khola thakle ekdin ei dekha korar chesta korun. Bethar osudh kheye chapa dile problem barte pare.',
  },
];

export const articles = [
  {
    id: "1",
    title: '5 Daily Habits for Healthy Teeth',
    slug: '5-daily-habits-for-healthy-teeth',
    tag: 'Dental Tips',
    image: blog1,
    body: 'Brush twice a day with fluoride toothpaste, floss daily, limit sugary drinks, drink plenty of water, and visit your dentist every six months. Small daily habits prevent most dental problems before they start.',
  },
  {
    id: "2",
    title: 'How to Prevent Tooth Decay',
    slug: 'how-to-prevent-tooth-decay',
    tag: 'Dental Tips',
    image: blog2,
    body: 'Tooth decay starts when plaque bacteria turn sugar into acid. Reduce frequent snacking, brush after meals, use fluoride toothpaste, and get regular check-ups so early decay can be treated with a small filling instead of a root canal.',
  },
  {
    id: "3",
    title: 'Dental Care for Children',
    slug: 'dental-care-for-children',
    tag: 'Dental Tips',
    image: blog3,
    body: 'Start brushing as soon as the first tooth appears, use a pea-sized amount of fluoride toothpaste for young children, avoid putting babies to sleep with a milk bottle, and bring your child for a friendly first dental visit by age one.',
  },
  {
    id: "4",
    title: 'Ramadan Oral Care Tips',
    slug: 'ramadan-oral-care-tips',
    tag: 'From Our Facebook',
    image: blog1,
    body: 'During Ramadan, brush after sehri and after iftar, clean your tongue, drink enough water between iftar and sehri, and go easy on very sugary iftar items. If tooth pain starts, do not wait for Eid — message us on WhatsApp. More tips on our Facebook page.',
  },
];

// Gallery: generic stock demo photos (Unsplash, bundled) —
// NOT the clinic's own photos. Replace with real clinic photos
// before launch. Real photos are on their Facebook page (below).
const DEMO_PHOTO = 'Demo photo — replace with clinic’s own photo';
export const galleryImages = [
  { src: galleryInterior1, caption: 'Modern dental clinic interior', note: DEMO_PHOTO },
  { src: galleryTreatment, caption: 'Gentle dental treatment', note: DEMO_PHOTO },
  { src: galleryConsult, caption: 'Consultation & treatment planning', note: DEMO_PHOTO },
  { src: galleryXray, caption: 'Reviewing dental X-rays together', note: DEMO_PHOTO },
  { src: galleryInterior2, caption: 'Clean, bright treatment room', note: DEMO_PHOTO },
  { src: galleryTools, caption: 'Sterile instruments, careful hands', note: DEMO_PHOTO },
  { src: galleryAligner, caption: 'Smile with confidence', note: DEMO_PHOTO },
  { src: galleryInterior3, caption: 'Comfortable clinic space', note: DEMO_PHOTO },
  { src: heroDentist, caption: 'Your dental care team', note: DEMO_PHOTO },
];

// Real posts on the clinic's Facebook page (facebook.com/Drmimunamishu).
export const facebookPosts = [
  {
    title: 'Meet Dr. Mimuna Ahmed Mishu',
    desc: 'Doctor portrait post from the clinic’s Facebook page.',
    href: 'https://www.facebook.com/Drmimunamishu/posts/pfbid0dd8oyBR51yP6WMUMaMb7s2ocCUj2TqHWaGU1PPaJU3qW4wDE6HptadHPdGcr6Y17l',
  },
  {
    title: 'Open Every Day, 10 AM – 10 PM',
    desc: 'Opening-hours post from the clinic’s Facebook page.',
    href: 'https://www.facebook.com/Drmimunamishu/posts/pfbid0hE8KEry3iP88ytqnqcys9qanHVYa5FvMcS1HpAFPSbspxaWnuGLchTQVbUun81xZl',
  },
  {
    title: 'Say Goodbye to Tooth Pain',
    desc: 'Tooth-pain campaign post (7 Sep 2026) on Facebook.',
    href: 'https://www.facebook.com/Drmimunamishu/posts/pfbid0xbKUeZXxvvFdktKVuYNKKn5GUFBHHPV3HyjXS251uZti4ppE3g3A72CJBZqoCLEVl',
  },
  {
    title: 'Our Clinic Sign & Logo',
    desc: '“Preventing Problems, Preserving Smiles” — clinic sign on Facebook.',
    href: 'https://www.facebook.com/Drmimunamishu/posts/pfbid0Bo6oURMcQmaLKzhf7jbLTcFGKG9VhL4bTZt7tUhj1fgEb4BPfRS14rCH9PijWcjsl',
  },
];

// Only the clinic's real lead doctor + a no-preference option.
export const doctors = ['Dr. Mimuna Ahmed Mishu', 'No Preference'];

// Build a WhatsApp Click-to-Chat link with a prefilled message.
export const whatsappLink = (text) =>
  `https://wa.me/${PHONE_INTL}?text=${encodeURIComponent(text)}`;

export const timeSlots = [
  '10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM',
  '4:00 PM', '5:00 PM', '6:00 PM', '7:00 PM', '8:00 PM', '9:00 PM',
];
