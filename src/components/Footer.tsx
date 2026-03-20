import Link from "next/link";

const links = [
  { href: "https://tiktok.com",    label: "TikTok",      external: true },
  { href: "https://instagram.com", label: "Instagram",   external: true },
  { href: "/newsletter",           label: "Newsletter",  external: false },
  { href: "/careers",              label: "Careers",     external: false },
  { href: "/contact",              label: "Contact",     external: false },
  { href: "/terms",                label: "T&Cs",        external: false },
];

export default function Footer() {
  return (
    <footer className="bg-black text-white py-8 px-4">
      {/* Links row — 6 across on desktop, 3+3 on mobile */}
      <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 mb-4">
        {links.map(({ href, label, external }) => (
          <Link
            key={label}
            href={href}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            className="font-inter text-sm text-white hover:text-white/60 transition-colors duration-200"
          >
            {label}
          </Link>
        ))}
      </div>

      {/* Copyright */}
      <p className="text-center font-inter text-[11px] text-[#666] tracking-widest uppercase">
        GOODEE © 2025
      </p>
    </footer>
  );
}
