import { ArrowRight, MapPin } from "lucide-react";

import { hero } from "@/lib/site";

import { Button } from "./ui/button";
import { Container } from "./ui/container";
import { SocialLinks } from "./ui/social-links";

export const Hero = () => {
  return (
    <section aria-labelledby="hero-heading" className="relative isolate overflow-hidden border-b border-border/70">
      <Container className="relative flex min-h-[calc(100svh-4rem)] flex-col justify-center py-16 lg:py-24">
        <div className="relative z-10">
          <div className="max-w-3xl py-8 lg:py-12">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-raised px-4 py-1.5 font-mono text-xs font-medium uppercase tracking-widest text-muted-foreground">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
              {hero.eyebrow}
            </span>

            <h1
              id="hero-heading"
              className="mt-6 max-w-4xl text-balance text-4xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-7xl"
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

        </div>
      </Container>
    </section>
  );
};
