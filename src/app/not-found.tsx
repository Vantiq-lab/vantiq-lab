import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";

export default function NotFound() {
  return (
    <section className="pt-(--header-height)">
      <Container className="flex min-h-[70svh] flex-col justify-center py-24">
        <Eyebrow>Error 404</Eyebrow>
        <h1 className="mt-7 max-w-[14ch] text-display-xl">This page does not exist.</h1>
        <p className="mt-7 max-w-[46ch] text-body-lg">
          The address may be mistyped, or the page may have moved.
        </p>
        <div className="mt-9">
          <Button href="/" icon="arrow-right">
            Back to Vantiq Lab
          </Button>
        </div>
      </Container>
    </section>
  );
}
