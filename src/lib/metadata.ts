import type { Metadata } from "next";

import { CONTACT_EMAIL, SITE_URL } from "./constants";

type MetadataProps = {
  preTitle?: string;
  title?: string;
  description?: string;
  url?: string;
  keywords?: string[];
  image?: string;
};

const DEFAULT_TITLE = "Ankit Singh | Frontend-Focused Full-Stack Software Engineer";
const DEFAULT_DESCRIPTION =
  "Portfolio of Ankit Singh, a Software Engineer at Lowe's India with 6 years of experience in React, Next.js, TypeScript, Node.js, Java, Spring Boot, micro-frontends, and web performance.";

const DEFAULT_KEYWORDS = [
  "Ankit Singh",
  "frontend-focused full-stack software engineer",
  "software engineer",
  "frontend engineer",
  "React developer",
  "Next.js developer",
  "TypeScript developer",
  "JavaScript developer",
  "micro-frontends",
  "Module Federation",
  "BFF architecture",
  "backend-for-frontend",
  "Node.js developer",
  "web performance",
  "Core Web Vitals",
  "Java developer",
  "Spring Boot developer",
];

function absoluteUrl(path = "/") {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export const constructMetadata = ({
  preTitle = "",
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
  url = SITE_URL,
  keywords = [],
  image = "/og-image.svg",
}: MetadataProps): Metadata => {
  const finalTitle = preTitle + title;
  const imageUrl = absoluteUrl(image);

  return {
    metadataBase: new URL(SITE_URL),
    title: finalTitle,
    description,
    authors: [{ name: "Ankit Singh", url: SITE_URL }],
    creator: "Ankit Singh",
    publisher: "Ankit Singh",
    applicationName: "Ankit Singh Portfolio",
    category: "Technology",
    keywords: [...DEFAULT_KEYWORDS, ...keywords],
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
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "website",
      url,
      title: finalTitle,
      description,
      siteName: "Ankit Singh",
      emails: [CONTACT_EMAIL],
      locale: "en_US",
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: finalTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: finalTitle,
      description,
      images: [imageUrl],
    },
  };
};
