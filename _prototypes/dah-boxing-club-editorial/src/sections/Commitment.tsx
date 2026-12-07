import { RevealText, SectionLabel } from "../components/RevealText";

export function Commitment() {
  return (
    <section
      id="book"
      className="bg-ink px-[var(--spacing-gutter)] py-[var(--spacing-section)] text-cream"
    >
      <div className="mx-auto max-w-lg">
        <SectionLabel index="07" title="The commitment" tone="orange" />

        <RevealText
          as="h2"
          className="mt-5 text-[clamp(2rem,9vw,3rem)] font-extrabold uppercase leading-[0.92] tracking-[-0.02em]"
          lines={["Try it first."]}
        />

        <RevealText
          as="p"
          className="mt-3 text-[clamp(2rem,9vw,3rem)] font-extrabold uppercase leading-[0.92] tracking-[-0.02em] text-orange"
          lines={["2 free classes."]}
          start="top 88%"
        />

        <p className="mt-5 max-w-[34ch] text-sm leading-relaxed text-cream/75">
          Experience the training before deciding whether to commit to the season.
        </p>

        <div className="mt-10 border-t border-line-light pt-8">
          <p className="text-[clamp(1.75rem,8vw,2.5rem)] font-extrabold tracking-tight">
            $69 / installment
          </p>
          <p className="mt-2 text-sm text-cream/50">
            3 installments · $207 total season price · Proposed
          </p>
          <p className="mt-4 max-w-[36ch] text-sm leading-relaxed text-cream/75">
            Limited to 10 enrolled participants to support individual coaching
            attention.
          </p>
        </div>

        <a
          href="/register/dah-boxing-club"
          className="mt-8 flex h-14 w-full items-center justify-center bg-orange text-sm font-bold uppercase tracking-[0.12em] text-ink"
        >
          Reserve your place ↗
        </a>
      </div>
    </section>
  );
}
