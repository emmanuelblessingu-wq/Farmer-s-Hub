"use client";

import { useState } from "react";
import { Badge } from "@/components/fh/badge";
import { FadeIn } from "@/components/fh/fade-in";
import { Stars } from "@/components/fh/stars";
import { StatusDot } from "@/components/fh/status-dot";
import { EXPERTS } from "@/lib/farmers-hub-data";
import { FH } from "@/lib/farmers-hub-tokens";

const SPECS = [
  "All",
  "Agronomy",
  "Pest Management",
  "Financial Advisory",
  "Soil Science",
  "Veterinary",
] as const;

export default function ExpertsPage() {
  const [spec, setSpec] = useState<string>("All");
  const [expanded, setExpanded] = useState<number | null>(null);
  const filtered =
    spec === "All"
      ? EXPERTS
      : EXPERTS.filter((e) => e.spec === spec);

  return (
    <div className="flex flex-col gap-3.5">
      <div>
        <h1 className="font-display text-[22px] font-bold text-[#1A1A1A]">
          Expert Advisory
        </h1>
        <p className="text-[13px] text-[#757575]">
          Verified agronomists, vets & financial advisors on demand
        </p>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {SPECS.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setSpec(s)}
            className={`shrink-0 whitespace-nowrap rounded-full border-[1.5px] px-4 py-2 text-[13px] font-semibold outline-none transition focus-visible:ring-2 focus-visible:ring-[#2E7D32] ${
              spec === s
                ? "border-[#1B5E20] bg-[#1B5E20] text-white"
                : "border-[#E0E0E0] bg-white text-[#4A4A4A]"
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      {filtered.map((e, i) => (
        <FadeIn key={e.id} delay={i * 60}>
          <div className="overflow-hidden rounded-[14px] border border-[#E0E0E0] bg-white p-[18px] transition hover:border-[#66BB6A]">
            <div className="flex gap-3.5">
              <div className="relative shrink-0">
                <div
                  className="flex size-14 items-center justify-center rounded-full border-2 border-white text-[28px] shadow-[0_2px_8px_rgba(0,0,0,0.08)]"
                  style={{ background: FH.g50 }}
                  aria-hidden
                >
                  {e.av}
                </div>
                <div className="absolute -bottom-0.5 -right-0.5">
                  <StatusDot on={e.on} />
                </div>
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-base font-bold">{e.name}</div>
                <div
                  className="text-[13px] font-semibold"
                  style={{ color: FH.g700 }}
                >
                  {e.spec}
                </div>
                <div className="text-xs text-[#757575]">{e.focus}</div>
                <div className="mt-1.5 flex flex-wrap items-center gap-2">
                  <span className="text-[13px]" style={{ color: FH.earth }}>
                    <Stars r={e.rat} /> {e.rat}
                  </span>
                  <span className="text-xs text-[#757575]">
                    ({e.rev} reviews)
                  </span>
                  {e.lang.map((l) => (
                    <Badge
                      key={l}
                      bg={FH.ink1}
                      color={FH.ink6}
                      className="px-1.5 py-px text-[10px]"
                    >
                      {l}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
            {expanded === e.id ? (
              <div
                className="mt-3 rounded-lg p-3 text-[13px] leading-snug text-[#4A4A4A]"
                style={{ background: FH.ink1 }}
              >
                {e.bio}
              </div>
            ) : null}
            <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-[#E0E0E0] pt-3.5">
              <div>
                <span className="text-lg font-bold">
                  ₦{e.fee.toLocaleString()}
                </span>
                <span className="text-xs text-[#757575]">/session</span>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setExpanded(expanded === e.id ? null : e.id)
                  }
                  className="rounded-[10px] border-[1.5px] border-[#E0E0E0] bg-transparent px-3.5 py-2 text-xs font-semibold text-[#4A4A4A] outline-none focus-visible:ring-2 focus-visible:ring-[#2E7D32]"
                >
                  Profile
                </button>
                <button
                  type="button"
                  className={`rounded-[10px] px-[18px] py-2 text-xs font-bold outline-none focus-visible:ring-2 focus-visible:ring-[#2E7D32] ${
                    e.on
                      ? "border-none text-white"
                      : "border-[1.5px] border-[#E0E0E0] bg-transparent text-[#4A4A4A] opacity-60"
                  }`}
                  style={e.on ? { background: FH.g900 } : undefined}
                >
                  {e.on ? "Book Now" : "Notify Me"}
                </button>
              </div>
            </div>
          </div>
        </FadeIn>
      ))}
    </div>
  );
}
