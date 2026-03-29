"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { FH } from "@/lib/farmers-hub-tokens";

const NAV_MAIN = [
  { href: "/dashboard", k: "home", i: "🏠", l: "Home" },
  { href: "/prices", k: "prices", i: "📊", l: "Prices" },
  { href: "/marketplace", k: "market", i: "🏪", l: "Market" },
  { href: "/weather", k: "weather", i: "🌤️", l: "Weather" },
  { href: "/research", k: "learn", i: "📚", l: "Learn" },
] as const;

const NAV_MORE = [
  { href: "/experts", k: "experts", i: "👨‍🔬", l: "Experts" },
  { href: "/insights", k: "hottakes", i: "🔥", l: "Hot Takes" },
] as const;

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [moreOpen, setMoreOpen] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    contentRef.current?.scrollTo(0, 0);
  }, [pathname]);

  const isActive = (href: string) =>
    href === "/dashboard"
      ? pathname === "/dashboard"
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <div
      className="relative mx-auto flex h-[100dvh] max-w-[480px] flex-col overflow-hidden shadow-[0_0_60px_rgba(0,0,0,0.08)]"
      style={{ background: FH.bg }}
    >
      <div
        className="z-10 flex shrink-0 items-center justify-between px-4 py-3"
        style={{ background: FH.g900 }}
      >
        <Link
          href="/"
          className="flex min-h-11 min-w-[44px] items-center gap-2.5 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1B5E20]"
        >
          <span className="text-[22px]" aria-hidden>
            🌱
          </span>
          <div>
            <div
              className="font-display text-base font-bold tracking-tight text-white"
              style={{ letterSpacing: "-0.03em" }}
            >
              Farmers Hub
            </div>
            <div
              className="text-[9px] uppercase tracking-wide text-white/50"
              style={{ letterSpacing: "0.05em" }}
            >
              Real-time market access
            </div>
          </div>
        </Link>
        <div className="flex items-center gap-3.5">
          <button
            type="button"
            className="relative cursor-pointer rounded-md p-1 outline-none focus-visible:ring-2 focus-visible:ring-white"
            aria-label="Notifications"
          >
            <span className="text-lg brightness-0 invert" aria-hidden>
              🔔
            </span>
            <span
              className="absolute -right-1 -top-0.5 size-2 rounded-full border-[1.5px] border-[#1B5E20]"
              style={{ background: FH.r800 }}
            />
          </button>
          <div
            className="flex size-[30px] cursor-pointer items-center justify-center rounded-full text-[13px] font-bold text-white outline-none focus-visible:ring-2 focus-visible:ring-white"
            style={{ background: "rgba(255,255,255,0.15)" }}
            role="img"
            aria-label="Account"
          >
            AO
          </div>
        </div>
      </div>

      <div
        ref={contentRef}
        className="min-h-0 flex-1 overflow-y-auto px-4 pb-24 pt-4 [scrollbar-width:thin]"
      >
        {children}
      </div>

      <nav
        className="absolute bottom-0 left-0 right-0 z-10 flex justify-around border-t border-[#E0E0E0] bg-white py-1.5 pb-2.5 shadow-[0_-2px_12px_rgba(0,0,0,0.04)] [padding-bottom:max(0.5rem,env(safe-area-inset-bottom))]"
        aria-label="App tabs"
      >
        {NAV_MAIN.map((n) => {
          const active = isActive(n.href);
          return (
            <Link
              key={n.k}
              href={n.href}
              onClick={() => setMoreOpen(false)}
              className="flex min-h-12 min-w-[52px] flex-col items-center gap-0.5 px-1.5 py-1 outline-none focus-visible:ring-2 focus-visible:ring-harvest-green-700 focus-visible:ring-offset-2"
            >
              <span
                className="text-xl transition-transform"
                style={{ transform: active ? "scale(1.15)" : "scale(1)" }}
                aria-hidden
              >
                {n.i}
              </span>
              <span
                className={`text-[10px] ${
                  active ? "font-bold text-[#2E7D32]" : "font-medium text-[#757575]"
                }`}
              >
                {n.l}
              </span>
              {active ? (
                <span className="mt-0.5 block size-1 rounded-sm bg-[#2E7D32]" />
              ) : null}
            </Link>
          );
        })}
        <button
          type="button"
          onClick={() => setMoreOpen((o) => !o)}
          className="flex min-h-12 min-w-[52px] flex-col items-center gap-0.5 px-1.5 py-1 text-[#757575] outline-none focus-visible:ring-2 focus-visible:ring-harvest-green-700"
          aria-expanded={moreOpen}
          aria-haspopup="true"
        >
          <span className="text-xl" aria-hidden>
            ⋯
          </span>
          <span className="text-[10px] font-medium">More</span>
        </button>
      </nav>

      {moreOpen ? (
        <>
          <button
            type="button"
            className="absolute inset-0 z-[15] bg-black/30"
            aria-label="Close menu"
            onClick={() => setMoreOpen(false)}
          />
          <div
            className="absolute bottom-[70px] right-3 z-20 min-w-[200px] rounded-[14px] bg-white p-2 shadow-[0_8px_32px_rgba(0,0,0,0.18)]"
            role="menu"
          >
            {NAV_MORE.map((n) => {
              const active = isActive(n.href);
              return (
                <Link
                  key={n.k}
                  href={n.href}
                  role="menuitem"
                  onClick={() => setMoreOpen(false)}
                  className={`flex w-full items-center gap-3 rounded-[10px] px-4 py-3 text-left text-sm outline-none focus-visible:ring-2 focus-visible:ring-[#2E7D32] ${
                    active
                      ? "bg-[#E8F5E9] font-bold text-[#2E7D32]"
                      : "font-medium text-[#1A1A1A]"
                  }`}
                >
                  <span className="text-xl" aria-hidden>
                    {n.i}
                  </span>
                  {n.l}
                </Link>
              );
            })}
          </div>
        </>
      ) : null}
    </div>
  );
}
