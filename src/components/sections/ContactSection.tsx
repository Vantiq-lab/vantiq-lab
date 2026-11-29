import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { site } from "@/data/site";

export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative isolate overflow-hidden border-t border-line"
    >
      {/* Atmosphere: a faint grid and a single soft light, both static. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgb(255_255_255/0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.045)_1px,transparent_1px)] bg-size-[4.5rem_4.5rem] bg-center mask-[radial-gradient(ellipse_70%_90%_at_80%_100%,#000_10%,transparent_75%)]" />
        <div className="absolute -right-[10%] -bottom-[55%] aspect-square w-[min(70rem,110vw)] bg-[radial-gradient(closest-side,rgb(184_243_107/0.13),transparent_70%)]" />
      </div>

      <Container className="py-[calc(var(--space-section)*1.1)]">
        <Reveal>
          <Eyebrow>Contact</Eyebrow>
        </Reveal>
        <Reveal delay={60}>
          <h2 id="contact-heading" className="mt-7 max-w-[11em] text-display-xl">
            Have a problem worth building for?
          </h2>
        </Reveal>
        <Reveal delay={140}>
          <p className="mt-7 max-w-[46ch] text-body-lg sm:mt-9">
            For partnerships, product conversations, and general enquiries, get in touch with
            Vantiq Lab.
          </p>
        </Reveal>

        <Reveal delay={220} className="mt-9 sm:mt-11">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
            <Button href={`mailto:${site.contactEmail}`} icon="arrow-right">
              Start a conversation
            </Button>
            <a
              href={`mailto:${site.contactEmail}`}
              className="inline-flex min-h-11 items-center text-[0.9375rem] text-fg-2 underline decoration-line-strong underline-offset-4 transition-colors duration-200 hover:text-fg sm:min-h-0"
            >
              {site.contactEmail}
            </a>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
