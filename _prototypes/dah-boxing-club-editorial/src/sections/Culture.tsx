import { CodegridSlide } from "../components/CodegridSlide";
import { SectionLabel } from "../components/RevealText";

/**
 * Section 03 — pull-up stack with a short pin (“mini sticky”) so each line
 * finishes revealing before scroll continues.
 */
const STACK = [
  {
    kind: "display",
    text: "Everyone Starts",
    emphasize: true,
  },
  { kind: "display", text: "Somewhere." },
  { kind: "copy", text: "Regardless of experience" },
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
            const emphasize = "emphasize" in item && item.emphasize;
            const isLongDisplay =
              item.kind === "display" && item.text.length > 10 && !emphasize;

            return (
              <div
                key={`${item.kind}-${item.text}`}
                className={
                  item.kind === "display"
                    ? emphasize
                      ? "codegrid-about__row codegrid-about__row--pull codegrid-about__row--lead"
                      : "codegrid-about__row codegrid-about__row--pull"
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
                        ? emphasize
                          ? "codegrid-about__display codegrid-about__display--lead"
                          : isLongDisplay
                            ? "codegrid-about__display codegrid-about__display--long"
                            : "codegrid-about__display"
                        : "codegrid-about__copy"
                    }
                    scrub={0.55}
                    pin={item.kind === "display" ? "+=20%" : "+=14%"}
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
