/**
 * Site-wide content and configuration.
 *
 * The production URL and contact address are public values, so they live here
 * as defaults. Either can be overridden per environment with the variables in
 * `.env.example` (for example to point a preview deploy at its own URL).
 */

/** Production origin, no trailing slash. */
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://vantiqlab.com";

/** Public contact address used by the closing call to action. */
const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@vantiqlab.xyz";

export const site = {
  name: "Vantiq Lab",
  title: "Vantiq Lab — Building Software and Hardware Products",
  /** How the company is positioned. Used by the hero label and social card. */
  positioning: "Independent technology product company",
  description:
    "Vantiq Lab is an independent technology product company building software and hardware products designed to solve real problems and make technology more useful.",
  /** Short positioning line used in the footer. */
  statement:
    "An independent technology product company building software and hardware designed to solve real problems.",
  url: siteUrl,
  contactEmail,
} as const;

export type NavItem = { label: string; href: `#${string}` };

export const primaryNav: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Products", href: "#products" },
  { label: "Approach", href: "#approach" },
  { label: "Contact", href: "#contact" },
];

export const footerNav: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Products", href: "#products" },
  { label: "Contact", href: "#contact" },
];
