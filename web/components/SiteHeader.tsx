import Link from "next/link";

const nav = [
  { href: "/prices", label: "Prices" },
  { href: "/marketplace", label: "Market" },
  { href: "/weather", label: "Weather" },
  { href: "/research", label: "Research" },
  { href: "/insights", label: "Policy" },
  { href: "/experts", label: "Experts" },
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-fh-ink-200 bg-harvest-green-900 text-white shadow-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="flex min-h-14 min-w-[44px] items-center gap-2 rounded-md px-2 py-2 font-semibold tracking-tight outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-harvest-green-900 sm:text-lg"
        >
          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-harvest-green-50 text-lg font-bold text-harvest-green-900">
            FH
          </span>
          <span className="leading-tight">Farmers Hub</span>
        </Link>
        <nav
          aria-label="Primary"
          className="hidden flex-wrap items-center justify-end gap-1 md:flex"
        >
          {nav.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="rounded-md px-3 py-3 text-sm font-medium text-white/95 outline-none transition hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-harvest-green-900"
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
