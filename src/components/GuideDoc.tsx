import type { Resource } from "@/lib/resources.server";

type Guide = Extract<Resource, { guide: unknown }>["guide"];

function SectionLabel({ children }: { children: string }) {
  return (
    <p className="font-mono text-xs tracking-[0.14em] text-fg uppercase">
      {children}
    </p>
  );
}

function Pre({ title, body }: { title: string; body: readonly string[] }) {
  return (
    <article>
      <h4 className="font-mono text-sm text-fg">{title}</h4>
      <pre className="mt-3 overflow-x-auto rounded-2xl border border-line bg-white/50 p-5 font-mono text-[13px] leading-relaxed whitespace-pre-wrap text-muted">
        {body.join("\n")}
      </pre>
    </article>
  );
}

/**
 * Long-form guide (the behavioral interview prep doc). Rendered only once the
 * reader has unlocked, inside the unlocked panel on /resources/<slug>.
 */
export function GuideDoc({ guide }: { guide: Guide }) {
  const { method, categories, storyBank, mistakes, askThem } = guide;

  return (
    <div className="mt-8 space-y-12">
      {/* Contents */}
      <nav aria-label="In this guide" className="rounded-2xl border border-line bg-white/40 p-5">
        <SectionLabel>In this guide</SectionLabel>
        <ol className="mt-3 grid gap-x-6 gap-y-1.5 text-sm sm:grid-cols-2">
          {[
            ["how-to-answer", method.title],
            ["question-types", `The ${categories.length} question types`],
            ["story-bank", storyBank.title],
            ["mistakes", mistakes.title],
            ["ask-them", askThem.title],
          ].map(([id, label], index) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className="text-muted transition-colors hover:text-fg"
              >
                <span className="mr-2 font-mono text-xs">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {label}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      {/* Method */}
      <section id="how-to-answer" className="scroll-mt-28">
        <h3 className="font-sans text-xl font-semibold tracking-tight text-fg">
          {method.title}
        </h3>
        <ol className="mt-5 grid gap-3 sm:grid-cols-2">
          {method.steps.map((step) => (
            <li key={step.label} className="rounded-2xl border border-line bg-white/50 p-4">
              <p className="font-mono text-xs tracking-wide text-fg">
                {step.label}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {step.body}
              </p>
            </li>
          ))}
        </ol>
        <p className="mt-4 rounded-r-xl border-l-2 border-fg bg-fg/[0.04] py-2 pr-3 pl-4 text-sm leading-relaxed text-muted">
          {method.tip}
        </p>
      </section>

      {/* Question types */}
      <section id="question-types" className="scroll-mt-28">
        <h3 className="font-sans text-xl font-semibold tracking-tight text-fg">
          The {categories.length} question types
        </h3>
        <div className="mt-5 space-y-4">
          {categories.map((category, index) => (
            <article
              key={category.title}
              className="rounded-2xl border border-line bg-white/50 p-5 sm:p-6"
            >
              <h4 className="font-sans text-lg font-medium tracking-tight text-fg">
                <span className="mr-3 font-mono text-xs text-muted">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {category.title}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                <span className="font-medium text-fg">What they&apos;re testing: </span>
                {category.testing}
              </p>
              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-fg">
                {category.questions.map((question) => (
                  <li key={question} className="flex gap-3">
                    <span aria-hidden="true" className="text-muted">
                      “
                    </span>
                    <span>{question}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                <span className="font-medium text-fg">How to answer: </span>
                {category.tip}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Story bank */}
      <section id="story-bank" className="scroll-mt-28">
        <h3 className="font-sans text-xl font-semibold tracking-tight text-fg">
          {storyBank.title}
        </h3>
        <p className="mt-3 max-w-[60ch] leading-relaxed text-muted">
          {storyBank.intro}
        </p>

        <div className="mt-6">
          <SectionLabel>What each story needs</SectionLabel>
          <dl className="mt-3 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-[9rem_1fr]">
            {storyBank.fields.map((field) => (
              <div key={field.label} className="contents">
                <dt className="font-mono text-xs leading-relaxed text-fg sm:text-sm">
                  {field.label}
                </dt>
                <dd className="leading-relaxed text-muted">{field.body}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-8">
          <SectionLabel>{storyBank.storiesLabel}</SectionLabel>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {storyBank.stories.map((story) => (
              <li
                key={story}
                className="flex gap-3 rounded-xl border border-line bg-white/50 p-3 text-sm leading-relaxed text-fg"
              >
                <span aria-hidden="true" className="text-muted">
                  ○
                </span>
                {story}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            {storyBank.coverage}
          </p>
        </div>

        <div className="mt-8 space-y-6">
          <Pre title={storyBank.template.title} body={storyBank.template.body} />
          <Pre title={storyBank.example.title} body={storyBank.example.body} />
        </div>
      </section>

      {/* Mistakes */}
      <section id="mistakes" className="scroll-mt-28">
        <h3 className="font-sans text-xl font-semibold tracking-tight text-fg">
          {mistakes.title}
        </h3>
        <ul className="mt-4 space-y-2.5">
          {mistakes.items.map((item) => (
            <li key={item} className="flex gap-3 leading-relaxed text-fg">
              <span aria-hidden="true" className="font-mono text-muted">
                ×
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Ask them */}
      <section id="ask-them" className="scroll-mt-28">
        <h3 className="font-sans text-xl font-semibold tracking-tight text-fg">
          {askThem.title}
        </h3>
        <ul className="mt-4 space-y-2.5">
          {askThem.items.map((item) => (
            <li key={item} className="flex gap-3 leading-relaxed text-fg">
              <span aria-hidden="true" className="font-mono text-muted">
                ?
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
