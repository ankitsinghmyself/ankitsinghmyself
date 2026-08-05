import type { Metadata } from "next";

import ContactPageContent from "./contact-page-content";
import { constructMetadata } from "@/lib/metadata";

export const metadata: Metadata = constructMetadata({
  title: "Contact | Ankit Singh — Frontend-Focused Full-Stack Software Engineer",
  description:
    "Get in touch with Ankit Singh for frontend architecture, React/Next.js engineering, full-stack roles, or collaboration opportunities.",
});

export default function ContactPage() {
  return <ContactPageContent />;
}

