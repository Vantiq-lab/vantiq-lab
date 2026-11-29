/**
 * Typographic wordmark. There is no approved Vantiq Lab logo asset yet, so this
 * is set in type only rather than inventing a symbol.
 */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span
      className={`font-display text-[1.1875rem] leading-none font-semibold tracking-[-0.025em] text-fg ${className}`}
    >
      Vantiq<span className="font-normal text-fg-2"> Lab</span>
    </span>
  );
}
