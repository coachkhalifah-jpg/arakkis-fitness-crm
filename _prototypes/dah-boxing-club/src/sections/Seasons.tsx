import { SectionLabel } from "../components/SectionLabel";

type Props = { mode: "wireframe" | "hifi" };

export function Seasons({ mode }: Props) {
  return (
    <section
      className={`px-[var(--spacing-gutter)] py-[var(--spacing-section)] ${mode === "hifi" ? "border-y border-line" : ""}`}
    >
      <div className={`mx-auto max-w-6xl ${mode === "wireframe" ? "wf-box p-6" : ""}`}>
        <SectionLabel number="08" title="Our seasons" mode={mode} />
        <h2 className="max-w-4xl font-display text-[clamp(2.5rem,7vw,4.75rem)]">
          Different seasons. Different challenges. One community.
        </h2>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink/75 sm:text-lg">
          Each season, we offer structured training programs designed around the
          needs, goals and routines of our community. Schedules, focus, and
          offers refresh — the club stays.
        </p>
      </div>
    </section>
  );
}
