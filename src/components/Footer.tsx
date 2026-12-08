import Link from "next/link";
import { footer, socials } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-auto px-3 pt-16 pb-6 sm:px-6">
      <div className="glass mx-auto w-full max-w-3xl px-6 py-8 sm:px-8">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-sans text-base font-semibold tracking-tight text-fg">{footer.wordmark}</p>

        <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 font-sans text-sm">
          {footer.links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-muted transition-colors hover:text-fg"
              >
                {link.label}
              </Link>
            </li>
          ))}

          {socials.map((social) => (
            <li key={social.label}>
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted transition-colors hover:text-fg"
              >
                {social.label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <p className="mt-8 border-t border-line pt-6 font-sans text-xs text-muted">
        {footer.copyright}
      </p>
      </div>
    </footer>
  );
}
