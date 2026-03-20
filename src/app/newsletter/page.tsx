import type { Metadata } from "next";

export const metadata: Metadata = { title: "Newsletter — GOODEE" };

export default function NewsletterPage() {
  return (
    <section className="min-h-[60vh] flex items-center justify-center px-6 py-20">
      <div className="text-center max-w-md">
        <p className="font-inter text-5xl mb-6" aria-hidden="true">☺</p>
        <h1 className="font-anton text-5xl md:text-6xl tracking-tighter mb-4">
          JOIN THE CLUB
        </h1>
        <p className="font-inter text-sm text-black/60 mb-8 leading-relaxed">
          New menus, seasonal drops, first access to events. No spam — ever.
          Unsubscribe anytime.
        </p>
        <form className="flex flex-col gap-0 border-2 border-black">
          <input
            type="email"
            placeholder="your@email.com"
            className="px-6 py-4 font-inter text-sm outline-none bg-white placeholder:text-black/30 border-b-2 border-black"
          />
          <button
            type="submit"
            className="bg-black text-white font-inter text-xs font-bold tracking-[0.3em] uppercase py-4 hover:bg-white hover:text-black transition-colors duration-200"
          >
            Subscribe ☺
          </button>
        </form>
      </div>
    </section>
  );
}
