import { CodegridSlide } from "../components/CodegridSlide";
import { SectionLabel } from "../components/RevealText";

const TITLE_LINES = ["It won't always", "be easy."] as const;

const META = [
  { label: "Expect", value: "Show up" },
  { label: "Build", value: "Strength & endurance" },
  { label: "Keep", value: "Going" },
] as const;

/**
 * Section 04 — Zajno-inspired editorial thesis (Switzer only).
 * Giant title + assertive sentence-case body + quiet meta.
 * Leaves Anton / orange mass for the Resilience beat that follows.
 */
export function Challenge() {
  return (
    <section id="challenge" className="challenge-editorial bg-ink text-cream">
      <div className="challenge-editorial__container px-[var(--spacing-gutter)] py-[var(--spacing-section)]">
        <SectionLabel index="04" title="The challenge" tone="cream" />

        <div className="challenge-editorial__body mt-8">
          <h2 className="challenge-editorial__title">
            {TITLE_LINES.map((line) => (
              <CodegridSlide
                key={line}
                as="span"
                className="challenge-editorial__title-line"
                scrub={0.5}
                start="top 95%"
                end="top 55%"
                stagger={0}
              >
                {line}
              </CodegridSlide>
            ))}
          </h2>

          <div className="challenge-editorial__aside">
            <CodegridSlide
              as="p"
              className="challenge-editorial__copy"
              scrub={0.5}
              start="top 95%"
              end="top 65%"
              stagger={0.05}
            >
              Keep showing up and putting in the work. Build strength,
              endurance and something more important.
            </CodegridSlide>

            <dl className="challenge-editorial__meta">
              {META.map((item) => (
                <div key={item.label} className="challenge-editorial__meta-item">
                  <dt>{item.label}</dt>
                  <dd>{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
