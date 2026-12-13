import "server-only";
import { resources } from "@/lib/site";

/**
 * Lookups for the resource preview pages. The full resources live on Substack
 * at /p/<slug>; there is no email gate on the site anymore.
 */

export type Resource = (typeof resources.items)[number];

export function findResource(slug: string): Resource | undefined {
  return resources.items.find((item) => item.slug === slug);
}
