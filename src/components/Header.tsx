import Link from "next/link";

const navLinks = [
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "About" },
  { href: "/locations", label: "Locations" },
  { href: "/contact", label: "Contact" },
];

function HomeIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
      <polyline points="9,22 9,12 15,12 15,22" />
    </svg>
  );
}

function BagIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <path d="M16 10a4 4 0 01-8 0" />
    </svg>
  );
}

export default function Header() {
  return (
    <header className="bg-white border-b-2 border-black sticky top-0 z-40">
      {/* Main header row */}
      <div className="max-w-screen-xl mx-auto px-5 py-4 flex items-center justify-between gap-4">
        {/* Left: Home */}
        <Link
          href="/"
          className="flex items-center gap-2 font-inter text-[11px] font-bold tracking-[0.25em] uppercase hover:opacity-50 transition-opacity duration-200 min-w-[80px]"
          aria-label="Home"
        >
          <HomeIcon />
          <span className="hidden sm:inline">HOME</span>
        </Link>

        {/* Center: Logo */}
        <Link href="/" className="text-center flex-1 group">
          <div className="font-anton text-5xl sm:text-6xl md:text-7xl tracking-tighter leading-none select-none">
            GOODEE
          </div>
          <div className="font-inter text-[9px] sm:text-[10px] tracking-[0.4em] uppercase mt-0.5 font-semibold text-black/60">
            Artisan Food &nbsp;☺
          </div>
        </Link>

        {/* Right: Order */}
        <Link
          href="/order"
          className="flex items-center gap-2 font-inter text-[11px] font-bold tracking-[0.25em] uppercase hover:opacity-50 transition-opacity duration-200 min-w-[80px] justify-end"
          aria-label="Order Online"
        >
          <span className="hidden sm:inline">ORDER</span>
          <BagIcon />
        </Link>
      </div>

      {/* Nav row */}
      <nav className="border-t border-black/10">
        <div className="max-w-screen-xl mx-auto px-5">
          <ul className="flex items-center justify-center gap-6 sm:gap-10 py-2.5">
            {navLinks.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="font-inter text-[10px] sm:text-xs font-semibold tracking-[0.2em] uppercase hover:underline underline-offset-4 decoration-2 transition-all duration-200"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
}
