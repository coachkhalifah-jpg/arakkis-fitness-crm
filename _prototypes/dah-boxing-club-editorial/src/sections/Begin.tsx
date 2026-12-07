import { RevealText, SectionLabel } from "../components/RevealText";

export function Begin() {
  return (
    <section className="bg-orange px-[var(--spacing-gutter)] py-[var(--spacing-section)] text-ink">
      <div className="mx-auto max-w-lg">
        <SectionLabel index="03" title="Begin where you are" tone="on-orange" />

        <RevealText
          as="h2"
          className="mt-5 text-[clamp(2.2rem,10vw,3.25rem)] font-extrabold uppercase leading-[0.92] tracking-[-0.02em]"
          lines={["You don't need", "to be in shape."]}
          stagger={0.1}
        />

        <p className="mt-5 text-lg font-medium leading-snug">
          That&apos;s what we&apos;re here to work on.
        </p>

        <p className="mt-10 max-w-[38ch] text-sm leading-relaxed text-ink/80">
          Whether you&apos;re learning your first jab or refining your technique,
          the program meets you at your current level.
        </p>
      </div>
    </section>
  );
}
