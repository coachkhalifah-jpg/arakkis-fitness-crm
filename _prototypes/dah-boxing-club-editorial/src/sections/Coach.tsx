import { CoachCredibility } from "../components/CoachCredibility";
import { coach } from "../data/coach";

/** Section 05 — credibility without fabricated testimonials or empty media. */
export function Coach() {
  return (
    <section id="coach" className="codegrid-coach bg-cream text-ink">
      <div className="codegrid-about__container px-[var(--spacing-gutter)]">
        <CoachCredibility coach={coach} index="05" title="Your coach" />
      </div>
    </section>
  );
}
