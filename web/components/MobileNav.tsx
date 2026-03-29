"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { href: "/", label: "Home", icon: "⌂" },
  { href: "/prices", label: "Prices", icon: "₦" },
  { href: "/marketplace", label: "Market", icon: "◆" },
  { href: "/weather", label: "Weather", icon: "☁" },
] as const;

export function MobileNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Bottom navigation"
      className="fixed bottom-0 left-0 right-0 z-30 border-t border-fh-ink-200 bg-fh-ink-50/95 px-2 pb-3 pt-1 backdrop-blur-sm md:hidden [padding-bottom:max(0.75rem,env(safe-area-inset-bottom))]"
    >
      <ul className="mx-auto flex max-w-lg justify-around gap-1">
        {items.map(({ href, label, icon }) => {
          const active =
            href === "/"
              ? pathname === "/"
              : pathname === href || pathname.startsWith(`${href}/`);
          return (
            <li key={href} className="flex-1">
              <Link
                href={href}
                className={`flex min-h-14 flex-col items-center justify-center gap-0.5 rounded-lg px-2 py-2 text-xs font-semibold outline-none focus-visible:ring-2 focus-visible:ring-harvest-green-700 focus-visible:ring-offset-2 ${
                  active
                    ? "text-harvest-green-900"
                    : "text-fh-ink-600"
                }`}
              >
                <span className="text-base" aria-hidden>
                  {icon}
                </span>
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
