import type { CSSProperties, ReactNode } from "react";

export function Badge({
  children,
  bg,
  color,
  className = "",
  style,
}: {
  children: ReactNode;
  bg: string;
  color: string;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <span
      className={`inline-block rounded px-2.5 py-0.5 text-[11px] font-bold tracking-wide ${className}`}
      style={{ background: bg, color, ...style }}
    >
      {children}
    </span>
  );
}
