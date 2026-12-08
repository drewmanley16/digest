import { home } from "@/lib/site";

const { letter } = home;

function Field({ name, value }: { name: string; value: string }) {
  return (
    <div className="flex gap-4">
      <dt className="w-14 shrink-0 text-muted/80">{name}</dt>
      <dd className="text-fg">{value}</dd>
    </div>
  );
}

export function Letter() {
  return (
    <div className="glass overflow-hidden">
      {/* Memo header, styled as a mail window's title bar */}
      <div className="flex items-center gap-1.5 bg-white/25 px-6 pt-5">
        <span aria-hidden="true" className="h-3 w-3 rounded-full bg-black/15" />
        <span aria-hidden="true" className="h-3 w-3 rounded-full bg-black/15" />
        <span aria-hidden="true" className="h-3 w-3 rounded-full bg-black/15" />
      </div>
      <dl className="space-y-1.5 border-b border-line bg-white/25 p-6 pt-4 font-mono text-xs sm:text-sm">
        <Field name="TO" value={letter.to} />
        <Field name="FROM" value={letter.from} />
        <Field name="RE" value={letter.re} />
      </dl>

      <div className="space-y-5 p-6 sm:p-8">
        {letter.paragraphs.map((paragraph) => (
          <p key={paragraph} className="max-w-[65ch] leading-relaxed text-fg">
            {paragraph}
          </p>
        ))}

        <p className="pt-2 font-mono text-sm text-muted">{letter.signoff}</p>
      </div>
    </div>
  );
}
