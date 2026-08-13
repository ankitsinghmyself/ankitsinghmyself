import { Container } from "./ui/container";
import { SectionHeading } from "./ui/section-heading";
import { NodeSkillsOrbit } from "./node-skills-orbit";

export const Skills = () => {
  return (
    <section id="skills" className="scroll-mt-20 py-20 lg:py-28">
      <Container>
        <SectionHeading
          eyebrow="Skills"
          title="The tools and technologies I use"
          description="A focused toolkit for building fast, accessible, and scalable web applications, from interface to API."
        />
        <NodeSkillsOrbit />
      </Container>
    </section>
  );
};
