import type { ReactNode } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight } from "./Icons";

type Variant = "primary" | "secondary";
type Size = "sm" | "md";
type Icon = "arrow-right" | "arrow-up-right" | "arrow-down" | "none";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  icon?: Icon;
  /** Opens in a new tab with safe rel attributes and an accessible hint. */
  external?: boolean;
  className?: string;
};

const variants: Record<Variant, string> = {
  primary: "bg-accent text-bg hover:bg-accent-hover",
  secondary:
    "border border-line-strong text-fg hover:border-white/45 hover:bg-white/[0.05]",
};

const sizes: Record<Size, string> = {
  sm: "h-10 px-4 text-sm",
  md: "h-12 px-5 text-[0.9375rem]",
};

const icons: Record<Exclude<Icon, "none">, ReactNode> = {
  "arrow-right": (
    <ArrowRight className="transition-transform duration-300 ease-out-expo group-hover:translate-x-0.5" />
  ),
  "arrow-up-right": (
    <ArrowUpRight className="transition-transform duration-300 ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
  ),
  "arrow-down": (
    <ArrowDown className="transition-transform duration-300 ease-out-expo group-hover:translate-y-0.5" />
  ),
};

/**
 * Link styled as a button. Every call to action on the site navigates
 * somewhere, so this always renders an anchor.
 */
export function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  icon = "none",
  external = false,
  className = "",
}: ButtonProps) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`group inline-flex shrink-0 items-center justify-center gap-2.5 rounded-control font-medium whitespace-nowrap transition-[background-color,border-color,transform] duration-200 ease-out active:scale-[0.97] active:duration-100 ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
      {icon !== "none" && icons[icon]}
      {external && <span className="sr-only">(opens in a new tab)</span>}
    </a>
  );
}
