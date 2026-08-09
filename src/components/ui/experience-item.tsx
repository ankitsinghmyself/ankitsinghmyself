type ExperienceItemProps = {
  company: string;
  role: string;
  period: string;
  summary: string;
  bullets: readonly string[];
  isLast?: boolean;
};

export const ExperienceItem = ({
  company,
  role,
  period,
  summary,
  bullets,
  isLast = false,
}: ExperienceItemProps) => {
  return (
    <li className="relative pb-12 pl-8 last:pb-0">
      {!isLast ? (
        <span
          aria-hidden="true"
          className="absolute left-[7px] top-2 h-full w-px bg-border"
        />
      ) : null}
      <span
        aria-hidden="true"
        className="absolute left-0 top-2 size-4 rounded-full border-2 border-accent bg-background"
      />

      <div className="flex flex-col gap-x-6 gap-y-1 sm:flex-row sm:items-baseline sm:justify-between">
        <h3 className="text-xl font-semibold tracking-tight text-foreground">
          {company}
        </h3>
        <span className="font-mono text-sm text-muted-foreground">{period}</span>
      </div>

      <p className="mt-1 text-sm font-medium text-accent">{role}</p>
      <p className="mt-3 text-pretty text-base leading-relaxed text-muted-foreground">
        {summary}
      </p>

      <ul className="mt-4 space-y-2.5">
        {bullets.map((bullet) => (
          <li key={bullet} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
            <span
              aria-hidden="true"
              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
            />
            <span>{bullet}</span>
          </li>
        ))}
      </ul>
    </li>
  );
};
