"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Avatar } from "@/components/Avatar";
import { nav, profile } from "@/lib/site";

export function Nav() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-20 px-3 pt-3 sm:px-6 sm:pt-4">
      <nav
        aria-label="Main"
        className="glass mx-auto flex w-full max-w-3xl items-center justify-between gap-4 rounded-full py-2 pr-2 pl-2.5 sm:pl-3"
      >
        <Link href="/" className="flex items-center gap-2.5">
          <Avatar size={28} className="rounded-full" />
          <span className="hidden font-sans text-sm font-semibold tracking-tight text-fg min-[420px]:inline">
            {profile.wordmark}
          </span>
        </Link>

        <div className="flex items-center gap-2 sm:gap-4">
          <ul className="flex items-center font-sans text-sm">
            {nav.map((item) => {
              // Sub-pages count as active too, so /resources/<slug> still
              // highlights Resources.
              const isActive =
                pathname === item.href || pathname.startsWith(`${item.href}/`);

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={
                      `block rounded-full px-2.5 py-1.5 transition-colors sm:px-3.5 ${
                      isActive
                        ? "bg-fg/[0.07] text-fg"
                        : "text-muted hover:bg-fg/[0.04] hover:text-fg"
                    }`
                    }
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Hidden on the narrowest screens only, where it would crowd the
              links — the hero form sits right there anyway. */}
          <Link
            href="/newsletter#subscribe"
            className="hidden btn-primary rounded-full px-4 py-2 font-sans text-sm font-medium sm:inline-block"
          >
            {profile.navCta}
          </Link>
        </div>
      </nav>
    </header>
  );
}
