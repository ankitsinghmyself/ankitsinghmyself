import { ArrowRight, MapPin } from "lucide-react";

import { hero } from "@/lib/site";

import { Button } from "./ui/button";
import { Container } from "./ui/container";
import { SocialLinks } from "./ui/social-links";
import { StackFlow } from "./stack-flow";

export const Hero = () => {
  return (
    <section aria-labelledby="hero-heading" className="relative overflow-hidden">
      <Container className="flex min-h-[calc(100svh-4rem)] flex-col justify-center py-20 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-raised px-4 py-1.5 font-mono text-xs font-medium uppercase tracking-widest text-muted-foreground">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
              {hero.eyebrow}
            </span>

            <h1
              id="hero-heading"
              className="mt-6 text-balance text-4xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-5xl lg:text-6xl"
            >
              {hero.heading}
            </h1>

            <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
              {hero.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-accent" aria-hidden="true" />
                {hero.location}
              </span>
              <span className="inline-flex items-center gap-2">
                <span aria-hidden="true" className="h-4 w-px bg-border" />
                {hero.experienceYears} years of experience
              </span>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Button href={hero.primaryCta.href}>
                {hero.primaryCta.label}
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </Button>
              <Button href={hero.secondaryCta.href} external variant="secondary">
                {hero.secondaryCta.label}
              </Button>
            </div>

            <SocialLinks className="mt-10 flex gap-3" />
          </div>

          {/* Tech icons row — icons separated by "+" */}
          <aside
            aria-label="Technology stack"
            className="hidden items-center justify-center lg:flex"
          >
            <StackFlow />
          </aside>
        </div>
      </Container>
    </section>
  );
};
