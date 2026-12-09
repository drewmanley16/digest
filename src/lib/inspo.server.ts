import "server-only";
import { resources } from "@/lib/site";

/**
 * The project inspo board is built from the project lists already in
 * site.ts, so adding a project to a resource adds it to the board too.
 *
 * Gated content (pitch, build steps, bonus) is only attached when the reader
 * has unlocked, so it never ships in the HTML of a locked page.
 */

export type InspoItem = {
  id: string;
  title: string;
  category: string;
  tags: string[];
  /** Slug of the resource this idea comes from, for the unlock and the link. */
  source: { slug: string; title: string; noun: string };
  details?: {
    pitch: string;
    stack: { label: string; value: string }[];
    build: string[];
    bonus?: string;
  };
};

const maxTags = 4;

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** "Python, pandas, Claude or OpenAI API" -> ["Python", "pandas", ...] */
function tagsFrom(stack: readonly string[]): string[] {
  const tags = stack
    .flatMap((part) => part.split(","))
    .map((tag) => tag.replace(/\(.*?\)/g, "").trim())
    // Long phrases ("Weekly cron to pull new results") read as notes, not tags.
    .filter((tag) => tag.length > 0 && tag.length <= 22);

  return [...new Set(tags)].slice(0, maxTags);
}

export function inspoItems(unlocked: boolean): InspoItem[] {
  const items: InspoItem[] = [];

  for (const resource of resources.items) {
    const source = {
      slug: resource.slug,
      title: resource.title,
      noun: resource.noun,
    };

    if ("tracks" in resource) {
      for (const track of resource.tracks.items) {
        for (const project of track.projects) {
          items.push({
            id: slugify(project.title),
            title: project.title,
            category: track.major,
            tags: tagsFrom([project.stack]),
            source,
            details: unlocked
              ? {
                  pitch: project.pitch,
                  stack: [{ label: "Stack", value: project.stack }],
                  build: [],
                }
              : undefined,
          });
        }
      }
    }

    if ("projects" in resource) {
      for (const project of resource.projects.items) {
        items.push({
          id: slugify(project.title),
          title: project.title,
          category: "Premier League",
          tags: tagsFrom(project.stack.map((row) => row.value)),
          source,
          details: unlocked
            ? {
                pitch: project.pitch,
                stack: project.stack.map((row) => ({ ...row })),
                build: [...project.build],
                bonus: project.bonus,
              }
            : undefined,
        });
      }
    }
  }

  return items;
}
