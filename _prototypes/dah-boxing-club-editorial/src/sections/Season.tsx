import { RevealText, SectionLabel } from "../components/RevealText";

const phases = [
  {
    title: "Preseason",
    body: "Experience two complimentary classes.",
  },
  {
    title: "Winter training",
    body: "Develop your technique and conditioning each week.",
  },
  {
    title: "Ramadan",
    body: "Continue training with an adapted schedule.",
  },
  {
    title: "Season completion",
    body: "Finish what you started.",
  },
];

export function Season() {
  return (
    <section
      id="season"
      className="bg-cream px-[var(--spacing-gutter)] py-[var(--spacing-section)]"
    >
      <div className="mx-auto max-w-lg">
        <SectionLabel index="05" title="Your season" />

        <RevealText
          as="h2"
          className="mt-5 text-[clamp(2.1rem,9.5vw,3.1rem)] font-extrabold uppercase leading-[0.92] tracking-[-0.02em] text-ink"
          lines={["12 weeks.", "One commitment."]}
          stagger={0.1}
        />

        <ul className="mt-8 border-t border-line">
          {phases.map((phase) => (
            <li key={phase.title} className="border-b border-line py-5">
              <p className="text-sm font-bold uppercase tracking-[0.06em] text-ink">
                {phase.title}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-muted">{phase.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
