import type { CSSProperties, ReactNode } from "react";

/**
 * Marks content to be revealed as it enters the viewport. This is a plain
 * server-rendered wrapper; a single `RevealObserver` in the layout drives every
 * instance, and the timing lives in `globals.css`.
 */
export function Reveal({
  children,
  delay = 0,
  className,
  as: Tag = "div",
}: {
  children: ReactNode;
  /** Stagger offset in milliseconds. Keep intervals short. */
  delay?: number;
  className?: string;
  as?: "div" | "li";
}) {
  const style = delay
    ? ({ "--reveal-delay": `${delay}ms` } as CSSProperties)
    : undefined;

  return (
    <Tag data-reveal="" className={className} style={style}>
      {children}
    </Tag>
  );
}
