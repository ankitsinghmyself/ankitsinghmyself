import { ArrowRight } from "lucide-react";

import { Button } from "./button";

type ProjectCardProps = {
  slug: string;
  category: string;
  title: string;
  description: string;
  outcomes: { label: string; value: string }[];
  technologies: string[];
};

export const ProjectCard = ({
  slug,
  category,
  title,
  description,
  outcomes,
  technologies,
}: ProjectCardProps) => {
  return (
    <article className="flex h-full flex-col rounded-xl border border-border bg-surface-raised p-6 transition-colors hover:border-accent/60 sm:p-8">
      <span className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
        {category}
      </span>

      <h3 className="mt-4 text-2xl font-semibold tracking-tight text-foreground">
        {title}
      </h3>

      <p className="mt-3 text-pretty text-base leading-relaxed text-muted-foreground">
        {description}
      </p>

      <dl className="mt-6 grid grid-cols-1 gap-4 border-t border-border pt-6 sm:grid-cols-2">
        {outcomes.map((outcome) => (
          <div key={outcome.label}>
            <dt className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              {outcome.label}
            </dt>
            <dd className="mt-1 text-sm font-semibold text-foreground">
              {outcome.value}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-6 flex flex-wrap gap-2">
        {technologies.map((tech) => (
          <span
            key={tech}
            className="rounded-md border border-border bg-surface px-2.5 py-1 text-xs text-muted-foreground"
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="mt-8 flex-grow" />

      <Button href={`/case-study/${slug}`} variant="secondary" className="mt-8 w-full sm:w-auto">
        Read Case Study
        <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
      </Button>
    </article>
  );
};
