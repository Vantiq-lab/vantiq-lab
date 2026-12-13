import Image from "next/image";
import type { CSSProperties } from "react";
import type { BrandVisual, ImageVisual, Product, ShowcaseVisual } from "@/data/products";
import { Button } from "./Button";
import styles from "./ProductCard.module.css";

function BrandPanel({ visual }: { visual: BrandVisual }) {
  return (
    <div
      className={styles.brand}
      style={{ "--tint": visual.tint, "--tint-deep": visual.tintDeep } as CSSProperties}
    >
      <div aria-hidden="true" className={styles.rings} />
      <Image
        src={visual.mark.src}
        width={visual.mark.width}
        height={visual.mark.height}
        alt={visual.mark.alt}
        loading="lazy"
        className={styles.mark}
      />
      {visual.caption && (
        <span aria-hidden="true" className={styles.caption}>
          {visual.caption}
        </span>
      )}
    </div>
  );
}

function ImagePanel({ visual }: { visual: ImageVisual }) {
  return (
    <div className={styles.image}>
      <Image
        src={visual.src}
        width={visual.width}
        height={visual.height}
        alt={visual.alt}
        loading="lazy"
        sizes="(min-width: 1024px) 720px, 100vw"
      />
    </div>
  );
}

function ShowcasePanel({ visual }: { visual: ShowcaseVisual }) {
  const { screenshot } = visual;
  return (
    <div
      className={`${styles.brand} ${styles.showcase}`}
      style={{ "--tint": visual.tint, "--tint-deep": visual.tintDeep } as CSSProperties}
    >
      <div aria-hidden="true" className={styles.rings} />
      <div className={styles.window}>
        <Image
          src={screenshot.src}
          width={screenshot.width}
          height={screenshot.height}
          alt={screenshot.alt}
          loading="lazy"
          sizes="(min-width: 1024px) 960px, 190vw"
        />
      </div>
    </div>
  );
}

function Visual({ visual }: { visual: Product["visual"] }) {
  switch (visual.kind) {
    case "brand":
      return <BrandPanel visual={visual} />;
    case "image":
      return <ImagePanel visual={visual} />;
    case "showcase":
      return <ShowcasePanel visual={visual} />;
  }
}

/**
 * One product in the portfolio. The layout is the same for every product; the
 * visual panel adapts to whichever asset type the product provides.
 */
export function ProductCard({ product, index }: { product: Product; index: number }) {
  const headingId = `product-${product.slug}`;

  return (
    <article
      aria-labelledby={headingId}
      className={`${styles.card} grid overflow-hidden rounded-panel border border-line bg-surface transition-[border-color,background-color] duration-500 focus-within:border-line-strong hover:border-line-strong lg:grid-cols-12`}
    >
      <div className="flex flex-col justify-between gap-12 p-6 sm:p-10 lg:col-span-5 lg:gap-24 lg:p-12">
        <div className="flex items-baseline justify-between gap-6">
          <span aria-hidden="true" className="label">
            {String(index + 1).padStart(2, "0")}
          </span>
          <p className="label text-right">{product.categories.join(" · ")}</p>
        </div>

        <div>
          <h3 id={headingId} className="text-display-lg">
            {product.name}
          </h3>
          <p className="mt-5 max-w-[36ch] text-body-lg">{product.description}</p>
          <Button
            href={product.href}
            variant="secondary"
            icon="arrow-up-right"
            external
            className="mt-8"
          >
            {product.linkLabel}
          </Button>
        </div>
      </div>

      <div className="order-first border-b border-line lg:order-last lg:col-span-7 lg:border-b-0 lg:border-l">
        <Visual visual={product.visual} />
      </div>
    </article>
  );
}
