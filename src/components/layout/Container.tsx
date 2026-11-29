import type { ReactNode } from "react";

/** Consistent max-width and side gutters for every section. */
export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-site px-5 sm:px-8 lg:px-12 ${className}`}>
      {children}
    </div>
  );
}
