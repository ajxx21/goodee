import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Menu — GOODEE",
  description: "The GOODEE menu. Breakfast, lunch, pastries, and drinks — made fresh daily.",
};

type MenuItem = {
  name: string;
  description: string;
  price: string;
  tag?: string;
};

type Category = {
  id: string;
  label: string;
  items: MenuItem[];
};

const menu: Category[] = [
  {
    id: "breakfast",
    label: "Breakfast",
    items: [
      {
        name: "The Classic Avo Toast",
        description: "Smashed avocado, pickled radish, dukkah, chilli flakes, sourdough.",
        price: "$18",
        tag: "All Day",
      },
      {
        name: "Shakshuka",
        description: "Baked eggs in spiced tomato & harissa, crumbled feta, toasted sourdough.",
        price: "$22",
        tag: "Weekend Fave",
      },
      {
        name: "Granola Bowl",
        description: "House granola, coconut yoghurt, seasonal fruit, raw honey, toasted seeds.",
        price: "$16",
      },
      {
        name: "Smoked Salmon Bagel",
        description: "House-cured salmon, whipped cream cheese, cucumber, capers, dill.",
        price: "$20",
        tag: "New",
      },
    ],
  },
  {
    id: "lunch",
    label: "Lunch",
    items: [
      {
        name: "The GOODEE Burger",
        description: "Wagyu beef patty, aged cheddar, bread & butter pickles, special sauce, brioche.",
        price: "$24",
        tag: "House Fave",
      },
      {
        name: "Vietnamese Noodle Bowl",
        description: "Rice noodles, lemongrass chicken, fresh herbs, bean sprouts, nuoc cham.",
        price: "$22",
      },
      {
        name: "Roast Pumpkin Salad",
        description: "Whipped feta, dukkah, pomegranate, rocket, lemon tahini, sourdough crisp.",
        price: "$20",
      },
      {
        name: "Cheese & Charcuterie",
        description: "Rotating selection of three cheeses, cured meats, house pickles, sourdough crisps.",
        price: "$28",
        tag: "Share",
      },
    ],
  },
  {
    id: "pastries",
    label: "Pastries",
    items: [
      {
        name: "Croissant au Beurre",
        description: "All-butter laminated pastry, made in-house every morning. Ask about today's filled options.",
        price: "$6",
        tag: "Baked Daily",
      },
      {
        name: "Kouign-Amann",
        description: "Caramelised, crisp, impossibly flaky. A GOODEE signature.",
        price: "$7",
        tag: "Limited",
      },
      {
        name: "Almond Croissant",
        description: "Double-baked, almond cream, toasted flaked almonds, icing sugar.",
        price: "$8",
      },
      {
        name: "Pain au Chocolat",
        description: "Valrhona dark chocolate 70%, all-butter pastry.",
        price: "$7",
      },
      {
        name: "Seasonal Tart",
        description: "Changes daily based on what's at market. Ask the team.",
        price: "$9",
        tag: "Ask Us",
      },
    ],
  },
  {
    id: "drinks",
    label: "Drinks",
    items: [
      {
        name: "Cold Brew Coffee",
        description: "Single origin, 18-hour cold steep, served over ice. Smooth and bold.",
        price: "$8",
        tag: "Always On",
      },
      {
        name: "House Espresso",
        description: "Rotating single origin roast. Flat white, latte, or long black.",
        price: "$4–$6",
      },
      {
        name: "Ceremonial Matcha Latte",
        description: "Grade A ceremonial matcha, oat milk, house honey syrup.",
        price: "$7",
      },
      {
        name: "Seasonal Smoothie",
        description: "Made fresh from today's market haul. Ask the team for today's blend.",
        price: "$12",
        tag: "Changes Daily",
      },
      {
        name: "Sparkling Lemonade",
        description: "House-pressed, locally grown lemons, elderflower, sparkling water.",
        price: "$7",
      },
    ],
  },
];

export default function MenuPage() {
  return (
    <>
      {/* ── PAGE HEADER ──────────────────────────────────────────── */}
      <section className="border-b-2 border-black">
        <div className="max-w-screen-xl mx-auto px-6 pt-14 pb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="font-inter text-[10px] font-bold tracking-[0.4em] uppercase text-black/40 mb-3">
              The Menu
            </p>
            <h1 className="font-anton text-[clamp(3.5rem,10vw,8rem)] leading-[0.88] tracking-tighter">
              WHAT'S
              <br />
              COOKING ☺
            </h1>
          </div>
          <p className="font-inter text-sm text-black/60 max-w-xs leading-relaxed md:text-right md:pb-2">
            Everything made from scratch, every single day. Menu changes with
            the season and what looks good at market.
          </p>
        </div>

        {/* Category anchor nav */}
        <div className="max-w-screen-xl mx-auto px-6">
          <nav className="flex gap-0 border-t-2 border-black overflow-x-auto scrollbar-hide">
            {menu.map(({ id, label }) => (
              <a
                key={id}
                href={`#${id}`}
                className="flex-shrink-0 font-inter text-xs font-bold tracking-[0.2em] uppercase px-6 py-4 border-r-2 border-black hover:bg-black hover:text-white transition-colors duration-200"
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* ── MENU SECTIONS ─────────────────────────────────────────── */}
      <div className="max-w-screen-xl mx-auto px-6">
        {menu.map(({ id, label, items }) => (
          <section key={id} id={id} className="py-14 md:py-20 border-b-2 border-black last:border-b-0">
            {/* Section label */}
            <div className="flex items-baseline gap-6 mb-10">
              <h2 className="font-anton text-4xl md:text-6xl tracking-tighter">{label.toUpperCase()}</h2>
              <div className="flex-1 h-0.5 bg-black/10" />
              <span className="font-inter text-xs text-black/30 font-bold tracking-widest uppercase">
                {items.length} items
              </span>
            </div>

            {/* Items grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-px border-2 border-black">
              {items.map((item, i) => (
                <div
                  key={item.name}
                  className={`p-6 md:p-8 flex flex-col justify-between min-h-[180px] border-black ${
                    i % 2 === 0 ? "" : "sm:border-l-0"
                  } ${i < items.length - 2 ? "border-b-2" : ""} ${
                    i === 1 && items.length > 2 ? "border-b-2" : ""
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <h3 className="font-anton text-xl md:text-2xl tracking-tight leading-tight">
                        {item.name}
                      </h3>
                      {item.tag && (
                        <span className="flex-shrink-0 inline-block border border-black font-inter text-[9px] font-bold tracking-[0.2em] uppercase px-2 py-0.5 mt-0.5">
                          {item.tag}
                        </span>
                      )}
                    </div>
                    <p className="font-inter text-sm text-black/60 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div className="flex items-center justify-between mt-5 pt-4 border-t border-black/10">
                    <span className="font-anton text-2xl">{item.price}</span>
                    <Link
                      href="/order"
                      className="font-inter text-[10px] font-bold tracking-[0.2em] uppercase hover:underline underline-offset-4 decoration-2 transition-all"
                    >
                      Add to Order →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* ── ORDER CTA ─────────────────────────────────────────────── */}
      <section className="bg-black text-white py-16 md:py-20 text-center px-6">
        <h2 className="font-anton text-4xl md:text-6xl tracking-tighter mb-4">
          READY TO ORDER?
        </h2>
        <p className="font-inter text-sm text-white/60 mb-8 max-w-sm mx-auto">
          Order online for pickup or delivery. Ready in 20 minutes.
        </p>
        <Link
          href="/order"
          className="inline-block bg-white text-black font-inter text-xs font-bold tracking-[0.25em] uppercase px-10 py-4 hover:bg-black hover:text-white border-2 border-white transition-colors duration-200"
        >
          Order Now ☺
        </Link>
      </section>
    </>
  );
}
