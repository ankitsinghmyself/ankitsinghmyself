import { ArrowLeft } from "lucide-react";
import Link from "next/link";

import { Footer } from "@/components/footer";
import { Header } from "@/components/header";

type CaseStudyLayoutProps = {
  children: React.ReactNode;
};

export const CaseStudyLayout = ({ children }: CaseStudyLayoutProps) => {
  return (
    <>
      <Header />
      <main id="main" className="py-16 lg:py-24">
        <div className="container-page">
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to work
          </Link>
          {children}
        </div>
      </main>
      <Footer />
    </>
  );
};
