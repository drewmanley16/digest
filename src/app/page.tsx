import Link from "next/link";
import { Avatar } from "@/components/Avatar";
import { LatestIssue } from "@/components/LatestIssue";
import { SubscribeForm } from "@/components/SubscribeForm";
import { Letter } from "@/components/Letter";
import { SocialIcon } from "@/components/SocialIcons";
import { Button, Section } from "@/components/ui";
import { latestPost } from "@/lib/substack.server";
import { home, socials } from "@/lib/site";

export default async function HomePage() {
  const post = await latestPost();

  return (
    <main className="fade-in flex-1">
      <section className="px-5 pt-16 pb-12 sm:px-8 sm:pt-24 sm:pb-16">
        <div className="mx-auto flex w-full max-w-2xl flex-col items-center text-center">
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -inset-6 rounded-full bg-[radial-gradient(closest-side,rgb(255_255_255/0.9),transparent)] blur-2xl"
            />
            <Avatar size={152} className="relative rounded-full ring-4 ring-white/80" />
          </div>

          <h1 className="headline mt-10 font-sans text-4xl font-semibold sm:text-6xl">
            {home.headline}
          </h1>

          <p className="mt-4 font-sans text-sm text-muted">{home.byline}</p>

          <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-muted">
            {home.subhead}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button href={home.heroCtaHref} size="lg">{home.heroCta}</Button>
            <a
              href="#subscribe"
              className="chip px-5 py-3 font-sans text-sm font-medium text-fg transition-all hover:-translate-y-0.5 hover:bg-white/70"
            >
              {home.heroSecondary}
            </a>
          </div>

          <ul className="mt-8 flex items-center gap-3">
            {socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="chip flex h-10 w-10 items-center justify-center text-muted transition-all hover:-translate-y-0.5 hover:bg-white/70 hover:text-fg"
                >
                  <SocialIcon name={social.icon} />
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-16 w-full text-left">
            <h2 className="text-center font-sans text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
              {home.explore.heading}
            </h2>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {home.explore.cards.map((card) => (
                <li key={card.href}>
                  <Link
                    href={card.href}
                    className="glass block h-full px-6 py-6 transition-all hover:-translate-y-0.5"
                  >
                    <h3 className="font-sans text-lg font-semibold text-fg">{card.title} →</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{card.body}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div
            id="subscribe"
            className="glass mt-14 flex w-full scroll-mt-28 flex-col items-center px-5 py-10 sm:px-10 sm:py-12"
          >
            <h2 className="font-sans text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
              {home.subscribeHeading}
            </h2>
            <p className="mt-3 mb-8 text-sm text-muted">
              {home.subscribeSupport}
            </p>

            <SubscribeForm
              source="home_hero"
              align="center"
              className="max-w-[30rem]"
            />

            <LatestIssue post={post} className="mt-10 w-full max-w-[34rem]" />
          </div>
        </div>
      </section>

      <Section>
        <h2 className="headline text-center font-sans text-3xl font-semibold sm:text-4xl">
          {home.letter.heading}
        </h2>

        <div className="mt-10">
          <Letter />
        </div>

        <div className="mt-16 flex flex-col items-center text-center">
          <h3 className="font-sans text-2xl font-semibold tracking-tight text-fg">
            {home.letterCta.heading}
          </h3>

          <p className="mt-3 max-w-[46ch] text-sm leading-relaxed text-muted">
            {home.letterCta.body}
          </p>

          <div className="mt-7">
            <Button href="#subscribe" size="lg">
              {home.letterCta.button}
            </Button>
          </div>
        </div>
      </Section>
    </main>
  );
}
