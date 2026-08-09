type ChatMessageProps = {
  role: "user" | "assistant";
  content: string;
};

const URL_REGEX =
  /(https?:\/\/[^\s<>()]+[^\s<>()])|([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g;

function renderContent(content: string) {
  const parts = content.split(URL_REGEX);
  return parts.map((part, index) => {
    if (!part) return null;

    const isUrl = /^https?:\/\//.test(part);
    const isEmail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(part);

    if (isUrl || isEmail) {
      const href = isEmail ? `mailto:${part}` : part;
      return (
        <a
          key={index}
          href={href}
          target={isEmail ? undefined : "_blank"}
          rel={isEmail ? undefined : "noreferrer noopener"}
          className="break-all text-accent underline decoration-accent/40 underline-offset-2 hover:decoration-accent"
        >
          {part}
        </a>
      );
    }

    return <span key={index}>{part}</span>;
  });
}

export const ChatMessage = ({ role, content }: ChatMessageProps) => {
  const isUser = role === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[85%] break-words whitespace-pre-wrap rounded-lg px-4 py-2.5 text-sm leading-relaxed ${
          isUser
            ? "bg-accent text-accent-foreground"
            : "border border-border bg-surface-raised text-foreground"
        }`}
      >
        {isUser ? content : renderContent(content)}
      </div>
    </div>
  );
};
