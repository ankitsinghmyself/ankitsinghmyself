import { impactMetrics } from "@/lib/site";

import { Container } from "./ui/container";
import { MetricCard } from "./ui/metric-card";

export const ImpactMetrics = () => {
  return (
    <section
      aria-label="Impact metrics"
      className="border-y border-border bg-surface"
    >
      <Container className="py-14">
        <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {impactMetrics.map((metric) => (
            <MetricCard key={metric.label} {...metric} />
          ))}
        </dl>
      </Container>
    </section>
  );
};
