import type { ReactNode } from "react";

/** Small monospace label with an accent marker. */
export function Eyebrow({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p className={`label flex items-center gap-3 ${className}`}>
      <span aria-hidden="true" className="size-1.5 shrink-0 bg-accent" />
      {children}
    </p>
  );
}
