import Link from "next/link";
import HeroCarousel from "@/components/HeroCarousel";
import CardCarousel from "@/components/CardCarousel";

// ── FEATURED ITEMS ─────────────────────────────────────────────────────────────
const featured = [
  {
    name: "The GOODEE Burger",
    tag: "House Favourite",
    price: "$24",
    description: "Wagyu beef, aged cheddar, pickles, special sauce, brioche.",
  },
  {
    name: "Croissant au Beurre",
    tag: "Baked This Morning",
    price: "$6",
    description: "All-butter laminated pastry, made in-house every morning.",
  },
  {
    name: "Cold Brew Coffee",
    tag: "Always On",
    price: "$8",
    description: "18-hour cold steep. Single origin. Smooth and never bitter.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* ── 1. HERO CAROUSEL ──────────────────────────────────────── */}
      <HeroCarousel />

      {/* ── 2. NAVIGATION CARD CAROUSEL ───────────────────────────── */}
      <div className="border-y-2 border-black">
        <CardCarousel />
      </div>

      {/* ── 3. FEATURED TODAY ─────────────────────────────────────── */}
      <section className="border-b-2 border-black py-16 md:py-24">
        <div className="max-w-screen-xl mx-auto px-6">
          <div className="flex items-baseline justify-between mb-10">
            <h2 className="font-anton text-4xl md:text-6xl tracking-tighter">
              WHAT'S GOOD TODAY
            </h2>
            <Link
              href="/menu"
              className="hidden sm:block font-inter text-xs font-bold tracking-[0.2em] uppercase underline underline-offset-4 decoration-2 hover:opacity-50 transition-opacity"
            >
              Full Menu →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-px border-2 border-black">
            {featured.map((item, i) => (
              <div
                key={item.name}
                className={`p-7 md:p-10 flex flex-col justify-between min-h-[260px] ${
                  i === 1 ? "bg-black text-white" : "bg-white text-black"
                } ${i < 2 ? "border-b-2 sm:border-b-0 sm:border-r-2 border-black" : ""}`}
              >
                <div>
                  <span className={`font-inter text-[9px] font-bold tracking-[0.3em] uppercase mb-3 block ${i === 1 ? "text-white/50" : "text-black/40"}`}>
                    {item.tag}
                  </span>
                  <h3 className="font-anton text-2xl md:text-3xl tracking-tight leading-tight mb-3">
                    {item.name}
                  </h3>
                  <p className={`font-inter text-sm leading-relaxed ${i === 1 ? "text-white/70" : "text-black/60"}`}>
                    {item.description}
                  </p>
                </div>
                <div className="flex items-center justify-between mt-6 pt-4 border-t border-current/20">
                  <span className="font-anton text-2xl">{item.price}</span>
                  <Link href="/order" className="font-inter text-[10px] font-bold tracking-[0.2em] uppercase underline underline-offset-4 hover:opacity-50 transition-opacity">
                    Order →
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 sm:hidden">
            <Link href="/menu" className="font-inter text-xs font-bold tracking-[0.2em] uppercase underline underline-offset-4 decoration-2 hover:opacity-50">
              Full Menu →
            </Link>
          </div>
        </div>
      </section>

      {/* ── 4. BRAND STATEMENT ────────────────────────────────────── */}
      <section className="bg-black text-white py-20 md:py-28 text-center px-6 border-b-2 border-black">
        <p className="font-inter text-[10px] font-bold tracking-[0.4em] uppercase text-white/40 mb-5">
          Our Philosophy
        </p>
        <h2 className="font-anton text-[clamp(2.5rem,7vw,6rem)] leading-[0.9] tracking-tighter max-w-4xl mx-auto">
          FEEL GOOD FOOD ☺
        </h2>
        <p className="font-inter text-sm md:text-base text-white/60 mt-6 max-w-md mx-auto leading-relaxed">
          Every dish made from scratch, every day. No shortcuts. No compromises.
          Just real food that makes you feel good.
        </p>
        <Link
          href="/about"
          className="inline-block mt-10 font-inter text-xs font-bold tracking-[0.25em] uppercase border-2 border-white px-8 py-4 hover:bg-white hover:text-black transition-colors duration-200"
        >
          Our Story →
        </Link>
      </section>

      {/* ── 5. LOCATIONS STRIP ────────────────────────────────────── */}
      <section className="py-14 px-6 border-b-2 border-black">
        <div className="max-w-screen-xl mx-auto flex flex-col md:flex-row gap-8 md:gap-0 md:items-center md:divide-x-2 md:divide-black">
          <div className="md:pr-12 md:w-1/2">
            <h2 className="font-anton text-4xl md:text-5xl tracking-tighter mb-3">
              3 LOCATIONS.<br />OPEN 7 DAYS.
            </h2>
            <p className="font-inter text-sm text-black/60 mb-6">
              Surry Hills · Bondi · Newtown
            </p>
            <Link
              href="/locations"
              className="inline-block bg-black text-white font-inter text-xs font-bold tracking-[0.25em] uppercase px-7 py-3.5 border-2 border-black hover:bg-white hover:text-black transition-colors duration-200"
            >
              Find a Store
            </Link>
          </div>
          <div className="md:pl-12 md:w-1/2 flex flex-col gap-3">
            {[
              { name: "Surry Hills", hours: "Mon–Sun  7am – 4pm" },
              { name: "Bondi",       hours: "Mon–Sun  7am – 3pm" },
              { name: "Newtown",     hours: "Mon–Fri  7am – 4pm" },
            ].map(({ name, hours }) => (
              <div key={name} className="flex justify-between items-center border-b border-black/10 pb-3 last:border-b-0">
                <span className="font-inter font-semibold text-sm">{name}</span>
                <span className="font-inter text-xs text-black/50">{hours}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. NEWSLETTER ─────────────────────────────────────────── */}
      <section className="py-14 px-6">
        <div className="max-w-screen-xl mx-auto text-center">
          <h2 className="font-anton text-3xl md:text-5xl tracking-tighter mb-2">
            JOIN THE GOODEE CLUB ☺
          </h2>
          <p className="font-inter text-sm text-black/50 mb-7">
            New menus, specials and events — straight to your inbox.
          </p>
          <form className="flex max-w-sm mx-auto border-2 border-black">
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 px-5 py-4 font-inter text-sm outline-none bg-white placeholder:text-black/30 border-r-2 border-black"
            />
            <button
              type="submit"
              className="bg-black text-white font-inter text-[10px] font-bold tracking-[0.2em] uppercase px-5 py-4 hover:bg-white hover:text-black transition-colors duration-200"
            >
              Join
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
