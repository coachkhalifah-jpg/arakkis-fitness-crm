import { CodegridSlide } from "../components/CodegridSlide";
import { SectionLabel } from "../components/RevealText";

/**
 * Section 03 — Codegrid stack with scroll-scrubbed line reveals
 * (each row rises as you scroll it through the viewport).
 * No product lock prevented this — only full-page curved wipes were deferred.
 */
export function Culture() {
  return (
    <section id="culture" className="codegrid-about bg-orange text-ink">
      <div className="codegrid-about__container px-[var(--spacing-gutter)]">
        <SectionLabel index="03" title="Our culture" tone="on-orange" />

        <div className="codegrid-about__rows mt-8">
          {["Everyone", "Starts", "Somewhere."].map((phrase) => (
            <div key={phrase} className="codegrid-about__row codegrid-about__row--stack">
              <div className="codegrid-about__col">
                <CodegridSlide
                  as="h2"
                  className="codegrid-about__display"
                  scrub={0.6}
                  start="top 90%"
                  end="top 40%"
                >
                  {phrase}
                </CodegridSlide>
              </div>
            </div>
          ))}

          <div className="codegrid-about__row">
            <div className="codegrid-about__col codegrid-about__col--copy">
              <CodegridSlide as="p" className="codegrid-about__copy" scrub={0.5}>
                Regardless of experience, all we ask is that you show up with
                respect, kindness and humility.
              </CodegridSlide>
            </div>
          </div>

          {["Respect.", "Kindness.", "Humility."].map((phrase) => (
            <div key={phrase} className="codegrid-about__row codegrid-about__row--stack">
              <div className="codegrid-about__col">
                <CodegridSlide
                  as="h3"
                  className="codegrid-about__display"
                  scrub={0.6}
                  start="top 90%"
                  end="top 40%"
                >
                  {phrase}
                </CodegridSlide>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
