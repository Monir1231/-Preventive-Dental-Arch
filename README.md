# Cosmodent Dental Care — Website (Demo Redesign Concept)

Premium cosmetic-dentistry website demo for **Cosmodent Dental Care, Dhanmondi, Dhaka**.
The clinic already has an official website (http://cosmodentdental.com/) — this is a
redesign concept with WhatsApp appointment booking. Demo content is labelled;
confirm all details with the clinic before launch.

## Run locally
```bash
cd client
npm install
npm run dev        # http://localhost:5173
npm run build      # production build into dist/
npm run preview
```
Requires Node >= 22.22.

## Deploy
- **Vercel:** import the repo, set Root Directory to `client`, framework Vite.
  HashRouter is used, so no rewrites are needed (routes look like `/#/services`).
- Any static host works: upload the `dist/` folder after `npm run build`.

## Editing content — ONE file
All clinic info lives in **`src/data/data.json`** (single source of truth):
clinic name, address, phones, WhatsApp, hours, services, doctor, FAQs,
articles, gallery captions, testimonials (currently empty — no fake reviews).
`src/constants/site.js` only derives links (tel:, wa.me, Google Maps) and
attaches bundled images. Components contain no hardcoded clinic facts.

Missing/unverified data is `null` in data.json (email, rating) and the UI
hides those gracefully. Known conflicts (floor 3rd/4th, phone variants,
hours) are listed under `meta.conflicts` — resolve with the clinic.

## Stack
React 19.3.1 · react-router 8.5.5 (HashRouter) · Redux Toolkit · Tailwind CSS v4
(Vite plugin) · lucide-react icons · framer-motion (reduced-motion respected).
Pages: Home, About, Services (filter), Doctors + Doctor Details, Appointment
(WhatsApp booking form with validation), Blog + Details, Contact (Google Map
embed + Get Directions), Why Choose/FAQ, 404, Admin demo shell (`/#/admin`).

Photos in `src/assets/images/` are generic stock for the demo — replace with
the clinic's own photos before launch.
