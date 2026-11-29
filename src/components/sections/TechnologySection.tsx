import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { SystemGraphic } from "@/components/motion/SystemGraphic";
import { Eyebrow } from "@/components/ui/Eyebrow";

export function TechnologySection() {
  return (
    <section aria-labelledby="technology-heading" className="section-y border-t border-line">
      <Container className="grid items-center gap-x-8 gap-y-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Reveal>
            <Eyebrow>Software + hardware</Eyebrow>
          </Reveal>
          <Reveal delay={60}>
            <h2 id="technology-heading" className="mt-6 max-w-[14ch] text-display-lg">
              Across software, hardware, and everything they enable.
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-6 max-w-[44ch] text-body-lg lg:mt-8">
              We are interested in the systems, devices, and digital experiences that make
              technology more useful in the real world.
            </p>
          </Reveal>
        </div>

        <Reveal delay={120} className="lg:col-span-7 lg:pl-8">
          <SystemGraphic />
        </Reveal>
      </Container>
    </section>
  );
}
