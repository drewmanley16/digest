import type { LatestPost } from "@/lib/substack.server";
import { newsletter } from "@/lib/site";

/**
 * Nothing else on the site proves the newsletter exists. Showing a real issue
 * beats describing one, so this renders whenever Substack has a published post
 * and disappears quietly when it does not.
 */
export function LatestIssue({
  post,
  className = "",
}: {
  post: LatestPost | null;
  className?: string;
}) {
  if (!post) return null;

  const date = post.publishedAt
    ? new Date(post.publishedAt * 1000).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : null;

  return (
    <a
      href={post.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`glass glass-hover group block p-5 text-left ${className}`}
    >
      <p className="font-mono text-xs tracking-[0.14em] text-muted uppercase">
        {newsletter.latestIssueLabel}
        {date ? ` · ${date}` : ""}
      </p>

      <p className="mt-3 font-sans text-base font-medium tracking-tight text-fg">
        {post.title}
      </p>

      <p className="mt-3 font-sans text-sm text-accent transition-transform group-hover:translate-x-0.5">
        {newsletter.latestIssueCta}
      </p>
    </a>
  );
}
