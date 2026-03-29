import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-fh-ink-200 bg-white py-10 pb-28 text-fh-ink-600 md:pb-10">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-3">
        <div>
          <p className="text-sm font-semibold text-fh-ink-900">Farmers Hub</p>
          <p className="mt-2 max-w-xs text-sm leading-relaxed">
            Real-time market access for agricultural producers. Built with
            transparent pricing and farmer-first design.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold text-fh-ink-900">Explore</p>
          <ul className="mt-2 flex flex-col gap-2 text-sm">
            <li>
              <Link
                href="/research"
                className="rounded-sm font-medium text-harvest-green-700 underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-harvest-green-700 focus-visible:ring-offset-2"
              >
                Knowledge base
              </Link>
            </li>
            <li>
              <Link
                href="/experts"
                className="rounded-sm font-medium text-harvest-green-700 underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-harvest-green-700 focus-visible:ring-offset-2"
              >
                Talk to an expert
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold text-fh-ink-900">Languages</p>
          <p className="mt-2 text-sm leading-relaxed">
            English, Yoruba, Pidgin, Hausa — launching across Nigeria&apos;s
            cocoa belt first.
          </p>
        </div>
      </div>
      <p className="mx-auto mt-10 max-w-6xl px-4 text-sm leading-snug text-fh-ink-400 sm:px-6">
        Illustrative prices shown for demo only. Live data requires account
        access.
      </p>
    </footer>
  );
}
