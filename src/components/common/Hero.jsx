import useOpenStatus from "../../hooks/useOpenStatus.js";
import { heroImage, heroTrust, clinic } from "../../constants/site.js";
import {
  ArrowRight,
  PhoneIcon,
  ClockIcon,
  PinIcon,
  WhatsAppIcon,
  BigTooth,
  CheckIcon,
  PlayIcon,
} from "../../assets/icons/icons.jsx";

const trustIcons = {
  clock: <ClockIcon size={26} />,
  pin: <PinIcon size={26} />,
  whatsapp: <WhatsAppIcon size={25} />,
};

export default function Hero() {
  const open = useOpenStatus();
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-brand-light via-brand-soft to-white"
    >
      <div className="pointer-events-none absolute -right-32 -top-32 h-120 w-120 rounded-full bg-brand/15 blur-3xl" />
      <div className="pointer-events-none absolute -left-40 top-64 h-80 w-80 rounded-full bg-sky-200/50 blur-3xl" />
      <svg
        className="pointer-events-none absolute bottom-0 right-0 w-full text-brand/10"
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          fill="currentColor"
          d="M0,160 C360,60 720,240 1080,140 C1260,90 1380,120 1440,100 L1440,220 L0,220 Z"
        />
      </svg>

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 pb-16 pt-10 sm:px-6 lg:grid-cols-2 lg:pb-24 lg:pt-16">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-[13px] font-bold text-brand shadow-card">
            <span className="grid h-5 w-5 place-items-center rounded-full bg-emerald-500 text-white">
              <CheckIcon size={11} />
            </span>
            {clinic.tagline}
          </span>
          <h1 className="mt-5 text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl xl:text-[54px]">
            Your Trusted
            <br />
            <span className="text-brand">Dental Care</span> in Khilgaon
          </h1>
          <p className="mt-4 font-bn text-lg font-semibold text-brand-deep/80">
            হাসুন আত্মবিশ্বাসের সাথে — খিলগাঁওয়ে যত্নশীল দাঁতের চিকিৎসা,
            প্রতিদিন সকাল ১০টা থেকে রাত ১০টা।
          </p>
          <p className="mt-3 max-w-md text-[16px] leading-relaxed text-slate-600">
            {clinic.description} Preventive Dental Arch with Dr. Mimuna Ahmed
            Mishu, Oral and Dental Surgeon — book your serial on WhatsApp in one
            message.
          </p>

          <div className="mt-5">
            <span
              className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[13px] font-extrabold shadow-card ${open ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-600"}`}
            >
              <span
                className={`h-2.5 w-2.5 rounded-full ${open ? "bg-emerald-500 animate-pulse" : "bg-red-500"}`}
              />
              {open
                ? "Open Now · Closes 10:00 PM"
                : "Closed Now · Opens 10:00 AM"}
            </span>
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={clinic.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="hero-whatsapp"
              className="btn-whatsapp !px-7 !py-3.5 !text-[15px]"
            >
              <WhatsAppIcon size={19} /> Book Appointment via WhatsApp{" "}
              <ArrowRight size={16} />
            </a>
            <a
              href={clinic.phoneHref}
              className="btn-outline !px-7 !py-3.5 !text-[15px]"
            >
              <span className="grid h-7 w-7 place-items-center rounded-full bg-brand text-white">
                <PhoneIcon size={14} />
              </span>
              Call {clinic.phoneDisplay}
            </a>
            <button
              type="button"
              onClick={() =>
                document
                  .getElementById("videos")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="btn-outline !px-7 !py-3.5 !text-[15px]"
            >
              <span className="grid h-7 w-7 place-items-center rounded-full bg-brand text-white">
                <PlayIcon size={12} />
              </span>
              Watch Video
            </button>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-9 gap-y-4">
            {heroTrust.map((s) => (
              <div key={s.value} className="flex items-center gap-3">
                <span className="text-brand">{trustIcons[s.icon]}</span>
                <span className="leading-tight">
                  <span className="block text-[15px] font-extrabold">
                    {s.value}
                  </span>
                  <span className="block text-[13px] font-medium text-slate-500">
                    {s.label}
                  </span>
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[560px]">
          <div className="absolute inset-x-8 bottom-0 top-10 rounded-t-[999px] bg-gradient-to-b from-brand/25 to-brand/5" />
          <img
            src={heroImage}
            alt="Dental care at Preventive Dental Arch, Khilgaon (generic demo photo)"
            className="relative mx-auto aspect-[4/4.4] w-full max-w-[440px] rounded-t-[999px] object-cover object-top shadow-lift sm:aspect-[4/3.8]"
          />
          <p className="font-script absolute -right-1 top-2 rotate-[-4deg] text-center text-3xl leading-tight text-brand-deep sm:right-2 sm:text-4xl">
            A Healthier
            <br />
            Smile
            <br />A Happier You
          </p>
          <BigTooth className="animate-floaty absolute -bottom-2 right-0 w-28 drop-shadow-xl sm:w-36" />
          <div className="absolute -left-2 bottom-10 rounded-2xl bg-white/95 px-4 py-3 shadow-card backdrop-blur sm:left-2">
            <p className="text-[12px] font-bold uppercase tracking-wide text-brand">
              Open Every Day
            </p>
            <p className="text-sm font-extrabold">10:00 AM – 10:00 PM</p>
          </div>
        </div>
      </div>
    </section>
  );
}
