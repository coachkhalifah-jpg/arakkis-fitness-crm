import type { Program } from "../data/club";
import { ProgramCard } from "../components/ProgramCard";
import { SectionLabel } from "../components/SectionLabel";

type Props = {
  mode: "wireframe" | "hifi";
  programs: Program[];
  variant: "single" | "multi";
};

export function Programs({ mode, programs, variant }: Props) {
  const wire = mode === "wireframe";
  const multi = programs.length > 1;

  return (
    <section
      id="programs"
      className="mx-auto max-w-6xl px-[var(--spacing-gutter)] py-[var(--spacing-section)]"
    >
      <SectionLabel number="02" title="Current programs" mode={mode} />
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-display text-5xl sm:text-6xl">
            {multi ? "This season" : "Featured program"}
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink/70 sm:text-base">
            {multi
              ? "Choose the track that fits your goals. Essential schedule, price, and eligibility stay visible before you expand details."
              : "Everything you need to decide — schedule, price, eligibility, and trial — before the deeper narrative."}
          </p>
        </div>
        <p className="text-xs font-medium tracking-[0.16em] text-muted uppercase">
          Winter 2027 · {programs.length} program{programs.length === 1 ? "" : "s"}
        </p>
      </div>

      <div className={`mt-10 grid gap-5 ${multi ? "lg:grid-cols-1" : ""}`}>
        {programs.map((program, index) => (
          <ProgramCard
            key={`${variant}-${program.id}-${!multi}`}
            program={program}
            mode={mode}
            featured={!multi || index === 0}
            defaultExpanded={!multi}
          />
        ))}
      </div>

      {wire ? (
        <p className="wf-label mt-4">
          03 — Program sales details live inside each card (progressive disclosure)
        </p>
      ) : (
        <p className="mt-4 text-xs tracking-wide text-muted uppercase">
          03 · Program details expand inline — pricing and schedule stay visible above
        </p>
      )}
    </section>
  );
}
