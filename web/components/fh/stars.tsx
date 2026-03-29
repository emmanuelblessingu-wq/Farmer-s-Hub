import { FH } from "@/lib/farmers-hub-tokens";

export function Stars({ r, s = 13 }: { r: number; s?: number }) {
  const full = Math.floor(r);
  const half = r % 1 >= 0.5 ? 1 : 0;
  return (
    <span
      className="inline tracking-wide"
      style={{ fontSize: s, color: FH.earth }}
      aria-label={`${r} out of 5 stars`}
    >
      {"★".repeat(full)}
      {half ? "½" : ""}
      {"☆".repeat(5 - full - half)}
    </span>
  );
}
