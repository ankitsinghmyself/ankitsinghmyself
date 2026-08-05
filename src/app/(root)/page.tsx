import type { Metadata } from "next";

import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Experience } from "@/components/experience";
import { FeaturedWork } from "@/components/featured-work";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { ImpactMetrics } from "@/components/impact-metrics";
import { JsonLd, profilePageJsonLd } from "@/components/json-ld";
import { Skills } from "@/components/skills";
import { constructMetadata } from "@/lib/metadata";

export const metadata: Metadata = constructMetadata({});

export default function HomePage() {
  return (
    <>
      <JsonLd data={profilePageJsonLd} />
      <Header />
      <main id="main">
        <Hero />
        <ImpactMetrics />
        <About />
        <Experience />
        <FeaturedWork />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
