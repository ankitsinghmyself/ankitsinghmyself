import type { Metadata } from "next";

import HomePageNeo from "@/components/home-page-neo";
import { constructMetadata } from "@/lib/metadata";

export const metadata: Metadata = constructMetadata({
  title: "Ankit Singh | Frontend-Focused Full-Stack Software Engineer",
  description:
    "Software Engineer at Lowe's India with 6 years building scalable web platforms using React, Next.js, TypeScript, Node.js, Java, and Spring Boot. Specialized in frontend architecture, micro-frontends, BFF services, and web-performance optimization.",
});

export default HomePageNeo;
