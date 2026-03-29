"use client";

import { useState } from "react";
import { Badge } from "@/components/fh/badge";
import { FadeIn } from "@/components/fh/fade-in";
import { HOTTAKES } from "@/lib/farmers-hub-data";
import { FH } from "@/lib/farmers-hub-tokens";

export default function InsightsPage() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="flex flex-col gap-3.5">
      <div>
        <h1 className="font-display text-[22px] font-bold text-[#1A1A1A]">
          Hot Takes
        </h1>
        <p className="text-[13px] text-[#757575]">
          Policy, trade & economic intelligence for your crops
        </p>
      </div>

      {HOTTAKES.map((h, i) => (
        <FadeIn key={h.id} delay={i * 60}>
          <button
            type="button"
            onClick={() => setOpen(open === h.id ? null : h.id)}
            className="w-full cursor-pointer rounded-[14px] border border-[#E0E0E0] bg-white p-[18px] text-left transition hover:border-[#66BB6A]"
            style={{ borderLeftWidth: 4, borderLeftColor: h.tc }}
          >
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <Badge bg={h.tc} color={FH.white}>
                {h.tag}
              </Badge>
              <span className="text-xs text-[#757575]">{h.date}</span>
              <span className="ml-auto text-xs text-[#757575]">
                Affects: {h.crop}
              </span>
            </div>
            <h3 className="text-base font-bold leading-snug">{h.title}</h3>
            {open === h.id ? (
              <div className="mt-3 border-t border-[#E0E0E0] pt-3 text-sm leading-relaxed text-[#4A4A4A]">
                {h.body}
              </div>
            ) : null}
          </button>
        </FadeIn>
      ))}
    </div>
  );
}
