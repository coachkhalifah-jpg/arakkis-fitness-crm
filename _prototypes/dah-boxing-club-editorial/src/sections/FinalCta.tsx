import { RevealText } from "../components/RevealText";
import { club } from "../data/club";
import {
  primaryCtaHref,
  primaryCtaLabel,
  type ProgramOffer,
} from "../data/programs";

type Props = {
  programs: ProgramOffer[];
};

export function FinalCta({ programs }: Props) {
  return (
    <section className="bg-orange px-[var(--spacing-gutter)] py-[var(--spacing-section)] text-ink">
      <div className="mx-auto max-w-lg">
        <RevealText
          as="h2"
          className="text-[clamp(2.85rem,12.5vw,4.5rem)] font-semibold uppercase leading-[0.9] tracking-[-0.03em]"
          lines={[...club.finalCta.lines]}
          stagger={0.12}
        />

        <a
          href={primaryCtaHref(programs)}
          className="mt-10 flex h-14 w-full items-center justify-center bg-ink text-sm font-semibold uppercase tracking-[0.12em] text-cream"
        >
          {primaryCtaLabel(programs)}
        </a>

        <p className="mt-8 text-center text-xs font-medium text-ink/75">
          Questions?{" "}
          <a href={club.contactHref} className="underline underline-offset-2">
            Contact {club.shortName}
          </a>
        </p>
      </div>
    </section>
  );
}
