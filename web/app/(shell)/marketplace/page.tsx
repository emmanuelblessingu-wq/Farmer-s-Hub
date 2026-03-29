"use client";

import { useState } from "react";
import { Badge } from "@/components/fh/badge";
import { FadeIn } from "@/components/fh/fade-in";
import { Stars } from "@/components/fh/stars";
import { LISTINGS } from "@/lib/farmers-hub-data";
import { FH } from "@/lib/farmers-hub-tokens";

const STS = {
  active: { bg: FH.g50, c: FH.g700, l: "Active" },
  matched: { bg: FH.b50, c: FH.b800, l: "Matched" },
  in_transit: { bg: FH.a50, c: FH.a800, l: "In Transit" },
  sold: { bg: FH.ink1, c: FH.ink4, l: "Sold" },
} as const;

export default function MarketplacePage() {
  const [f, setF] = useState<string>("all");
  const items =
    f === "all" ? LISTINGS : LISTINGS.filter((l) => l.status === f);

  return (
    <div className="flex flex-col gap-3.5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h1 className="font-display text-[22px] font-bold text-[#1A1A1A]">
            Marketplace
          </h1>
          <p className="text-[13px] text-[#757575]">
            Connect directly with verified buyers
          </p>
        </div>
        <button
          type="button"
          className="shrink-0 rounded-[10px] border-none px-[18px] py-2.5 text-[13px] font-bold text-white outline-none transition focus-visible:ring-2 focus-visible:ring-[#2E7D32]"
          style={{ background: FH.g900 }}
        >
          + New Listing
        </button>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {[
          { k: "all", l: "All" },
          { k: "active", l: "Active" },
          { k: "matched", l: "Matched" },
          { k: "in_transit", l: "In Transit" },
          { k: "sold", l: "Sold" },
        ].map((x) => (
          <button
            key={x.k}
            type="button"
            onClick={() => setF(x.k)}
            className={`shrink-0 whitespace-nowrap rounded-full border-[1.5px] px-4 py-2 text-[13px] font-semibold outline-none transition focus-visible:ring-2 focus-visible:ring-[#2E7D32] ${
              f === x.k
                ? "border-[#1B5E20] bg-[#1B5E20] text-white"
                : "border-[#E0E0E0] bg-white text-[#4A4A4A]"
            }`}
          >
            {x.l}
          </button>
        ))}
      </div>

      {items.map((l, i) => {
        const st = STS[l.status];
        return (
          <FadeIn key={l.id} delay={i * 60}>
            <div
              className="rounded-[14px] border border-[#E0E0E0] bg-white p-4 transition hover:border-[#66BB6A]"
              style={{
                borderLeftWidth: l.status === "matched" ? 4 : 1,
                borderLeftColor:
                  l.status === "matched" ? FH.g700 : "#E0E0E0",
              }}
            >
              <div className="flex gap-3.5">
                <div
                  className="flex size-14 shrink-0 items-center justify-center rounded-xl text-[28px]"
                  style={{ background: FH.g50 }}
                  aria-hidden
                >
                  {l.icon}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-base font-bold">{l.crop}</span>
                    <Badge bg={st.bg} color={st.c}>
                      {st.l}
                    </Badge>
                  </div>
                  <div className="mt-1 text-[13px] text-[#4A4A4A]">
                    {l.qty} · Grade {l.grade} · {l.loc}
                  </div>
                  <div className="mt-2.5 flex items-center justify-between gap-2">
                    <span className="font-sans text-[19px] font-bold tabular-nums text-[#1B5E20]">
                      ₦{l.price.toLocaleString()}/
                      {l.crop === "Palm Oil" ? "L" : "kg"}
                    </span>
                    <span className="text-xs text-[#757575]">
                      <Stars r={l.rating} /> {l.rating} ·{" "}
                      {l.farmer.split(" ")[0]}
                    </span>
                  </div>
                  {l.bids > 0 ? (
                    <div
                      className="mt-2 text-xs font-semibold"
                      style={{ color: FH.b800 }}
                    >
                      🔥 {l.bids} buyer bid{l.bids > 1 ? "s" : ""} · {l.time}
                    </div>
                  ) : null}
                </div>
              </div>
            </div>
          </FadeIn>
        );
      })}
    </div>
  );
}
