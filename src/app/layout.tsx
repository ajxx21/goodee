import type { Metadata } from "next";
import { Anton, Inter } from "next/font/google";
import "./globals.css";
import Marquee from "@/components/Marquee";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import NewsletterPopup from "@/components/NewsletterPopup";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "GOODEE — Premium Artisan Food",
  description:
    "Real food. Real good. Artisan food crafted daily with seasonal ingredients.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={`${anton.variable} ${inter.variable} bg-white text-black font-inter antialiased`}
      >
        <Marquee />
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <NewsletterPopup />
      </body>
    </html>
  );
}
