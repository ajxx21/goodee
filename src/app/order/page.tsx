"use client";

import { useState } from "react";

type OrderItem = {
  name: string;
  price: number;
  category: string;
};

const orderItems: OrderItem[] = [
  { name: "Croissant au Beurre", price: 6, category: "Pastries" },
  { name: "Kouign-Amann", price: 7, category: "Pastries" },
  { name: "Almond Croissant", price: 8, category: "Pastries" },
  { name: "Pain au Chocolat", price: 7, category: "Pastries" },
  { name: "Classic Avo Toast", price: 18, category: "Breakfast" },
  { name: "Shakshuka", price: 22, category: "Breakfast" },
  { name: "Granola Bowl", price: 16, category: "Breakfast" },
  { name: "The GOODEE Burger", price: 24, category: "Lunch" },
  { name: "Vietnamese Noodle Bowl", price: 22, category: "Lunch" },
  { name: "Roast Pumpkin Salad", price: 20, category: "Lunch" },
  { name: "Cold Brew Coffee", price: 8, category: "Drinks" },
  { name: "Matcha Latte", price: 7, category: "Drinks" },
  { name: "House Espresso", price: 4, category: "Drinks" },
];

const categories = ["All", "Pastries", "Breakfast", "Lunch", "Drinks"];
const locations = ["Surry Hills", "Bondi", "Newtown"];

export default function OrderPage() {
  const [mode, setMode] = useState<"pickup" | "delivery">("pickup");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [cart, setCart] = useState<Record<string, number>>({});
  const [selectedLocation, setSelectedLocation] = useState(locations[0]);

  function addToCart(name: string) {
    setCart((prev) => ({ ...prev, [name]: (prev[name] ?? 0) + 1 }));
  }

  function removeFromCart(name: string) {
    setCart((prev) => {
      const next = { ...prev };
      if (next[name] > 1) next[name]--;
      else delete next[name];
      return next;
    });
  }

  const filtered =
    selectedCategory === "All"
      ? orderItems
      : orderItems.filter((i) => i.category === selectedCategory);

  const cartItems = Object.entries(cart).map(([name, qty]) => {
    const item = orderItems.find((i) => i.name === name)!;
    return { name, qty, subtotal: item.price * qty };
  });

  const total = cartItems.reduce((s, i) => s + i.subtotal, 0);
  const itemCount = cartItems.reduce((s, i) => s + i.qty, 0);

  return (
    <>
      {/* ── PAGE HEADER ──────────────────────────────────────────── */}
      <section className="border-b-2 border-black">
        <div className="max-w-screen-xl mx-auto px-6 pt-14 pb-12">
          <p className="font-inter text-[10px] font-bold tracking-[0.4em] uppercase text-black/40 mb-3">
            Order Online
          </p>
          <h1 className="font-anton text-[clamp(3.5rem,11vw,8rem)] leading-[0.88] tracking-tighter">
            ORDER
            <br />
            ONLINE ☺
          </h1>
        </div>

        {/* Mode toggle + Location */}
        <div className="border-t-2 border-black">
          <div className="max-w-screen-xl mx-auto px-6 flex flex-col sm:flex-row sm:items-center gap-0 divide-y-2 sm:divide-y-0 sm:divide-x-2 divide-black">
            {/* Pickup / Delivery */}
            <div className="flex divide-x-2 divide-black sm:border-r-2 border-black">
              {(["pickup", "delivery"] as const).map((m) => (
                <button
                  key={m}
                  onClick={() => setMode(m)}
                  className={`font-inter text-[11px] font-bold tracking-[0.25em] uppercase px-6 py-4 transition-colors duration-200 ${
                    mode === m ? "bg-black text-white" : "bg-white text-black hover:bg-black/5"
                  }`}
                >
                  {m === "pickup" ? "Pickup" : "Delivery"}
                </button>
              ))}
            </div>

            {/* Location selector */}
            {mode === "pickup" && (
              <div className="flex divide-x-2 divide-black overflow-x-auto scrollbar-hide">
                {locations.map((loc) => (
                  <button
                    key={loc}
                    onClick={() => setSelectedLocation(loc)}
                    className={`flex-shrink-0 font-inter text-[11px] font-bold tracking-[0.2em] uppercase px-6 py-4 transition-colors duration-200 ${
                      selectedLocation === loc
                        ? "bg-black text-white"
                        : "bg-white text-black hover:bg-black/5"
                    }`}
                  >
                    {loc}
                  </button>
                ))}
              </div>
            )}

            {mode === "delivery" && (
              <div className="px-6 py-4">
                <p className="font-inter text-[11px] text-black/50 tracking-widest uppercase">
                  Delivery via DoorDash — enter your address at checkout
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── MAIN AREA ─────────────────────────────────────────────── */}
      <div className="max-w-screen-xl mx-auto px-6 grid lg:grid-cols-3 gap-0 lg:divide-x-2 divide-black border-b-2 border-black">
        {/* Items (2/3) */}
        <div className="lg:col-span-2 pb-10 lg:pr-0">
          {/* Category filter */}
          <div className="flex gap-0 border-b-2 border-black overflow-x-auto scrollbar-hide sticky top-[120px] bg-white z-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`flex-shrink-0 font-inter text-[10px] font-bold tracking-[0.2em] uppercase px-5 py-3 border-r-2 border-black transition-colors duration-200 ${
                  selectedCategory === cat
                    ? "bg-black text-white"
                    : "hover:bg-black/5"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Items list */}
          <div className="divide-y-2 divide-black">
            {filtered.map((item) => {
              const qty = cart[item.name] ?? 0;
              return (
                <div
                  key={item.name}
                  className="flex items-center justify-between px-0 py-5 gap-4"
                >
                  <div className="flex-1">
                    <div className="font-anton text-xl md:text-2xl tracking-tight">
                      {item.name}
                    </div>
                    <div className="font-inter text-xs text-black/40 tracking-widest uppercase mt-0.5">
                      {item.category}
                    </div>
                  </div>
                  <div className="flex items-center gap-4 flex-shrink-0">
                    <span className="font-anton text-xl">${item.price}</span>
                    {qty === 0 ? (
                      <button
                        onClick={() => addToCart(item.name)}
                        className="w-9 h-9 border-2 border-black flex items-center justify-center font-inter text-xl font-bold hover:bg-black hover:text-white transition-colors duration-200"
                        aria-label={`Add ${item.name}`}
                      >
                        +
                      </button>
                    ) : (
                      <div className="flex items-center gap-0 border-2 border-black">
                        <button
                          onClick={() => removeFromCart(item.name)}
                          className="w-9 h-9 flex items-center justify-center font-inter text-xl font-bold hover:bg-black hover:text-white transition-colors duration-200"
                          aria-label="Decrease"
                        >
                          −
                        </button>
                        <span className="w-9 h-9 flex items-center justify-center font-inter text-sm font-bold border-x-2 border-black">
                          {qty}
                        </span>
                        <button
                          onClick={() => addToCart(item.name)}
                          className="w-9 h-9 flex items-center justify-center font-inter text-xl font-bold hover:bg-black hover:text-white transition-colors duration-200"
                          aria-label="Increase"
                        >
                          +
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Cart (1/3) */}
        <aside className="lg:col-span-1 lg:pl-8 py-8 lg:sticky lg:top-[120px] lg:max-h-[calc(100vh-120px)] lg:overflow-y-auto">
          <h2 className="font-anton text-3xl tracking-tighter mb-6">
            YOUR ORDER
          </h2>

          {cartItems.length === 0 ? (
            <div className="border-2 border-black/10 p-8 text-center">
              <p className="font-inter text-2xl mb-2" aria-hidden="true">
                ☺
              </p>
              <p className="font-inter text-sm text-black/40">
                Nothing yet — add something delicious.
              </p>
            </div>
          ) : (
            <div className="border-2 border-black">
              {/* Items */}
              <div className="divide-y-2 divide-black">
                {cartItems.map(({ name, qty, subtotal }) => (
                  <div key={name} className="flex justify-between items-center px-5 py-4">
                    <div>
                      <p className="font-inter text-sm font-semibold leading-tight">{name}</p>
                      <p className="font-inter text-xs text-black/40">× {qty}</p>
                    </div>
                    <span className="font-anton text-lg">${subtotal}</span>
                  </div>
                ))}
              </div>

              {/* Summary */}
              <div className="border-t-2 border-black px-5 py-4 space-y-2">
                <div className="flex justify-between font-inter text-xs text-black/50 uppercase tracking-widest">
                  <span>Subtotal ({itemCount} item{itemCount !== 1 ? "s" : ""})</span>
                  <span>${total.toFixed(2)}</span>
                </div>
                {mode === "delivery" && (
                  <div className="flex justify-between font-inter text-xs text-black/50 uppercase tracking-widest">
                    <span>Delivery</span>
                    <span>$4.99</span>
                  </div>
                )}
              </div>

              {/* Total */}
              <div className="border-t-2 border-black px-5 py-4 flex justify-between items-baseline">
                <span className="font-inter text-xs font-bold tracking-[0.2em] uppercase">Total</span>
                <span className="font-anton text-3xl">
                  ${(total + (mode === "delivery" ? 4.99 : 0)).toFixed(2)}
                </span>
              </div>

              {/* CTA */}
              <button
                className="w-full bg-black text-white font-inter text-xs font-bold tracking-[0.3em] uppercase py-5 hover:bg-white hover:text-black border-t-2 border-black transition-colors duration-200"
              >
                Proceed to Checkout →
              </button>
            </div>
          )}

          {/* Info */}
          <div className="mt-6 space-y-2">
            <p className="font-inter text-[10px] text-black/40 tracking-widest uppercase">
              {mode === "pickup"
                ? `Ready in ~20 min · ${selectedLocation}`
                : "Delivery in 30–45 min"}
            </p>
            <p className="font-inter text-[10px] text-black/40 tracking-widest uppercase">
              Orders accepted until 30 min before closing
            </p>
          </div>
        </aside>
      </div>
    </>
  );
}
