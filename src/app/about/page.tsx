import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Story — GOODEE",
  description: "The GOODEE story. Real food, real people, real good.",
};

const values = [
  {
    symbol: "☺",
    title: "QUALITY",
    description:
      "We source from farmers and producers we know personally. Every ingredient has a story, and we know it.",
  },
  {
    symbol: "✦",
    title: "CRAFT",
    description:
      "No shortcuts. Our pastries are laminated by hand, our broths are slow-cooked, our bread is baked daily.",
  },
  {
    symbol: "◈",
    title: "COMMUNITY",
    description:
      "Our stores are third places — not just cafes. Pull up a stool, stay a while, talk to your neighbours.",
  },
];

const team = [
  {
    name: "MAYA CHEN",
    role: "Head Chef & Co-Founder",
    note: "Trained in Lyon, obsessed with fermentation.",
  },
  {
    name: "JAMES OKORO",
    role: "Head Baker & Co-Founder",
    note: "Croissant perfectionist. Still hasn't found the perfect kouign-amann — keeps trying.",
  },
  {
    name: "SOFIA LAURENT",
    role: "Head of Coffee",
    note: "Spent two years in Ethiopian highlands selecting our beans.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* ── PAGE HEADER ──────────────────────────────────────────── */}
      <section className="border-b-2 border-black">
        <div className="max-w-screen-xl mx-auto px-6 pt-14 pb-20">
          <p className="font-inter text-[10px] font-bold tracking-[0.4em] uppercase text-black/40 mb-3">
            Our Story
          </p>
          <h1 className="font-anton text-[clamp(4rem,13vw,10rem)] leading-[0.88] tracking-tighter">
            MADE WITH
            <br />
            PURPOSE ☺
          </h1>
        </div>
      </section>

      {/* ── ORIGIN STORY ─────────────────────────────────────────── */}
      <section className="border-b-2 border-black">
        <div className="max-w-screen-xl mx-auto px-6 grid md:grid-cols-2 gap-0 divide-y-2 md:divide-y-0 md:divide-x-2 divide-black">
          <div className="py-16 md:py-20 md:pr-16">
            <h2 className="font-anton text-4xl md:text-5xl tracking-tighter mb-8">
              IT STARTED OVER
              <br />
              A BAD COFFEE.
            </h2>
            <div className="space-y-5 font-inter text-sm md:text-base leading-relaxed text-black/70">
              <p>
                In 2018, Maya and James were working long shifts in fine-dining
                kitchens — skilled, exhausted, and increasingly suspicious of
                food that required a glossary to understand.
              </p>
              <p>
                After one too many disappointing neighbourhood breakfasts, they
                started making their own. A card table at a Sunday market. A
                bread loaf. Six croissants. Sold out by 9am.
              </p>
              <p>
                GOODEE opened its first store in Surry Hills in 2019 with a
                simple brief: make food that&apos;s genuinely delicious, made properly,
                every single day.
              </p>
              <p>
                Six years later, three locations, one obsessive team — the brief
                hasn&apos;t changed.
              </p>
            </div>
          </div>
          <div className="py-16 md:py-20 md:pl-16 flex flex-col justify-between">
            {/* Stats */}
            <div className="grid grid-cols-2 gap-0 border-2 border-black mb-10">
              {[
                { num: "2019", label: "Founded" },
                { num: "3", label: "Locations" },
                { num: "24", label: "Staff" },
                { num: "6+", label: "Farm partners" },
              ].map(({ num, label }) => (
                <div
                  key={label}
                  className="p-6 border-b-2 border-r-2 border-black last:border-r-0 [&:nth-child(2)]:border-r-0 [&:nth-child(3)]:border-b-0 [&:nth-child(4)]:border-b-0"
                >
                  <div className="font-anton text-4xl md:text-5xl tracking-tighter leading-none mb-1">
                    {num}
                  </div>
                  <div className="font-inter text-[10px] font-bold tracking-[0.25em] uppercase text-black/40">
                    {label}
                  </div>
                </div>
              ))}
            </div>
            <blockquote className="border-l-4 border-black pl-6">
              <p className="font-anton text-2xl md:text-3xl tracking-tight leading-tight mb-3">
                "WE'RE NOT TRYING TO REINVENT FOOD. JUST TRYING TO GET IT RIGHT."
              </p>
              <cite className="font-inter text-xs text-black/40 not-italic tracking-widest uppercase">
                — Maya Chen, Co-Founder
              </cite>
            </blockquote>
          </div>
        </div>
      </section>

      {/* ── VALUES ───────────────────────────────────────────────── */}
      <section className="border-b-2 border-black">
        <div className="max-w-screen-xl mx-auto px-6 py-16 md:py-24">
          <h2 className="font-anton text-4xl md:text-6xl tracking-tighter mb-12 md:mb-16">
            WHAT WE STAND FOR
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px border-2 border-black">
            {values.map(({ symbol, title, description }, i) => (
              <div
                key={title}
                className={`p-8 md:p-10 ${i === 1 ? "bg-black text-white" : "bg-white text-black"}`}
              >
                <div className="font-inter text-4xl mb-6" aria-hidden="true">
                  {symbol}
                </div>
                <h3 className="font-anton text-2xl md:text-3xl tracking-wider mb-4">
                  {title}
                </h3>
                <p
                  className={`font-inter text-sm leading-relaxed ${
                    i === 1 ? "text-white/70" : "text-black/60"
                  }`}
                >
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TEAM ─────────────────────────────────────────────────── */}
      <section className="border-b-2 border-black">
        <div className="max-w-screen-xl mx-auto px-6 py-16 md:py-24">
          <h2 className="font-anton text-4xl md:text-6xl tracking-tighter mb-12">
            THE PEOPLE
          </h2>
          <div className="flex flex-col divide-y-2 divide-black border-2 border-black">
            {team.map(({ name, role, note }) => (
              <div
                key={name}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-7 py-7"
              >
                <div>
                  <div className="font-anton text-2xl md:text-3xl tracking-tight">{name}</div>
                  <div className="font-inter text-xs font-bold tracking-[0.2em] uppercase text-black/40 mt-0.5">
                    {role}
                  </div>
                </div>
                <p className="font-inter text-sm text-black/60 max-w-xs sm:text-right leading-relaxed">
                  {note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── JOIN CTA ─────────────────────────────────────────────── */}
      <section className="py-16 md:py-20 px-6 text-center">
        <h2 className="font-anton text-4xl md:text-6xl tracking-tighter mb-4">
          COME SAY HI ☺
        </h2>
        <p className="font-inter text-sm text-black/60 mb-8 max-w-sm mx-auto">
          Three stores, open seven days. Grab a coffee, stay for lunch.
          You&apos;re always welcome at GOODEE.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/locations"
            className="inline-block bg-black text-white font-inter text-xs font-bold tracking-[0.25em] uppercase px-8 py-4 hover:bg-white hover:text-black border-2 border-black transition-colors duration-200"
          >
            Find a Location
          </Link>
          <Link
            href="/careers"
            className="inline-block bg-white text-black font-inter text-xs font-bold tracking-[0.25em] uppercase px-8 py-4 border-2 border-black hover:bg-black hover:text-white transition-colors duration-200"
          >
            Work With Us
          </Link>
        </div>
      </section>
    </>
  );
}
