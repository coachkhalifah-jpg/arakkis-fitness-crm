import { CodegridSlide } from "../components/CodegridSlide";
import { SectionLabel } from "../components/RevealText";
import { club } from "../data/club";

/** Section 02 — purpose stack from club content. */
export function Purpose() {
  return (
    <section id="purpose" className="codegrid-about bg-cream text-ink">
      <div className="codegrid-about__container px-[var(--spacing-gutter)]">
        <SectionLabel index="02" title="Our purpose" />

        <div className="codegrid-about__rows mt-6">
          {club.purpose.lines.map((phrase) => (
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
          ))}

          <div className="codegrid-about__row codegrid-about__row--copy">
            <div className="codegrid-about__col codegrid-about__col--copy">
              <CodegridSlide
                as="p"
                className="codegrid-about__copy"
                start="top 88%"
              >
                {club.purpose.copy}
              </CodegridSlide>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
