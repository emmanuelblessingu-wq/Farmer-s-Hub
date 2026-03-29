"use client";

import Link from "next/link";
import { Badge } from "@/components/fh/badge";
import { FadeIn } from "@/components/fh/fade-in";
import { SparkLine } from "@/components/fh/spark-line";
import { CROPS, HOTTAKES, WX } from "@/lib/farmers-hub-data";
import { FH } from "@/lib/farmers-hub-tokens";

export default function DashboardPage() {
  const crop = CROPS[0];
  const pct = (((crop.price - crop.prev) / crop.prev) * 100).toFixed(1);
  const up = crop.price >= crop.prev;
  const lineColor = up ? FH.g700 : FH.r800;

  return (
    <div className="flex flex-col gap-4">
      <FadeIn>
        <h1 className="font-display text-2xl font-bold text-[#1A1A1A]">
          Good morning, Adebayo 👋
        </h1>
        <p className="mt-0.5 text-sm text-[#757575]">
          Here&apos;s what matters for your farm today.
        </p>
      </FadeIn>

      <FadeIn delay={100}>
        <div
          className="rounded-[14px] border border-[#E0E0E0] bg-white p-5 transition hover:border-[#66BB6A]"
          style={{
            background: `linear-gradient(135deg, ${FH.g50} 0%, ${FH.white} 100%)`,
          }}
        >
          <div className="mb-3 flex items-center justify-between">
            <Badge bg={FH.g50} color={FH.g700}>
              Your Primary Crop
            </Badge>
            <span className="text-[11px] text-[#757575]">
              AFEX Lagos · 2 min ago
            </span>
          </div>
          <div className="flex items-center gap-3.5">
            <div
              className="flex size-[52px] shrink-0 items-center justify-center rounded-xl bg-white text-[28px] shadow-[0_2px_8px_rgba(0,0,0,0.06)]"
              aria-hidden
            >
              {crop.icon}
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-[13px] font-semibold text-[#4A4A4A]">
                {crop.name}
              </div>
              <div className="font-sans text-[34px] font-bold tabular-nums leading-none tracking-tight text-[#1A1A1A]">
                ₦{crop.price.toLocaleString()}
                <span className="text-[15px] font-normal text-[#757575]">
                  /kg
                </span>
              </div>
            </div>
            <div className="shrink-0 text-right">
              <div
                className="text-base font-bold"
                style={{ color: lineColor }}
              >
                {up ? "▲" : "▼"} {up ? "+" : ""}
                {pct}%
              </div>
              <SparkLine data={crop.trend} color={lineColor} w={80} h={32} />
              <div className="mt-0.5 text-[10px] text-[#757575]">
                7-day trend
              </div>
            </div>
          </div>
          <div className="mt-3.5 border-t border-[#E0E0E0] pt-2.5 text-xs text-[#757575]">
            International: {crop.intl}
          </div>
        </div>
      </FadeIn>

      <FadeIn delay={200}>
        <div
          className="rounded-[14px] border border-[#FFE0B2] p-4"
          style={{ background: FH.a50, borderLeftWidth: 4, borderLeftColor: FH.a800 }}
        >
          <div className="flex gap-3">
            <span className="text-[32px]" aria-hidden>
              ⛈️
            </span>
            <div className="min-w-0 flex-1">
              <div className="mb-1 flex flex-wrap items-center gap-2">
                <Badge bg="rgba(230,81,0,0.12)" color={FH.a800}>
                  ⚠ CAUTION
                </Badge>
                <span className="text-[11px] text-[#757575]">{WX.loc}</span>
              </div>
              <p className="text-sm font-semibold leading-snug text-[#1A1A1A]">
                {WX.adv}
              </p>
            </div>
          </div>
          <div className="mt-3 flex gap-1.5 overflow-x-auto pb-1">
            {WX.fc.map((d, i) => (
              <div
                key={d.d}
                className="min-w-[52px] shrink-0 rounded-lg px-1 py-1.5 text-center"
                style={{
                  background: i === 0 ? "rgba(255,255,255,0.8)" : "transparent",
                  border:
                    i === 0
                      ? `2px solid ${FH.g700}`
                      : "2px solid transparent",
                }}
              >
                <div
                  className="text-[10px] font-bold"
                  style={{ color: i === 0 ? FH.g700 : FH.ink4 }}
                >
                  {d.d}
                </div>
                <div className="my-0.5 text-xl" aria-hidden>
                  {d.ic}
                </div>
                <div className="text-xs font-bold text-[#1A1A1A]">
                  {d.hi}°
                </div>
                <div className="mt-0.5 h-[3px] rounded-sm bg-black/[0.08]">
                  <div
                    className="h-[3px] rounded-sm"
                    style={{
                      width: `${d.r}%`,
                      background:
                        d.r > 70 ? FH.r800 : d.r > 40 ? FH.a800 : FH.g500,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </FadeIn>

      <FadeIn delay={300}>
        <div className="grid grid-cols-2 gap-3">
          {[
            {
              i: "📊",
              l: "All Prices",
              d: "25 crops live",
              c: FH.g50,
              href: "/prices",
            },
            {
              i: "🏪",
              l: "Marketplace",
              d: "3 buyer matches",
              c: FH.b50,
              href: "/marketplace",
            },
            {
              i: "📚",
              l: "Learn",
              d: "New: EUDR guide",
              c: FH.earth50,
              href: "/research",
            },
            {
              i: "👨‍🔬",
              l: "Ask Expert",
              d: "4 online now",
              c: "#F3E5F5",
              href: "/experts",
            },
          ].map((a) => (
            <Link
              key={a.l}
              href={a.href}
              className="rounded-[14px] border border-[#E0E0E0] p-4 transition hover:border-[#66BB6A]"
              style={{
                background: `linear-gradient(135deg, ${a.c} 0%, ${FH.white} 100%)`,
              }}
            >
              <span className="text-[26px]" aria-hidden>
                {a.i}
              </span>
              <div className="mt-1.5 text-[15px] font-bold">{a.l}</div>
              <div className="mt-0.5 text-xs text-[#757575]">{a.d}</div>
            </Link>
          ))}
        </div>
      </FadeIn>

      <FadeIn delay={400}>
        <div
          className="rounded-[14px] border border-[#E0E0E0] bg-white p-4"
          style={{ borderLeftWidth: 4, borderLeftColor: FH.r800 }}
        >
          <div className="mb-1.5 flex items-center gap-2">
            <Badge bg={FH.r800} color={FH.white}>
              URGENT
            </Badge>
            <span className="text-xs text-[#757575]">Mar 28</span>
          </div>
          <p className="text-[15px] font-bold leading-snug">
            {HOTTAKES[0].title}
          </p>
          <p className="mt-1 text-xs text-[#757575]">
            Affects: {HOTTAKES[0].crop}
          </p>
        </div>
      </FadeIn>
    </div>
  );
}
