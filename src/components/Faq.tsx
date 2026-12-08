"use client";

import { useId, useState } from "react";

type Item = { q: string; a: string };

export function Faq({ items }: { items: readonly Item[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const baseId = useId();

  return (
    <div className="glass overflow-hidden px-5 sm:px-6">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const panelId = `${baseId}-panel-${index}`;
        const buttonId = `${baseId}-button-${index}`;

        return (
          <div key={item.q} className="border-b border-line last:border-b-0">
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="group flex w-full items-center justify-between gap-4 py-5 text-left font-sans text-[15px] font-medium text-fg"
              >
                <span>{item.q}</span>
                <span
                  aria-hidden="true"
                  className={`chip flex h-7 w-7 shrink-0 items-center justify-center text-muted transition-transform duration-200 group-hover:text-fg ${isOpen ? "rotate-45" : ""}`}
                >
                  +
                </span>
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="max-w-[65ch] pb-6 text-sm leading-relaxed text-muted"
            >
              {item.a}
            </div>
          </div>
        );
      })}
    </div>
  );
}
