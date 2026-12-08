import { Avatar } from "@/components/Avatar";
import { LatestIssue } from "@/components/LatestIssue";
import { SubscribeForm } from "@/components/SubscribeForm";
import { Letter } from "@/components/Letter";
import { SocialIcon } from "@/components/SocialIcons";
import { Button, Section } from "@/components/ui";
import { latestPost } from "@/lib/beehiiv.server";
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

          <p className="chip mt-5 px-3 py-1 font-sans text-xs text-muted">{home.byline}</p>

          <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-muted">
            {home.subhead}
          </p>

          <div className="mt-8">
            <Button href="#subscribe" size="lg">{home.heroCta}</Button>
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
