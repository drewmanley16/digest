"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
} from "react";
import Link from "next/link";
import { ResourceIcon } from "@/components/Icons";
import { ResourceGate } from "@/components/ResourceGate";
import type { InspoItem } from "@/lib/inspo.server";
import { inspo, resourceGate } from "@/lib/site";

/* ---------- Saved ideas, kept in localStorage on this device ---------- */

const savedKey = "digest.inspo.saved";
const listeners = new Set<() => void>();

function subscribeSaved(callback: () => void) {
  listeners.add(callback);
  window.addEventListener("storage", callback);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", callback);
  };
}

function readSaved(): string {
  try {
    return window.localStorage.getItem(savedKey) ?? "[]";
  } catch {
    return "[]";
  }
}

function writeSaved(ids: string[]) {
  try {
    window.localStorage.setItem(savedKey, JSON.stringify(ids));
  } catch {
    // Private mode or storage full: saving just doesn't persist.
  }
  listeners.forEach((listener) => listener());
}

function useSaved(): [Set<string>, (id: string) => void] {
  const raw = useSyncExternalStore(subscribeSaved, readSaved, () => "[]");

  const saved = useMemo(() => {
    try {
      const parsed: unknown = JSON.parse(raw);
      return new Set(
        Array.isArray(parsed)
          ? parsed.filter((id): id is string => typeof id === "string")
          : [],
      );
    } catch {
      return new Set<string>();
    }
  }, [raw]);

  const toggle = (id: string) => {
    const next = new Set(saved);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    writeSaved([...next]);
  };

  return [saved, toggle];
}

/* ---------- Generated monochrome covers ---------- */

const ink = "rgb(0 0 0 / 0.07)";

const patterns: string[] = [
  `radial-gradient(${ink} 1.2px, transparent 1.6px) 0 0 / 14px 14px`,
  `repeating-linear-gradient(45deg, ${ink} 0 1px, transparent 1px 11px)`,
  `repeating-radial-gradient(circle at 25% 120%, ${ink} 0 1px, transparent 1px 15px)`,
  `linear-gradient(${ink} 1px, transparent 1px) 0 0 / 22px 22px, linear-gradient(90deg, ${ink} 1px, transparent 1px) 0 0 / 22px 22px`,
  `repeating-linear-gradient(90deg, rgb(0 0 0 / 0.045) 0 7px, transparent 7px 19px)`,
  `repeating-radial-gradient(circle at 80% -20%, ${ink} 0 1px, transparent 1px 12px)`,
];

const categoryIcons: Record<string, string> = {
  Economics: "route",
  AI: "layers",
  "Computer Science": "terminal",
  "Data Science": "graph",
  Security: "checklist",
  "Premier League": "pitch",
};

const coverHeights = ["h-28", "h-36", "h-44", "h-32"];

function hash(value: string): number {
  let h = 0;
  for (const char of value) h = (h * 31 + char.charCodeAt(0)) >>> 0;
  return h;
}

function coverStyle(patternIndex: number): CSSProperties {
  return {
    background: `${patterns[patternIndex % patterns.length]}, linear-gradient(160deg, #ffffff 0%, #ececec 100%)`,
  };
}

/* ---------- Small pieces ---------- */

function SaveButton({
  isSaved,
  onToggle,
  title,
}: {
  isSaved: boolean;
  onToggle: () => void;
  title: string;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={isSaved}
      aria-label={`${isSaved ? inspo.savedState : inspo.saveLabel}: ${title}`}
      className={`flex h-8 items-center gap-1.5 rounded-full px-3 font-sans text-xs font-medium transition-all active:scale-95 ${
        isSaved ? "btn-primary" : "chip text-fg hover:bg-white/80"
      }`}
    >
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="h-3.5 w-3.5"
        fill={isSaved ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      >
        <path d="M6 3h12v18l-6-4-6 4V3Z" />
      </svg>
      {isSaved ? inspo.savedState : inspo.saveLabel}
    </button>
  );
}

function LockGlyph() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-3.5 w-3.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    >
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </svg>
  );
}

/* ---------- The board ---------- */

export function InspoBoard({ items }: { items: InspoItem[] }) {
  const categories = useMemo(
    () => [...new Set(items.map((item) => item.category))],
    [items],
  );

  const [filter, setFilter] = useState<string>(inspo.allLabel);
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState<string | null>(null);
  const [saved, toggleSaved] = useSaved();
  const dialogRef = useRef<HTMLDialogElement>(null);

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();

    return items.filter((item) => {
      if (filter === inspo.savedLabel && !saved.has(item.id)) return false;
      if (
        filter !== inspo.allLabel &&
        filter !== inspo.savedLabel &&
        item.category !== filter
      ) {
        return false;
      }
      if (!needle) return true;

      return [item.title, item.category, ...item.tags, item.details?.pitch ?? ""]
        .join(" ")
        .toLowerCase()
        .includes(needle);
    });
  }, [items, filter, query, saved]);

  const openItem = items.find((item) => item.id === openId) ?? null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (openId && !dialog.open) dialog.showModal();
    if (!openId && dialog.open) dialog.close();
  }, [openId]);

  const filters = [inspo.allLabel, inspo.savedLabel, ...categories];

  return (
    <>
      {/* Controls */}
      <div className="flex flex-col gap-4">
        <label htmlFor="inspo-search" className="sr-only">
          Search projects
        </label>
        <input
          id="inspo-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={inspo.searchPlaceholder}
          className="field h-12 w-full px-5 font-sans text-sm text-fg placeholder:text-muted sm:max-w-md"
        />

        <div className="flex flex-wrap items-center gap-2">
          {filters.map((label) => {
            const isActive = filter === label;
            const count =
              label === inspo.savedLabel ? saved.size : undefined;

            return (
              <button
                key={label}
                type="button"
                aria-pressed={isActive}
                onClick={() => setFilter(label)}
                className={`h-9 rounded-full px-4 font-sans text-sm transition-all ${
                  isActive
                    ? "btn-primary"
                    : "chip text-muted hover:bg-white/80 hover:text-fg"
                }`}
              >
                {label}
                {count ? (
                  <span className="ml-1.5 tabular-nums opacity-70">{count}</span>
                ) : null}
              </button>
            );
          })}
        </div>

        <p
          aria-live="polite"
          className="font-mono text-xs tracking-[0.14em] text-muted uppercase"
        >
          {inspo.countLabel.replace("{count}", String(visible.length))}
        </p>
      </div>

      {/* Board */}
      {visible.length === 0 ? (
        <div className="glass mt-8 p-10 text-center text-sm text-muted">
          {filter === inspo.savedLabel && !query
            ? inspo.emptySaved
            : inspo.emptySearch}
        </div>
      ) : (
        <ul className="mt-8 columns-1 gap-4 sm:columns-2 lg:columns-3">
          {visible.map((item) => {
            const h = hash(item.id);
            const patternIndex = categories.indexOf(item.category);
            const isSaved = saved.has(item.id);

            return (
              <li key={item.id} className="mb-4 break-inside-avoid">
                <article className="glass glass-hover group relative overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenId(item.id)}
                    className="block w-full text-left"
                    aria-haspopup="dialog"
                  >
                    <div
                      className={`relative flex items-center justify-center border-b border-line ${coverHeights[h % coverHeights.length]}`}
                      style={coverStyle(patternIndex + (h % 2))}
                    >
                      <span className="chip flex h-14 w-14 items-center justify-center text-fg transition-transform duration-300 group-hover:scale-110">
                        <ResourceIcon
                          name={categoryIcons[item.category] ?? "layers"}
                        />
                      </span>
                    </div>

                    <div className="p-5">
                      <p className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">
                        {item.category}
                      </p>
                      <h2 className="mt-2 font-sans text-lg leading-snug font-medium tracking-tight text-fg">
                        {item.title}
                      </h2>

                      {item.details ? (
                        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">
                          {item.details.pitch}
                        </p>
                      ) : null}

                      <ul className="mt-4 flex flex-wrap gap-1.5">
                        {item.tags.map((tag) => (
                          <li
                            key={tag}
                            className="rounded-full bg-fg/[0.05] px-2.5 py-1 font-mono text-[11px] text-fg/80"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>

                      <p className="mt-4 flex items-center gap-1.5 font-sans text-xs text-muted transition-colors group-hover:text-fg">
                        {item.details ? null : <LockGlyph />}
                        {item.details ? inspo.openHint : inspo.lockedHint} →
                      </p>
                    </div>
                  </button>

                  <div className="absolute top-3 right-3">
                    <SaveButton
                      isSaved={isSaved}
                      title={item.title}
                      onToggle={() => toggleSaved(item.id)}
                    />
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      )}

      {/* Detail sheet */}
      <dialog
        ref={dialogRef}
        onClose={() => setOpenId(null)}
        onClick={(event) => {
          // A click on the backdrop lands on the dialog itself.
          if (event.target === event.currentTarget) setOpenId(null);
        }}
        aria-labelledby="inspo-dialog-title"
        className="m-auto max-h-[88vh] w-[min(40rem,calc(100%-2rem))] overflow-visible bg-transparent p-0 text-fg backdrop:bg-black/25 backdrop:backdrop-blur-md"
      >
        {openItem ? (
          <div className="glass max-h-[88vh] overflow-y-auto bg-white/80!">
            <div
              className="flex h-32 items-center justify-center border-b border-line"
              style={coverStyle(categories.indexOf(openItem.category))}
            >
              <span className="chip flex h-16 w-16 items-center justify-center text-fg">
                <ResourceIcon
                  name={categoryIcons[openItem.category] ?? "layers"}
                />
              </span>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">
                    {openItem.category}
                  </p>
                  <h2
                    id="inspo-dialog-title"
                    className="mt-2 font-sans text-2xl font-semibold tracking-tight text-fg"
                  >
                    {openItem.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setOpenId(null)}
                  aria-label={inspo.closeLabel}
                  className="chip flex h-9 w-9 shrink-0 items-center justify-center text-muted hover:text-fg"
                >
                  <span aria-hidden="true" className="text-lg leading-none">
                    ×
                  </span>
                </button>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <SaveButton
                  isSaved={saved.has(openItem.id)}
                  title={openItem.title}
                  onToggle={() => toggleSaved(openItem.id)}
                />
              </div>

              {openItem.details ? (
                <div className="mt-6 space-y-6">
                  <p className="leading-relaxed text-fg">
                    {openItem.details.pitch}
                  </p>

                  {openItem.details.build.length > 0 ? (
                    <section>
                      <p className="font-mono text-xs tracking-[0.14em] text-fg uppercase">
                        {inspo.buildLabel}
                      </p>
                      <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-muted">
                        {openItem.details.build.map((step) => (
                          <li key={step}>{step}</li>
                        ))}
                      </ol>
                    </section>
                  ) : null}

                  <section>
                    <p className="font-mono text-xs tracking-[0.14em] text-fg uppercase">
                      {inspo.stackLabel}
                    </p>
                    <dl className="mt-3 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-[6rem_1fr]">
                      {openItem.details.stack.map((row) => (
                        <div key={row.label} className="contents">
                          <dt className="font-mono text-xs leading-relaxed text-fg sm:text-sm">
                            {row.label}
                          </dt>
                          <dd className="leading-relaxed text-muted">
                            {row.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </section>

                  {openItem.details.bonus ? (
                    <p className="rounded-r-xl border-l-2 border-fg bg-fg/[0.04] py-2 pr-3 pl-4 text-sm leading-relaxed text-muted">
                      <span className="font-medium text-fg">
                        {inspo.bonusLabel}:{" "}
                      </span>
                      {openItem.details.bonus}
                    </p>
                  ) : null}

                  <p className="border-t border-line pt-5 font-sans text-sm text-muted">
                    {inspo.sourceLabel}{" "}
                    <Link
                      href={`/resources/${openItem.source.slug}`}
                      className="text-fg underline underline-offset-4 hover:no-underline"
                    >
                      {openItem.source.title}
                    </Link>
                  </p>
                </div>
              ) : (
                <div className="mt-6">
                  <ul className="flex flex-wrap gap-1.5">
                    {openItem.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full bg-fg/[0.05] px-2.5 py-1 font-mono text-[11px] text-fg/80"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 rounded-2xl border border-line bg-white/50 p-5">
                    <p className="flex items-center gap-2 font-mono text-xs text-muted">
                      <LockGlyph />
                      {resourceGate.label}
                    </p>
                    <p className="mt-3 font-sans text-lg font-semibold tracking-tight text-fg">
                      {resourceGate.heading}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {resourceGate.support.replace(
                        "{noun}",
                        "full plan for every project",
                      )}
                    </p>
                    <ResourceGate
                      slug={openItem.source.slug}
                      noun={openItem.source.noun}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
