import { newsletter, substack } from "@/lib/site";

/**
 * Sends people to the Substack subscribe page. `source` rides along as
 * utm_content, which Substack's stats break out, so you can still tell which
 * spot on the site is converting.
 */
export function SubscribeForm({
  source,
  className = "",
  align = "left",
}: {
  source: string;
  className?: string;
  align?: "left" | "center";
}) {
  const href = `${substack.url}/subscribe?utm_source=digest.md&utm_medium=site&utm_content=${source}`;
  const alignment = align === "center" ? "items-center text-center" : "items-start";

  return (
    <div className={`flex w-full flex-col ${alignment} ${className}`}>
      <a
        href={href}
        target="_blank"
        rel="noopener"
        className="inline-flex h-12 items-center rounded-full btn-primary px-6 font-sans text-sm font-medium"
      >
        {newsletter.form.button}
      </a>
      <p className="mt-3 font-sans text-xs text-muted">{newsletter.form.note}</p>
    </div>
  );
}
