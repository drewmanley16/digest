import { resourceGate, substack } from "@/lib/site";

/**
 * The wall now lives on Substack. Each resource has a post at /p/<slug> with
 * a freewall: readers subscribe free there and the rest opens, so every email
 * lands straight on the Substack list. (Substack has no signup API and blocks
 * server-side signups, which is why this is a link and not a form.)
 */
export function ResourceGate({ slug, noun }: { slug: string; noun: string }) {
  const href = `${substack.url}/p/${slug}?utm_source=digest.md&utm_medium=resource_gate&utm_content=${slug}`;

  return (
    <div className="mt-8 max-w-md">
      <a
        href={href}
        target="_blank"
        rel="noopener"
        className="inline-flex h-12 items-center rounded-full btn-primary px-6 font-sans text-sm font-medium"
      >
        {resourceGate.button.replace("{noun}", noun)}
      </a>
      <p className="mt-3 font-sans text-xs text-muted">{resourceGate.newTabNote}</p>
    </div>
  );
}
