import Link from "next/link";
import { forwardRef } from "react";

import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost";

type ButtonBaseProps = {
  variant?: ButtonVariant;
  className?: string;
  children: React.ReactNode;
  external?: boolean;
};

type ButtonProps = ButtonBaseProps & {
  href: string;
  download?: boolean;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
};

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "inline-flex items-center justify-center rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground shadow-sm transition-colors hover:bg-accent/90",
  secondary:
    "inline-flex items-center justify-center rounded-md border border-border bg-transparent px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-surface-subtle",
  ghost:
    "inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground",
};

export const Button = forwardRef<HTMLAnchorElement, ButtonProps>(
  ({ variant = "primary", className, children, href, onClick, external, download }, ref) => {
    const classes = cn(variantClasses[variant], className);

    if (external || download) {
      return (
        <a
          ref={ref}
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          download={download}
          onClick={onClick}
          className={classes}
        >
          {children}
        </a>
      );
    }

    return (
      <Link ref={ref} href={href} onClick={onClick} className={classes}>
        {children}
      </Link>
    );
  }
);

Button.displayName = "Button";
