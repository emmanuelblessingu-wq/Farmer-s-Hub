"use client";

import { useState } from "react";
import { Badge } from "@/components/fh/badge";
import { FadeIn } from "@/components/fh/fade-in";
import { ARTICLES } from "@/lib/farmers-hub-data";
import { FH } from "@/lib/farmers-hub-tokens";

const LANGS = ["EN", "YO", "PC", "HA"] as const;

export default function ResearchPage() {
  const [lang, setLang] = useState<(typeof LANGS)[number]>("EN");

  return (
    <div className="flex flex-col gap-3.5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h1 className="font-display text-[22px] font-bold text-[#1A1A1A]">
            Learn
          </h1>
          <p className="text-[13px] text-[#757575]">
            Research-backed knowledge in your language
            <span className="sr-only"> Selected preview: {lang}</span>
          </p>
        </div>
        <div
          className="flex shrink-0 overflow-hidden rounded-lg border-[1.5px] border-[#E0E0E0]"
          role="group"
          aria-label="Content language"
        >
          {LANGS.map((l) => (
            <button
              key={l}
              type="button"
              onClick={() => setLang(l)}
              className={`border-0 px-3 py-1.5 text-[11px] font-bold outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#2E7D32] ${
                lang === l
                  ? "bg-[#2E7D32] text-white"
                  : "bg-white text-[#757575]"
              }`}
            >
              {l}
            </button>
          ))}
        </div>
      </div>

      <FadeIn>
        <div
          className="rounded-[14px] p-[22px] text-white"
          style={{ background: `linear-gradient(135deg, ${FH.b800}, #0D47A1)` }}
        >
          <div className="mb-1 text-[17px] font-bold">🔬 AI Crop Doctor</div>
          <p className="mb-3.5 text-[13px] leading-snug opacity-85">
            Snap a photo of a diseased plant for instant diagnosis and treatment
            recommendations.
          </p>
          <button
            type="button"
            className="cursor-pointer rounded-[10px] border-none px-6 py-3 text-sm font-bold outline-none focus-visible:ring-2 focus-visible:ring-white"
            style={{ background: FH.white, color: FH.b800 }}
          >
            📸 Open Camera
          </button>
        </div>
      </FadeIn>

      {ARTICLES.map((a, i) => (
        <FadeIn key={a.id} delay={i * 50}>
          <div className="cursor-pointer rounded-[14px] border border-[#E0E0E0] bg-white p-4 transition hover:border-[#66BB6A]">
            <div className="mb-2 flex flex-wrap gap-1.5">
              <Badge bg={FH.g50} color={FH.g700}>
                {a.cat}
              </Badge>
              <Badge bg={FH.earth50} color={FH.earth}>
                {a.crop}
              </Badge>
              {a.tag ? (
                <Badge
                  bg={
                    a.tag === "Urgent"
                      ? FH.r50
                      : a.tag === "Featured"
                        ? FH.b50
                        : FH.g50
                  }
                  color={
                    a.tag === "Urgent"
                      ? FH.r800
                      : a.tag === "Featured"
                        ? FH.b800
                        : FH.g700
                  }
                >
                  {a.tag}
                </Badge>
              ) : null}
            </div>
            <h3 className="mb-2 text-[15px] font-bold leading-snug">
              {a.title}
            </h3>
            <div className="flex gap-3 text-xs text-[#757575]">
              <span>⏱ {a.time}</span>
              {a.aud ? <span>🔊 Audio</span> : null}
              {a.vid ? <span>🎥 Video</span> : null}
            </div>
          </div>
        </FadeIn>
      ))}
    </div>
  );
}
