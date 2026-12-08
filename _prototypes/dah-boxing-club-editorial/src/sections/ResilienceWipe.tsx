import { CodegridSlide } from "../components/CodegridSlide";

/**
 * Resilience beat — compact emotional close after Challenge.
 * Shorter stage height so emphasis stays without prolonging the page.
 */
export function ResilienceWipe() {
  return (
    <section
      id="resilience"
      className="codegrid-about bg-ink text-orange"
      aria-label="Resilience"
    >
      <div className="codegrid-about__container flex min-h-[42svh] items-center px-[var(--spacing-gutter)] py-10 md:py-14">
        <div className="codegrid-about__rows w-full">
          <div className="codegrid-about__row">
            <div className="codegrid-about__col">
              <CodegridSlide
                as="h2"
                className="codegrid-about__display codegrid-about__display--resilience"
                scrub={0.45}
                start="top 90%"
                end="top 55%"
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
