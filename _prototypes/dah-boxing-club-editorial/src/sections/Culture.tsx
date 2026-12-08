import { CodegridSlide } from "../components/CodegridSlide";
import { SectionLabel } from "../components/RevealText";

/**
 * Section 03 — LB-ABOUT-STACK + LB-SLIDE (boutique / walkthrough).
 * One oversized phrase per tall row; play-on-enter (not scrub) so scrolling
 * reveals the next line as it hits ~70% of the viewport.
 */
export function Culture() {
  return (
    <section id="culture" className="codegrid-about bg-orange text-ink">
      <div className="codegrid-about__container px-[var(--spacing-gutter)]">
        <SectionLabel index="03" title="Our culture" tone="on-orange" />

        <div className="codegrid-about__rows mt-8">
          {(["Everyone", "Starts", "Somewhere."] as const).map((phrase) => (
            <div key={phrase} className="codegrid-about__row codegrid-about__row--stack">
              <div className="codegrid-about__col">
                <CodegridSlide as="h2" className="codegrid-about__display">
                  {phrase}
                </CodegridSlide>
              </div>
            </div>
          ))}

          <div className="codegrid-about__row">
            <div className="codegrid-about__col codegrid-about__col--copy">
              <CodegridSlide as="p" className="codegrid-about__copy">
                Regardless of experience, all we ask is that you show up with
                respect, kindness and humility.
              </CodegridSlide>
            </div>
          </div>

          {(["Respect.", "Kindness.", "Humility."] as const).map((phrase) => (
            <div key={phrase} className="codegrid-about__row codegrid-about__row--stack">
              <div className="codegrid-about__col">
                <CodegridSlide as="h2" className="codegrid-about__display">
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
