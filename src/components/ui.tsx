import Link from "next/link";
import type { ReactNode } from "react";

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="chip inline-flex items-center gap-2 px-3 py-1 font-mono text-xs tracking-wide text-muted">
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
      {children}
    </p>
  );
}

export function Label({ children }: { children: ReactNode }) {
  return (
    <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
      {children}
    </p>
  );
}

export function Section({
  children,
  className = "",
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section
      id={id}
      className={`px-5 py-12 sm:px-8 sm:py-16 ${className}`}
    >
      <div className="mx-auto w-full max-w-3xl">{children}</div>
    </section>
  );
}

export function Hero({ children }: { children: ReactNode }) {
  return (
    <section className="px-5 pt-20 pb-12 sm:px-8 sm:pt-28 sm:pb-16">
      <div className="mx-auto w-full max-w-3xl">{children}</div>
    </section>
  );
}

const buttonBase =
  "inline-flex items-center justify-center gap-2 rounded-full font-sans font-medium transition-all duration-200";

const buttonSizes = {
  default: "h-10 px-5 text-sm",
  // For the one CTA on a page that has to be impossible to miss.
  lg: "h-12 px-7 text-base",
};

const buttonVariants = {
  primary:
    "btn-primary",
  secondary: "chip text-fg hover:bg-white/70",
};

export function Button({
  href,
  children,
  variant = "primary",
  size = "default",
  newTab = false,
}: {
  href: string;
  children: ReactNode;
  variant?: keyof typeof buttonVariants;
  size?: keyof typeof buttonSizes;
  newTab?: boolean;
}) {
  const className = `${buttonBase} ${buttonSizes[size]} ${buttonVariants[variant]}`;
  // newTab also opts out of <Link>: prefetching a route that redirects would
  // fire the redirect before anyone clicked it.
  const isInternal = href.startsWith("/") && !newTab;

  if (isInternal) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }

  return (
    <a
      href={href}
      className={className}
      target={newTab ? "_blank" : undefined}
      rel={newTab ? "noopener noreferrer" : undefined}
    >
      {children}
    </a>
  );
}
