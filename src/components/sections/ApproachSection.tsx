import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { approachSteps } from "@/data/approach";

export function ApproachSection() {
  return (
    <section
      id="approach"
      aria-labelledby="approach-heading"
      className="section-y border-t border-line"
    >
      <Container>
        <SectionHeading
          id="approach-heading"
          label="Approach"
          title="From first principles to real-world use."
        />

        <ol className="mt-14 grid gap-x-8 sm:grid-cols-2 lg:mt-24 lg:grid-cols-4">
          {approachSteps.map((step, index) => (
            <Reveal
              as="li"
              key={step.title}
              delay={index * 70}
              className="relative border-t border-line py-7 sm:py-9 lg:pb-0"
            >
              {/* Short bright segment marks the start of each stage. */}
              <span aria-hidden="true" className="absolute -top-px left-0 h-px w-10 bg-fg/60" />
              <p className="label">
                <span className="sr-only">Stage </span>
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-6 text-display-md lg:mt-14">{step.title}</h3>
              <p className="mt-3 max-w-[28ch] leading-relaxed">{step.description}</p>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
