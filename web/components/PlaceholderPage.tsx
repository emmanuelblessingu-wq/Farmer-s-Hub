import Link from "next/link";

type Props = {
  title: string;
  description: string;
  comingSoonDetail: string;
};

export function PlaceholderPage({
  title,
  description,
  comingSoonDetail,
}: Props) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <p className="text-sm font-semibold uppercase tracking-wide text-harvest-green-700">
        Farmers Hub
      </p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-fh-ink-900 sm:text-4xl">
        {title}
      </h1>
      <p className="mt-4 text-base leading-relaxed text-fh-ink-600">
        {description}
      </p>
      <p className="mt-6 rounded-2xl border border-fh-ink-200 bg-white p-5 text-sm leading-relaxed text-fh-ink-600 shadow-sm">
        {comingSoonDetail}
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex min-h-14 items-center justify-center rounded-xl bg-harvest-green-900 px-6 text-base font-semibold text-white outline-none focus-visible:ring-2 focus-visible:ring-harvest-green-700 focus-visible:ring-offset-2"
      >
        Back to home
      </Link>
    </div>
  );
}
