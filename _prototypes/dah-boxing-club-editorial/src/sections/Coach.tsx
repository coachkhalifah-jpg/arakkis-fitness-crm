import { CodegridSlide } from "../components/CodegridSlide";
import { SectionLabel } from "../components/RevealText";
import { coach } from "../data/coach";

/** Section 05 — credibility without fabricated testimonials or empty media. */
export function Coach() {
  const hasPortrait = Boolean(coach.portraitSrc);

  return (
    <section id="coach" className="codegrid-coach bg-cream text-ink">
      <div className="codegrid-about__container px-[var(--spacing-gutter)]">
        <SectionLabel index="05" title="Your coach" />

        <div className="codegrid-coach__wrap mt-8">
          <div className="codegrid-coach__band">
            <div className="codegrid-coach__names">
              <CodegridSlide as="h2" className="codegrid-coach__title">
                {coach.nameLines[0]}
              </CodegridSlide>
              <CodegridSlide as="h2" className="codegrid-coach__title">
                {coach.nameLines[1]}
              </CodegridSlide>
            </div>

            {hasPortrait ? (
              <div className="codegrid-coach__portrait">
                <img
                  src={coach.portraitSrc}
                  alt={coach.portraitAlt ?? coach.displayName}
                  className="h-full w-full object-cover"
                />
              </div>
            ) : null}
          </div>

          <CodegridSlide as="p" className="codegrid-coach__copy">
            {coach.tagline}
          </CodegridSlide>

          <p className="codegrid-coach__meta">{coach.role}</p>

          <div className="mt-4 max-w-[40ch] space-y-5 text-sm leading-relaxed text-ink/80">
            <div>
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-muted">
                Biography
              </p>
              <p className="mt-2">{coach.biography}</p>
            </div>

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

            <div>
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-muted">
                Methodology
              </p>
              <p className="mt-2">{coach.methodology}</p>
            </div>

            <div>
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-muted">
                Beginners
              </p>
              <p className="mt-2">{coach.beginnerReassurance}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
