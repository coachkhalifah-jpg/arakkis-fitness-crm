import { useId, useState } from "react";
import type { ProgramOffer } from "../data/programs";
import { RevealText, SectionLabel } from "../components/RevealText";

type Props = {
  programs: ProgramOffer[];
};

function ProgramModule({
  program,
  multi,
  defaultExpanded,
}: {
  program: ProgramOffer;
  multi: boolean;
  defaultExpanded: boolean;
}) {
  const [detailsOpen, setDetailsOpen] = useState(defaultExpanded);
  const detailsId = useId();

  return (
    <article className="border-t border-line-light pt-8">
      <p className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-cream/55">
        {program.meta} / {program.indexLabel}
      </p>

      <RevealText
        as="h2"
        className="mt-3 text-[clamp(2.75rem,12vw,4.25rem)] font-semibold uppercase leading-[0.92] tracking-[-0.03em]"
        lines={[...program.titleLines]}
        stagger={0.1}
      />

      <p className="mt-5 max-w-[36ch] text-[0.95rem] leading-relaxed text-cream/80">
        {program.lede}
      </p>

      <dl className="mt-8 grid grid-cols-2 gap-x-4 border-t border-line-light">
        {program.facts.map((fact) => (
          <div key={fact.label} className="border-b border-line-light py-4">
            <dt className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-cream/45">
              {fact.label}
            </dt>
            <dd className="mt-1 text-sm font-semibold text-cream">{fact.value}</dd>
          </div>
        ))}
      </dl>

      {program.seasonalNote ? (
        <aside
          className="mt-6 border-l-2 border-orange bg-cream/[0.03] px-4 py-4"
          aria-label={program.seasonalNote.title}
        >
          <p className="text-sm font-semibold text-orange">
            {program.seasonalNote.title}
          </p>
          <p className="mt-1 text-sm text-cream/75">{program.seasonalNote.body}</p>
        </aside>
      ) : null}

      <div className="mt-8 flex flex-col gap-4">
        <a
          href={program.registerHref}
          className="flex h-14 w-full items-center justify-center bg-orange text-sm font-semibold uppercase tracking-[0.12em] text-ink"
        >
          {program.ctaLabel}
        </a>

        <button
          type="button"
          aria-expanded={detailsOpen}
          aria-controls={detailsId}
          className="flex w-full items-center justify-between gap-3 bg-transparent py-1 text-left text-sm font-medium uppercase tracking-[0.12em] text-cream"
          onClick={() => setDetailsOpen((v) => !v)}
        >
          <span>Program details</span>
          <span
            aria-hidden
            className={`inline-flex h-5 w-5 shrink-0 items-center justify-center text-xl leading-none transition-transform duration-300 ease-out ${
              detailsOpen ? "rotate-45" : "rotate-0"
            }`}
          >
            +
          </span>
        </button>
      </div>

      <div
        id={detailsId}
        hidden={!detailsOpen}
        className="mt-8 border-t border-line-light pt-8"
      >
        <div className="flex flex-col gap-8">
          <div>
            <h3 className="font-display text-[clamp(2rem,7vw,3.25rem)] font-normal uppercase leading-[0.95] tracking-[0.01em] text-cream">
              What you will work on
            </h3>
            <ul className="mt-4 space-y-2.5">
              {program.objectives.map((item) => (
                <li
                  key={item}
                  className="text-[0.9rem] leading-snug text-cream/75"
                >
                  <span className="text-cream/40" aria-hidden>
                    /{" "}
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-[clamp(2rem,7vw,3.25rem)] font-normal uppercase leading-[0.95] tracking-[0.01em] text-cream">
              Included
            </h3>
            <ul className="mt-4 space-y-2.5">
              {program.included.map((item) => (
                <li
                  key={item}
                  className="text-[0.9rem] leading-snug text-cream/75"
                >
                  <span className="text-cream/40" aria-hidden>
                    /{" "}
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-[clamp(2rem,7vw,3.25rem)] font-normal uppercase leading-[0.95] tracking-[0.01em] text-cream">
              Focus
            </h3>
            <p className="mt-4 text-[0.9rem] leading-snug text-cream/75">
              {program.focus.join(" · ")}
            </p>
          </div>

          <div>
            <p className="font-sans text-[0.95rem] font-semibold text-cream">
              {program.howToBegin.title}
            </p>
            <p className="mt-1 max-w-[34ch] font-sans text-sm leading-relaxed text-cream/80">
              {program.howToBegin.body}
            </p>
            <a
              href={program.registerHref}
              className="mt-5 flex h-14 w-full items-center justify-center border border-cream bg-cream text-sm font-semibold uppercase tracking-[0.12em] text-ink"
            >
              {program.ctaLabel}
            </a>
          </div>
        </div>
      </div>

      {multi ? null : (
        <p className="mt-5 text-[0.7rem] text-cream/45">
          *Illustrative price pending approval.
        </p>
      )}
    </article>
  );
}

export function Program({ programs }: Props) {
  const multi = programs.length > 1;

  return (
    <section
      id="programs"
      className="bg-ink px-[var(--spacing-gutter)] py-[var(--spacing-section)] text-cream"
    >
      <div className="mx-auto max-w-lg">
        <SectionLabel
          index="01"
          title="Current programs"
          tone="orange"
          trailing={`Winter 2027 · ${programs.length} program${
            programs.length === 1 ? "" : "s"
          }`}
        />

        <div className="mt-8 flex flex-col gap-12">
          {programs.map((program) => (
            <ProgramModule
              key={program.id}
              program={program}
              multi={multi}
              defaultExpanded={false}
            />
          ))}
        </div>

        {multi ? (
          <p className="mt-8 text-[0.7rem] text-cream/45">
            *Illustrative prices pending approval.
          </p>
        ) : null}
      </div>
    </section>
  );
}
