"use client";

import { Badge } from "@/components/fh/badge";
import { FadeIn } from "@/components/fh/fade-in";
import { WX } from "@/lib/farmers-hub-data";
import { FH } from "@/lib/farmers-hub-tokens";

export default function WeatherPage() {
  return (
    <div className="flex flex-col gap-4">
      <div>
        <h1 className="font-display text-[22px] font-bold text-[#1A1A1A]">
          Weather Intelligence
        </h1>
      </div>

      <FadeIn>
        <div
          className="rounded-2xl p-6 text-white"
          style={{
            background: `linear-gradient(135deg, ${FH.g900}, ${FH.heroMid})`,
          }}
        >
          <div className="mb-2 text-[13px] opacity-70">
            📍 {WX.loc} · Updated 30 min ago
          </div>
          <div className="flex items-center gap-5">
            <div className="font-display text-[56px] font-bold leading-none">
              {WX.temp}°
            </div>
            <div>
              <div className="text-[15px]">Feels like {WX.feels}°C</div>
              <div className="text-sm opacity-70">
                Humidity {WX.hum}% · Wind {WX.wind}
              </div>
            </div>
          </div>
        </div>
      </FadeIn>

      <FadeIn delay={100}>
        <div
          className="rounded-[14px] border border-[#FFE0B2] bg-white p-4"
          style={{ background: FH.a50 }}
        >
          <Badge
            bg="rgba(230,81,0,0.15)"
            color={FH.a800}
            className="mb-2"
          >
            ⚠ FARMING ADVISORY
          </Badge>
          <p className="text-[15px] font-semibold leading-snug text-[#1A1A1A]">
            {WX.adv}
          </p>
          <p className="mt-2 text-xs text-[#757575]">
            Source: NiMet + Open-Meteo satellite data
          </p>
        </div>
      </FadeIn>

      <h2 className="text-base font-bold text-[#1A1A1A]">7-Day Forecast</h2>

      {WX.fc.map((d, i) => (
        <FadeIn key={d.d} delay={150 + i * 40}>
          <div
            className="flex items-center gap-3.5 rounded-[14px] border border-[#E0E0E0] bg-white px-4 py-3"
            style={{
              borderColor: i === 0 ? FH.g700 : "#E0E0E0",
              background: i === 0 ? FH.g50 : FH.white,
            }}
          >
            <div
              className="w-9 text-[13px] font-bold"
              style={{ color: i === 0 ? FH.g700 : FH.ink6 }}
            >
              {d.d}
            </div>
            <span className="text-[28px]" aria-hidden>
              {d.ic}
            </span>
            <div className="flex flex-1 items-baseline gap-2">
              <span className="text-[17px] font-bold">{d.hi}°</span>
              <span className="text-sm text-[#757575]">{d.lo}°</span>
            </div>
            <div className="w-20 shrink-0">
              <div className="h-1.5 rounded bg-[#E0E0E0]">
                <div
                  className="h-1.5 rounded transition-[width] duration-500"
                  style={{
                    width: `${d.r}%`,
                    background:
                      d.r > 70 ? FH.r800 : d.r > 40 ? FH.a800 : FH.g500,
                  }}
                />
              </div>
              <div className="mt-1 text-right text-[11px] text-[#757575]">
                💧 {d.r}%
              </div>
            </div>
          </div>
        </FadeIn>
      ))}
    </div>
  );
}
