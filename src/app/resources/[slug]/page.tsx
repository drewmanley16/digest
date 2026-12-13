import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Hero, Label, Section } from "@/components/ui";
import { findResource, type Resource } from "@/lib/resources.server";
import { resources, substack } from "@/lib/site";

export function generateStaticParams() {
  return resources.items.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/resources/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const resource = findResource(slug);

  if (!resource) return {};

  return {
    title: `Drew Manley · ${resource.title}`,
    description: resource.blurb,
  };
}

/**
 * The bullet list for the preview card. It mirrors the "keep reading for" list
 * at the top of each Substack post, so the site and the post promise the same
 * thing.
 */
function whatsInside(resource: Resource): string[] {
  if ("guide" in resource) {
    return [
      `All ${resource.guide.categories.length} behavioral question types, with real example questions and what each one is testing`,
      "The STAR method, weighted the way interviewers score it",
      "A story bank template plus a filled-in example",
      "The mistakes that sink good answers, and the questions to ask at the end",
    ];
  }
  if ("projects" in resource) {
    return resource.projects.items.map(
      (project) => `${project.title}: what to build, the stack, and the interview bonus`,
    );
  }
  if ("tracks" in resource) {
    return resource.tracks.items.map(
      (track) => `${track.projects.length} ${track.major} projects with the pitch and tech stack`,
    );
  }
  if ("document" in resource) {
    return [
      "The copy-paste template",
      `${resource.document.examples.length} real examples I've actually sent`,
    ];
  }
  if (resource.links.length > 1) {
    return resource.links.map((link) => `${link.label}: ${link.note}`);
  }
  return [];
}

function intro(resource: Resource): string | undefined {
  if ("guide" in resource) return resource.guide.intro;
  if ("tracks" in resource) return resource.tracks.intro;
  if ("document" in resource) return resource.document.intro;
  if ("projects" in resource) return resource.projects.intro;
  return undefined;
}

export default async function ResourcePage({
  params,
}: PageProps<"/resources/[slug]">) {
  const { slug } = await params;
  const resource = findResource(slug);

  if (!resource) notFound();

  // Every resource has a Substack post at /p/<slug>; the site is the preview.
  const href = `${substack.url}/p/${resource.slug}?utm_source=digest.md&utm_medium=resource_page&utm_content=${resource.slug}`;
  const items = whatsInside(resource);
  const lead = intro(resource);

  return (
    <main className="fade-in flex-1">
      <Hero>
        <h1 className="headline font-sans text-4xl font-semibold sm:text-6xl">
          {resource.title}
        </h1>

        <p className="mt-6 max-w-[60ch] text-base leading-relaxed text-muted sm:text-lg">
          {resource.blurb}
        </p>
      </Hero>

      <Section>
        <div className="glass p-6 sm:p-8">
          <Label>{resources.preview.label}</Label>

          <h2 className="mt-4 font-sans text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
            {resources.preview.heading}
          </h2>

          {lead && (
            <p className="mt-4 max-w-[60ch] leading-relaxed text-muted">{lead}</p>
          )}

          {items.length > 0 && (
            <ul className="mt-6 space-y-3">
              {items.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 font-sans text-sm leading-relaxed text-fg"
                >
                  <span aria-hidden="true" className="text-muted">
                    →
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}

          <a
            href={href}
            target="_blank"
            rel="noopener"
            className="mt-8 inline-flex h-12 items-center rounded-full btn-primary px-6 font-sans text-sm font-medium"
          >
            {resources.preview.button.replace("{noun}", resource.noun)}
          </a>
          <p className="mt-3 font-sans text-xs text-muted">
            {resources.preview.note}
          </p>
        </div>

        <div className="mt-10">
          <Link
            href="/resources"
            className="font-sans text-sm text-muted transition-colors hover:text-fg"
          >
            {resources.backLabel}
          </Link>
        </div>
      </Section>
    </main>
  );
}
