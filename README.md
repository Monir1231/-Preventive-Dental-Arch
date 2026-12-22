# Preventive Dental Arch — React Website (Demo Concept)

Khilgaon er **Preventive Dental Arch** er jonno sales demo website —
**React + Tailwind CSS v4 (Vite plugin) + JavaScript** diye banano,
SmileCare reference design style e (blue #0875E1, navy #082653,
light blue #EAF5FF).

Real clinic info use kora hoyeche (verified 21 Dec 2026):
Dr. Mimuna Ahmed Mishu (Oral and Dental Surgeon), phone/WhatsApp
+880 1881-520006, email drmishu9@gmail.com, Khilgaon Paka Masjid Market
Complex, Level-2, Shop 173, Dhaka 1219, protidin 10 AM – 10 PM.
Facebook page theke tagline "Preventing Problems, Preserving Smiles",
doctor quote, "Say Goodbye to Tooth Pain" campaign neya hoyeche.

## Ja ja ache
- Routed pages: Home, About, Services, Doctors + Doctor Details
  (`/doctors/mimuna-ahmed-mishu`), Appointment, Blog + Blog Details
  (`/blog/:slug`), Contact, Testimonials (fake review nai — Why
  Choose Us + FAQ), NotFound 404, `/admin` demo dashboard shell
- Home: hero (open-now pill), 6 service card, pain banner, about,
  booking form, doctor, gallery lightbox, Facebook videos, FAQ,
  dental tips, Google Map + Get Directions
- Booking form: Patient Name, Phone, Service, Preferred Doctor,
  Date, Time, Message — validation shoho, submit korle
  wa.me/8801881520006 khule professional prefilled message niye
- WhatsApp primary: floating button, hero/service/doctor/appointment
  button, top bar/footer e WhatsApp icon
- Redux: selected service (service card → form pre-select), mobile
  menu, gallery lightbox state

## Technology / versions (all latest, Dec 2026)
- React 19.3.1 + React DOM 19.3.1
- react-router 8.5.5 (`react-router-dom` lagbe na)
- Redux Toolkit 2.16.0 + react-redux 9.3.2
- Vite 8.4.5 + @vitejs/plugin-react 6.3.1
- Tailwind CSS 4.3.5 + @tailwindcss/vite 4.3.5 — Vite plugin diye;
  `tailwind.config.js`/PostCSS/Autoprefixer lagbe na, theme
  `src/index.css` er `@theme` block e (brand color/font/shadow)

## Requirements
- Node.js **22.22+** — nodejs.org theke latest LTS install korun

## Chalate (localhost)
```bash
cd client
npm install
npm run dev
```
Browser: http://localhost:5173

## Build
```bash
npm run build
npm run preview
```

## Project structure
```
client/
├── public/            # images/ + icons/ (tooth.svg)
├── src/
│   ├── assets/        # images/ (bundled photo) + icons/ (SVG component)
│   ├── components/    # common/ layout/ navbar/ footer/ buttons/ forms/ cards/
│   ├── pages/         # Home About Services Doctors(+DoctorDetails)
│   │                  # Appointment Blog(+BlogDetails) Contact
│   │                  # Testimonials NotFound
│   ├── routes/        # AppRoutes.jsx + AdminRoutes.jsx
│   ├── layouts/       # MainLayout.jsx + AdminLayout.jsx
│   ├── hooks/         # useOpenStatus, useScrollToTop
│   ├── services/      # api.js, authService.js (future stub),
│   │                  # appointmentService.js (WhatsApp message +
│   │                  # validation), doctorService, serviceService
│   ├── redux/         # store.js + slices/ (appointment, ui)
│   ├── utils/         # whatsapp.js, format.js
│   ├── constants/     # site.js — clinic info ekhane edit korun
│   ├── context/       # AppContext.jsx (clinic info)
│   ├── App.jsx  main.jsx  index.css (Tailwind v4 @theme)
└── package.json
```

## Routing note (HashRouter)
Static demo + single-file live link er jonno **HashRouter** use kora
hoyeche — URL hobe `/#/services`, `/#/doctors/mimuna-ahmed-mishu`.
Ete localhost, Vercel ar live link sob jaygay deep link kaj kore.
Vercel e clean URL (`/services`) chaile `src/main.jsx` e HashRouter
er bodle BrowserRouter bosan ar SPA rewrite (`/(.*)` → `/index.html`)
add korun.

## Vercel e deploy
GitHub e push kore Vercel e import korun — Root Directory `client`
select korun, Vite auto-detect hobe (Build `npm run build`,
Output `dist`).

## Edit kothay korben
- Clinic info, services, doctor, FAQ, tips: `src/constants/site.js`
- Design/color/font: `src/index.css` er `@theme`
- Photo: `src/assets/images/` (generic stock — asol photo pele replace)

## Launch er age confirm korun
- Opening hours: Facebook e 10 AM–10 PM, ekta directory te
  10:30–9:30 — clinic theke confirm korun
- Service list, Dr. Mishu er photo/qualification, gallery r asol
  photo, "Demo Concept" badge sorano
- `/admin` demo shell — auth backend connected na, real admin er
  age backend + secure login lagbe
