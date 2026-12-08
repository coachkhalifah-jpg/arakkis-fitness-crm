import { CodegridSlide } from "../components/CodegridSlide";

/**
 * Resilience beat — scrubbed pull-up only.
 * Brief pin was skipping / jumping on scroll-up (pinSpacing + Lenis).
 */
export function ResilienceWipe() {
  return (
    <section
      id="resilience"
      className="codegrid-about bg-ink text-orange"
      aria-label="Resilience"
    >
      <div className="codegrid-about__container flex min-h-[70svh] items-center px-[var(--spacing-gutter)] py-[var(--spacing-section)]">
        <div className="codegrid-about__rows w-full">
          <div className="codegrid-about__row">
            <div className="codegrid-about__col">
              <CodegridSlide
                as="h2"
                className="codegrid-about__display codegrid-about__display--resilience"
                scrub={0.5}
                start="top 95%"
                end="top 50%"
              >
                Resilience.
              </CodegridSlide>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
