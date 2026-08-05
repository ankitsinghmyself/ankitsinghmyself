import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ArchitectureDiagram } from "@/components/case-study/architecture-diagram";
import { CaseStudyLayout } from "@/components/case-study/case-study-layout";
import { constructMetadata } from "@/lib/metadata";
import { caseStudies } from "@/lib/case-studies";

type CaseStudyPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export const dynamicParams = false;

export const generateStaticParams = () =>
  caseStudies.map((study) => ({ slug: study.slug }));

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies.find((item) => item.slug === slug);

  if (!study) {
    return constructMetadata({});
  }

  return constructMetadata({
    preTitle: `${study.title} | `,
    title: `${study.title} | Ankit Singh`,
    description: study.summary,
    url: `${process.env.NEXT_PUBLIC_SITE_URL ?? "https://ankitsinghmyself.vercel.app"}/case-study/${slug}`,
  });
}

const Section = ({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) => (
  <section>
    <h2 className="text-base font-semibold tracking-tight text-foreground">
      {title}
    </h2>
    <div className="mt-3 space-y-3">{children}</div>
  </section>
);

const BulletList = ({ items }: { items: string[] }) => (
  <ul className="space-y-2.5">
    {items.map((item) => (
      <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
        <span
          aria-hidden="true"
          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
        />
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

export default async function CaseStudyDetailPage({
  params,
}: CaseStudyPageProps) {
  const { slug } = await params;
  const study = caseStudies.find((item) => item.slug === slug);

  if (!study) {
    notFound();
  }

  return (
    <CaseStudyLayout>
      <article className="mt-10">
        <div className="max-w-3xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
            {study.category}
          </span>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            {study.title}
          </h1>
          <p className="mt-5 text-pretty text-lg leading-relaxed text-muted-foreground">
            {study.summary}
          </p>

          <dl className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              { label: "Role", value: study.role },
              { label: "Company", value: study.company },
              { label: "Period", value: study.period },
            ].map((item) => (
              <div key={item.label} className="rounded-lg border border-border bg-surface-raised p-4">
                <dt className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                  {item.label}
                </dt>
                <dd className="mt-1 text-sm font-semibold text-foreground">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex flex-wrap gap-2">
            {study.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-border bg-surface px-2.5 py-1 text-xs text-muted-foreground"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-7">
            <Section title="Overview">
              <p className="text-sm leading-relaxed text-muted-foreground">
                {study.overview}
              </p>
            </Section>

            <Section title="Problem">
              <p className="text-sm leading-relaxed text-muted-foreground">
                {study.problem}
              </p>
            </Section>

            <Section title="My role">
              {Array.isArray(study.myRole) ? (
                <BulletList items={study.myRole} />
              ) : (
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {study.myRole}
                </p>
              )}
            </Section>

            <Section title="Constraints">
              <BulletList items={study.constraints} />
            </Section>

            <Section title="Architecture">
              <p className="text-sm leading-relaxed text-muted-foreground">
                {study.architecture}
              </p>
            </Section>

            <Section title="Technical decisions">
              <div className="space-y-4">
                {study.technicalDecisions.map((decision) => (
                  <div
                    key={decision.title}
                    className="rounded-lg border border-border bg-surface-raised p-4"
                  >
                    <h3 className="text-sm font-semibold text-foreground">
                      {decision.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {decision.detail}
                    </p>
                  </div>
                ))}
              </div>
            </Section>

            <Section title="Implementation">
              <BulletList items={study.implementation} />
            </Section>

            <Section title="Trade-offs">
              <div className="space-y-4">
                {study.tradeoffs.map((tradeoff) => (
                  <div
                    key={tradeoff.title}
                    className="rounded-lg border border-border bg-surface-raised p-4"
                  >
                    <h3 className="text-sm font-semibold text-foreground">
                      {tradeoff.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {tradeoff.detail}
                    </p>
                  </div>
                ))}
              </div>
            </Section>

            <Section title="Results">
              <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {study.results.map((result) => (
                  <div key={result.label} className="rounded-lg border border-border bg-surface-raised p-4">
                    <dd className="text-lg font-semibold text-foreground">
                      {result.value}
                    </dd>
                    <dt className="mt-1 font-mono text-xs uppercase tracking-widest text-muted-foreground">
                      {result.label}
                    </dt>
                  </div>
                ))}
              </dl>
            </Section>

            <Section title="Lessons learned">
              <BulletList items={study.lessons} />
            </Section>
          </div>

          <aside className="space-y-6 lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <ArchitectureDiagram
                title={study.diagram.title}
                description={study.diagram.description}
                nodes={study.diagram.nodes}
              />
              <p className="mt-6 rounded-lg border border-border bg-surface-raised p-4 text-sm leading-relaxed text-muted-foreground">
                <span className="font-semibold text-foreground">Collaboration note: </span>
                {study.collaborative}
              </p>
            </div>
          </aside>
        </div>
      </article>
    </CaseStudyLayout>
  );
}
