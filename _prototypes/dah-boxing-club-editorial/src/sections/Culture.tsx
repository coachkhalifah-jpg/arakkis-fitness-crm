import { CodegridSlide } from "../components/CodegridSlide";
import { SectionLabel } from "../components/RevealText";

/**
 * Section 03 — Concept Driven stack with scroll-tied “pull up” reveals.
 * “Everyone Starts” / “Somewhere.” rise out of their masks as you scroll
 * (scrubbed SplitText — same mask as lemon, progress linked to scroll).
 */
const STACK = [
  { kind: "display", text: "Everyone Starts" },
  { kind: "copy", text: "Regardless of experience" },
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

        <div className="codegrid-about__rows mt-6">
          {STACK.map((item) => {
            const isLongDisplay =
              item.kind === "display" && item.text.length > 10;

            return (
              <div
                key={`${item.kind}-${item.text}`}
                className={
                  item.kind === "display"
                    ? "codegrid-about__row codegrid-about__row--pull"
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
                        ? isLongDisplay
                          ? "codegrid-about__display codegrid-about__display--long"
                          : "codegrid-about__display"
                        : "codegrid-about__copy"
                    }
                    scrub={0.55}
                    start="top 100%"
                    end="top 58%"
                    stagger={item.kind === "copy" ? 0.06 : 0}
                  >
                    {item.text}
                  </CodegridSlide>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
