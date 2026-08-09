import { SUGGESTED_QUESTIONS } from "@/lib/chat";

type SuggestedQuestionsProps = {
  onSelect: (question: string) => void;
};

export const SuggestedQuestions = ({ onSelect }: SuggestedQuestionsProps) => {
  return (
    <div className="flex flex-wrap gap-2">
      {SUGGESTED_QUESTIONS.map((question) => (
        <button
          key={question}
          type="button"
          onClick={() => onSelect(question)}
          className="rounded-md border border-border bg-surface px-3 py-1.5 text-left text-xs text-muted-foreground transition-colors hover:border-accent hover:text-foreground"
        >
          {question}
        </button>
      ))}
    </div>
  );
};
