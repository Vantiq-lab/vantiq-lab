import { ArrowUpRight } from "@/components/ui/Icons";
import { Wordmark } from "@/components/ui/Wordmark";
import { products } from "@/data/products";
import { footerNav, site } from "@/data/site";
import { Container } from "./Container";

const linkClass =
  "inline-flex min-h-11 items-center gap-1.5 text-[0.9375rem] text-fg-2 transition-colors duration-200 hover:text-fg sm:min-h-9";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line">
      <Container className="grid gap-x-8 gap-y-12 py-14 sm:grid-cols-2 lg:grid-cols-12 lg:py-20">
        <div className="sm:col-span-2 lg:col-span-6">
          <Wordmark />
          <p className="mt-5 max-w-[36ch] text-[0.9375rem] leading-relaxed">{site.statement}</p>
        </div>

        <nav aria-label="Footer" className="lg:col-span-3">
          <h2 className="label font-mono">Company</h2>
          <ul className="mt-4">
            {footerNav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className={linkClass}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <h2 className="label font-mono">Products</h2>
          <ul className="mt-4">
            {products.map((product) => (
              <li key={product.slug}>
                <a
                  href={product.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group ${linkClass}`}
                >
                  {product.name}
                  <ArrowUpRight className="size-3.5 text-muted transition-transform duration-300 ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <Container>
        <div className="flex flex-col gap-2 border-t border-line py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="label normal-case tracking-normal">
            © {year} {site.name}. All rights reserved.
          </p>
          <a
            href="#top"
            className="label -my-3 inline-flex min-h-11 items-center transition-colors duration-200 hover:text-fg"
          >
            Back to top
          </a>
        </div>
      </Container>
    </footer>
  );
}
