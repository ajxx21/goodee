export default function Marquee() {
  const text =
    "NOW OPEN  ☺  ORDER ONLINE  ☺  FRESH MADE DAILY  ☺  9 MENU OPTIONS + 3 DRINKS  ☺  DINE IN OR TAKE AWAY  ☺  GOODEE — FEEL GOOD FOOD  ☺  ";

  return (
    <div className="bg-black text-white overflow-hidden" style={{ height: "38px" }} aria-hidden="true">
      <div className="flex whitespace-nowrap animate-marquee font-inter text-[13px] tracking-[0.1em] font-bold uppercase" style={{ height: "38px", alignItems: "center", display: "flex" }}>
        <span className="flex-shrink-0">{text}</span>
        <span className="flex-shrink-0">{text}</span>
        <span className="flex-shrink-0">{text}</span>
        <span className="flex-shrink-0">{text}</span>
      </div>
    </div>
  );
}
