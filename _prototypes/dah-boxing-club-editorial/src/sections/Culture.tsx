import { CodegridSlide } from "../components/CodegridSlide";
import { SectionLabel } from "../components/RevealText";

/**
 * Section 03 — boutique Codegrid `.about` stack:
 * each display phrase is its own row + SplitText line-mask slide
 * (same as animated-copy.js). New mockup copy + 03 label only.
 */
export function Culture() {
  return (
    <section id="culture" className="codegrid-about bg-orange text-ink">
      <div className="codegrid-about__container px-[var(--spacing-gutter)]">
        <SectionLabel index="03" title="Our culture" tone="on-orange" />

        <div className="codegrid-about__rows mt-8">
          <div className="codegrid-about__row">
            <div className="codegrid-about__col">
              <CodegridSlide as="h2" className="codegrid-about__display">
                Everyone Starts
              </CodegridSlide>
            </div>
          </div>

          <div className="codegrid-about__row">
            <div className="codegrid-about__col">
              <CodegridSlide as="h2" className="codegrid-about__display">
                Somewhere.
              </CodegridSlide>
            </div>
          </div>

          <div className="codegrid-about__row">
            <div className="codegrid-about__col codegrid-about__col--copy">
              <CodegridSlide as="p" className="codegrid-about__copy">
                Regardless of experience, all we ask is that you show up with
                respect, kindness and humility.
              </CodegridSlide>
            </div>
          </div>

          <div className="codegrid-about__row">
            <div className="codegrid-about__col">
              <CodegridSlide as="h3" className="codegrid-about__display">
                Respect.
              </CodegridSlide>
            </div>
          </div>

          <div className="codegrid-about__row">
            <div className="codegrid-about__col">
              <CodegridSlide as="h3" className="codegrid-about__display">
                Kindness.
              </CodegridSlide>
            </div>
          </div>

          <div className="codegrid-about__row">
            <div className="codegrid-about__col">
              <CodegridSlide as="h3" className="codegrid-about__display">
                Humility.
              </CodegridSlide>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
