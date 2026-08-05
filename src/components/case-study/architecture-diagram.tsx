import { ArrowRight } from "lucide-react";

type ArchitectureDiagramProps = {
  title: string;
  description?: string;
  nodes: Array<{ title: string; subtitle: string }>;
};

export const ArchitectureDiagram = ({
  title,
  description,
  nodes,
}: ArchitectureDiagramProps) => {
  return (
    <div className="rounded-xl border border-border bg-surface-raised p-6 sm:p-8">
      <h2 className="text-lg font-semibold tracking-tight text-foreground">
        {title}
      </h2>
      {description ? (
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {description}
        </p>
      ) : null}

      <div className="mt-6 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
        {nodes.map((node, index) => (
          <div
            key={node.title}
            className="flex flex-1 flex-col items-center gap-3 sm:flex-row"
          >
            <div className="flex w-full flex-col items-center justify-center rounded-lg border border-accent/40 bg-surface px-4 py-6 text-center">
              <span className="text-sm font-semibold text-foreground">
                {node.title}
              </span>
              <span className="mt-1 text-xs text-muted-foreground">
                {node.subtitle}
              </span>
            </div>
            {index < nodes.length - 1 ? (
              <ArrowRight
                aria-hidden="true"
                className="hidden h-5 w-5 shrink-0 text-accent sm:block"
              />
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
};
