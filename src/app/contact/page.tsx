"use client";

import { useState } from "react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "General Enquiry",
    message: "",
  });

  const subjects = [
    "General Enquiry",
    "Catering",
    "Wholesale",
    "Press & Partnerships",
    "Feedback",
    "Other",
  ];

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <>
      {/* ── PAGE HEADER ──────────────────────────────────────────── */}
      <section className="border-b-2 border-black">
        <div className="max-w-screen-xl mx-auto px-6 pt-14 pb-20">
          <p className="font-inter text-[10px] font-bold tracking-[0.4em] uppercase text-black/40 mb-3">
            Contact
          </p>
          <h1 className="font-anton text-[clamp(4rem,13vw,10rem)] leading-[0.88] tracking-tighter">
            SAY
            <br />
            HELLO ☺
          </h1>
        </div>
      </section>

      {/* ── CONTENT ──────────────────────────────────────────────── */}
      <div className="max-w-screen-xl mx-auto px-6 grid md:grid-cols-5 gap-0 md:divide-x-2 divide-black border-b-2 border-black">
        {/* Left: Contact details */}
        <aside className="md:col-span-2 py-14 md:py-20 md:pr-14">
          <div className="space-y-10">
            {/* General */}
            <div>
              <h2 className="font-inter text-[10px] font-bold tracking-[0.3em] uppercase text-black/40 mb-4">
                General Enquiries
              </h2>
              <a
                href="mailto:hello@goodee.co"
                className="font-anton text-2xl md:text-3xl tracking-tight hover:opacity-50 transition-opacity"
              >
                hello@goodee.co
              </a>
            </div>

            {/* Catering */}
            <div>
              <h2 className="font-inter text-[10px] font-bold tracking-[0.3em] uppercase text-black/40 mb-4">
                Catering
              </h2>
              <a
                href="mailto:catering@goodee.co"
                className="font-anton text-2xl md:text-3xl tracking-tight hover:opacity-50 transition-opacity"
              >
                catering@goodee.co
              </a>
              <p className="font-inter text-sm text-black/50 mt-2 leading-relaxed">
                Minimum 10 guests. We&apos;ll get back to you within 24 hours.
              </p>
            </div>

            {/* Press */}
            <div>
              <h2 className="font-inter text-[10px] font-bold tracking-[0.3em] uppercase text-black/40 mb-4">
                Press & Partnerships
              </h2>
              <a
                href="mailto:press@goodee.co"
                className="font-anton text-2xl md:text-3xl tracking-tight hover:opacity-50 transition-opacity"
              >
                press@goodee.co
              </a>
            </div>

            {/* Socials */}
            <div>
              <h2 className="font-inter text-[10px] font-bold tracking-[0.3em] uppercase text-black/40 mb-4">
                Follow Along
              </h2>
              <div className="flex gap-4">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-inter text-sm font-bold tracking-widest uppercase underline underline-offset-4 decoration-2 hover:opacity-50 transition-opacity"
                >
                  Instagram
                </a>
                <a
                  href="https://tiktok.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-inter text-sm font-bold tracking-widest uppercase underline underline-offset-4 decoration-2 hover:opacity-50 transition-opacity"
                >
                  TikTok
                </a>
              </div>
            </div>
          </div>
        </aside>

        {/* Right: Form */}
        <div className="md:col-span-3 py-14 md:py-20 md:pl-14">
          {submitted ? (
            <div className="h-full flex flex-col justify-center items-start py-10">
              <div className="font-inter text-6xl mb-6" aria-hidden="true">
                ☺
              </div>
              <h2 className="font-anton text-4xl md:text-5xl tracking-tighter mb-4">
                MESSAGE SENT!
              </h2>
              <p className="font-inter text-sm text-black/60 leading-relaxed max-w-xs mb-8">
                Thanks for reaching out. We&apos;ll get back to you within 1–2
                business days.
              </p>
              <button
                onClick={() => {
                  setSubmitted(false);
                  setFormData({ name: "", email: "", subject: "General Enquiry", message: "" });
                }}
                className="font-inter text-xs font-bold tracking-[0.2em] uppercase underline underline-offset-4 decoration-2 hover:opacity-50 transition-opacity"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-0 border-2 border-black">
              {/* Name */}
              <div className="border-b-2 border-black">
                <label
                  htmlFor="name"
                  className="block font-inter text-[10px] font-bold tracking-[0.3em] uppercase text-black/40 px-6 pt-5 pb-1"
                >
                  Your Name *
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Maya Chen"
                  className="w-full px-6 pb-5 pt-1 font-inter text-base bg-transparent outline-none placeholder:text-black/20"
                />
              </div>

              {/* Email */}
              <div className="border-b-2 border-black">
                <label
                  htmlFor="email"
                  className="block font-inter text-[10px] font-bold tracking-[0.3em] uppercase text-black/40 px-6 pt-5 pb-1"
                >
                  Email Address *
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full px-6 pb-5 pt-1 font-inter text-base bg-transparent outline-none placeholder:text-black/20"
                />
              </div>

              {/* Subject */}
              <div className="border-b-2 border-black">
                <label
                  htmlFor="subject"
                  className="block font-inter text-[10px] font-bold tracking-[0.3em] uppercase text-black/40 px-6 pt-5 pb-1"
                >
                  Subject
                </label>
                <select
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full px-6 pb-5 pt-1 font-inter text-base bg-transparent outline-none appearance-none cursor-pointer"
                >
                  {subjects.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              {/* Message */}
              <div className="border-b-2 border-black">
                <label
                  htmlFor="message"
                  className="block font-inter text-[10px] font-bold tracking-[0.3em] uppercase text-black/40 px-6 pt-5 pb-1"
                >
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us what's on your mind..."
                  className="w-full px-6 pb-5 pt-1 font-inter text-base bg-transparent outline-none resize-none placeholder:text-black/20"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full bg-black text-white font-inter text-xs font-bold tracking-[0.3em] uppercase py-5 px-6 hover:bg-white hover:text-black border-t-0 transition-colors duration-200 text-left flex items-center justify-between"
              >
                <span>Send Message</span>
                <span className="text-base">→</span>
              </button>
            </form>
          )}
        </div>
      </div>

      {/* ── FAQ STRIP ────────────────────────────────────────────── */}
      <section className="py-16 px-6">
        <div className="max-w-screen-xl mx-auto">
          <h2 className="font-anton text-3xl md:text-5xl tracking-tighter mb-10">
            QUICK ANSWERS
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-px border-2 border-black">
            {[
              {
                q: "Do you take reservations?",
                a: "We're walk-in only at all locations. Our spaces are small and the vibe is casual — just show up.",
              },
              {
                q: "Do you do catering?",
                a: "Yes! Minimum 10 guests. Email catering@goodee.co for packages and pricing.",
              },
              {
                q: "Is there parking nearby?",
                a: "Street parking varies by location. We recommend public transport or cycling — you won't regret it.",
              },
              {
                q: "Do you have dietary options?",
                a: "Almost everything can be adapted. Ask the team — they're used to it and genuinely happy to help.",
              },
            ].map(({ q, a }, i) => (
              <div
                key={q}
                className={`p-7 border-black ${i === 0 || i === 1 ? "border-b-2" : ""} ${i % 2 === 0 ? "border-r-2" : ""}`}
              >
                <h3 className="font-anton text-lg md:text-xl tracking-tight mb-2">{q}</h3>
                <p className="font-inter text-sm text-black/60 leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
