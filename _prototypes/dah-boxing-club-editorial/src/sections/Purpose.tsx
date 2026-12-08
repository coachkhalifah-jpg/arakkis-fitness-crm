import { CodegridSlide } from "../components/CodegridSlide";
import { SectionLabel } from "../components/RevealText";

/** Section 02 — Codegrid stacked display rows, one phrase per reveal. */
export function Purpose() {
  return (
    <section id="purpose" className="codegrid-about bg-cream text-ink">
      <div className="codegrid-about__container px-[var(--spacing-gutter)]">
        <SectionLabel index="02" title="Our purpose" />

        <div className="codegrid-about__rows mt-8">
          {[
            "Learn",
            "To Box.",
            "Move",
            "Better.",
            "Grow",
            "Stronger.",
          ].map((phrase) => (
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
                We work together to develop our skills, build discipline and hold
                each other accountable.
              </CodegridSlide>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
