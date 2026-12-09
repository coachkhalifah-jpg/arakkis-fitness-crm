import { SectionLabel } from "../components/SectionLabel";

type Props = { mode: "wireframe" | "hifi" };

export function Purpose({ mode }: Props) {
  return (
    <section
      id="purpose"
      className={`px-[var(--spacing-gutter)] py-[var(--spacing-section)] ${mode === "wireframe" ? "" : "bg-bone-dim/40"}`}
    >
      <div className={`mx-auto max-w-6xl ${mode === "wireframe" ? "wf-box p-6" : ""}`}>
        <SectionLabel number="04" title="Our purpose" mode={mode} />
        <h2 className="max-w-4xl font-display text-[clamp(2.75rem,8vw,5.5rem)]">
          Learn to box. Move better. Grow stronger.
        </h2>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink/75 sm:text-lg">
          We work together to develop our skills, build discipline and hold each other accountable.
        </p>
      </div>
    </section>
  );
}

export function Culture({ mode }: Props) {
  return (
    <section className="mx-auto max-w-6xl px-[var(--spacing-gutter)] py-[var(--spacing-section)]">
      <div className={mode === "wireframe" ? "wf-box p-6" : "grid gap-10 lg:grid-cols-12"}>
        <div className="lg:col-span-4">
          <SectionLabel number="05" title="Our culture" mode={mode} />
        </div>
        <div className="lg:col-span-8">
          <h2 className="font-display text-5xl sm:text-6xl">Everyone starts somewhere.</h2>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink/75 sm:text-lg">
            Regardless of experience, all we ask is that you show up with respect, kindness and
            humility.
          </p>
        </div>
      </div>
    </section>
  );
}

export function Challenge({ mode }: Props) {
  const wire = mode === "wireframe";
  return (
    <section className={wire ? "mx-[var(--spacing-gutter)] my-4" : "bg-ink text-bone"}>
      <div
        className={`mx-auto max-w-6xl px-[var(--spacing-gutter)] py-[var(--spacing-section)] ${wire ? "wf-box" : ""}`}
      >
        <SectionLabel
          number="06"
          title="The challenge"
          mode={mode}
          tone={wire ? "default" : "on-dark"}
        />
        <p className={`text-sm tracking-[0.18em] uppercase ${wire ? "text-muted" : "text-orange"}`}>
          Emotional high point
        </p>
        <h2 className="mt-4 max-w-4xl font-display text-[clamp(2.75rem,9vw,6rem)]">
          It won&apos;t always be easy.
        </h2>
        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          <p
            className={`text-base leading-relaxed sm:text-lg ${wire ? "text-ink/75" : "text-bone/75"}`}
          >
            But if you keep showing up and putting in the work, you&apos;ll build more than
            strength, endurance and physical conditioning.
          </p>
          <p className={`font-display text-5xl sm:text-6xl ${wire ? "text-ink" : "text-orange"}`}>
            You&apos;ll develop something more important.
            <br />
            Resilience.
          </p>
        </div>
      </div>
    </section>
  );
}
