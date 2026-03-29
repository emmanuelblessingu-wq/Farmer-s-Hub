"use client";

import { useState } from "react";
import { FadeIn } from "@/components/fh/fade-in";
import { SparkLine } from "@/components/fh/spark-line";
import { CROPS } from "@/lib/farmers-hub-data";
import { FH } from "@/lib/farmers-hub-tokens";

export default function PricesPage() {
  const [sel, setSel] = useState(0);

  return (
    <div className="flex flex-col gap-3.5">
      <div>
        <h1 className="font-display text-[22px] font-bold text-[#1A1A1A]">
          Market Prices
        </h1>
        <p className="text-[13px] text-[#757575]">
          Live data from AFEX, commodity exchanges & verified markets
        </p>
      </div>
      {CROPS.map((c, i) => {
        const up = c.price >= c.prev;
        const pct = (((c.price - c.prev) / c.prev) * 100).toFixed(1);
        const lineColor = up ? FH.g700 : FH.r800;
        return (
          <FadeIn key={c.name} delay={i * 50}>
            <button
              type="button"
              onClick={() => setSel(i)}
              className="flex w-full cursor-pointer items-center gap-3 rounded-[14px] border border-[#E0E0E0] px-4 py-3.5 text-left transition hover:border-[#66BB6A]"
              style={{
                background: sel === i ? FH.g50 : FH.white,
                borderColor: sel === i ? FH.g700 : "#E0E0E0",
              }}
            >
              <div
                className="flex size-11 shrink-0 items-center justify-center rounded-[10px] bg-white text-[22px] shadow-[0_1px_4px_rgba(0,0,0,0.06)]"
                aria-hidden
              >
                {c.icon}
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-[15px] font-bold">{c.name}</div>
                <div className="text-xs text-[#757575]">{c.mkt}</div>
              </div>
              <div className="mr-2 shrink-0 text-right">
                <div className="font-sans text-lg font-bold tabular-nums">
                  ₦{c.price.toLocaleString()}
                  <span className="text-[11px] font-normal text-[#757575]">
                    /{c.unit}
                  </span>
                </div>
                <div
                  className="text-[13px] font-bold"
                  style={{ color: lineColor }}
                >
                  {up ? "▲" : "▼"} {up ? "+" : ""}
                  {pct}%
                </div>
              </div>
              <SparkLine data={c.trend} color={lineColor} w={60} h={24} />
            </button>
          </FadeIn>
        );
      })}
    </div>
  );
}
