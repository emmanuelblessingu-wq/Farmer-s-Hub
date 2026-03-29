import type { Metadata } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import "./globals.css";

/* Typography matches FarmersHub_Complete.jsx (DM Sans + Fraunces, not Inter). */
const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "600", "700", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Farmers Hub",
    template: "%s · Farmers Hub",
  },
  description:
    "Real-time prices, buyers, weather, research, and expert advice — built for smallholders in Nigeria and beyond.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#FAFAF7] font-sans text-[#1A1A1A]">
        <div className="fh-grain pointer-events-none fixed inset-0 z-[9999] opacity-[0.03]" />
        {children}
      </body>
    </html>
  );
}
