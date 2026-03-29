import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { SiteShell } from "@/components/SiteShell";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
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
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-fh-ink-50 font-sans text-fh-ink-900">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
