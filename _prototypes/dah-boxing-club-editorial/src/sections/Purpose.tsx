import { CodegridSlide } from "../components/CodegridSlide";
import { SectionLabel } from "../components/RevealText";

/** Section 02 — same Codegrid stacked display rows as boutique `.about`. */
export function Purpose() {
  return (
    <section id="purpose" className="codegrid-about bg-cream text-ink">
      <div className="codegrid-about__container px-[var(--spacing-gutter)]">
        <SectionLabel index="02" title="Our purpose" />

        <div className="codegrid-about__rows mt-8">
          <div className="codegrid-about__row">
            <div className="codegrid-about__col">
              <CodegridSlide as="h2" className="codegrid-about__display">
                Learn To Box
              </CodegridSlide>
            </div>
          </div>

          <div className="codegrid-about__row">
            <div className="codegrid-about__col">
              <CodegridSlide as="h2" className="codegrid-about__display">
                Move Better
              </CodegridSlide>
            </div>
          </div>

          <div className="codegrid-about__row">
            <div className="codegrid-about__col">
              <CodegridSlide as="h2" className="codegrid-about__display">
                Grow Stronger
              </CodegridSlide>
            </div>
          </div>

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
