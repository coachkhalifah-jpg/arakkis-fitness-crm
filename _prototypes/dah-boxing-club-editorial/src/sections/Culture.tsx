import { CodegridSlide } from "../components/CodegridSlide";
import { SectionLabel } from "../components/RevealText";

/**
 * Section 03 — tight Concept Driven / walkthrough stack.
 * Play-on-enter (not scrub): each next line rises as it enters view.
 * “Starts Somewhere.” is one line (Coach feedback).
 */
const STACK = [
  { kind: "display", text: "Everyone" },
  { kind: "copy", text: "Regardless of experience" },
  { kind: "display", text: "Starts Somewhere." },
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

        <div className="codegrid-about__rows mt-6">
          {STACK.map((item) => (
            <div
              key={`${item.kind}-${item.text}`}
              className={
                item.kind === "display"
                  ? "codegrid-about__row"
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
                      ? item.text.length > 10
                        ? "codegrid-about__display codegrid-about__display--long"
                        : "codegrid-about__display"
                      : "codegrid-about__copy"
                  }
                  start="top 88%"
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
