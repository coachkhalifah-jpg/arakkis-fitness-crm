import { CodegridSlide } from "../components/CodegridSlide";
import { SectionLabel } from "../components/RevealText";

/**
 * Section 03 — exact lemon “Concept Driven / Visual Culture / Found in Paris”
 * about-stack (LB-ABOUT-STACK + LB-SLIDE): interleaved rows, play-on-enter.
 */
export function Culture() {
  return (
    <section id="culture" className="codegrid-about bg-orange text-ink">
      <div className="codegrid-about__container px-[var(--spacing-gutter)]">
        <SectionLabel index="03" title="Our culture" tone="on-orange" />

        <div className="codegrid-about__rows mt-8">
          {/* Row 1 — Concept Driven */}
          <div className="codegrid-about__row">
            <div className="codegrid-about__col">
              <CodegridSlide as="h2" className="codegrid-about__display">
                Everyone
              </CodegridSlide>
            </div>
          </div>

          {/* Row 2 — copy + Visual Culture */}
          <div className="codegrid-about__row">
            <div className="codegrid-about__col codegrid-about__col--copy">
              <CodegridSlide as="p" className="codegrid-about__copy">
                Regardless of experience, all we ask is that you show up with
                respect, kindness and humility.
              </CodegridSlide>
            </div>
            <div className="codegrid-about__col">
              <CodegridSlide as="h2" className="codegrid-about__display">
                Starts
              </CodegridSlide>
            </div>
          </div>

          {/* Row 3 — Found in Paris + copy (column-reverse on mobile) */}
          <div className="codegrid-about__row codegrid-about__row--reverse-mobile">
            <div className="codegrid-about__col">
              <CodegridSlide as="h2" className="codegrid-about__display">
                Somewhere.
              </CodegridSlide>
            </div>
            <div className="codegrid-about__col codegrid-about__col--copy">
              <CodegridSlide as="p" className="codegrid-about__copy">
                Beginners and returning fighters train in the same room. Progress
                is earned, not assumed.
              </CodegridSlide>
            </div>
          </div>

          {/* Extra stack lines — same slide mechanic as the about h1s */}
          {(["Respect.", "Kindness.", "Humility."] as const).map((phrase) => (
            <div key={phrase} className="codegrid-about__row">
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
