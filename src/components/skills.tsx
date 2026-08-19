import { Container } from "./ui/container";
import { SkillGroup } from "./ui/skill-group";
import { SectionHeading } from "./ui/section-heading";
import { skillGroups } from "@/lib/site";

export const Skills = () => {
  return (
    <section id="skills" className="scroll-mt-20 py-20 lg:py-28">
      <Container>
        <SectionHeading
          eyebrow="Skills"
          title="The tools and technologies I use"
          description="A focused toolkit for building fast, accessible, and scalable web applications, from interface to API."
        />
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {skillGroups.map((group) => (
            <SkillGroup key={group.title} title={group.title} items={group.items} />
          ))}
        </div>
      </Container>
    </section>
  );
};
