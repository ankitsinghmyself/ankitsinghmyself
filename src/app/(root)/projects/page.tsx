import type { Metadata } from "next";

import { constructMetadata } from "@/lib/metadata";
import ProjectsPageContent from "./projects-page-content";

export const metadata: Metadata = constructMetadata({
  title: "Selected Artifacts | Ankit Singh — Frontend-Focused Full-Stack Software Engineer",
  description:
    "Portfolio of engineering artifacts — micro-frontends, BFF services, reusable UI systems, web-performance optimization, and full-stack web applications.",
});

export default function ProjectsPage() {
  return <ProjectsPageContent />;
}


