import type { Metadata } from "next";

export const metadata: Metadata = { title: "Terms & Conditions — GOODEE" };

export default function TermsPage() {
  return (
    <div className="max-w-screen-md mx-auto px-6 py-16 md:py-24">
      <p className="font-inter text-[10px] font-bold tracking-[0.4em] uppercase text-black/40 mb-3">Legal</p>
      <h1 className="font-anton text-5xl md:text-7xl tracking-tighter mb-12">T&amp;Cs</h1>
      <div className="font-inter text-sm leading-relaxed text-black/70 space-y-6">
        <p>These terms apply to all GOODEE services including in-store dining, online ordering, catering, and the GOODEE website.</p>
        <h2 className="font-anton text-2xl tracking-tight text-black mt-8">Online Orders</h2>
        <p>Orders must be placed and paid for in advance. Refunds are issued for items we cannot fulfil. Pickup orders must be collected within 30 minutes of the confirmed time.</p>
        <h2 className="font-anton text-2xl tracking-tight text-black mt-8">Catering</h2>
        <p>A 50% deposit is required to confirm catering bookings. Cancellations within 48 hours of the event are non-refundable.</p>
        <h2 className="font-anton text-2xl tracking-tight text-black mt-8">Privacy</h2>
        <p>We collect only information necessary to process your order. We do not sell your data. Ever. Email hello@goodee.co with any privacy concerns.</p>
        <h2 className="font-anton text-2xl tracking-tight text-black mt-8">Contact</h2>
        <p>For any questions regarding these terms, email hello@goodee.co or visit any of our stores.</p>
        <p className="pt-6 font-inter text-xs text-black/30 tracking-widest uppercase">Last updated: January 2025</p>
      </div>
    </div>
  );
}
