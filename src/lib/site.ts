import { CONTACT_EMAIL, TOTAL_EXPERIENCE_YEARS } from "./constants";

export const resumeHref =
  process.env.NEXT_PUBLIC_RESUME_URL ??
  "https://drive.google.com/file/d/1cXjUkPhHm7zFPj0dfIUEFkJ1zwCbPW3-/view?usp=sharing";

export const headline = "Frontend-Focused Full-Stack Software Engineer";

export const hero = {
  eyebrow: "Software Engineer at Lowe's India",
  heading: "Frontend-Focused Full-Stack Software Engineer",
  description:
    "I build scalable, high-performance web platforms using React, Next.js, TypeScript, Node.js, Java, and Spring Boot, with a strong focus on frontend architecture, micro-frontends, developer experience, and web performance.",
  location: "Bengaluru, India",
  experienceYears: TOTAL_EXPERIENCE_YEARS,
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
    label: "Engineers supported by the internal developer platform",
  },
  {
    value: "15+",
    label: "Teams enabled to build and deploy independently",
  },
  {
    value: "up to 45%",
    label: "Improvement in Core Web Vitals",
  },
  {
    value: "40%",
    label: "Reduction in API latency via BFF services",
  },
];

export const about = {
  heading: "I build fast, scalable web products with a frontend-first mindset.",
  paragraphs: [
    "I am a Software Engineer at Lowe's India with 6 years of experience building scalable web products and engineering platforms. My core strength is frontend development, with 5+ years of experience using React.js, Next.js, JavaScript, and TypeScript.",
    "Over the past 2 years, I have also worked with Java and Spring Boot backend services. This frontend-first full-stack experience helps me build complete solutions across interfaces, APIs, data flow, performance, and deployment.",
  ],
  highlights: [
    { title: "Frontend architecture", detail: "Micro-frontends, design systems, and reusable UI at team scale." },
    { title: "Web performance", detail: "Measurable Core Web Vitals and payload improvements." },
    { title: "Full-stack delivery", detail: "Node/Express BFFs and Java/Spring Boot services." },
  ],
};

export const experience = [
  {
    company: "Lowe's India",
    role: "Software Engineer",
    period: "July 2023 – Present",
    summary:
      "Building developer-facing platforms and frontend architecture for one of the largest omnichannel retailers.",
    bullets: [
      "Built an internal developer platform used by 2,000+ engineers.",
      "Architected a React and Module Federation micro-frontend platform enabling 15+ teams to deploy independently.",
      "Built Node.js and Express BFF services, reducing API latency by 40%.",
      "Improved Core Web Vitals by up to 45% and frontend build time by approximately 35%.",
      "Contributed to Java and Spring Boot services, code reviews, and engineer mentoring.",
    ],
  },
  {
    company: "Skills Outsource Think Pvt. Ltd.",
    role: "Software Engineer",
    period: "November 2021 – July 2023",
    summary:
      "Built logistics products used by operations and field teams.",
    bullets: [
      "Built a logistics platform integrating more than 40 APIs.",
      "Developed React and React Native applications.",
      "Improved reliability and resolved production issues.",
    ],
  },
  {
    company: "GlobalShiksha Pvt. Ltd.",
    role: "Software Developer",
    period: "August 2020 – October 2021",
    summary:
      "Developed education products across the MERN stack.",
    bullets: [
      "Developed MERN-stack applications.",
      "Built features using React, Node.js, and MongoDB.",
      "Debugged production issues and improved reliability.",
    ],
  },
];

export const featuredWork = [
  {
    slug: "enterprise-developer-platform",
    category: "Developer Platform",
    title: "Enterprise Developer Platform",
    description:
      "An internal platform that simplified API validation and integration workflows for thousands of engineers.",
    outcomes: [
      { label: "Adoption", value: "2,000+ engineers" },
      { label: "Quality", value: "Reduced production integration issues" },
    ],
    technologies: ["React", "TypeScript", "Node.js", "REST APIs", "Docker"],
  },
  {
    slug: "micro-frontend-platform",
    category: "Frontend Architecture",
    title: "Micro-Frontend Platform",
    description:
      "A scalable frontend architecture allowing multiple teams to build and deploy independently.",
    outcomes: [
      { label: "Teams", value: "15+ teams enabled" },
      { label: "Build", value: "~35% faster" },
    ],
    technologies: ["React", "TypeScript", "Module Federation", "Webpack", "Next.js"],
  },
  {
    slug: "bff-and-web-performance",
    category: "Performance & BFF",
    title: "BFF and Web Performance",
    description:
      "A performance-focused solution combining optimized frontend delivery with backend data aggregation.",
    outcomes: [
      { label: "API latency", value: "40% lower" },
      { label: "Core Web Vitals", value: "Up to 45% better" },
    ],
    technologies: ["Node.js", "Express.js", "React", "Redis", "Java", "Spring Boot"],
  },
];

export const skillGroups = [
  {
    title: "Frontend",
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Redux",
      "HTML",
      "CSS",
      "Accessibility",
      "Web Performance",
    ],
  },
  {
    title: "Backend",
    items: ["Node.js", "Express.js", "Java", "Spring Boot", "REST APIs", "GraphQL", "Redis"],
  },
  {
    title: "Architecture",
    items: [
      "Micro-frontends",
      "Module Federation",
      "BFF",
      "Design Systems",
      "Reusable Components",
      "System Design",
    ],
  },
  {
    title: "Tools",
    items: ["MySQL", "MongoDB", "Docker", "AWS", "Git", "Jest", "Playwright", "Webpack", "CI/CD"],
  },
];

export const contact = {
  eyebrow: "Let's build something great",
  heading: "Get in touch",
  description:
    "I'm open to frontend, full-stack, and product engineering opportunities. If you are hiring or would like to discuss frontend architecture, web performance, or engineering platforms, I'd be glad to connect.",
  email: CONTACT_EMAIL,
  location: "Bengaluru, India",
  availability: "Open to opportunities",
  github: "https://github.com/ankitsinghmyself",
  linkedin: "https://www.linkedin.com/in/ankitsinghmyself/",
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
    title: "BFF and Web Performance",
    summary:
      "Combined optimized frontend delivery with a Node.js/Express BFF layer to reduce API latency by 40% and improve Core Web Vitals by up to 45%.",
  },
];

export const socialLinks = [
  { label: "GitHub", href: contact.github },
  { label: "LinkedIn", href: contact.linkedin },
  { label: "Email", href: `mailto:${contact.email}` },
];

