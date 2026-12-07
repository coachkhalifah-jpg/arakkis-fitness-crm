import { ScheduleDrawer } from "../components/Accordion";
import { RevealText, SectionLabel } from "../components/RevealText";

export function Schedule() {
  return (
    <section
      id="schedule"
      className="bg-cream px-[var(--spacing-gutter)] pb-[var(--spacing-section)] pt-2"
    >
      <div className="mx-auto max-w-lg">
        <SectionLabel index="06" title="The schedule" />

        <RevealText
          as="h2"
          className="mt-5 text-[clamp(2.1rem,9.5vw,3.1rem)] font-extrabold uppercase leading-[0.92] tracking-[-0.02em] text-ink"
          lines={["Make time", "for yourself."]}
          stagger={0.1}
        />

        <div className="mt-8 space-y-0 border-t border-line">
          <div className="flex items-start justify-between gap-4 border-b border-line py-5">
            <div>
              <p className="text-sm font-bold text-ink">Regular training</p>
              <p className="mt-1 text-sm text-muted">Thursdays</p>
            </div>
            <p className="shrink-0 text-sm font-bold text-ink">6:20 PM</p>
          </div>

          <div className="flex items-start justify-between gap-4 border-b border-line py-5">
            <div>
              <p className="text-sm font-bold text-ink">Ramadan training</p>
              <p className="mt-1 text-sm text-muted">Proposed pre-suhoor sessions</p>
            </div>
            <p className="shrink-0 text-sm font-bold text-orange">4:00 AM</p>
          </div>
        </div>

        <ScheduleDrawer>
          <ul className="space-y-3 text-sm leading-relaxed text-muted">
            <li>
              <span className="font-semibold text-ink">Weeks 1–4 · Foundations.</span>{" "}
              Stance, guard, jab, movement patterns.
            </li>
            <li>
              <span className="font-semibold text-ink">Weeks 5–8 · Build.</span>{" "}
              Combinations, pad work, conditioning ladders.
            </li>
            <li>
              <span className="font-semibold text-ink">Weeks 9–12 · Sharpen.</span>{" "}
              Timing, defense, personal goals review.
            </li>
            <li>
              <span className="font-semibold text-ink">Ramadan window.</span>{" "}
              Adapted load and proposed pre-suhoor timing — confirm with Coach
              Khalifah.
            </li>
          </ul>
        </ScheduleDrawer>
      </div>
    </section>
  );
}
