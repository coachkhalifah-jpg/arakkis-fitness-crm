import { SectionLabel } from "../components/SectionLabel";

type Props = { mode: "wireframe" | "hifi"; enabled?: boolean };

/** Optional section — hidden in hi-fi when empty; shown as labeled empty state in wireframe */
export function SocialProof({ mode, enabled = false }: Props) {
  if (!enabled && mode === "hifi") {
    return null;
  }

  return (
    <section className="mx-auto max-w-6xl px-[var(--spacing-gutter)] py-[var(--spacing-section)]">
      <div
        className={
          mode === "wireframe"
            ? "wf-box border-dashed p-6"
            : "border border-dashed border-ink/20 p-6"
        }
      >
        <SectionLabel number="09" title="Social proof (optional)" mode={mode} />
        <h2 className="font-display text-4xl">Stories from the floor</h2>
        <p className="mt-3 max-w-xl text-sm text-ink/70">
          Reserved for future participant testimonials, training footage, and documented progress.
          Initial launch ships without this section — no empty placeholders in production.
        </p>
      </div>
    </section>
  );
}
