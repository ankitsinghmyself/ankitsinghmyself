import { CONTACT_EMAIL, getExperienceYearsLabel } from "./constants";

export const experienceYears = getExperienceYearsLabel();

export const resumeHref =
  "https://drive.google.com/file/d/1cXjUkPhHm7zFPj0dfIUEFkJ1zwCbPW3-/view?usp=sharing";

// ─── Blueprint Navigation ───
export const neoNav = [
  { label: "Projects", href: "/projects" },
  { label: "Stack", href: "/stack" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

// ─── Blueprint Hero ───
export const neoHero = {
  statusBadge: "FILE_REF: FRONTEND_FOCUSED_FULLSTACK",
  heading: "Frontend-Focused Full-Stack Software Engineer",
  tagline:
    "Software Engineer at Lowe's India with 6 years of experience building scalable web platforms using React, Next.js, TypeScript, Node.js, Java, and Spring Boot.",
  supportLine:
    "Specialized in frontend architecture, micro-frontends, BFF services, reusable UI systems, and measurable performance improvements.",
  ctaPrimary: {
    label: "View Case Studies",
    href: "/case-study/micro-frontend-platform",
  },
  ctaSecondary: { label: "Download Resume", href: resumeHref },
  ctaText: { label: "Contact Me", href: "/contact" },
};

// ─── Blueprint Architecture Layers ───
export const architectureLayers = [
  {
    icon: "code",
    label: "React",
    sublabel: "UI_RUNTIME",
    color: "border-primary",
    iconColor: "text-primary",
  },
  {
    icon: "bolt",
    label: "Next.js",
    sublabel: "APP_FRAMEWORK",
    color: "border-primary",
    iconColor: "text-primary",
  },
  {
    icon: "terminal",
    label: "Node.js",
    sublabel: "BFF_RUNTIME",
    color: "border-secondary",
    iconColor: "text-secondary",
  },
  {
    icon: "data_object",
    label: "Spring Boot",
    sublabel: "BACKEND_SERVICE",
    color: "border-primary",
    iconColor: "text-primary",
  },
];

// ─── Blueprint Bento Projects ───
export const blueprintProjects = [
  {
    title: "Micro_Frontend_Platform",
    description:
      "Modular frontend platform enabling independent team deploys with Module Federation.",
    tags: ["REACT", "MFE", "PERF"],
    colSpan: "md:col-span-2 md:row-span-1",
    rowSpan: "",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDlbcwBOUSj9deDlCeTJCUa4Il3ttjKzg82bwqQGHg89wZO5b6bELRCP792BEJGXZ8AWJzuhs2ol9XfqKze3wlVz-Efvwhx9Hn7jL3Tqd2U9nSo0nHUaS7M6TamTrodm6cyT9TcIWQnfwXTuByaTKWoEWPqINEbkVnPAikB7Pzgi_73er07HqdG61vbo6e3A6gSgzFMmuR-5CDXZfjkvNUpCXoxW6vjKObU2admTqK3E1E_7MUQJCqLiA",
    imgAlt: "A clean technical diagram of a micro-frontend architecture showing interconnected UI modules with shared shell and services. Minimalist blueprint style with white and navy colors and subtle orange accents.",
    hasImage: true,
    href: "/case-study/micro-frontend-platform",
  },
  {
    title: "BFF_Service_Layer",
    description:
      "Node.js backend-for-frontend aggregating and normalizing APIs for faster frontend consumption.",
    tags: ["NODE", "BFF"],
    colSpan: "md:col-span-1 md:row-span-2",
    rowSpan: "",
    image: "",
    hasImage: false,
    href: "/case-study/backstage-bff-layer",
  },
  {
    title: "UI_Design_System",
    description: "Enterprise-grade reusable component system and design tokens.",
    tags: ["TS", "REACT"],
    colSpan: "md:col-span-1",
    rowSpan: "",
    image: "",
    hasImage: false,
    href: "/case-study/performance-and-accessibility",
  },
  {
    title: "Perf_Optimization",
    description: "Web performance and accessibility audits improving load time by 35%.",
    tags: ["PERF", "A11Y"],
    colSpan: "md:col-span-1",
    rowSpan: "",
    image: "",
    hasImage: false,
    href: "/case-study/performance-and-accessibility",
  },
];

// ─── Blueprint Stack ───
export const neoStack = [
  {
    title: "FRONTEND_CORE",
    icon: "code",
    items: ["React", "Next.js", "TypeScript"],
  },
  {
    title: "BACKEND_SERVICES",
    icon: "storage",
    items: ["Node.js", "Java", "Spring Boot"],
  },
];

// ─── Blueprint Stack Page Types ───
export type StackBackendItem = {
  icon: string;
  name: string;
  spec: string;
  badge: string | null;
  description: string;
};

export type StackDataItem = {
  icon: string;
  name: string;
  spec: string;
};

export type StackFrontendItem = {
  icon: string | null;
  name: string;
  spec: string;
  sub: string;
  fullWidth?: boolean;
};

export type StackOrchestrationRowItem = {
  icon: string;
  name: string;
  spec: string;
  type: "row";
};

export type StackOrchestrationIacItem = {
  name: string;
  spec: string;
  type: "iac";
  description: string;
};

export type StackSection =
  | {
      id: "backend";
      label: string;
      title: string;
      colSpan: string;
      items: StackBackendItem[];
    }
  | {
      id: "data-infra";
      label: string;
      title: string;
      colSpan: string;
      items: StackDataItem[];
    }
  | {
      id: "frontend";
      label: string;
      title: string;
      colSpan: string;
      items: StackFrontendItem[];
    }
  | {
      id: "orchestration";
      label: string;
      title: string;
      colSpan: string;
      items: (StackOrchestrationRowItem | StackOrchestrationIacItem)[];
    };

// ─── Blueprint Stack Page: Detailed Bento Data ───
export const stackSections: StackSection[] = [
  {
    id: "backend",
    label: "01",
    title: "Backend & JVM",
    colSpan: "md:col-span-8",
    items: [
      {
        icon: "code",
        name: "JAVA",
        spec: "SPEC: 21_AMAZON_CORRETTO",
        badge: "LTS",
        description: "Multi-threading, Virtual Threads, Records.",
      },
      {
        icon: "bolt",
        name: "SPRING BOOT",
        spec: "SPEC: 3.2.2_MVC_WEBFLUX",
        badge: null,
        description: "Security, Cloud Stream, JPA, AOP.",
      },
      {
        icon: "hub",
        name: "KAFKA",
        spec: "SPEC: CONFLUENT_7.5",
        badge: null,
        description: "Event streaming, Schema Registry, KSQL.",
      },
    ],
  },
  {
    id: "data-infra",
    label: "02",
    title: "Data Infrastructure",
    colSpan: "md:col-span-4",
    items: [
      { icon: "database", name: "POSTGRESQL", spec: "V16.1_RDS" },
      { icon: "folder_zip", name: "MONGODB", spec: "ATLAS_7.0_MDB" },
      { icon: "memory", name: "REDIS", spec: "ELASTICACHE_OSS" },
    ],
  },
  {
    id: "frontend",
    label: "03",
    title: "Frontend Systems",
    colSpan: "md:col-span-5",
    items: [
      { icon: null, name: "REACT", spec: "V18.2_HOOKS", sub: "LIB_01" },
      { icon: null, name: "TYPESCRIPT", spec: "STRICT_5.3", sub: "LIB_02" },
      { icon: null, name: "TAILWIND CSS", spec: "JIT_ENGINE", sub: "STYLING", fullWidth: true },
    ],
  },
  {
    id: "orchestration",
    label: "04",
    title: "Orchestration",
    colSpan: "md:col-span-7",
    items: [
      {
        icon: "grid_view",
        name: "KUBERNETES",
        spec: "VER: 1.29_EKS",
        type: "row",
      },
      {
        icon: "box",
        name: "DOCKER",
        spec: "VER: 24.0_RUNTIME",
        type: "row",
      },
      {
        name: "TERRAFORM",
        spec: "HCL_SPEC: 1.7.0",
        type: "iac",
        description:
          "Modular provisioning of VPCs, Subnets, and IAM roles across AWS regions.",
      },
    ],
  },
];

// ─── Blueprint Terminal Lines ───
export const terminalLines = [
  "[ SCANNING_INFRA ] ... OK",
  "[ LOAD_BALANCER ] ... ACTIVE",
  "[ MEMORY_USAGE ] ... 42.1%",
  "[ LATENCY_MS ] ... 14ms",
];

export const contact = {
  email: CONTACT_EMAIL,
  github: "https://github.com/ankitsinghmyself/",
  linkedin: "https://www.linkedin.com/in/ankitsinghmyself/",
};

