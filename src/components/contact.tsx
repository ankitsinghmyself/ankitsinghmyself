import { Mail, MapPin } from "lucide-react";

import { contact } from "@/lib/site";

import { Button } from "./ui/button";
import { Container } from "./ui/container";
import { SectionHeading } from "./ui/section-heading";
import { SocialLinks } from "./ui/social-links";

export const Contact = () => {
  return (
    <section id="contact" className="scroll-mt-20 border-t border-border py-20 lg:py-28">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <SectionHeading
            align="center"
            eyebrow={contact.eyebrow}
            title={contact.heading}
            description={contact.description}
          />
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-accent" aria-hidden="true" />
              {contact.location}
            </span>
            <span className="inline-flex items-center gap-2">
              <Mail className="h-4 w-4 text-accent" aria-hidden="true" />
              {contact.email}
            </span>
          </div>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Button href={`mailto:${contact.email}`}>
              <Mail className="mr-2 h-4 w-4" aria-hidden="true" />
              Email me
            </Button>
            <Button href={contact.linkedin} external variant="secondary">
              Connect on LinkedIn
            </Button>
          </div>
          <SocialLinks className="mt-8 flex justify-center gap-3" />
        </div>
      </Container>
    </section>
  );
};
