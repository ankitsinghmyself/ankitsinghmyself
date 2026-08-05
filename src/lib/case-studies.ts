export type CaseStudySection = {
  title: string;
  content: string | string[];
};

export type CaseStudyMetric = {
  label: string;
  value: string;
};

export type CaseStudy = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  role: string;
  company: string;
  period: string;
  technologies: string[];
  metrics: CaseStudyMetric[];
  diagram: {
    title: string;
    description?: string;
    nodes: Array<{ title: string; subtitle: string }>;
  };
  overview: string;
  problem: string;
  myRole: string | string[];
  constraints: string[];
  architecture: string;
  technicalDecisions: Array<{ title: string; detail: string }>;
  implementation: string[];
  tradeoffs: Array<{ title: string; detail: string }>;
  results: CaseStudyMetric[];
  lessons: string[];
  collaborative: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "enterprise-developer-platform",
    title: "Enterprise Developer Platform",
    category: "Developer Platform",
    summary:
      "An internal platform that simplified API validation and integration workflows for thousands of engineers.",
    role: "Software Engineer",
    company: "Lowe's India",
    period: "2023 – Present",
    technologies: ["React", "TypeScript", "Node.js", "REST APIs", "Docker"],
    metrics: [
      { label: "Adoption", value: "2,000+ engineers" },
      { label: "Quality", value: "Reduced production issues" },
    ],
    diagram: {
      title: "Platform Flow",
      description: "Engineers validate and integrate APIs against a shared, versioned contract through a single platform.",
      nodes: [
        { title: "Engineers", subtitle: "2,000+ users" },
        { title: "Developer Platform", subtitle: "Validation + workflows" },
        { title: "API Ecosystem", subtitle: "Versioned services" },
      ],
    },
    overview:
      "As part of a cross-functional platform team, I helped design and build an internal developer platform that consolidated API validation and integration workflows. The goal was to reduce friction for engineers across the organization and remove the manual, error-prone steps that slowed down delivery.",
    problem:
      "Engineering teams were using scattered tools and manual processes to validate APIs and wire new integrations. This led to inconsistent contracts, repeated rework, and integration issues that surfaced in production rather than early in the workflow.",
    myRole:
      "I contributed as a frontend engineer on the platform team, building the core React and TypeScript interface, wiring it to REST APIs, and collaborating with backend engineers on the API contract and deployment workflow.",
    constraints: [
      "The platform had to serve a large, diverse engineering organization.",
      "We could not disrupt existing integration workflows during rollout.",
      "Security and access control were required for internal tooling.",
      "The interface had to be fast and intuitive for daily use.",
    ],
    architecture:
      "The platform was structured as a React single-page application with a TypeScript codebase, backed by Node.js REST services. Containerized service instances and a shared API contract kept the frontend and backend loosely coupled, allowing the platform team to iterate independently.",
    technicalDecisions: [
      {
        title: "Component-based UI",
        detail: "We built a set of reusable React components for forms, validation results, and API detail views to keep the interface consistent as features grew.",
      },
      {
        title: "Typed API boundary",
        detail: "TypeScript types mirrored the API contract, catching many integration mistakes at compile time rather than in production.",
      },
      {
        title: "Containerized delivery",
        detail: "Docker was used to standardize the environment and make the platform easy to deploy and run in testing.",
      },
    ],
    implementation: [
      "Built the core validation and integration workflows in React and TypeScript.",
      "Integrated the frontend with Node.js REST services and the shared API contract.",
      "Iterated with early adopters and internal users to refine the workflows.",
      "Shipped alongside backend improvements that reduced production integration issues.",
    ],
    tradeoffs: [
      {
        title: "Monolithic SPA vs. micro-frontends",
        detail: "We chose a single React app for velocity and simplicity, accepting that it would need modularization if ownership later split across teams.",
      },
      {
        title: "Centralized vs. federated API access",
        detail: "A centralized contract made consistency easier but required a deliberate change-process to modify. This was an acceptable trade for an internal tool.",
      },
    ],
    results: [
      { label: "Adoption", value: "2,000+ engineers" },
      { label: "Integration quality", value: "Reduced production issues" },
    ],
    lessons: [
      "Internal developer tools are products too — they need to be fast, intuitive, and well-supported.",
      "Small, focused features adopted by real users beat broad, unused capabilities.",
      "Typed interfaces and good developer experience reduce the cost of adoption.",
    ],
    collaborative:
      "This was a collaborative team effort. I built the frontend in close coordination with backend engineers, designers, and platform leadership, and we validated the workflows with internal users throughout delivery.",
  },
  {
    slug: "micro-frontend-platform",
    title: "Micro-Frontend Platform",
    category: "Frontend Architecture",
    summary:
      "A scalable frontend architecture allowing multiple teams to build and deploy independently.",
    role: "Software Engineer",
    company: "Lowe's India",
    period: "2023 – Present",
    technologies: ["React", "TypeScript", "Module Federation", "Webpack", "Next.js"],
    metrics: [
      { label: "Teams enabled", value: "15+" },
      { label: "Build time", value: "~35% faster" },
    ],
    diagram: {
      title: "Micro-Frontend Architecture",
      description: "A shared host shell orchestrates team-owned micro-frontends that deploy independently.",
      nodes: [
        { title: "Host Shell", subtitle: "Routing + shared UX" },
        { title: "Micro-Frontends", subtitle: "Team-owned modules" },
        { title: "Shared Services", subtitle: "Auth, data, design" },
      ],
    },
    overview:
      "I architected a React and Module Federation micro-frontend platform to let multiple product teams build and deploy independently. The platform balanced autonomy for teams with consistent UX and performance across the whole application.",
    problem:
      "A single shared frontend was becoming a bottleneck. Multiple teams contributed to one codebase, which slowed releases, created merge contention, and made it hard to scale ownership without breaking others.",
    myRole:
      "As the frontend engineer driving the architecture, I defined the module contracts, built the host shell and shared foundations, and coordinated the migration with multiple product teams.",
    constraints: [
      "The existing application had to remain operational during migration.",
      "Teams had different release cadences and ownership models.",
      "We needed consistent UX and performance budgets across modules.",
      "Independent deploys could not break the shared experience.",
    ],
    architecture:
      "The platform uses a stable host shell that orchestrates routing and shared UX. Team-owned micro-frontends are loaded via Module Federation and federated through Webpack, while shared services handle auth, data, and design tokens. This keeps boundaries clear while preserving a unified product feel.",
    technicalDecisions: [
      {
        title: "Module Federation",
        detail: "We standardized on Module Federation so teams could ship independently and share only intended dependencies.",
      },
      {
        title: "Shared design foundations",
        detail: "A shared token and component layer kept the experience consistent without forcing teams into a single codebase.",
      },
      {
        title: "Performance budgets",
        detail: "We set and enforced bundle and load-time budgets to protect user experience as more modules were added.",
      },
    ],
    implementation: [
      "Defined the micro-frontend architecture, module contracts, and shared dependencies.",
      "Built the host shell, routing, and shared UI foundations.",
      "Migrated teams onto the platform incrementally, with a backward-compatible rollout.",
      "Reduced frontend build time by approximately 35% by isolating team builds.",
    ],
    tradeoffs: [
      {
        title: "Autonomy vs. consistency",
        detail: "Independent deploys increase team autonomy but require strong governance and shared contracts to keep the product consistent.",
      },
      {
        title: "Runtime complexity",
        detail: "Module Federation adds runtime and tooling complexity, which was worth it for the delivery autonomy it unlocked.",
      },
    ],
    results: [
      { label: "Teams", value: "15+ enabled" },
      { label: "Build time", value: "~35% faster" },
    ],
    lessons: [
      "Governance and documentation matter just as much as the underlying tooling.",
      "Shared contracts prevent drift across independently shipped applications.",
      "Performance budgets must be enforced early to remain effective.",
    ],
    collaborative:
      "This was a platform effort delivered collaboratively. I led the architecture while product teams owned their modules, and I worked closely with backend and platform engineers on shared services and release infrastructure.",
  },
  {
    slug: "bff-and-web-performance",
    title: "BFF and Web Performance",
    category: "Performance & BFF",
    summary:
      "A performance-focused solution combining optimized frontend delivery with backend data aggregation.",
    role: "Software Engineer",
    company: "Lowe's India",
    period: "2023 – Present",
    technologies: ["Node.js", "Express.js", "React", "Redis", "Java", "Spring Boot"],
    metrics: [
      { label: "API latency", value: "40% lower" },
      { label: "Core Web Vitals", value: "Up to 45% better" },
    ],
    diagram: {
      title: "Request Flow",
      description: "A backend-for-frontend aggregates upstream services into a single, frontend-friendly contract.",
      nodes: [
        { title: "Client UI", subtitle: "React / Next.js" },
        { title: "BFF Layer", subtitle: "Node.js + Express + Redis" },
        { title: "Upstream APIs", subtitle: "Java / Spring Boot services" },
      ],
    },
    overview:
      "I combined a Node.js and Express backend-for-frontend (BFF) with frontend performance work to reduce API latency and improve page load. The BFF aggregated and normalized upstream data, while the frontend was optimized for faster, more efficient delivery.",
    problem:
      "The frontend was calling multiple upstream services directly, causing over-fetching, inconsistent response shapes, and slow page loads. At the same time, large bundles and heavy assets were hurting Core Web Vitals.",
    myRole:
      "I built the Node.js and Express BFF layer and drove the frontend performance work, applying caching, code-splitting, and asset optimization in collaboration with backend engineers.",
    constraints: [
      "Legacy upstream APIs could not be changed quickly.",
      "There were strict performance budgets for critical pages.",
      "The BFF had to support multiple frontend surfaces.",
      "Caching could not serve stale data in critical flows.",
    ],
    architecture:
      "The BFF sits between the client UI and upstream Java and Spring Boot services. It aggregates and normalizes responses, applies Redis caching, and exposes a single, stable contract to the frontend. This reduced round-trips and payload size while centralizing error handling and caching.",
    technicalDecisions: [
      {
        title: "BFF aggregation",
        detail: "A Node.js and Express BFF consolidated multiple upstream calls into one frontend request, reducing over-fetching and repeated transformation logic.",
      },
      {
        title: "Redis caching",
        detail: "We added Redis caching for frequently read data to cut latency while keeping critical data fresh.",
      },
      {
        title: "Frontend optimization",
        detail: "Code-splitting, lazy loading, and asset optimization reduced the initial bundle and improved Core Web Vitals.",
      },
    ],
    implementation: [
      "Built the Node.js and Express BFF layer to aggregate and normalize upstream services.",
      "Added Redis caching and centralized error handling for reliability.",
      "Optimized the frontend with code-splitting, lazy loading, and leaner assets.",
      "Measured and validated improvements against performance budgets.",
    ],
    tradeoffs: [
      {
        title: "BFF as a single point",
        detail: "A BFF centralizes data access, which is efficient but adds a service to operate and keep available.",
      },
      {
        title: "Caching freshness",
        detail: "Caching improves latency but requires careful invalidation to avoid stale responses in critical flows.",
      },
    ],
    results: [
      { label: "API latency", value: "40% lower" },
      { label: "Core Web Vitals", value: "Up to 45% better" },
    ],
    lessons: [
      "A BFF reduces frontend complexity and improves performance when designed around clear contracts.",
      "Measured performance budgets keep optimizations focused and durable.",
      "Frontend and backend work together — the biggest wins came from optimizing both layers.",
    ],
    collaborative:
      "This was a collaborative effort. I built the BFF and frontend optimizations while working closely with Java and Spring Boot backend engineers on the upstream services and with product teams on the frontend surfaces.",
  },
];

export const getCaseStudy = (slug: string) =>
  caseStudies.find((study) => study.slug === slug);
