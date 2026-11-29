import type { CSSProperties } from "react";
import { Container } from "@/components/layout/Container";
import { HeroVisual } from "@/components/motion/HeroVisual";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { site } from "@/data/site";

const delay = (ms: number) => ({ "--enter-delay": `${ms}ms` }) as CSSProperties;

const scope = ["Software", "Hardware", "Connected experiences"];

export function HeroSection() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative isolate flex flex-col overflow-hidden pt-(--header-height) lg:min-h-[min(100svh,58rem)]"
    >
      <Container className="relative flex flex-1 flex-col lg:justify-center">
        {/* Decorative system graphic. Sits behind the copy on wide screens and
            below it on small ones. */}
        <div
          className="enter-fade pointer-events-none order-last mx-auto -mt-4 -mb-16 w-[min(124%,34rem)] max-w-none self-center sm:-mb-24 lg:absolute lg:top-1/2 lg:left-[58%] lg:m-0 lg:w-[min(56vw,50rem)] lg:-translate-y-[47%]"
          style={delay(150)}
        >
          <HeroVisual />
        </div>

        <div className="relative z-10 pt-16 pb-12 sm:pt-24 lg:py-28">
          <div className="enter" style={delay(0)}>
            <Eyebrow>{site.positioning}</Eyebrow>
          </div>

          <h1
            id="hero-heading"
            className="enter-rise mt-7 max-w-[11.5em] text-display-xl sm:mt-9 lg:max-w-[9em] xl:max-w-[11.5em]"
            style={delay(60)}
          >
            We build what moves technology forward.
          </h1>

          <p className="enter mt-7 max-w-[46ch] text-body-lg sm:mt-9" style={delay(140)}>
            Vantiq Lab creates software and hardware products designed to solve real problems,
            connect people, and make everyday experiences work better.
          </p>

          <div
            className="enter mt-9 flex flex-col gap-3 sm:mt-11 sm:flex-row sm:items-center"
            style={delay(220)}
          >
            <Button href="#products" icon="arrow-down">
              Explore our products
            </Button>
            <Button href="#contact" variant="secondary">
              Talk to the lab
            </Button>
          </div>
        </div>
      </Container>

      {/* Scope rail: what the portfolio spans, as quiet metadata. */}
      <div className="relative z-10 border-t border-line bg-bg/60 backdrop-blur-sm">
        <Container>
          <ul className="enter-fade flex flex-wrap gap-x-10 gap-y-2 py-5" style={delay(400)}>
            {scope.map((item) => (
              <li key={item} className="label">
                {item}
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </section>
  );
}
