/**
 * The Vantiq Lab product portfolio.
 *
 * To add a product, append an entry to `products`. The Products section renders
 * every entry with the same component, so no layout code needs to change.
 * Only add products with approved copy and assets.
 */

/** A branded panel built from the product's own mark and colours. */
export type BrandVisual = {
  kind: "brand";
  mark: { src: string; width: number; height: number; alt: string };
  /** Primary brand colour and a deeper shade of it. */
  tint: string;
  tintDeep: string;
  /** Short caption shown in the corner of the panel, e.g. the product domain. */
  caption?: string;
};

/** A real screenshot or approved product image. */
export type ImageVisual = {
  kind: "image";
  src: string;
  width: number;
  height: number;
  alt: string;
};

/**
 * A product screenshot shown as a floating window on a branded panel. The
 * window is anchored at its top-left and runs off the panel's right and bottom
 * edges, so put the most important part of the screenshot in its top-left.
 */
export type ShowcaseVisual = {
  kind: "showcase";
  screenshot: { src: string; width: number; height: number; alt: string };
  /** Primary brand colour and a deeper shade of it. */
  tint: string;
  tintDeep: string;
};

export type Product = {
  slug: string;
  name: string;
  /** Shown as monospace metadata, joined with a middle dot. */
  categories: string[];
  description: string;
  href: string;
  linkLabel: string;
  visual: BrandVisual | ImageVisual | ShowcaseVisual;
};

export const products: Product[] = [
  {
    slug: "potlly",
    name: "Potlly",
    categories: ["Food commerce", "Software"],
    description:
      "A marketplace connecting people with African food from home cooks, community kitchens, and food businesses.",
    href: "https://potlly.com",
    linkLabel: "Visit Potlly",
    // The mark and colours are Potlly's own. Swap this for a `kind: "image"`
    // entry once an approved product screenshot is available.
    visual: {
      kind: "brand",
      mark: {
        src: "/products/potlly-mark.webp",
        width: 256,
        height: 256,
        alt: "Potlly logo",
      },
      tint: "#e85d04",
      tintDeep: "#a33602",
      caption: "potlly.com",
    },
  },
  {
    slug: "potlly-business",
    name: "Potlly for Business",
    categories: ["Food business", "Software"],
    description:
      "One system for food businesses to take orders and payments, track inventory and food costs, manage staff, and see how the business is performing.",
    href: "https://business.potlly.com",
    linkLabel: "Visit Potlly for Business",
    // The screenshot is the one published on potlly.com/business (sample
    // data); the blue is the dashboard's own accent colour.
    visual: {
      kind: "showcase",
      screenshot: {
        src: "/products/potlly-business-dashboard.webp",
        width: 1800,
        height: 975,
        alt: "The Potlly for Business dashboard on its Reports page, showing net sales, orders, average order and total collected above a day-by-day sales table",
      },
      tint: "#2563eb",
      tintDeep: "#1a3a9e",
    },
  },
];
