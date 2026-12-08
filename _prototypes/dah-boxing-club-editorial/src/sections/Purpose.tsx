import { CodegridSlide } from "../components/CodegridSlide";
import { SectionLabel } from "../components/RevealText";

/**
 * Section 02 — tight Concept Driven stack, play-on-enter (walkthrough).
 */
export function Purpose() {
  return (
    <section id="purpose" className="codegrid-about bg-cream text-ink">
      <div className="codegrid-about__container px-[var(--spacing-gutter)]">
        <SectionLabel index="02" title="Our purpose" />

        <div className="codegrid-about__rows mt-6">
          {(["Learn To Box.", "Move Better.", "Grow Stronger."] as const).map(
            (phrase) => (
              <div key={phrase} className="codegrid-about__row">
                <div className="codegrid-about__col">
                  <CodegridSlide
                    as="h2"
                    className="codegrid-about__display codegrid-about__display--long"
                    start="top 88%"
                  >
                    {phrase}
                  </CodegridSlide>
                </div>
              </div>
            ),
          )}

          <div className="codegrid-about__row codegrid-about__row--copy">
            <div className="codegrid-about__col codegrid-about__col--copy">
              <CodegridSlide
                as="p"
                className="codegrid-about__copy"
                start="top 88%"
              >
                We work together to develop our skills, build discipline and
                hold each other accountable.
              </CodegridSlide>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
