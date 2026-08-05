import { Metadata } from "next";

import { CONTACT_EMAIL, SITE_URL } from "./constants";

type MetadataProps = {
  preTitle?: string;
  title?: string;
  description?: string;
  url?: string;
  keywords?: string[];
  image?: string;
};

export const constructMetadata = ({
  preTitle = "",
  title = "Ankit Singh | Frontend-Focused Full-Stack Software Engineer",
  description = "Software Engineer at Lowe's India with 6 years of experience building scalable, high-performance web applications. 5+ years of frontend expertise in React.js, Next.js, JavaScript, and TypeScript, plus 2 years of backend experience with Java and Spring Boot. Specializes in frontend architecture, micro-frontends, reusable UI systems, BFF services, API integration, and web-performance optimization.",
  url = SITE_URL,
  keywords = [],
  image = "/hero.svg",
}: MetadataProps): Metadata => ({
  title: preTitle + title,
  description,
  authors: [
    {
      name: "Ankit Singh",
      url,
    },
  ],
  creator: "Ankit Singh",
  publisher: "Ankit Singh",
  applicationName: "Ankit Singh Portfolio",
  category: "Technology",
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  keywords: [
    "Ankit Singh",
    "frontend-focused full-stack software engineer",
    "full-stack software engineer",
    "software engineer",
    "frontend engineer",
    "senior frontend engineer",
    "react developer",
    "next.js developer",
    "typescript developer",
    "javascript developer",
    "frontend architecture",
    "micro-frontends",
    "module federation",
    "reusable UI systems",
    "design systems",
    "BFF architecture",
    "backend-for-frontend",
    "node.js developer",
    "express.js",
    "api integration",
    "web performance optimization",
    "java developer",
    "spring boot developer",
    "spring boot microservices",
    "frontend developer",
    "full stack developer",
    "Lowe's India engineer",
    ...keywords,
  ],
  openGraph: {
    type: "website",
    url,
    title: preTitle + title,
    description,
    siteName: "Ankit Singh",
    emails: [CONTACT_EMAIL],
    locale: "en_US",
    images: [
      {
        url: image,
        alt: preTitle + title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@singh311094",
    site: "@singh311094",
    title: preTitle + title,
    description,
    images: [
      {
        url: image,
        alt: preTitle + title,
      },
    ],
  },
  alternates: {
    canonical: url,
  },
  metadataBase: new URL(url),
});
