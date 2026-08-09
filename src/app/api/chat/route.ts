import { NextRequest, NextResponse } from "next/server";

import { answerQuestion, evaluateJobMatch } from "@/lib/answer-engine";
import {
  ChatMessage,
  MAX_HISTORY_MESSAGES,
  MAX_JOB_DESCRIPTION_LENGTH,
  MAX_MESSAGE_LENGTH,
} from "@/lib/chat";

export const runtime = "nodejs";

type ChatRequestBody = {
  messages?: ChatMessage[];
  jobDescription?: string;
};

// Simple in-memory rate limiter (per IP). Not a hard security boundary, but
// enough to discourage abuse on a public portfolio.
const rateLimit = new Map<string, number[]>();
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 20;

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() ?? "unknown";
  }
  return req.headers.get("x-real-ip") ?? "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateLimit.get(ip) ?? []).filter(
    (t) => now - t < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    rateLimit.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateLimit.set(ip, timestamps);
  return false;
}

function validateAndCleanInput(body: ChatRequestBody): {
  messages: ChatMessage[];
  jobDescription?: string;
} | null {
  const messages: ChatMessage[] = [];

  if (Array.isArray(body.messages)) {
    for (const m of body.messages.slice(-MAX_HISTORY_MESSAGES)) {
      if (
        m &&
        typeof m.content === "string" &&
        (m.role === "user" || m.role === "assistant")
      ) {
        const content = m.content.trim().slice(0, MAX_MESSAGE_LENGTH);
        if (content) {
          messages.push({ role: m.role, content });
        }
      }
    }
  }

  let jobDescription: string | undefined;
  if (typeof body.jobDescription === "string" && body.jobDescription.trim()) {
    jobDescription = body.jobDescription
      .trim()
      .slice(0, MAX_JOB_DESCRIPTION_LENGTH);
  }

  if (messages.length === 0 && !jobDescription) {
    return null;
  }

  return { messages, jobDescription };
}

export async function POST(req: NextRequest) {
  if (isRateLimited(getClientIp(req))) {
    return NextResponse.json(
      { message: "Too many requests. Please try again shortly." },
      { status: 429 }
    );
  }

  let body: ChatRequestBody;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { message: "Invalid request body." },
      { status: 400 }
    );
  }

  const cleaned = validateAndCleanInput(body);
  if (!cleaned) {
    return NextResponse.json(
      { message: "Please provide a valid message." },
      { status: 400 }
    );
  }

  // Built-in, keyless answer engine. If a job description is provided, run the
  // job-match evaluator; otherwise answer the latest user message directly.
  let reply: string;
  if (cleaned.jobDescription) {
    reply = evaluateJobMatch(cleaned.jobDescription);
  } else {
    const lastUserMessage = [...cleaned.messages]
      .reverse()
      .find((m) => m.role === "user");
    reply = answerQuestion(lastUserMessage?.content ?? "");
  }

  return NextResponse.json({ message: reply });
}
