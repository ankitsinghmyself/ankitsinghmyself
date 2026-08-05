type MetricCardProps = {
  value: string;
  label: string;
};

export const MetricCard = ({ value, label }: MetricCardProps) => {
  return (
    <div className="flex flex-col gap-2 rounded-lg border border-border bg-surface-raised p-6">
      <span className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
        {value}
      </span>
      <span className="text-sm leading-relaxed text-muted-foreground">{label}</span>
    </div>
  );
};
