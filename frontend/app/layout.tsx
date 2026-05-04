import type { Metadata } from "next";
import { Fraunces, Syne, DM_Sans, DM_Mono } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  weight: ["400", "700"],
  style: ["normal", "italic"],
});

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
  weight: ["400", "600", "700", "800"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
  weight: ["400", "500", "600"],
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  variable: "--font-dm-mono",
  display: "swap",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "ThriftHunter — Real deals. No scams.",
  description:
    "Find the best secondhand clothing deals from Vinted CZ, PL, and SK. Real savings vs retail prices, suspicious listing detection, and deal rankings.",
  keywords: ["vinted", "secondhand", "bazár", "oblečení", "slevy", "nejlepší ceny"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="cs"
      className={`${fraunces.variable} ${syne.variable} ${dmSans.variable} ${dmMono.variable}`}
    >
      <body className="antialiased bg-bg min-h-[100dvh]">{children}</body>
    </html>
  );
}
