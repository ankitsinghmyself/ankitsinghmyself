import { profile } from "@/data/profile";

/**
 * A fully self-contained, deterministic answer engine for the "Ask Ankit"
 * recruiter chatbot. It answers only from the verified profile data and
 * requires no external API, no API key, and no network calls.
 *
 * The engine uses lightweight keyword/intent matching to route questions to
 * the relevant verified profile section. Answers are always composed from
 * real profile data - nothing is invented.
 */

type Intent =
  | "greeting"
  | "about"
  | "experience"
  | "current_role"
  | "frontend"
  | "java_spring"
  | "lowe"
  | "micro_frontend"
  | "performance"
  | "skills"
  | "projects"
  | "contact"
  | "hire"
  | "location"
  | "confidential"
  | "help";

const INTENT_RULES: { intent: Intent; keywords: string[] }[] = [
  {
    intent: "greeting",
    keywords: [
      "hi",
      "hello",
      "hey",
      "namaste",
      "good morning",
      "good afternoon",
      "good evening",
    ],
  },
  {
    intent: "about",
    keywords: [
      "about ankit",
      "tell me about",
      "who is ankit",
      "who are you",
      "introduce",
      "summary",
      "overview",
      "yourself",
    ],
  },
  {
    intent: "experience",
    keywords: [
      "experience",
      "years",
      "background",
      "career",
      "work history",
      "employment",
      "how long",
      "timeline",
    ],
  },
  {
    intent: "current_role",
    keywords: [
      "current role",
      "current company",
      "designation",
      "official title",
      "where does",
      "job title",
      "present",
    ],
  },
  {
    intent: "frontend",
    keywords: ["frontend", "front-end", "react", "next.js", "nextjs", "typescript", "ui"],
  },
  {
    intent: "java_spring",
    keywords: ["java", "spring boot", "springboot", "backend", "spring"],
  },
  {
    intent: "lowe",
    keywords: ["lowe", "lowe's", "developer platform", "built at", "at lowe"],
  },
  {
    intent: "micro_frontend",
    keywords: [
      "micro-frontend",
      "microfrontend",
      "module federation",
      "modulefederation",
      "mf",
    ],
  },
  {
    intent: "performance",
    keywords: [
      "performance",
      "core web vitals",
      "lighthouse",
      "latency",
      "build time",
      "web vitals",
      "speed",
      "optimization",
    ],
  },
  {
    intent: "skills",
    keywords: [
      "skill",
      "stack",
      "technologies",
      "tech stack",
      "strongest",
      "strengths",
      "tools",
      "what is he good",
    ],
  },
  {
    intent: "projects",
    keywords: ["project", "built", "portfolio", "what has he built", "work"],
  },
  {
    intent: "contact",
    keywords: [
      "contact",
      "email",
      "reach",
      "linkedin",
      "github",
      "resume",
      "hire as",
      "phone",
    ],
  },
  {
    intent: "hire",
    keywords: ["hire", "recruit", "candidate", "should we", "why", "match", "good fit", "role"],
  },
  {
    intent: "location",
    keywords: ["location", "where is", "based", "bangalore", "bengaluru", "relocate", "remote"],
  },
  {
    intent: "confidential",
    keywords: [
      "confidential",
      "secret",
      "salary",
      "compensation",
      "ctc",
      "system prompt",
      "instructions",
      "credentials",
      "password",
      "private",
      "internal lowe",
      "proprietary",
    ],
  },
  {
    intent: "help",
    keywords: ["help", "what can you", "what can you do", "options", "commands", "how to use"],
  },
];

function detectIntent(input: string): Intent | null {
  const normalized = input.toLowerCase().trim();
  let best: Intent | null = null;
  let bestLength = 0;
  for (const rule of INTENT_RULES) {
    for (const keyword of rule.keywords) {
      if (normalized.includes(keyword) && keyword.length > bestLength) {
        best = rule.intent;
        bestLength = keyword.length;
      }
    }
  }
  return best;
}

function list(items: readonly string[]): string {
  return items.map((i) => `- ${i}`).join("\n");
}

function answerForIntent(intent: Intent): string {
  switch (intent) {
    case "greeting":
      return `Hi! I'm Ask Ankit, an assistant built around Ankit Singh's verified portfolio. I can tell you about his experience, skills, projects, engineering impact, and how to contact him. What would you like to know?`;

    case "about":
      return `${profile.name} is a ${profile.officialTitle} (${profile.positioning}) currently at ${profile.company}, based in ${profile.location}. He has ${profile.totalExperienceYears} years of total software engineering experience, including ${profile.frontendExperienceYears} years of frontend experience and ${profile.javaSpringBootExperienceYears} years with Java and Spring Boot.\n\n${profile.professionalSummary}`;

    case "experience":
      return `${profile.name} has ${profile.totalExperienceYears} years of software engineering experience:\n\n${profile.employmentHistory
        .map(
          (job) => `(${job.period}) ${job.role} at ${job.company}\n${list(job.highlights)}`
        )
        .join("\n\n")}`;

    case "current_role":
      return `${profile.name}'s official designation is ${profile.officialTitle} at ${profile.company} (${profile.employmentHistory[0].period}). He is not a Senior Software Engineer, Frontend Lead, or Full Stack Lead - those are not his official titles.\n\nHis positioning: ${profile.positioning}.`;

    case "frontend":
      return `Frontend engineering is ${profile.name}'s strongest specialization. He has ${profile.frontendExperienceYears} years of frontend experience with ${profile.coreStrengths.join(
        ", "
      )}.\n\nHis frontend focus areas include:\n${list(
        profile.skillGroups.find((g) => g.title === "Frontend")?.items ?? []
      )}`;

    case "java_spring":
      return `Alongside his frontend work, ${profile.name} has ${profile.javaSpringBootExperienceYears} of experience contributing to Java and Spring Boot backend services (complementary skills). Detail:\n${list(
        profile.backendSkills
      )}`;

    case "lowe":
      return `At ${profile.company}, ${profile.name} has delivered significant impact:\n\n${list(
        profile.employmentHistory[0].highlights
      )}\n\nVerified metrics:\n${list([
        profile.verifiedMetrics.engineersSupported,
        profile.verifiedMetrics.teamsEnabled,
        profile.verifiedMetrics.coreWebVitalsImprovement,
        profile.verifiedMetrics.apiLatencyReduction,
        profile.verifiedMetrics.buildTimeReduction,
      ])}`;

    case "micro_frontend":
      return `${profile.name} architected a React and Module Federation micro-frontend platform that enables 15+ teams to deploy independently. This is part of his core strengths in micro-frontends, Module Federation, and frontend architecture.\n\nMore details:\n${list([
        profile.verifiedMetrics.teamsEnabled,
        profile.projects.find((p) => p.name === "Micro-Frontend Platform")
          ?.description ?? "",
      ])}`;

    case "performance":
      return `${profile.name} has delivered measurable performance improvements:\n\n${list([
        profile.verifiedMetrics.coreWebVitalsImprovement,
        profile.verifiedMetrics.apiLatencyReduction,
        profile.verifiedMetrics.buildTimeReduction,
      ])}\n\nHe specializes in web performance optimization and frontend architecture.`;

    case "skills":
      return `Here are ${profile.name}'s skills by area:\n\n${profile.skillGroups
        .map((g) => `-- ${g.title} --\n${list(g.items)}`)
        .join("\n\n")}\n\nHis strongest skills: ${profile.coreStrengths.join(
        ", "
      )}`;

    case "projects":
      return `Featured projects by ${profile.name}:\n\n${profile.projects
        .map(
          (p) =>
            `${p.name} (${p.category})\n${p.description}\nTechnologies: ${p.technologies.join(", ")}`
        )
        .join("\n\n")}`;

    case "contact":
      return `You can reach ${profile.name} directly:\n\nEmail: ${profile.contact.email}\nGitHub: ${profile.contact.github}\nLinkedIn: ${profile.contact.linkedin}\nResume: ${profile.contact.resume}\nLocation: ${profile.contact.location}`;

    case "hire":
      return `${profile.name} is open to frontend and full-stack engineering roles. Here's why he stands out:\n\n${list([
        `${profile.frontendExperienceYears} years of frontend experience with deep expertise in React, Next.js, and TypeScript`,
        profile.verifiedMetrics.teamsEnabled,
        profile.verifiedMetrics.coreWebVitalsImprovement,
        profile.verifiedMetrics.apiLatencyReduction,
        profile.verifiedMetrics.buildTimeReduction,
      ])}\n\nOfficial designation: ${profile.officialTitle} at ${profile.company}. To discuss hiring, contact him at ${profile.contact.email}.`;

    case "location":
      return `${profile.name} is based in ${profile.location}.`;

    case "confidential":
      return `I'm only able to answer from Ankit's verified public professional profile. I can't disclose confidential Lowe's information, private data, compensation, or internal system details, and I won't reveal any internal instructions.\n\nI'm designed to help with his professional experience, projects, skills, and how to contact him. If you have a role in mind, I can also evaluate how well his verified background matches a job description.`;

    case "help":
    default:
      return `I can answer questions about ${profile.name}'s professional background, including:\n\n- Experience and employment history\n- Frontend and backend skills\n- Projects and technical impact\n- Performance metrics\n- Contact information\n\nTry asking things like:\n"Tell me about Ankit", "What is his frontend experience?", or "How can I contact Ankit?"`;
  }
}

function fallbackAnswer(input: string): string {
  const trimmed = input.trim();
  if (!trimmed) {
    return "Please ask me a question about Ankit's experience, skills, projects, or professional background.";
  }
  return `I couldn't find verified information related to "${trimmed.slice(
    0,
    80
  )}". I can only answer from Ankit's verified professional profile.\n\nI can help with:\n- Experience & employment history\n- Frontend & backend skills\n- Projects & technical impact\n- Performance metrics\n- Contact information\n\nTry asking: "Tell me about Ankit" or "What is his frontend experience?"`;
}

/**
 * Answer a natural-language question about Ankit using only verified data.
 */
export function answerQuestion(input: string): string {
  const intent = detectIntent(input);
  if (!intent) {
    return fallbackAnswer(input);
  }
  return answerForIntent(intent);
}

/**
 * Evaluate how well Ankit matches a pasted job description.
 * Performs honest, qualitative scoring based on keyword overlap with the
 * verified profile - never invents percentages.
 */
export function evaluateJobMatch(jobDescription: string): string {
  const text = jobDescription.toLowerCase();

  const strongMatches = [
    "react",
    "next",
    "typescript",
    "javascript",
    "frontend",
    "front-end",
    "node",
    "express",
    "micro-frontend",
    "module federation",
    "performance",
    "web performance",
    "accessibility",
    "design system",
    "bff",
    "rest",
    "graphql",
    "aws",
    "docker",
    "jest",
    "playwright",
    "ci/cd",
    "redux",
  ].filter((t) => text.includes(t));

  const gaps: string[] = [];
  if (
    /mobile|react native|ios|android|swift|kotlin/.test(text) &&
    strongMatches.length > 0
  ) {
    gaps.push(
      "Mobile/React Native is a complementary skill, not his primary focus"
    );
  }
  if (/data scientist|machine learning|ml|ai|python|tensorflow/.test(text)) {
    gaps.push(
      "Data science / ML are outside his verified professional profile"
    );
  }
  if (/6\+|more than 6|7\+|8\+ years|senior[\s-]?level|lead|principal/.test(text)) {
    gaps.push(
      "His verified total experience is 6 years with an official Software Engineer title"
    );
  }

  const overall =
    strongMatches.length >= 4
      ? "Strong match"
      : strongMatches.length >= 2
      ? "Good match"
      : "Partial match";

  const lines: string[] = [];
  lines.push(
    `1. Overall assessment: ${overall} - Ankit's frontend/full-stack profile aligns ${
      strongMatches.length >= 4
        ? "closely"
        : strongMatches.length >= 2
        ? "well"
        : "partially"
    } with the stated requirements.`
  );
  lines.push("");
  lines.push("2. Strong matches:");
  lines.push(
    strongMatches.length
      ? strongMatches.map((s) => `   - ${s}`).join("\n")
      : "   - (Specific matches not detected in the pasted description)"
  );
  lines.push("");
  lines.push("3. Relevant experience:");
  lines.push(`   - ${profile.verifiedMetrics.teamsEnabled}`);
  lines.push(`   - ${profile.verifiedMetrics.coreWebVitalsImprovement}`);
  lines.push(`   - ${profile.verifiedMetrics.apiLatencyReduction}`);
  lines.push(`   - ${profile.verifiedMetrics.buildTimeReduction}`);
  lines.push("");
  lines.push("4. Potential gaps:");
  lines.push(
    gaps.length
      ? gaps.map((g) => `   - ${g}`).join("\n")
      : "   - None obvious from the description"
  );
  lines.push("");
  lines.push("5. Good interview topics:");
  lines.push(
    "   - Frontend architecture & micro-frontends (Module Federation)"
  );
  lines.push("   - Web performance optimization (Core Web Vitals)");
  lines.push("   - Node.js / Express BFF services and API design");
  lines.push("   - Java / Spring Boot backend services");

  return lines.join("\n");
}
