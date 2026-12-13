import type { Metadata } from "next";
import Link from "next/link";
import { ResourceIcon } from "@/components/Icons";
import { Hero, Label, Section } from "@/components/ui";
import { inspo, resources } from "@/lib/site";

export const metadata: Metadata = {
  title: "Drew Manley · resources",
  description: resources.subhead,
};

export default function ResourcesPage() {
  return (
    <main className="fade-in flex-1">
      <Hero>
        <h1 className="headline font-sans text-4xl font-semibold sm:text-6xl">
          {resources.headline}
        </h1>

        <p className="mt-6 max-w-[60ch] text-base leading-relaxed text-muted sm:text-lg">
          {resources.subhead}
        </p>
      </Hero>

      <Section className="pt-0 sm:pt-0">
        <Link
          href="/projects"
          className="glass glass-hover group flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8"
        >
          <div>
            <h2 className="font-sans text-2xl font-semibold tracking-tight text-fg">
              {inspo.resourcesBanner.heading}
            </h2>
            <p className="mt-2 max-w-[48ch] text-sm leading-relaxed text-muted">
              {inspo.resourcesBanner.body}
            </p>
          </div>
          <span className="btn-primary inline-flex h-10 shrink-0 items-center justify-center rounded-full px-5 font-sans text-sm font-medium">
            {inspo.resourcesBanner.cta}
          </span>
        </Link>
      </Section>

      <Section>
        <Label>{resources.indexLabel}</Label>

        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {resources.items.map((item) => (
            <li key={item.slug}>
              <Link
                href={`/resources/${item.slug}`}
                className="glass glass-hover group flex h-full flex-col p-6"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-b from-white to-white/60 text-fg shadow-[0_0_0_1px_rgb(0_0_0/0.07),0_4px_12px_-4px_rgb(0_0_0/0.12)]">
                  <ResourceIcon name={item.icon} />
                </span>

                <p className="mt-5 font-mono text-xs tracking-[0.14em] text-muted uppercase">
                  {item.format}
                </p>

                <h2 className="mt-2 font-sans text-lg font-medium tracking-tight text-fg">
                  {item.title}
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {item.blurb}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

    </main>
  );
}
