import { useId, useState } from "react";
import type { Program } from "../data/club";
import { Button } from "./Button";

type Props = {
  program: Program;
  mode: "wireframe" | "hifi";
  featured?: boolean;
  defaultExpanded?: boolean;
};

export function ProgramCard({
  program,
  mode,
  featured = false,
  defaultExpanded = false,
}: Props) {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const panelId = useId();
  const wire = mode === "wireframe";

  return (
    <article
      className={
        wire
          ? "wf-box p-4 sm:p-6"
          : featured
            ? "border border-ink bg-ink text-bone"
            : "border border-ink/15 bg-bone"
      }
    >
      <div className={`flex flex-col gap-5 p-5 sm:p-7 ${wire ? "!p-0" : ""}`}>
        <header className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p
              className={`text-xs font-medium tracking-[0.16em] uppercase ${featured && !wire ? "text-orange" : "text-muted"}`}
            >
              {program.season} · {program.audience}
            </p>
            <h3
              className={`mt-2 font-display text-4xl sm:text-5xl ${featured && !wire ? "text-bone" : "text-ink"}`}
            >
              {program.name}
            </h3>
          </div>
          <div
            className={`text-sm ${featured && !wire ? "text-bone/70" : "text-muted"}`}
          >
            <p>Capacity {program.capacity}</p>
            <p className={`font-semibold ${featured && !wire ? "text-orange" : "text-ink"}`}>
              {program.trialOffer}
            </p>
          </div>
        </header>

        <p className={`max-w-2xl text-sm leading-relaxed sm:text-base ${featured && !wire ? "text-bone/80" : "text-ink/80"}`}>
          {program.description}
        </p>

        <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Schedule", program.schedule],
            ["Duration", `${program.duration} · ${program.frequency}`],
            ["Experience", program.experience],
            ["Investment", `${program.pricingInstallments} · ${program.pricingTotal}`],
          ].map(([label, value]) => (
            <div key={label} className={wire ? "wf-box p-3" : ""}>
              <dt
                className={`text-[11px] tracking-[0.14em] uppercase ${featured && !wire ? "text-bone/50" : "text-muted"}`}
              >
                {label}
              </dt>
              <dd className="mt-1 text-sm font-medium">{value}</dd>
            </div>
          ))}
        </dl>

        {program.seasonalScheduleNote ? (
          <p
            className={`text-sm ${featured && !wire ? "border-l-2 border-orange pl-3 text-bone/75" : "border-l-2 border-orange pl-3 text-ink/75"}`}
          >
            Seasonal note: {program.seasonalScheduleNote}
          </p>
        ) : null}

        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <Button
            href={program.registerHref}
            variant={wire ? "wire" : featured ? "primary" : "secondary"}
          >
            Book your free trial
          </Button>
          <Button
            variant={wire ? "wire" : featured ? "ghost" : "ghost"}
            className={featured && !wire ? "!border-bone/30 !text-bone hover:!border-bone" : ""}
            aria-expanded={expanded}
            aria-controls={panelId}
            onClick={() => setExpanded((v) => !v)}
          >
            {expanded ? "Hide program details" : "Program details"}
          </Button>
        </div>

        <div
          id={panelId}
          hidden={!expanded}
          className={`border-t pt-5 ${featured && !wire ? "border-bone/20" : "border-line"}`}
        >
          <div className="grid gap-6 lg:grid-cols-2">
            <div>
              <h4 className="font-display text-2xl">What you will work on</h4>
              <ul className="mt-3 space-y-2 text-sm">
                {program.objectives.map((o) => (
                  <li key={o} className="flex gap-2">
                    <span className="text-orange" aria-hidden>
                      /
                    </span>
                    <span>{o}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-display text-2xl">Included</h4>
              <ul className="mt-3 space-y-2 text-sm">
                {program.included.map((o) => (
                  <li key={o} className="flex gap-2">
                    <span className="text-orange" aria-hidden>
                      /
                    </span>
                    <span>{o}</span>
                  </li>
                ))}
              </ul>
              <h4 className="mt-6 font-display text-2xl">Technical focus</h4>
              <p className="mt-3 text-sm leading-relaxed">
                {program.focus.join(" · ")}
              </p>
            </div>
          </div>
          <div className="mt-6">
            <Button
              href={program.registerHref}
              variant={wire ? "wire" : "primary"}
            >
              Book your free trial
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}
