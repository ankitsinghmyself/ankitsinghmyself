"use client";

import { MessageSquare, RotateCcw, Send, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { ChatMessage as ChatMessageType, MAX_MESSAGE_LENGTH } from "@/lib/chat";

import { ChatMessage } from "./chat-message";
import { JobMatch } from "./job-match";
import { SuggestedQuestions } from "./suggested-questions";

type UiMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
  error?: boolean;
};

const WELCOME_MESSAGE =
  "Hi, I'm Ask Ankit. Ask me about Ankit's experience, projects, skills, or engineering background.";

let idCounter = 0;
function nextId() {
  idCounter += 1;
  return `msg-${idCounter}`;
}

export const ChatWidget = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<UiMessage[]>([
    { id: nextId(), role: "assistant", content: WELCOME_MESSAGE },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [showJobMatch, setShowJobMatch] = useState(false);

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        launcherRef.current?.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, loading]);

  useEffect(() => {
    if (open) {
      closeButtonRef.current?.focus();
    }
  }, [open]);

  const sendMessage = async (content: string) => {
    const trimmed = content.trim();
    if (!trimmed || loading) return;

    const userMessage: UiMessage = {
      id: nextId(),
      role: "user",
      content: trimmed.slice(0, MAX_MESSAGE_LENGTH),
    };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    const history: ChatMessageType[] = messages
      .filter((m) => !m.error)
      .map((m) => ({ role: m.role, content: m.content }))
      .concat({ role: "user", content: userMessage.content })
      .slice(-8);

    await sendRequest({ messages: history });
  };

  const handleEvaluate = async (jobDescription: string) => {
    setShowJobMatch(false);
    setMessages((prev) => [
      ...prev,
      {
        id: nextId(),
        role: "user",
        content: "Evaluate Ankit for a role (job description pasted)",
      },
    ]);
    setLoading(true);

    await sendRequest({ jobDescription });
  };

  const sendRequest = async (body: {
    messages?: ChatMessageType[];
    jobDescription?: string;
  }) => {
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data = (await res.json()) as { message?: string };

      if (!res.ok) {
        setMessages((prev) => [
          ...prev,
          {
            id: nextId(),
            role: "assistant",
            content:
              data.message ?? "Something went wrong. Please try again.",
            error: true,
          },
        ]);
        return;
      }

      setMessages((prev) => [
        ...prev,
        { id: nextId(), role: "assistant", content: data.message ?? "" },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: nextId(),
          role: "assistant",
          content: "Something went wrong. Please try again.",
          error: true,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const retryLast = () => {
    const lastUser = [...messages].reverse().find((m) => m.role === "user");
    if (lastUser) {
      setMessages((prev) => prev.filter((m) => !m.error));
      sendMessage(lastUser.content);
    }
  };

  const startOver = () => {
    setMessages([{ id: nextId(), role: "assistant", content: WELCOME_MESSAGE }]);
    setInput("");
    setLoading(false);
    setShowJobMatch(false);
  };

  return (
    <>
      <button
        ref={launcherRef}
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="ask-ankit-dialog"
        aria-haspopup="dialog"
        className="fixed bottom-5 right-5 z-[90] inline-flex h-12 items-center gap-2 rounded-full border border-border bg-accent px-5 text-sm font-semibold text-accent-foreground shadow-lg transition-colors hover:bg-accent/90"
      >
        <MessageSquare className="h-5 w-5" aria-hidden="true" />
        Ask Ankit
      </button>

      {open ? (
        <div
          id="ask-ankit-dialog"
          role="dialog"
          aria-modal="true"
          aria-labelledby="ask-ankit-title"
          className="fixed inset-x-2 bottom-2 z-[95] flex max-h-[calc(100dvh-1rem)] min-h-0 flex-col overflow-hidden rounded-2xl border border-border bg-background shadow-2xl sm:bottom-5 sm:right-5 sm:left-auto sm:h-[560px] sm:max-h-[calc(100dvh-2.5rem)] sm:w-[min(400px,calc(100vw-2.5rem))]"
        >
          <div className="flex shrink-0 items-start justify-between gap-4 border-b border-border p-4">
<div>
              <h2 id="ask-ankit-title" className="text-base font-semibold text-foreground">
                Ask Ankit
              </h2>
              <p className="mt-0.5 text-xs text-muted-foreground">
                Ask about my experience, projects, skills, or engineering background.
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={startOver}
                aria-label="Start over chat"
                title="Start over"
                className="inline-flex h-9 items-center justify-center gap-1.5 rounded-md border border-border px-2.5 text-xs font-medium text-foreground transition-colors hover:bg-surface-subtle"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Start over
              </button>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-border text-foreground transition-colors hover:bg-surface-subtle"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div ref={scrollRef} className="min-h-0 flex-1 space-y-3 overflow-y-auto p-4">
            {messages.map((message) =>
              message.role === "assistant" && message.error ? (
                <div key={message.id} className="space-y-2">
                  <ChatMessage role="assistant" content={message.content} />
                  <button
                    type="button"
                    onClick={retryLast}
                    className="text-xs font-medium text-accent hover:underline"
                  >
                    Retry
                  </button>
                </div>
              ) : (
                <ChatMessage
                  key={message.id}
                  role={message.role}
                  content={message.content}
                />
              )
            )}

            {loading ? (
              <div className="flex justify-start">
                <div className="rounded-lg border border-border bg-surface-raised px-4 py-2.5 text-sm text-muted-foreground">
                  Thinking…
                </div>
              </div>
            ) : null}
            {!messages.some((m) => m.role === "user") && !loading ? (
              <div className="mt-3 border-t border-border pt-4">
              <p className="mb-2 text-xs font-medium text-muted-foreground">
                Try asking:
              </p>
              <SuggestedQuestions onSelect={(q) => sendMessage(q)} />
              <button
                type="button"
                onClick={() => setShowJobMatch((prev) => !prev)}
                className="mt-3 text-xs font-medium text-accent hover:underline"
              >
                {showJobMatch ? "Hide job match" : "Evaluate Ankit for a role"}
              </button>
              {showJobMatch ? (
                <div className="mt-3">
                  <JobMatch onEvaluate={handleEvaluate} disabled={loading} />
                </div>
              ) : null}
              </div>
            ) : null}
          </div>

          <div className="shrink-0 border-t border-border p-4">
            <div className="flex items-end gap-2">
              <label htmlFor="chat-input" className="sr-only">
                Ask a question about Ankit
              </label>
              <textarea
                ref={inputRef}
                id="chat-input"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    sendMessage(input);
                  }
                }}
                rows={1}
                maxLength={MAX_MESSAGE_LENGTH}
                placeholder="Ask about Ankit…"
                className="max-h-32 flex-1 resize-none rounded-md border border-border bg-surface px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground"
              />
              <button
                type="button"
                onClick={() => sendMessage(input)}
                disabled={!input.trim() || loading}
                aria-label="Send message"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-accent text-accent-foreground transition-colors hover:bg-accent/90 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
};
