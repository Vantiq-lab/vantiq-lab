import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function IntroSection() {
  return (
    <section id="about" aria-labelledby="about-heading" className="section-y">
      <Container>
        <SectionHeading
          id="about-heading"
          label="About"
          title="A lab for ideas that become products."
          intro="We explore opportunities, engineer solutions, and turn promising ideas into products people can use. Our work spans digital experiences and the technology that connects the physical and digital worlds."
        />
      </Container>
    </section>
  );
}
