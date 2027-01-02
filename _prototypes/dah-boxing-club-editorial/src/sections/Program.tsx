import { useId, useState } from "react";
import type { ProgramOffer } from "../data/programs";
import { useClub } from "../lib/clubContext";
import { resolveRegisterCta } from "../config/launch";
import { RevealText, SectionLabel } from "../components/RevealText";
import { RegisterCta } from "../components/RegisterCta";

type Props = {
  programs: ProgramOffer[];
};

function commercialFacts(program: ProgramOffer) {
  return [
    {
      label: "Season dates",
      value: `${program.seasonStart} – ${program.seasonEnd}`,
    },
    { label: "Training schedule", value: program.scheduleSummary },
    { label: "Location", value: program.location },
    { label: "Who can join", value: program.audience },
    { label: "Experience level", value: program.experience },
    {
      label: "Group size",
      value: `Limited to ${program.capacityPaid} enrolled participants for individual coaching attention.`,
    },
    {
      label: "Season price",
      value: `${program.pricingInstallments} · ${program.pricingTotal}`,
    },
    { label: "Complimentary trial", value: program.trialOffer },
  ];
}

function ProgramModule({
  program,
  multi,
  clubSlug,
}: {
  program: ProgramOffer;
  multi: boolean;
  clubSlug: string;
}) {
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [scheduleOpen, setScheduleOpen] = useState(false);
  const detailsId = useId();
  const scheduleId = useId();
  const cta = resolveRegisterCta(program, clubSlug);

  return (
    <article
      id={program.id}
      className="border-t border-line-light pt-8"
      data-program-id={program.id}
    >
      <p className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-cream/55">
        {program.meta} / {program.indexLabel}
      </p>

      <RevealText
        as="h2"
        className="font-editorial mt-3 text-[clamp(3.15rem,13.5vw,4.35rem)] font-semibold uppercase leading-[0.92] tracking-[-0.035em]"
        lines={[...program.titleLines]}
        stagger={0.1}
      />

      <p className="mt-5 max-w-[36ch] text-[1.05rem] leading-relaxed text-cream/80">
        {program.lede}
      </p>

      <dl className="mt-8 grid grid-cols-2 gap-x-4 border-t border-line-light">
        {commercialFacts(program).map((fact) => (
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
          <p className="text-sm font-semibold text-orange">{program.seasonalNote.title}</p>
          <p className="mt-1 text-sm text-cream/75">{program.seasonalNote.body}</p>
        </aside>
      ) : null}

      <div className="mt-6">
        <button
          type="button"
          aria-expanded={scheduleOpen}
          aria-controls={scheduleId}
          className="flex w-full items-center justify-between gap-3 border border-line-light px-4 py-3 text-left text-sm font-medium uppercase tracking-[0.12em] text-cream"
          onClick={() => setScheduleOpen((v) => !v)}
        >
          <span>Full-season schedule</span>
          <span
            aria-hidden
            className={`inline-flex h-5 w-5 shrink-0 items-center justify-center text-xl leading-none transition-transform duration-300 ease-out ${
              scheduleOpen ? "rotate-45" : "rotate-0"
            }`}
          >
            +
          </span>
        </button>
        <div
          id={scheduleId}
          hidden={!scheduleOpen}
          className="border border-t-0 border-line-light px-4 py-4"
        >
          <ul className="space-y-3">
            {program.scheduleFull.map((row) => (
              <li key={row.label}>
                <p className="text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-cream/45">
                  {row.label}
                </p>
                <p className="mt-1 text-sm text-cream/80">{row.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-4">
        <RegisterCta
          cta={cta}
          className="flex h-14 w-full items-center justify-center bg-orange text-sm font-semibold uppercase tracking-[0.12em] text-ink"
          softClassName="flex h-14 w-full items-center justify-center bg-orange/55 text-sm font-semibold uppercase tracking-[0.12em] text-ink/80"
        />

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

      <div id={detailsId} hidden={!detailsOpen} className="mt-8 border-t border-line-light pt-8">
        <div className="flex flex-col gap-8">
          <div>
            <h3 className="font-display text-[clamp(2rem,7vw,3.25rem)] font-normal uppercase leading-[0.95] tracking-[0.01em] text-cream">
              What we build
            </h3>
            <ul className="mt-4 space-y-2.5">
              {program.whatYoullLearn.map((item) => (
                <li key={item} className="text-[0.9rem] leading-snug text-cream/75">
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
              What&apos;s included
            </h3>
            <div className="mt-6 flex flex-col gap-6">
              {program.seasonIncluded.map((pillar) => (
                <div key={pillar.title}>
                  <p className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-orange">
                    {pillar.title}.
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {pillar.items.map((item) => (
                      <li key={item} className="text-[0.9rem] leading-snug text-cream/75">
                        <span className="text-cream/40" aria-hidden>
                          /{" "}
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-display text-[clamp(2rem,7vw,3.25rem)] font-normal uppercase leading-[0.95] tracking-[0.01em] text-cream">
              How we train
            </h3>
            <ol className="mt-4 space-y-4">
              {program.trainingMethod.map((stage, index) => (
                <li key={stage.id} className="border-l border-line-light pl-4">
                  <p className="text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-orange">
                    {String(index + 1).padStart(2, "0")} · {stage.title}
                  </p>
                  <p className="mt-1 text-sm leading-snug text-cream/75">{stage.summary}</p>
                  <div
                    className="mt-3 flex aspect-[16/9] max-w-sm items-center justify-center border border-dashed border-line-light bg-cream/[0.03]"
                    aria-hidden
                  >
                    <span className="text-[0.65rem] uppercase tracking-[0.14em] text-cream/35">
                      Media optional
                    </span>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* How to Begin → explanation → Book free trial */}
          <div className="border-t border-line-light pt-8">
            <p className="font-sans text-[0.95rem] font-semibold text-cream">
              {program.howToBegin.title}
            </p>
            <p className="mt-2 w-full font-sans text-sm leading-relaxed text-cream/80">
              {program.howToBegin.body}
            </p>
            <RegisterCta
              cta={cta}
              className="mt-5 flex h-14 w-full items-center justify-center border border-cream bg-cream text-sm font-semibold uppercase tracking-[0.12em] text-ink"
              softClassName="mt-5 flex h-14 w-full items-center justify-center border border-cream/40 bg-cream/70 text-sm font-semibold uppercase tracking-[0.12em] text-ink/75"
            />
          </div>
        </div>
      </div>

      {multi ? null : (
        <p className="mt-5 text-[0.7rem] text-cream/45">{program.pricingDisclaimer}</p>
      )}
    </article>
  );
}

export function Program({ programs }: Props) {
  const club = useClub();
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
          trailing={`${club.seasonLabel} · ${programs.length} program${
            programs.length === 1 ? "" : "s"
          }`}
        />

        <div className="mt-8 flex flex-col gap-12">
          {programs.map((program) => (
            <ProgramModule key={program.id} program={program} multi={multi} clubSlug={club.slug} />
          ))}
        </div>

        {multi ? (
          <p className="mt-8 text-[0.7rem] text-cream/45">
            *Illustrative prices and venues pending approval.
          </p>
        ) : null}
      </div>
    </section>
  );
}
