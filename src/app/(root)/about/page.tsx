import type { Metadata } from "next";

import AboutPageContent from "./about-page-content";
import { constructMetadata } from "@/lib/metadata";

export const metadata: Metadata = constructMetadata({
  title: "About | Ankit Singh — Frontend-Focused Full-Stack Software Engineer",
  description:
    "Software Engineer at Lowe's India building frontend-first web platforms with React, Next.js, and TypeScript, complemented by Java and Spring Boot backend services.",
});

export default function AboutPage() {
  return <AboutPageContent />;
}
