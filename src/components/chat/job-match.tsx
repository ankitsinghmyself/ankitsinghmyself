import { useRef, useState } from "react";

import { MAX_JOB_DESCRIPTION_LENGTH } from "@/lib/chat";

type JobMatchProps = {
  onEvaluate: (jobDescription: string) => void;
  disabled: boolean;
};

export const JobMatch = ({ onEvaluate, disabled }: JobMatchProps) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [value, setValue] = useState("");

  const handleSubmit = () => {
    const trimmed = value.trim();
    if (!trimmed || disabled) return;
    onEvaluate(trimmed);
    setValue("");
  };

  return (
    <div className="min-w-0 max-w-full overflow-hidden rounded-lg border border-border bg-surface p-4">
      <p className="text-sm font-semibold text-foreground">
        Evaluate Ankit for a role
      </p>
      <p className="mt-1 text-xs text-muted-foreground">
        Paste a short job description to see how well Ankit matches.
      </p>
      <label htmlFor="job-description" className="sr-only">
        Job description
      </label>
      <textarea
        ref={textareaRef}
        id="job-description"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSubmit();
          }
        }}
        maxLength={MAX_JOB_DESCRIPTION_LENGTH}
        rows={3}
        placeholder="e.g. Senior Frontend Engineer — React, TypeScript, Next.js…"
        className="mt-3 block min-w-0 max-w-full resize-none rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground"
      />
      <button
        type="button"
        onClick={handleSubmit}
        disabled={disabled || !value.trim()}
        className="mt-3 inline-flex max-w-full items-center justify-center rounded-md bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent/90 disabled:cursor-not-allowed disabled:opacity-50"
      >
        Evaluate match
      </button>
    </div>
  );
};
