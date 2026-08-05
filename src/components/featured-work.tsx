import { featuredWork } from "@/lib/site";

import { Container } from "./ui/container";
import { ProjectCard } from "./ui/project-card";
import { SectionHeading } from "./ui/section-heading";

export const FeaturedWork = () => {
  return (
    <section id="work" className="scroll-mt-20 border-y border-border bg-surface py-20 lg:py-28">
      <Container>
        <SectionHeading
          eyebrow="Featured work"
          title="Selected projects and platforms"
          description="A few examples of the platforms and systems I've designed and built with cross-functional teams."
        />
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredWork.map((project) => (
            <ProjectCard key={project.slug} {...project} />
          ))}
        </div>
      </Container>
    </section>
  );
};
