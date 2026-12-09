import type { CoachContent } from "../data/coach";
import { CodegridSlide } from "./CodegridSlide";
import { SectionLabel } from "./RevealText";

export type CoachCredibilityProps = {
  coach: CoachContent;
  /** Section kicker index, e.g. "05" */
  index?: string;
  /** Section kicker title */
  title?: string;
  className?: string;
  /**
   * When false, skip masked slide (static typography).
   * Useful for reduced-motion surfaces or CMS previews.
   */
  animate?: boolean;
};

/**
 * Reusable coach credibility block.
 * Accommodates variable biography length, qualification lists, and
 * optional authentic portrait — never invents testimonials or results.
 */
export function CoachCredibility({
  coach,
  index = "05",
  title = "Your coach",
  className = "",
  animate = true,
}: CoachCredibilityProps) {
  const hasPortrait = Boolean(coach.portraitSrc);

  return (
    <div className={`codegrid-coach__wrap ${className}`.trim()}>
      <SectionLabel index={index} title={title} animate={animate} />

      <div
        className={`codegrid-coach__band mt-8${hasPortrait ? " codegrid-coach__band--with-portrait" : ""}`}
      >
        {hasPortrait && coach.portraitSrc ? (
          <figure className="codegrid-coach__portrait">
            <img
              src={coach.portraitSrc}
              alt={coach.portraitAlt ?? coach.displayName}
            />
          </figure>
        ) : null}

        <div className="codegrid-coach__names">
          {coach.nameLines.map((line) =>
            animate ? (
              <CodegridSlide key={line} as="h2" className="codegrid-coach__title">
                {line}
              </CodegridSlide>
            ) : (
              <h2 key={line} className="codegrid-coach__title">
                {line}
              </h2>
            ),
          )}
        </div>
      </div>

      {animate ? (
        <CodegridSlide as="p" className="codegrid-coach__copy">
          {coach.tagline}
        </CodegridSlide>
      ) : (
        <p className="codegrid-coach__copy">{coach.tagline}</p>
      )}

      <p className="codegrid-coach__meta">{coach.role}</p>

      <div className="codegrid-coach__body mt-4 max-w-[40ch] space-y-5 text-sm leading-relaxed text-ink/80">
        <div>
          <p className="text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-muted">
            Biography
          </p>
          <div className="mt-2 space-y-3">
            {coach.biography.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        {coach.qualifications.length > 0 ? (
          <div>
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-muted">
              Experience &amp; focus
            </p>
            <ul className="mt-2 space-y-1.5">
              {coach.qualifications.map((item) => (
                <li key={item}>
                  <span className="text-orange" aria-hidden>
                    /{" "}
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {coach.methodology ? (
          <div>
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-muted">
              Methodology
            </p>
            <p className="mt-2">{coach.methodology}</p>
          </div>
        ) : null}

        {coach.beginnerReassurance ? (
          <div>
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-muted">
              Beginners
            </p>
            <p className="mt-2">{coach.beginnerReassurance}</p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
