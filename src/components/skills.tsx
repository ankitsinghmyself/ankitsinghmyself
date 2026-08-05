import { skillGroups } from "@/lib/site";

import { Container } from "./ui/container";
import { SectionHeading } from "./ui/section-heading";
import { SkillGroup } from "./ui/skill-group";

export const Skills = () => {
  return (
    <section id="skills" className="scroll-mt-20 py-20 lg:py-28">
      <Container>
        <SectionHeading
          eyebrow="Skills"
          title="The tools and technologies I use"
          description="A focused toolkit for building fast, accessible, and scalable web applications, from interface to API."
        />
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-2">
          {skillGroups.map((group) => (
            <SkillGroup key={group.title} {...group} />
          ))}
        </div>
      </Container>
    </section>
  );
};
