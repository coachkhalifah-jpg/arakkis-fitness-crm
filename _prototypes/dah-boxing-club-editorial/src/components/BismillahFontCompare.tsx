import { BISMILLAH_CHAR, bismillahFonts, type BismillahFont } from "../data/bismillahFonts";

type Props = {
  activeId: string;
  onSelect: (font: BismillahFont) => void;
};

/** Design QA — compare free U+FDFD faces; not for production chrome. */
export function BismillahFontCompare({ activeId, onSelect }: Props) {
  return (
    <section
      id="bismillah-fonts"
      className="border-b border-ink/10 bg-cream px-[var(--spacing-gutter)] py-8"
      aria-label="Bismillah font comparison"
    >
      <p className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-muted">
        Design QA · Bismillah fonts (free / OFL)
      </p>
      <p className="mt-2 max-w-[40ch] text-sm leading-relaxed text-ink/70">
        Tap a face to apply it above “You&apos;ve made it.” All five include Unicode{" "}
        <code className="text-[0.8em]">U+FDFD</code> and load from Google Fonts.
      </p>

      <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {bismillahFonts.map((font) => {
          const active = font.id === activeId;
          return (
            <li key={font.id}>
              <button
                type="button"
                onClick={() => onSelect(font)}
                className={`flex h-full w-full flex-col items-stretch gap-3 border px-4 py-5 text-left transition-colors ${
                  active
                    ? "border-orange bg-orange/10"
                    : "border-ink/15 bg-cream-deep/40 hover:border-ink/35"
                }`}
              >
                <span className="flex items-baseline justify-between gap-3">
                  <span className="text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-ink">
                    {font.family}
                  </span>
                  <span className="text-[0.65rem] uppercase tracking-[0.1em] text-muted">
                    {active ? "Active" : "Tap to use"}
                  </span>
                </span>
                <span
                  className="block min-h-[3.5rem] text-[clamp(2.35rem,11vw,3.25rem)] leading-none text-ink"
                  lang="ar"
                  dir="rtl"
                  style={{ fontFamily: font.cssFamily }}
                >
                  {BISMILLAH_CHAR}
                </span>
                <span className="text-[0.8rem] leading-snug text-ink/65">{font.note}</span>
                <span className="text-[0.65rem] uppercase tracking-[0.1em] text-muted">
                  {font.license}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
