import { Github, Linkedin, Mail } from "lucide-react";

import { contact } from "@/lib/site";

type SocialLinksProps = {
  className?: string;
  iconClassName?: string;
  label?: string;
};

const links = [
  { label: "GitHub", href: contact.github, icon: Github },
  { label: "LinkedIn", href: contact.linkedin, icon: Linkedin },
  { label: "Email", href: `mailto:${contact.email}`, icon: Mail },
];

export const SocialLinks = ({
  className,
  iconClassName = "h-5 w-5",
  label = "Social links",
}: SocialLinksProps) => {
  return (
    <div className={className} role="list" aria-label={label}>
      {links.map((link) => {
        const Icon = link.icon;
        return (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={link.label}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors hover:border-accent hover:text-accent"
          >
            <Icon className={iconClassName} aria-hidden="true" />
          </a>
        );
      })}
    </div>
  );
};
