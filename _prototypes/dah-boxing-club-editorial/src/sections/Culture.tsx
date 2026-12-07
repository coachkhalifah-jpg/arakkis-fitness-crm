import { RevealText, SectionLabel } from "../components/RevealText";

const values = ["Respect.", "Kindness.", "Humility."];

/**
 * Section 03 — Codegrid boutique `.about` row spacing + display scale
 * + slide-up reveals (animated-copy start top 70%). New mockup copy + 03 label.
 */
export function Culture() {
  return (
    <section
      id="culture"
      className="codegrid-about bg-orange text-ink"
    >
      <div className="mx-auto max-w-lg px-[var(--spacing-gutter)] md:max-w-none md:px-10">
        <SectionLabel index="03" title="Our culture" tone="on-orange" />

        <div className="codegrid-about__rows mt-6">
          <div className="codegrid-about__row">
            <div className="codegrid-about__col">
              <RevealText
                as="h2"
                className="codegrid-about__display"
                lines={["Everyone starts"]}
                start="top 70%"
                stagger={0.1}
              />
            </div>
          </div>

          <div className="codegrid-about__row codegrid-about__row--flip">
            <div className="codegrid-about__col">
              <RevealText
                as="h2"
                className="codegrid-about__display"
                lines={["Somewhere."]}
                start="top 70%"
                stagger={0.1}
              />
            </div>
            <div className="codegrid-about__col codegrid-about__col--copy">
              <RevealText
                as="p"
                start="top 70%"
              >
                Regardless of experience, all we ask is that you show up with:
              </RevealText>
            </div>
          </div>

          {values.map((value) => (
            <div key={value} className="codegrid-about__row">
              <div className="codegrid-about__col">
                <RevealText
                  as="h3"
                  className="codegrid-about__value"
                  lines={[value]}
                  start="top 70%"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
