import type { Metadata } from "next";
import { InspoBoard } from "@/components/InspoBoard";
import { inspoItems } from "@/lib/inspo.server";
import { inspo } from "@/lib/site";

export const metadata: Metadata = {
  title: "Drew Manley · project inspo board",
  description: inspo.subhead,
};

export default async function ProjectsPage() {
  // No email gate anymore: every pitch on the board is open.
  const items = inspoItems(true);

  return (
    <main className="fade-in flex-1">
      {/* Wider than the other pages so the board gets three columns. */}
      <section className="px-5 pt-20 pb-8 sm:px-8 sm:pt-28 sm:pb-10">
        <div className="mx-auto w-full max-w-5xl">

          <h1 className="headline font-sans text-4xl font-semibold sm:text-6xl">
            {inspo.headline}
          </h1>

          <p className="mt-6 max-w-[60ch] text-base leading-relaxed text-muted sm:text-lg">
            {inspo.subhead}
          </p>
        </div>
      </section>

      <section className="px-5 pb-12 sm:px-8 sm:pb-16">
        <div className="mx-auto w-full max-w-5xl">
          <InspoBoard items={items} />
        </div>
      </section>
    </main>
  );
}
