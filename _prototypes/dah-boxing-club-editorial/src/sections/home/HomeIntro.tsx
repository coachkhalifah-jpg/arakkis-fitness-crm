import { CodegridSlide } from "../../components/CodegridSlide";
import { home } from "../../data/home";

/** Coach introduction — LB / CG coach oversized title + body slide. */
export function HomeIntro() {
  return (
    <section
      id="coach"
      className="codegrid-about bg-cream text-ink"
      aria-label="About Coach Khalifah"
    >
      <div className="codegrid-about__container px-[var(--spacing-gutter)]">
        <div className="codegrid-about__rows mt-2">
          <div className="codegrid-about__row">
            <div className="codegrid-about__col">
              <CodegridSlide
                as="h2"
                className="codegrid-about__display codegrid-about__display--wrap"
                start="top 88%"
              >
                {home.intro.nameLine}
              </CodegridSlide>
            </div>
          </div>
          <div className="codegrid-about__row codegrid-about__row--copy">
            <div className="codegrid-about__col codegrid-about__col--copy">
              <CodegridSlide as="p" className="codegrid-about__copy" start="top 88%">
                {home.intro.body}
              </CodegridSlide>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
