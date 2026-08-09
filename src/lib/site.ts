import {
  CONTACT_EMAIL,
  getExperienceYearsLabel,
} from "./constants";
import { profile } from "@/data/profile";

export const resumeHref =
  process.env.NEXT_PUBLIC_RESUME_URL ??
  "https://drive.google.com/file/d/1cXjUkPhHm7zFPj0dfIUEFkJ1zwCbPW3-/view?usp=sharing";

export const headline = "Software Engineer — Frontend-Focused Full-Stack";

export const hero = {
  eyebrow: "Software Engineer at Lowe's India",
  heading: "Software Engineer — Frontend-Focused Full-Stack",
  description:
    "I build scalable, high-performance web platforms using React, Next.js, TypeScript, Node.js, Java, and Spring Boot, with deep experience in frontend architecture, micro-frontends, developer platforms, BFF services, and web performance.",
  location: profile.contact.location,
  experienceYears: getExperienceYearsLabel(),
  primaryCta: { label: "View My Work", href: "#work" },
  secondaryCta: { label: "View Resume", href: resumeHref, external: true },
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Work", href: "#work" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export const impactMetrics = [
  {
    value: "2,000+",
    label: "Engineers supported through an internal developer platform",
  },
  {
    value: "15+",
    label: "Teams enabled through scalable frontend architecture",
  },
  {
    value: "up to 45%",
    label: "Core Web Vitals improvement",
  },
  {
    value: "40%",
    label: "API latency reduction",
  },
];

export const about = {
  heading: "I build fast, scalable web products with a frontend-first mindset.",
  paragraphs: [
    "I am a Software Engineer at Lowe's India with 6 years of experience building scalable web products and engineering platforms. My core strength is frontend engineering, with 5+ years of experience using React.js, Next.js, JavaScript, and TypeScript.",
    "Over the past 2 years, I have also worked with Java and Spring Boot backend services. This frontend-first full-stack experience helps me build complete solutions across user interfaces, APIs, data flow, performance, and deployment.",
  ],
  highlights: [
    { title: "Frontend Architecture", detail: "Micro-frontends, design systems, and reusable UI at team scale." },
    { title: "Full-Stack Product Engineering", detail: "Node/Express BFFs and Java/Spring Boot services." },
    { title: "Web Performance", detail: "Measurable Core Web Vitals and payload improvements." },
  ],
};

export const experience = profile.employmentHistory.map((job) => ({
  company: job.company,
  role: job.role,
  period: job.period,
  summary: getCompanySummary(job.company),
  bullets: job.highlights,
}));

function getCompanySummary(company: string): string {
  switch (company) {
    case "Lowe's India":
      return "Building developer-facing platforms and frontend architecture for one of the largest omnichannel retailers.";
    case "Skills Outsource Think Pvt. Ltd.":
      return "Built and scaled logistics products used by operations and field teams.";
    case "GlobalShiksha Pvt. Ltd.":
      return "Developed education products across the MERN stack.";
    default:
      return "";
  }
}

export const featuredWork = [
  {
    slug: "enterprise-developer-platform",
    category: "Developer Platform",
    title: "Enterprise Developer Platform",
    description:
      "An internal engineering platform designed to simplify API validation and integration workflows for thousands of engineers.",
    outcomes: [
      { label: "Adoption", value: "2,000+ engineers" },
      { label: "Quality", value: "Reduced production integration issues" },
    ],
    technologies: ["React", "TypeScript", "Node.js", "REST APIs"],
  },
  {
    slug: "micro-frontend-platform",
    category: "Frontend Architecture",
    title: "Micro-Frontend Platform",
    description:
      "A scalable frontend architecture enabling multiple teams to develop and deploy applications independently.",
    outcomes: [
      { label: "Teams", value: "15+ teams enabled" },
      { label: "Build", value: "~35% faster" },
    ],
    technologies: ["React", "TypeScript", "Module Federation", "Webpack"],
  },
  {
    slug: "bff-and-web-performance",
    category: "Performance & BFF",
    title: "BFF & Web Performance",
    description:
      "A performance-focused architecture combining optimized frontend delivery with backend data aggregation.",
    outcomes: [
      { label: "API latency", value: "40% lower" },
      { label: "Core Web Vitals", value: "Up to 45% better" },
    ],
    technologies: ["Node.js", "Express.js", "React", "Redis", "Java", "Spring Boot"],
  },
];

export const skillGroups = profile.skillGroups;

export const contact = {
  eyebrow: "Contact",
  heading: "Let's build something meaningful",
  description:
    "I'm open to discussing frontend architecture, full-stack product engineering, React, Next.js, Java, and Spring Boot opportunities. If you are hiring or would like to connect, I'd be glad to talk.",
  email: CONTACT_EMAIL,
  location: "Bengaluru, India",
  availability: "Open to opportunities",
  github: profile.contact.github,
  linkedin: profile.contact.linkedin,
};

export const caseStudiesMeta = [
  {
    slug: "enterprise-developer-platform",
    title: "Enterprise Developer Platform",
    summary:
      "Designed and built an internal developer platform that simplified API validation and integration workflows for thousands of engineers.",
  },
  {
    slug: "micro-frontend-platform",
    title: "Micro-Frontend Platform",
    summary:
      "Architected a React and Module Federation micro-frontend platform that enabled 15+ teams to build and deploy independently, while improving build time by ~35%.",
  },
  {
    slug: "bff-and-web-performance",
    title: "BFF & Web Performance",
    summary:
      "Combined optimized frontend delivery with a Node.js/Express BFF layer to reduce API latency by 40% and improve Core Web Vitals by up to 45%.",
  },
];

export const socialLinks = [
  { label: "GitHub", href: contact.github },
  { label: "LinkedIn", href: contact.linkedin },
  { label: "Email", href: `mailto:${contact.email}` },
];
