"use client";

import { useState, useEffect } from "react";

const STORAGE_KEY = "goodee_newsletter_shown";

export default function NewsletterPopup() {
  const [visible, setVisible] = useState(false);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    // Show only once per session
    if (typeof window !== "undefined" && !sessionStorage.getItem(STORAGE_KEY)) {
      const timer = setTimeout(() => setVisible(true), 3000);
      return () => clearTimeout(timer);
    }
  }, []);

  const close = () => {
    setVisible(false);
    sessionStorage.setItem(STORAGE_KEY, "1");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    sessionStorage.setItem(STORAGE_KEY, "1");
  };

  if (!visible) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={close}
        aria-modal="true"
        role="dialog"
        aria-label="Newsletter signup"
      >
        {/* Modal */}
        <div
          className="bg-black text-white rounded-[16px] p-10 w-full max-w-[480px] relative"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close */}
          <button
            onClick={close}
            className="absolute top-5 right-5 font-inter text-xs font-bold tracking-[0.25em] uppercase text-white/50 hover:text-white transition-colors duration-200"
            aria-label="Close popup"
          >
            CLOSE ✕
          </button>

          {submitted ? (
            /* Success state */
            <div className="text-center py-6">
              <p className="text-5xl mb-4">☺</p>
              <h2 className="font-anton text-3xl md:text-4xl tracking-tighter mb-3">
                YOU&apos;RE IN!
              </h2>
              <p className="font-inter text-sm text-white/60 leading-relaxed">
                Welcome to the GOODEE gang. Watch your inbox for good things.
              </p>
              <button
                onClick={close}
                className="mt-6 bg-white text-black font-inter text-xs font-bold tracking-[0.25em] uppercase px-8 py-3.5 rounded hover:bg-white/80 transition-colors duration-200"
              >
                Let&apos;s Go
              </button>
            </div>
          ) : (
            <>
              {/* Brand mark */}
              <p className="font-inter text-3xl mb-5">☺</p>

              {/* Heading */}
              <h2 className="font-anton text-3xl md:text-4xl tracking-tighter uppercase mb-3 leading-tight">
                LET&apos;S BE GOODEE FRIENDS
              </h2>

              {/* Sub */}
              <p className="font-inter text-[15px] text-white/70 leading-relaxed mb-7">
                Be the first to hear about new menu items, specials and events.
                No spam — we promise.
              </p>

              {/* Form */}
              <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="w-full bg-white text-black font-inter text-sm px-4 py-3.5 rounded border border-white/20 outline-none focus:ring-2 focus:ring-white/40 placeholder:text-black/30"
                />
                <button
                  type="submit"
                  className="w-full bg-white text-black font-inter text-xs font-bold tracking-[0.3em] uppercase py-4 rounded hover:bg-black hover:text-white border-2 border-white transition-colors duration-200"
                >
                  JOIN THE GANG
                </button>
              </form>

              <p className="font-inter text-[10px] text-white/30 mt-4 text-center tracking-widest uppercase">
                Unsubscribe anytime. No hard feelings.
              </p>
            </>
          )}
        </div>
      </div>
    </>
  );
}
