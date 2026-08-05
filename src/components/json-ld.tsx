import { CONTACT_EMAIL, SITE_URL } from "@/lib/constants";

type JsonLdProps = {
  data: Record<string, unknown>;
};

export const JsonLd = ({ data }: JsonLdProps) => (
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
  />
);

export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Ankit Singh",
  jobTitle: "Software Engineer",
  description:
    "Frontend-Focused Full-Stack Software Engineer at Lowe's India with 6 years of experience in React, Next.js, TypeScript, Node.js, Java, Spring Boot, micro-frontends, and web performance.",
  url: SITE_URL,
  email: `mailto:${CONTACT_EMAIL}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bengaluru",
    addressRegion: "Karnataka",
    addressCountry: "IN",
  },
  sameAs: [
    "https://github.com/ankitsinghmyself",
    "https://www.linkedin.com/in/ankitsinghmyself/",
  ],
  knowsAbout: [
    "React",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "Node.js",
    "Express.js",
    "Java",
    "Spring Boot",
    "Micro-frontends",
    "Module Federation",
    "Backend-for-Frontend",
    "Web Performance",
  ],
};

export const profilePageJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  name: "Ankit Singh | Frontend-Focused Full-Stack Software Engineer",
  description:
    "Portfolio of Ankit Singh, a Software Engineer at Lowe's India with 6 years of experience in React, Next.js, TypeScript, Node.js, Java, Spring Boot, micro-frontends, and web performance.",
  url: SITE_URL,
  mainEntity: personJsonLd,
};
