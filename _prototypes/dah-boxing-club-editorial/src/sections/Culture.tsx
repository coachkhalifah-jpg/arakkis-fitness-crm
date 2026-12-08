import { CodegridSlide } from "../components/CodegridSlide";
import { SectionLabel } from "../components/RevealText";

/**
 * Section 03 — walkthrough stack on mobile (boutique about CAN run mobile:
 * studio.css already collapses .about-row to a column).
 *
 * Coach choices: scrubbed reveals (3B), one full-width line per row (4B),
 * Anton with fit tweaks (5), copy order below.
 */
const STACK = [
  { kind: "display", text: "Everyone" },
  { kind: "copy", text: "Regardless of experience" },
  { kind: "display", text: "Starts" },
  { kind: "display", text: "Somewhere." },
  {
    kind: "copy",
    text: "All we ask is that you show up with respect, kindness and humility.",
  },
  { kind: "display", text: "Respect." },
  { kind: "display", text: "Kindness." },
  { kind: "display", text: "Humility." },
] as const;

export function Culture() {
  return (
    <section id="culture" className="codegrid-about bg-orange text-ink">
      <div className="codegrid-about__container px-[var(--spacing-gutter)]">
        <SectionLabel index="03" title="Our culture" tone="on-orange" />

        <div className="codegrid-about__rows mt-8">
          {STACK.map((item) => (
            <div
              key={`${item.kind}-${item.text}`}
              className={
                item.kind === "display"
                  ? "codegrid-about__row codegrid-about__row--stack"
                  : "codegrid-about__row codegrid-about__row--copy"
              }
            >
              <div
                className={
                  item.kind === "display"
                    ? "codegrid-about__col"
                    : "codegrid-about__col codegrid-about__col--copy"
                }
              >
                <CodegridSlide
                  as={item.kind === "display" ? "h2" : "p"}
                  className={
                    item.kind === "display"
                      ? "codegrid-about__display"
                      : "codegrid-about__copy"
                  }
                  scrub={0.65}
                  start="top 92%"
                  end="top 42%"
                  stagger={item.kind === "copy" ? 0.08 : 0.05}
                >
                  {item.text}
                </CodegridSlide>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
