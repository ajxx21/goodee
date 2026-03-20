"use client";

import Link from "next/link";
import { useRef, useState, useEffect, useCallback } from "react";

// ─── SVG ICONS ────────────────────────────────────────────────────────────────

function BurgerIcon() {
  return (
    <svg viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
      <path d="M16 40 Q16 16 40 16 Q64 16 64 40" />
      <ellipse cx="32" cy="25" rx="3" ry="1.5" fill="currentColor" stroke="none" />
      <ellipse cx="44" cy="21" rx="3" ry="1.5" fill="currentColor" stroke="none" />
      <ellipse cx="53" cy="28" rx="3" ry="1.5" fill="currentColor" stroke="none" />
      <path d="M14 46 Q20 42 27 46 Q34 42 40 46 Q46 42 53 46 Q60 42 66 46" strokeWidth="2.5" />
      <rect x="17" y="49" width="46" height="7" rx="2" />
      <path d="M14 59 Q14 68 40 68 Q66 68 66 59 Z" />
    </svg>
  );
}

function SandwichIcon() {
  return (
    <svg viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
      <path d="M12 64 L40 16 L68 64 Z" />
      <line x1="22" y1="50" x2="58" y2="50" strokeWidth="3" />
      <path d="M18 57 Q26 53 34 57 Q42 53 50 57 Q58 53 62 57" strokeWidth="2" />
      <line x1="12" y1="64" x2="68" y2="64" strokeWidth="4" />
    </svg>
  );
}

function BowlIcon() {
  return (
    <svg viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
      <path d="M12 34 Q12 66 40 66 Q68 66 68 34" />
      <line x1="12" y1="34" x2="68" y2="34" />
      <path d="M22 46 Q29 42 36 46 Q43 42 50 46 Q57 42 60 46" strokeWidth="2" />
      <path d="M20 54 Q27 50 34 54 Q41 50 48 54 Q55 50 58 54" strokeWidth="2" />
      <line x1="28" y1="16" x2="33" y2="36" strokeWidth="2.5" />
      <line x1="37" y1="14" x2="42" y2="34" strokeWidth="2.5" />
    </svg>
  );
}

function SaladIcon() {
  return (
    <svg viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
      <path d="M12 38 Q12 66 40 66 Q68 66 68 38" />
      <line x1="12" y1="38" x2="68" y2="38" />
      <path d="M28 38 Q22 28 30 22 Q36 18 38 28" strokeWidth="2" />
      <path d="M42 38 Q48 22 58 24 Q64 28 54 38" strokeWidth="2" />
      <path d="M36 38 Q34 30 38 24 Q42 30 40 38" strokeWidth="2" />
      <circle cx="26" cy="52" r="4" strokeWidth="2" />
      <circle cx="55" cy="50" r="3" strokeWidth="2" />
      <line x1="58" y1="22" x2="62" y2="38" strokeWidth="2" />
    </svg>
  );
}

function WrapIcon() {
  return (
    <svg viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
      <path d="M20 22 Q20 14 40 14 Q60 14 60 22 L60 58 Q60 66 40 66 Q20 66 20 58 Z" />
      <ellipse cx="40" cy="22" rx="20" ry="8" />
      <path d="M23 34 Q40 30 57 34" strokeWidth="2" />
      <path d="M23 42 Q40 38 57 42" strokeWidth="2" />
      <path d="M25 50 Q40 46 55 50" strokeWidth="2" />
    </svg>
  );
}

function BreakfastIcon() {
  return (
    <svg viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
      <rect x="14" y="48" width="52" height="18" rx="4" />
      <rect x="18" y="42" width="44" height="8" rx="2" />
      <ellipse cx="40" cy="36" rx="18" ry="10" />
      <circle cx="40" cy="35" r="6" />
      <circle cx="40" cy="35" r="6" fill="currentColor" fillOpacity="0.15" stroke="none" />
      <path d="M24 36 Q28 30 36 34" strokeWidth="1.5" />
    </svg>
  );
}

function SidesIcon() {
  return (
    <svg viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
      <path d="M22 40 L18 68 L62 68 L58 40 Z" />
      <line x1="21" y1="40" x2="59" y2="40" />
      <line x1="29" y1="18" x2="27" y2="40" strokeWidth="3" />
      <line x1="38" y1="14" x2="38" y2="40" strokeWidth="3" />
      <line x1="47" y1="16" x2="49" y2="40" strokeWidth="3" />
      <line x1="33" y1="16" x2="32" y2="40" strokeWidth="2.5" />
      <line x1="43" y1="14" x2="44" y2="40" strokeWidth="2.5" />
    </svg>
  );
}

function SweetsIcon() {
  return (
    <svg viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
      <path d="M23 50 L20 68 L60 68 L57 50 Z" />
      <path d="M23 50 C23 36 57 36 57 50" />
      <path d="M26 40 Q28 32 32 28 Q36 22 40 24 Q44 22 48 28 Q52 32 54 40" strokeWidth="2.5" />
      <path d="M31 40 Q34 33 40 31 Q46 33 49 40" strokeWidth="2" />
      <circle cx="40" cy="22" r="4" fill="currentColor" />
      <path d="M39 20 Q37 16 39 13" strokeWidth="2" />
    </svg>
  );
}

function SpecialsIcon() {
  return (
    <svg viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
      <path d="M40 12 L45 28 L62 28 L49 38 L54 54 L40 44 L26 54 L31 38 L18 28 L35 28 Z" />
      <circle cx="40" cy="36" r="5" fill="currentColor" fillOpacity="0.12" />
      <circle cx="40" cy="36" r="5" />
      <path d="M32 66 L40 58 L48 66" strokeWidth="2.5" />
      <line x1="40" y1="54" x2="40" y2="58" strokeWidth="2.5" />
    </svg>
  );
}

function ColdDrinksIcon() {
  return (
    <svg viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
      <path d="M24 26 L20 68 L60 68 L56 26 Z" />
      <line x1="22" y1="36" x2="58" y2="36" />
      <circle cx="30" cy="49" r="3" strokeWidth="1.5" />
      <circle cx="48" cy="45" r="2.5" strokeWidth="1.5" />
      <circle cx="38" cy="57" r="2" strokeWidth="1.5" />
      <path d="M50 12 L43 26" strokeWidth="3" />
      <line x1="23" y1="22" x2="57" y2="22" strokeWidth="2" />
    </svg>
  );
}

function HotDrinksIcon() {
  return (
    <svg viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
      <path d="M16 38 L20 70 L60 70 L64 38 Z" />
      <ellipse cx="40" cy="38" rx="24" ry="6" />
      <path d="M64 44 Q76 44 76 52 Q76 60 64 60" />
      <path d="M28 28 Q30 22 28 16" strokeWidth="2.5" />
      <path d="M40 26 Q42 20 40 14" strokeWidth="2.5" />
      <path d="M52 28 Q54 22 52 16" strokeWidth="2.5" />
    </svg>
  );
}

function SmoothiesIcon() {
  return (
    <svg viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
      <path d="M22 22 L18 68 Q18 72 40 72 Q62 72 62 68 L58 22 Z" />
      <line x1="20" y1="30" x2="60" y2="30" />
      <path d="M52 10 L44 22" strokeWidth="3" />
      <circle cx="34" cy="48" r="5" strokeWidth="2" />
      <circle cx="50" cy="52" r="4" strokeWidth="2" />
      <path d="M22 20 L58 20" strokeWidth="2" />
      <path d="M30 38 Q36 34 42 38 Q48 34 54 38" strokeWidth="2" />
    </svg>
  );
}

// ─── CARD DATA ────────────────────────────────────────────────────────────────

const cards = [
  { id: "burgers",     label: "BURGERS",     sub: "9 options",     href: "/menu#burgers",     Icon: BurgerIcon },
  { id: "sandwiches",  label: "SANDWICHES",  sub: "Fresh made",    href: "/menu#sandwiches",  Icon: SandwichIcon },
  { id: "bowls",       label: "BOWLS",       sub: "Rice & noodle", href: "/menu#bowls",       Icon: BowlIcon },
  { id: "salads",      label: "SALADS",      sub: "Seasonal",      href: "/menu#salads",      Icon: SaladIcon },
  { id: "wraps",       label: "WRAPS",       sub: "Hand-rolled",   href: "/menu#wraps",       Icon: WrapIcon },
  { id: "breakfast",   label: "BREAKFAST",   sub: "All day",       href: "/menu#breakfast",   Icon: BreakfastIcon },
  { id: "sides",       label: "SIDES",       sub: "Share or solo", href: "/menu#sides",       Icon: SidesIcon },
  { id: "sweets",      label: "SWEETS",      sub: "Baked daily",   href: "/menu#sweets",      Icon: SweetsIcon },
  { id: "specials",    label: "SPECIALS",    sub: "Ask the team",  href: "/menu#specials",    Icon: SpecialsIcon },
  { id: "cold-drinks", label: "COLD DRINKS", sub: "Iced & fresh",  href: "/menu#cold-drinks", Icon: ColdDrinksIcon },
  { id: "hot-drinks",  label: "HOT DRINKS",  sub: "Espresso bar",  href: "/menu#hot-drinks",  Icon: HotDrinksIcon },
  { id: "smoothies",   label: "SMOOTHIES",   sub: "Blended daily", href: "/menu#smoothies",   Icon: SmoothiesIcon },
];

// ─── COMPONENT ────────────────────────────────────────────────────────────────

export default function CardCarousel() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollStart = useRef(0);
  const hasDragged = useRef(false);
  const [centeredIdx, setCenteredIdx] = useState(0);

  const updateCentered = useCallback(() => {
    const el = containerRef.current;
    if (!el) return;
    const mid = el.scrollLeft + el.clientWidth / 2;
    let closest = 0;
    let minDist = Infinity;
    Array.from(el.children).forEach((child, i) => {
      const c = child as HTMLElement;
      const d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid);
      if (d < minDist) { minDist = d; closest = i; }
    });
    setCenteredIdx(closest);
  }, []);

  useEffect(() => { updateCentered(); }, [updateCentered]);

  const scrollBy = (dir: 1 | -1) => {
    const el = containerRef.current;
    if (!el) return;
    const cardW = (el.firstChild as HTMLElement)?.offsetWidth ?? 180;
    el.scrollBy({ left: dir * (cardW + 16), behavior: "smooth" });
  };

  const onMouseDown = (e: React.MouseEvent) => {
    isDragging.current = true;
    hasDragged.current = false;
    startX.current = e.clientX;
    scrollStart.current = containerRef.current?.scrollLeft ?? 0;
    if (containerRef.current) containerRef.current.style.cursor = "grabbing";
  };

  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current) return;
    const dx = e.clientX - startX.current;
    if (Math.abs(dx) > 4) hasDragged.current = true;
    if (containerRef.current) containerRef.current.scrollLeft = scrollStart.current - dx;
  };

  const stopDrag = () => {
    isDragging.current = false;
    if (containerRef.current) containerRef.current.style.cursor = "grab";
  };

  return (
    <section className="py-10 bg-white overflow-hidden">
      {/* Header + arrows */}
      <div className="max-w-screen-xl mx-auto px-6 mb-5 flex items-center justify-between">
        <span className="font-inter text-[10px] font-bold tracking-[0.35em] uppercase text-black/40">
          What are you feeling?
        </span>
        <div className="flex gap-2">
          {([-1, 1] as const).map((dir) => (
            <button
              key={dir}
              onClick={() => scrollBy(dir)}
              aria-label={dir === -1 ? "Scroll left" : "Scroll right"}
              className="w-9 h-9 rounded-full border-2 border-black flex items-center justify-center hover:bg-black hover:text-white transition-colors duration-200"
            >
              <svg width="13" height="13" viewBox="0 0 13 13" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                {dir === -1
                  ? <path d="M8.5 2L4 6.5l4.5 4.5" />
                  : <path d="M4.5 2L9 6.5 4.5 11" />}
              </svg>
            </button>
          ))}
        </div>
      </div>

      {/* Track with fade-edge masks */}
      <div className="relative">
        <div className="pointer-events-none absolute left-0 inset-y-0 w-10 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="pointer-events-none absolute right-0 inset-y-0 w-10 bg-gradient-to-l from-white to-transparent z-10" />

        <div
          ref={containerRef}
          onMouseDown={onMouseDown}
          onMouseMove={onMouseMove}
          onMouseUp={stopDrag}
          onMouseLeave={stopDrag}
          onScroll={updateCentered}
          className="flex gap-3 md:gap-4 overflow-x-auto pb-4 pt-3 select-none"
          style={{
            cursor: "grab",
            scrollbarWidth: "none",
            msOverflowStyle: "none",
            paddingLeft: "5vw",
            paddingRight: "5vw",
          }}
        >
          {cards.map(({ id, label, sub, href, Icon }, i) => {
            const isCenter = i === centeredIdx;
            return (
              <Link
                key={id}
                href={href}
                onClick={(e) => { if (hasDragged.current) e.preventDefault(); }}
                draggable={false}
                className={[
                  "flex-shrink-0 flex flex-col items-center justify-between",
                  "bg-white rounded-[20px] border-[3px] border-black",
                  "px-4 py-5 transition-all duration-300 ease-out",
                  "hover:shadow-[4px_4px_0_#000]",
                  isCenter
                    ? "w-44 h-56 md:w-52 md:h-64 scale-105 shadow-[4px_4px_0_#000] z-10"
                    : "w-36 h-48 md:w-44 md:h-56 scale-100 hover:scale-105",
                ].join(" ")}
              >
                {/* Icon area */}
                <div className="flex-1 flex items-center justify-center w-full">
                  <div className={`transition-all duration-300 ${isCenter ? "w-24 h-24 md:w-28 md:h-28" : "w-20 h-20 md:w-22 md:h-22"}`}>
                    <Icon />
                  </div>
                </div>

                {/* Text */}
                <div className="text-center mt-1 w-full">
                  <p className="font-anton text-sm md:text-base lg:text-lg tracking-widest leading-none">
                    {label}
                  </p>
                  <p className="font-inter text-[8px] md:text-[9px] tracking-[0.2em] uppercase text-black/40 mt-1">
                    {sub}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
