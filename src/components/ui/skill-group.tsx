type SkillGroupProps = {
  title: string;
  items: readonly string[];
};

export const SkillGroup = ({ title, items }: SkillGroupProps) => {
  return (
    <div className="rounded-lg border border-border bg-surface-raised p-6 sm:p-8">
      <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
        {title}
      </h3>
      <ul className="mt-5 flex flex-wrap gap-2">
        {items.map((item) => (
          <li
            key={item}
            className="rounded-md border border-border bg-surface px-3 py-1.5 text-sm text-foreground"
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
};
