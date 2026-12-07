import { useState } from "react";
import { club } from "../data/club";

type Props = { mode: "wireframe" | "hifi" };

const links = [
  { href: "#programs", label: "Programs" },
  { href: "#purpose", label: "Club" },
  { href: "#coach", label: "Coach" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];

export function Nav({ mode }: Props) {
  const [open, setOpen] = useState(false);
  const wire = mode === "wireframe";

  return (
    <header
      className={
        wire
          ? "wf-box sticky top-[41px] z-50 border-b border-dashed border-ink/40 bg-white"
          : "sticky top-[41px] z-50 border-b border-ink/10 bg-bone/90 backdrop-blur-md"
      }
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-[var(--spacing-gutter)] py-3">
        <a href="#top" className="group flex items-baseline gap-2 no-underline">
          <span className="font-display text-2xl text-ink sm:text-3xl">
            {club.shortName}
          </span>
          <span className="hidden text-xs tracking-[0.14em] text-muted uppercase sm:inline">
            Boxing Club
          </span>
        </a>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-xs font-medium tracking-[0.12em] text-ink/80 uppercase no-underline hover:text-orange"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#programs"
            className={
              wire
                ? "border border-dashed border-ink px-3 py-2 text-xs font-semibold uppercase no-underline"
                : "bg-orange px-3 py-2 text-xs font-semibold tracking-wide text-bone uppercase no-underline hover:bg-orange-deep"
            }
          >
            Book free trial
          </a>
        </nav>

        <button
          type="button"
          className="border border-ink/20 px-3 py-2 text-xs font-semibold tracking-wide uppercase md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open ? (
        <div
          id="mobile-nav"
          className="border-t border-ink/10 px-[var(--spacing-gutter)] py-4 md:hidden"
        >
          <nav className="flex flex-col gap-3" aria-label="Mobile">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="py-1 text-sm font-medium tracking-wide uppercase no-underline"
                onClick={() => setOpen(false)}
              >
                {l.label}
              </a>
            ))}
            <a
              href="#programs"
              className="mt-2 bg-orange px-3 py-3 text-center text-sm font-semibold text-bone uppercase no-underline"
              onClick={() => setOpen(false)}
            >
              Book free trial
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
