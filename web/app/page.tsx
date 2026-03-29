import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Home",
};

const services = [
  {
    href: "/prices",
    title: "Live market prices",
    body: "Spot and wholesale benchmarks with source and timestamp on every quote.",
    tone: "border-l-4 border-harvest-green-700 bg-white",
  },
  {
    href: "/marketplace",
    title: "Buyer–seller marketplace",
    body: "List crop, compare bids, and complete trades with disclosed fees up front.",
    tone: "border-l-4 border-fh-earth-700 bg-white",
  },
  {
    href: "/weather",
    title: "Hyper-local weather",
    body: "Plain-language advisories for your farm location and crop stage.",
    tone: "border-l-4 border-fh-blue-800 bg-white",
  },
  {
    href: "/research",
    title: "Applied research",
    body: "Step-by-step protocols from trusted science — in your language.",
    tone: "border-l-4 border-harvest-green-900 bg-white",
  },
  {
    href: "/insights",
    title: "Policy & economy",
    body: "What new rules and macro shifts mean for your next sale.",
    tone: "border-l-4 border-fh-amber-800 bg-white",
  },
  {
    href: "/experts",
    title: "Expert advisory",
    body: "Verified agronomists and specialists on chat, voice, or video.",
    tone: "border-l-4 border-fh-red-800 bg-white",
  },
] as const;

export default function HomePage() {
  return (
    <div className="pb-4 md:pb-0">
      <section
        aria-labelledby="hero-heading"
        className="border-b border-fh-ink-200 bg-white"
      >
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
          <p className="text-sm font-semibold uppercase tracking-wide text-harvest-green-700">
            Nigeria cocoa belt · pilot markets
          </p>
          <h1
            id="hero-heading"
            className="mt-3 max-w-3xl text-3xl font-bold leading-tight tracking-tight text-fh-ink-900 sm:text-4xl"
          >
            Prices, buyers, and field advice — without the middleman blindfold.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-fh-ink-600 md:text-lg">
            Farmers Hub is a mobile-first platform for smallholders who need
            trustworthy data in harsh light, shaky 3G, and one-handed use in
            the field.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link
              href="/prices"
              className="inline-flex min-h-14 min-w-[min(100%,12rem)] items-center justify-center rounded-xl bg-harvest-green-900 px-6 text-base font-semibold text-white shadow-sm outline-none transition hover:bg-harvest-green-700 focus-visible:ring-2 focus-visible:ring-harvest-green-700 focus-visible:ring-offset-2"
            >
              Check today&apos;s cocoa price
            </Link>
            <Link
              href="/marketplace"
              className="inline-flex min-h-14 min-w-[min(100%,12rem)] items-center justify-center rounded-xl border-2 border-harvest-green-900 bg-white px-6 text-base font-semibold text-harvest-green-900 outline-none transition hover:bg-harvest-green-50 focus-visible:ring-2 focus-visible:ring-harvest-green-700 focus-visible:ring-offset-2"
            >
              See buyer demand
            </Link>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="snapshot-heading"
        className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10"
      >
        <h2 id="snapshot-heading" className="sr-only">
          Today&apos;s snapshot
        </h2>
        <div className="grid gap-4 lg:grid-cols-3">
          <article className="rounded-2xl border border-fh-ink-200 bg-white p-5 shadow-sm lg:col-span-2">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="text-lg font-semibold text-fh-ink-900">
                  Cocoa · dry bean (grade 1)
                </h3>
                <p className="mt-1 text-sm text-fh-ink-600">
                  Example snapshot — Lagos wholesale hint vs. farm-gate spread
                </p>
              </div>
              <p className="rounded-full bg-harvest-green-50 px-3 py-1 text-xs font-semibold text-harvest-green-900">
                +4.2% vs yesterday
              </p>
            </div>
            <p className="mt-5 font-sans text-4xl font-bold tabular-nums tracking-tight text-fh-ink-900 sm:text-5xl">
              <span className="text-2xl font-semibold text-fh-ink-600 sm:text-3xl">
                ₦
              </span>
              6,847
              <span className="text-lg font-semibold text-fh-ink-600 sm:text-xl">
                {" "}
                / kg
              </span>
            </p>
            <dl className="mt-4 space-y-2 border-t border-fh-ink-200 pt-4 text-sm text-fh-ink-600">
              <div className="flex flex-wrap gap-x-2">
                <dt className="font-semibold text-fh-ink-900">Source:</dt>
                <dd>AFEX composite · verified buyer panel (demo)</dd>
              </div>
              <div className="flex flex-wrap gap-x-2">
                <dt className="font-semibold text-fh-ink-900">Updated:</dt>
                <dd>
                  <time dateTime="2026-03-29T08:30:00+01:00">
                    Today 08:30 WAT
                  </time>
                </dd>
              </div>
            </dl>
            <Link
              href="/prices"
              className="mt-5 inline-flex min-h-14 w-full items-center justify-center rounded-xl bg-harvest-green-900 text-base font-semibold text-white outline-none focus-visible:ring-2 focus-visible:ring-harvest-green-700 focus-visible:ring-offset-2 sm:w-auto sm:px-8"
            >
              View full price board
            </Link>
          </article>

          <article className="flex flex-col rounded-2xl border border-fh-ink-200 bg-white p-5 shadow-sm">
            <h3 className="text-lg font-semibold text-fh-ink-900">
              Weather advisory
            </h3>
            <p className="mt-2 flex items-center gap-2 text-sm font-semibold text-fh-amber-800">
              <span aria-hidden>⚠</span>
              <span>CAUTION · Ondo East LGA</span>
            </p>
            <p className="mt-3 flex-1 text-base leading-relaxed text-fh-ink-600">
              Heavy rain expected Thursday–Saturday. Delay drying beans by two
              days if possible to protect fermentation quality.
            </p>
            <Link
              href="/weather"
              className="mt-4 inline-flex min-h-14 items-center justify-center rounded-xl border-2 border-fh-blue-800 bg-white px-4 text-base font-semibold text-fh-blue-800 outline-none focus-visible:ring-2 focus-visible:ring-fh-blue-800 focus-visible:ring-offset-2"
            >
              Open weather
            </Link>
          </article>
        </div>
      </section>

      <section
        aria-labelledby="services-heading"
        className="border-t border-fh-ink-200 bg-fh-ink-50 py-10 sm:py-12"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2
            id="services-heading"
            className="text-2xl font-bold text-fh-ink-900 sm:text-3xl"
          >
            Six services in one place
          </h2>
          <p className="mt-2 max-w-2xl text-base text-fh-ink-600">
            Progressive disclosure: tap what you need now; everything else stays
            one step away.
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {services.map(({ href, title, body, tone }) => (
              <li key={href}>
                <Link
                  href={href}
                  className={`flex min-h-[12.5rem] flex-col rounded-2xl p-5 shadow-sm outline-none ring-harvest-green-700 transition hover:shadow-md focus-visible:ring-2 focus-visible:ring-offset-2 ${tone}`}
                >
                  <span className="text-lg font-semibold text-fh-ink-900">
                    {title}
                  </span>
                  <span className="mt-2 text-sm leading-relaxed text-fh-ink-600">
                    {body}
                  </span>
                  <span className="mt-auto pt-4 text-sm font-semibold text-harvest-green-700">
                    Open →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        aria-labelledby="trust-heading"
        className="mx-auto max-w-6xl px-4 py-12 sm:px-6"
      >
        <h2
          id="trust-heading"
          className="text-2xl font-bold text-fh-ink-900 sm:text-3xl"
        >
          Trust through transparency
        </h2>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-fh-ink-600">
          Every fee is shown before you commit. Every price carries its source
          and time. Experts display verified credentials. Offline, you still see
          the last known values — clearly marked — because stale data beats a
          blank screen in the field.
        </p>
      </section>
    </div>
  );
}
