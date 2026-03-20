import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Locations — GOODEE",
  description: "Find your nearest GOODEE store in Sydney.",
};

const locations = [
  {
    id: "surry-hills",
    suburb: "SURRY HILLS",
    address: "142 Crown Street, Surry Hills NSW 2010",
    hours: [
      { day: "Mon–Fri", time: "7:00am – 4:00pm" },
      { day: "Sat–Sun", time: "7:30am – 3:00pm" },
    ],
    phone: "(02) 9123 4567",
    email: "surryhills@goodee.co",
    note: "Our flagship. The original. Counter seating + large communal table.",
    features: ["Dine In", "Takeaway", "Catering"],
    mapUrl: "https://maps.google.com",
  },
  {
    id: "bondi",
    suburb: "BONDI",
    address: "88 Hall Street, Bondi Beach NSW 2026",
    hours: [
      { day: "Mon–Sun", time: "7:00am – 3:00pm" },
    ],
    phone: "(02) 9234 5678",
    email: "bondi@goodee.co",
    note: "Smaller, quieter. Perfect post-swim. Walk-ins only.",
    features: ["Takeaway", "Outdoor Seating"],
    mapUrl: "https://maps.google.com",
  },
  {
    id: "newtown",
    suburb: "NEWTOWN",
    address: "234 King Street, Newtown NSW 2042",
    hours: [
      { day: "Mon–Fri", time: "7:00am – 4:00pm" },
      { day: "Sat", time: "8:00am – 3:00pm" },
      { day: "Sun", time: "Closed" },
    ],
    phone: "(02) 9345 6789",
    email: "newtown@goodee.co",
    note: "Weekday locals hub. Excellent for a working lunch.",
    features: ["Dine In", "Takeaway", "WiFi"],
    mapUrl: "https://maps.google.com",
  },
];

export default function LocationsPage() {
  return (
    <>
      {/* ── PAGE HEADER ──────────────────────────────────────────── */}
      <section className="border-b-2 border-black">
        <div className="max-w-screen-xl mx-auto px-6 pt-14 pb-20">
          <p className="font-inter text-[10px] font-bold tracking-[0.4em] uppercase text-black/40 mb-3">
            Find Us
          </p>
          <h1 className="font-anton text-[clamp(4rem,13vw,10rem)] leading-[0.88] tracking-tighter">
            WE'RE
            <br />
            OPEN ☺
          </h1>
          <p className="font-inter text-sm md:text-base text-black/60 mt-8 max-w-md leading-relaxed">
            Three stores across Sydney. Walk in any day — we&apos;ll have
            something good waiting for you.
          </p>
        </div>
      </section>

      {/* ── LOCATION CARDS ────────────────────────────────────────── */}
      <div className="max-w-screen-xl mx-auto px-6">
        {locations.map(({ id, suburb, address, hours, phone, email, note, features, mapUrl }, i) => (
          <section
            key={id}
            id={id}
            className={`grid md:grid-cols-5 gap-0 border-b-2 border-black divide-y-2 md:divide-y-0 md:divide-x-2 divide-black py-0 ${
              i === 1 ? "bg-black text-white" : "bg-white text-black"
            }`}
          >
            {/* Store number + suburb */}
            <div className="md:col-span-2 p-8 md:p-12 flex flex-col justify-between">
              <div>
                <span
                  className={`font-inter text-[10px] font-bold tracking-[0.4em] uppercase ${
                    i === 1 ? "text-white/30" : "text-black/30"
                  }`}
                >
                  Store 0{i + 1}
                </span>
                <h2 className="font-anton text-4xl md:text-6xl tracking-tighter leading-none mt-2 mb-4">
                  {suburb}
                </h2>
                <p
                  className={`font-inter text-sm leading-relaxed ${
                    i === 1 ? "text-white/60" : "text-black/60"
                  }`}
                >
                  {note}
                </p>
              </div>
              {/* Features */}
              <div className="flex flex-wrap gap-2 mt-8">
                {features.map((f) => (
                  <span
                    key={f}
                    className={`font-inter text-[9px] font-bold tracking-[0.2em] uppercase px-3 py-1.5 border ${
                      i === 1 ? "border-white/30 text-white/60" : "border-black/20 text-black/50"
                    }`}
                  >
                    {f}
                  </span>
                ))}
              </div>
            </div>

            {/* Hours + Contact */}
            <div className="md:col-span-2 p-8 md:p-12">
              <div className="mb-8">
                <h3
                  className={`font-inter text-[10px] font-bold tracking-[0.3em] uppercase mb-4 ${
                    i === 1 ? "text-white/40" : "text-black/40"
                  }`}
                >
                  Opening Hours
                </h3>
                <div className="space-y-2">
                  {hours.map(({ day, time }) => (
                    <div key={day} className="flex justify-between items-baseline">
                      <span className="font-inter text-sm font-medium">{day}</span>
                      <span
                        className={`font-inter text-sm ${
                          i === 1 ? "text-white/70" : "text-black/60"
                        }`}
                      >
                        {time}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3
                  className={`font-inter text-[10px] font-bold tracking-[0.3em] uppercase mb-4 ${
                    i === 1 ? "text-white/40" : "text-black/40"
                  }`}
                >
                  Contact
                </h3>
                <div className="space-y-2">
                  <p className="font-inter text-sm">{address}</p>
                  <p className="font-inter text-sm">{phone}</p>
                  <a
                    href={`mailto:${email}`}
                    className={`font-inter text-sm underline underline-offset-4 decoration-1 hover:opacity-50 transition-opacity`}
                  >
                    {email}
                  </a>
                </div>
              </div>
            </div>

            {/* Map link */}
            <div className="md:col-span-1 p-8 md:p-12 flex items-end">
              <Link
                href={mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`font-inter text-[10px] font-bold tracking-[0.25em] uppercase flex items-center gap-2 hover:opacity-50 transition-opacity underline underline-offset-4 decoration-2`}
              >
                <span>Open in Maps</span>
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 12 12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M2 10L10 2M10 2H4M10 2v6" />
                </svg>
              </Link>
            </div>
          </section>
        ))}
      </div>

      {/* ── COMING SOON ───────────────────────────────────────────── */}
      <section className="border-t-2 border-black py-16 md:py-20 px-6">
        <div className="max-w-screen-xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <h2 className="font-anton text-3xl md:text-5xl tracking-tighter mb-2">
              MORE COMING SOON
            </h2>
            <p className="font-inter text-sm text-black/50">
              Fitzroy (Melbourne) — Opening Q3 2025. First in line? Sign up.
            </p>
          </div>
          <Link
            href="/newsletter"
            className="flex-shrink-0 bg-black text-white font-inter text-xs font-bold tracking-[0.25em] uppercase px-8 py-4 hover:bg-white hover:text-black border-2 border-black transition-colors duration-200"
          >
            Get Notified
          </Link>
        </div>
      </section>
    </>
  );
}
