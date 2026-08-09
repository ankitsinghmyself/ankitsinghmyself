import Image from "next/image";

import { about } from "@/lib/site";

import { Container } from "./ui/container";
import { SectionHeading } from "./ui/section-heading";

export const About = () => {
  return (
    <section id="about" className="scroll-mt-20 py-20 lg:py-28">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <SectionHeading eyebrow="About" title={about.heading} />
            <div className="mt-8 space-y-5">
              {about.paragraphs.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 32)}
                  className="text-pretty text-base leading-relaxed text-muted-foreground"
                >
                  {paragraph}
                </p>
              ))}
            </div>
            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {about.highlights.map((highlight) => (
                <div
                  key={highlight.title}
                  className="rounded-lg border border-border bg-surface-raised p-5"
                >
                  <h3 className="text-sm font-semibold text-foreground">
                    {highlight.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {highlight.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <figure className="relative overflow-hidden rounded-xl border border-border bg-surface-raised">
                <div className="aspect-[4/5] w-full">
                  <Image
                    src="/images/portrait.png"
                    alt="Portrait of Ankit Singh, Software Engineer — Frontend-Focused Full-Stack"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    priority
                    className="object-cover object-top"
                  />
                </div>
              </figure>
              <p className="mt-4 font-mono text-xs uppercase tracking-widest text-muted-foreground">
                Software Engineer &middot; Lowe&rsquo;s India
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
