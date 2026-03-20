import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Careers — GOODEE" };

const roles = [
  { title: "BARISTA — SURRY HILLS", type: "Full-time", open: true },
  { title: "KITCHEN HAND — BONDI", type: "Part-time", open: true },
  { title: "FRONT OF HOUSE — NEWTOWN", type: "Casual", open: true },
  { title: "HEAD PASTRY CHEF", type: "Full-time", open: false },
];

export default function CareersPage() {
  return (
    <>
      <section className="border-b-2 border-black">
        <div className="max-w-screen-xl mx-auto px-6 pt-14 pb-20">
          <p className="font-inter text-[10px] font-bold tracking-[0.4em] uppercase text-black/40 mb-3">Careers</p>
          <h1 className="font-anton text-[clamp(3.5rem,12vw,9rem)] leading-[0.88] tracking-tighter">
            WORK<br />WITH US ☺
          </h1>
          <p className="font-inter text-sm text-black/60 mt-8 max-w-md leading-relaxed">
            We're a small, driven team who care deeply about food and each other.
            If that sounds like you, we'd love to meet.
          </p>
        </div>
      </section>

      <div className="max-w-screen-xl mx-auto px-6 py-16">
        <h2 className="font-anton text-4xl md:text-5xl tracking-tighter mb-10">OPEN ROLES</h2>
        <div className="flex flex-col divide-y-2 divide-black border-2 border-black">
          {roles.map(({ title, type, open }) => (
            <div key={title} className="flex items-center justify-between px-7 py-6 gap-4">
              <div>
                <div className="font-anton text-xl md:text-2xl tracking-tight">{title}</div>
                <div className="font-inter text-xs text-black/40 tracking-widest uppercase mt-0.5">{type}</div>
              </div>
              {open ? (
                <Link
                  href="/contact"
                  className="flex-shrink-0 bg-black text-white font-inter text-[10px] font-bold tracking-[0.25em] uppercase px-5 py-3 hover:bg-white hover:text-black border-2 border-black transition-colors duration-200"
                >
                  Apply
                </Link>
              ) : (
                <span className="flex-shrink-0 font-inter text-[10px] font-bold tracking-[0.25em] uppercase text-black/30">
                  Filled
                </span>
              )}
            </div>
          ))}
        </div>
        <p className="font-inter text-sm text-black/50 mt-8">
          Don't see a role? Email us at{" "}
          <a href="mailto:jobs@goodee.co" className="underline underline-offset-4 decoration-2">
            jobs@goodee.co
          </a>{" "}
          and introduce yourself.
        </p>
      </div>
    </>
  );
}
