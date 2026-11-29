import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { ProductCard } from "@/components/ui/ProductCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { products } from "@/data/products";

export function ProductsSection() {
  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className="section-y border-t border-line"
    >
      <Container>
        <SectionHeading
          id="products-heading"
          label="Products"
          title="Products built at Vantiq Lab."
          intro="A growing portfolio of products shaped around real-world needs."
        />

        <ul className="mt-14 grid gap-6 lg:mt-20 lg:gap-8">
          {products.map((product, index) => (
            <Reveal as="li" key={product.slug} delay={index === 0 ? 0 : 80}>
              <ProductCard product={product} index={index} />
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
