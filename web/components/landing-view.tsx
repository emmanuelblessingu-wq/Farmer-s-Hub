"use client";

import Link from "next/link";
import { Badge } from "@/components/fh/badge";
import { FadeIn } from "@/components/fh/fade-in";
import { FH } from "@/lib/farmers-hub-tokens";

const FEATURES = [
  {
    icon: "📊",
    title: "Market Prices",
    desc: "Live prices for 25+ crops from AFEX, Lagos Exchange, and verified markets. See what LBAs paid yesterday in your district.",
    href: "/prices",
  },
  {
    icon: "🏪",
    title: "Buyer Marketplace",
    desc: "Direct connection to processors, exporters, and institutional buyers. Escrow payments. No more LBA monopoly.",
    href: "/marketplace",
  },
  {
    icon: "🌤️",
    title: "Weather Intelligence",
    desc: "Farm-level 7-day forecasts with plain-language advisories — not just temperature numbers.",
    href: "/weather",
  },
  {
    icon: "📚",
    title: "Agricultural Research",
    desc: "Peer-reviewed science translated into step-by-step guides. In Yoruba, Pidgin, Hausa, and English. With audio.",
    href: "/research",
  },
  {
    icon: "🔥",
    title: "Economic Hot Takes",
    desc: "Tariff changes, EUDR requirements, subsidy announcements — what it means for your crop.",
    href: "/insights",
  },
  {
    icon: "👨‍🔬",
    title: "Expert Advisory",
    desc: "On-demand agronomists, vets, and financial advisors via chat, voice, or video. Rated by farmers.",
    href: "/experts",
  },
] as const;

const STATS = [
  ["25+", "Crops tracked live"],
  ["₦8,420", "Cocoa price/kg today"],
  ["3", "Experts online now"],
  ["15min", "Price refresh rate"],
] as const;

export function LandingView() {
  return (
    <div className="min-h-screen">
      <div
        className="relative flex min-h-screen flex-col overflow-hidden px-6"
        style={{
          background: `linear-gradient(165deg, ${FH.g900} 0%, ${FH.heroMid} 60%, #1A1A1A 100%)`,
        }}
      >
        <div
          className="pointer-events-none absolute -right-20 -top-[120px] size-[400px] rounded-full"
          style={{ background: "rgba(76,175,80,0.06)" }}
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -bottom-[60px] -left-[100px] size-[300px] rounded-full"
          style={{ background: "rgba(76,175,80,0.04)" }}
          aria-hidden
        />

        <div className="relative z-[2] flex items-center justify-between py-5">
          <div className="flex items-center gap-2.5">
            <span className="text-[28px]" aria-hidden>
              🌱
            </span>
            <span
              className="font-display text-xl font-bold tracking-tight text-white"
              style={{ letterSpacing: "-0.02em" }}
            >
              Farmers Hub
            </span>
          </div>
          <Link
            href="/dashboard"
            className="inline-flex min-h-11 items-center justify-center rounded-[10px] px-5 py-2.5 text-[13px] font-bold text-white outline-none transition hover:bg-[#2E7D32] focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1B5E20]"
            style={{ background: FH.g900, boxShadow: "0 1px 0 rgba(0,0,0,0.15)" }}
          >
            Launch App →
          </Link>
        </div>

        <div className="relative z-[2] mx-auto flex max-w-xl flex-1 flex-col justify-center pb-16 pt-4">
          <FadeIn>
            <Badge
              bg="rgba(76,175,80,0.15)"
              color={FH.g400}
              className="mb-5 text-xs"
            >
              Real-time market access for 500M+ farmers
            </Badge>
          </FadeIn>
          <FadeIn delay={100}>
            <h1
              className="font-display text-[clamp(2.25rem,6vw,3.5rem)] font-black leading-[1.08] tracking-tight text-white"
              style={{ letterSpacing: "-0.04em" }}
            >
              Know your price.
              <br />
              Find your buyer.
              <br />
              <span style={{ color: FH.g400 }}>Grow your future.</span>
            </h1>
          </FadeIn>
          <FadeIn delay={200}>
            <p className="mt-5 max-w-[480px] text-[17px] leading-relaxed text-white/70">
              One platform. Six tools. Real-time market prices, verified buyers,
              hyper-local weather, expert advice, agricultural research, and
              economic intelligence. Built for the farmer, not the corporation.
            </p>
          </FadeIn>
          <FadeIn delay={300}>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/dashboard"
                className="inline-flex min-h-14 items-center justify-center rounded-[10px] px-8 py-3.5 text-base font-bold outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1B5E20]"
                style={{ background: FH.g900, color: FH.white }}
              >
                Open Dashboard
              </Link>
              <Link
                href="/prices"
                className="inline-flex min-h-14 items-center justify-center rounded-[10px] border-2 border-white/30 bg-transparent px-7 py-3 text-base font-bold text-white outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                View Live Prices
              </Link>
            </div>
          </FadeIn>
          <FadeIn delay={400}>
            <div className="mt-12 flex flex-wrap gap-8">
              {STATS.map(([n, l]) => (
                <div key={l}>
                  <div
                    className="font-display text-[28px] font-bold"
                    style={{ color: FH.g400 }}
                  >
                    {n}
                  </div>
                  <div className="mt-0.5 text-xs text-white/50">{l}</div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-4xl">
          <FadeIn>
            <h2 className="text-center font-display text-[32px] font-bold text-[#1A1A1A]">
              Six tools, one platform
            </h2>
          </FadeIn>
          <FadeIn delay={50}>
            <p className="mx-auto mb-12 max-w-lg text-center text-base text-[#757575]">
              Everything a farmer needs to make better decisions, earn more, and
              lose less.
            </p>
          </FadeIn>
          <div className="grid gap-5 sm:grid-cols-2">
            {FEATURES.map((f, i) => (
              <FadeIn key={f.title} delay={i * 80}>
                <Link
                  href={f.href}
                  className="block rounded-[14px] border border-[#E0E0E0] bg-white p-6 transition hover:border-[#66BB6A] hover:shadow-[0_4px_20px_rgba(27,94,32,0.08)]"
                >
                  <span className="mb-3 block text-[32px]" aria-hidden>
                    {f.icon}
                  </span>
                  <h3 className="mb-1.5 text-[17px] font-bold">{f.title}</h3>
                  <p className="text-sm leading-relaxed text-[#757575]">
                    {f.desc}
                  </p>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section
        className="px-6 py-16 text-center"
        style={{ background: FH.g900 }}
      >
        <h2 className="font-display text-[28px] font-bold text-white">
          The information your farm deserves.
        </h2>
        <p className="mt-3 text-[15px] text-white/60">
          Free for smallholder farmers. Always.
        </p>
        <Link
          href="/dashboard"
          className="mt-6 inline-flex min-h-14 items-center justify-center rounded-[10px] px-9 py-3.5 text-base font-bold outline-none focus-visible:ring-2 focus-visible:ring-white"
          style={{ background: FH.white, color: FH.g900 }}
        >
          Get Started →
        </Link>
      </section>
    </div>
  );
}
