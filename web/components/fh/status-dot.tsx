import { FH } from "@/lib/farmers-hub-tokens";

export function StatusDot({ on }: { on: boolean }) {
  return (
    <span
      className="inline-block size-2.5 rounded-full border-2"
      style={{
        background: on ? FH.g500 : FH.ink3,
        borderColor: FH.white,
        boxShadow: on ? "0 0 6px rgba(76,175,80,0.5)" : "none",
      }}
      aria-label={on ? "Online" : "Offline"}
    />
  );
}
