"use client";

import Link from "next/link";
import { useState, useEffect, useCallback, useRef } from "react";

const slides = [
  {
    id: "burger",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1600&q=80",
    heading: "THE GOODEE BURGER",
    text: "House-made patty, smashed crispy edges, special GOODEE sauce.",
    button: "ORDER NOW",
    href: "/order",
  },
  {
    id: "drinks",
    image:
      "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=1600&q=80",
    heading: "COLD DRINKS & SMOOTHIES",
    text: "Fresh blended daily. No shortcuts. Just real goodness.",
    button: "SEE DRINKS",
    href: "/menu#cold-drinks",
  },
  {
    id: "breakfast",
    image:
      "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=1600&q=80",
    heading: "BREAKFAST ALL DAY",
    text: "Because mornings shouldn't have a deadline.",
    button: "VIEW MENU",
    href: "/menu#breakfast",
  },
];

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const advance = useCallback(
    (dir: 1 | -1 = 1) => {
      setCurrent((prev) => (prev + dir + slides.length) % slides.length);
    },
    []
  );

  // Auto-advance
  useEffect(() => {
    if (isPaused) return;
    timerRef.current = setInterval(() => advance(1), 5000);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [advance, isPaused]);

  const goTo = (i: number) => {
    setCurrent(i);
    if (timerRef.current) clearInterval(timerRef.current);
    if (!isPaused) {
      timerRef.current = setInterval(() => advance(1), 5000);
    }
  };

  return (
    <section
      className="relative w-full overflow-hidden bg-black"
      style={{ height: "clamp(360px, 60vw, 680px)" }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-label="Hero carousel"
    >
      {/* ── SLIDES ── */}
      {slides.map((slide, i) => (
        <div
          key={slide.id}
          aria-hidden={i !== current}
          className="absolute inset-0 transition-opacity duration-1000 ease-in-out"
          style={{ opacity: i === current ? 1 : 0, zIndex: i === current ? 1 : 0 }}
        >
          {/* Background image */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={slide.image}
            alt={slide.heading}
            className="absolute inset-0 w-full h-full object-cover"
            draggable={false}
          />

          {/* Dark scrim */}
          <div className="absolute inset-0 bg-gradient-to-tr from-black/70 via-black/20 to-transparent" />

          {/* Overlay card — bottom-right */}
          <div className="absolute bottom-6 right-6 sm:bottom-10 sm:right-10 w-[calc(100%-3rem)] sm:w-auto sm:max-w-[420px] z-10">
            <div className="bg-white rounded-[12px] shadow-[0_8px_32px_rgba(0,0,0,0.35)] p-7 md:p-9">
              <p className="font-inter text-[9px] font-bold tracking-[0.35em] uppercase text-black/40 mb-2">
                GOODEE ☺
              </p>
              <h2 className="font-anton text-2xl sm:text-3xl md:text-4xl tracking-tight leading-[1.05] mb-3">
                {slide.heading}
              </h2>
              <p className="font-inter text-sm text-black/70 leading-relaxed mb-5">
                {slide.text}
              </p>
              <Link
                href={slide.href}
                className="inline-block bg-black text-white font-inter text-xs font-bold tracking-[0.25em] uppercase px-7 py-3.5 hover:bg-white hover:text-black border-2 border-black transition-colors duration-200"
              >
                {slide.button}
              </Link>
            </div>
          </div>
        </div>
      ))}

      {/* ── ARROW BUTTONS ── */}
      {([-1, 1] as const).map((dir) => (
        <button
          key={dir}
          onClick={() => advance(dir)}
          aria-label={dir === -1 ? "Previous slide" : "Next slide"}
          className={`
            absolute top-1/2 -translate-y-1/2 z-20
            w-10 h-10 sm:w-12 sm:h-12
            bg-white/90 hover:bg-white text-black rounded-full
            flex items-center justify-center
            shadow-lg transition-all duration-200 hover:scale-105
            ${dir === -1 ? "left-4 sm:left-6" : "right-4 sm:right-6"}
          `}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            {dir === -1
              ? <path d="M9 2L4 7l5 5" />
              : <path d="M5 2l5 5-5 5" />}
          </svg>
        </button>
      ))}

      {/* ── DOT INDICATORS ── */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2 sm:hidden">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${i === current ? "bg-white w-5" : "bg-white/50"}`}
          />
        ))}
      </div>

      {/* Desktop dots (bottom center, behind overlay card) */}
      <div className="absolute bottom-6 left-8 z-20 hidden sm:flex gap-2.5 items-center">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`h-2 rounded-full transition-all duration-300 ${i === current ? "bg-white w-6" : "bg-white/40 w-2 hover:bg-white/70"}`}
          />
        ))}
        <span className="font-inter text-[10px] text-white/40 ml-2 tracking-widest uppercase">
          {current + 1} / {slides.length}
        </span>
      </div>
    </section>
  );
}
