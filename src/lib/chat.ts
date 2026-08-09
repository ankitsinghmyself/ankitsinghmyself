export const SUGGESTED_QUESTIONS = [
  "Tell me about Ankit",
  "What has he built at Lowe's?",
  "What is his frontend experience?",
  "What is his Java & Spring Boot experience?",
  "Tell me about his micro-frontend work",
  "What performance improvements has he delivered?",
  "Why should we hire Ankit?",
  "Evaluate Ankit for a role",
];

export const MAX_MESSAGE_LENGTH = 500;
export const MAX_JOB_DESCRIPTION_LENGTH = 3000;
export const MAX_HISTORY_MESSAGES = 8;

export type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};
