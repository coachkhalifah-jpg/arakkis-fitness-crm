import { RevealText } from "../components/RevealText";
import { RegisterCta } from "../components/RegisterCta";
import { primaryLaunchCta } from "../config/launch";
import { useClub } from "../lib/clubContext";
import type { ProgramOffer } from "../data/programs";

type Props = {
  programs: ProgramOffer[];
};

export function FinalCta({ programs }: Props) {
  const club = useClub();
  const cta = primaryLaunchCta(programs, club.slug);

  return (
    <section className="bg-orange px-[var(--spacing-gutter)] py-[var(--spacing-section)] text-ink">
      <div className="mx-auto max-w-lg">
        <RevealText
          as="h2"
          className="text-[clamp(3.25rem,14vw,4.6rem)] font-semibold uppercase leading-[0.9] tracking-[-0.03em]"
          lines={[...club.finalCta.lines]}
          stagger={0.12}
        />

        <RegisterCta
          cta={cta}
          className="mt-10 flex h-14 w-full items-center justify-center bg-ink text-sm font-semibold uppercase tracking-[0.12em] text-cream"
          softClassName="mt-10 flex h-14 w-full items-center justify-center bg-ink/70 text-sm font-semibold uppercase tracking-[0.12em] text-cream/85"
        />

        <p className="mt-8 text-center text-xs font-medium text-ink/75">
          Questions?{" "}
          {club.contactHref ? (
            <a href={club.contactHref} className="underline underline-offset-2">
              {club.contactCtaLabel ?? `Contact ${club.shortName}`}
            </a>
          ) : (
            <span>Contact channel pending verification</span>
          )}
        </p>
      </div>
    </section>
  );
}
