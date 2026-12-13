import "server-only";
import { substack } from "@/lib/site";

export type LatestPost = {
  title: string;
  url: string;
  publishedAt: number | null;
};

const decode = (s: string) =>
  s
    .replace(/^<!\[CDATA\[|\]\]>$/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .trim();

/**
 * The most recent Substack post, read from the public RSS feed (no API key).
 * Revalidates hourly, so publishing on Substack updates the site without a
 * deploy. Returns null on any failure: a missing link is a smaller problem
 * than a page that will not render.
 */
export async function latestPost(): Promise<LatestPost | null> {
  try {
    const response = await fetch(`${substack.url}/feed`, {
      next: { revalidate: 3600 },
    });
    if (!response.ok) {
      console.error(`substack: feed fetch failed (${response.status})`);
      return null;
    }

    const item = (await response.text()).match(/<item>([\s\S]*?)<\/item>/)?.[1];
    if (!item) return null;

    const field = (tag: string) =>
      item.match(new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`))?.[1];
    const title = field("title");
    const url = field("link");
    if (!title || !url) return null;

    const date = field("pubDate");
    const ms = date ? Date.parse(decode(date)) : NaN;

    return {
      title: decode(title),
      url: decode(url),
      publishedAt: Number.isNaN(ms) ? null : Math.floor(ms / 1000),
    };
  } catch (error) {
    console.error("substack: feed fetch threw", error);
    return null;
  }
}
