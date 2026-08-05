import { experience } from "@/lib/site";

import { Container } from "./ui/container";
import { ExperienceItem } from "./ui/experience-item";
import { SectionHeading } from "./ui/section-heading";

export const Experience = () => {
  return (
    <section id="experience" className="scroll-mt-20 py-20 lg:py-28">
      <Container>
        <SectionHeading
          eyebrow="Experience"
          title="6 years building software, with a frontend-first focus"
          description="A track record of building developer platforms, scaling frontend architecture, and improving performance across products."
        />
        <ol className="mt-12 max-w-3xl">
          {experience.map((job, index) => (
            <ExperienceItem
              key={job.company}
              {...job}
              isLast={index === experience.length - 1}
            />
          ))}
        </ol>
      </Container>
    </section>
  );
};
