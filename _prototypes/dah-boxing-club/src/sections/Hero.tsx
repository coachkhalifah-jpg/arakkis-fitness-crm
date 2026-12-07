import { club } from "../data/club";
import { Button } from "../components/Button";
import { SectionLabel } from "../components/SectionLabel";

type Props = { mode: "wireframe" | "hifi"; trialHref: string };

export function Hero({ mode, trialHref }: Props) {
  const wire = mode === "wireframe";

  return (
    <section
      id="top"
      className={
        wire
          ? "wf-box mx-[var(--spacing-gutter)] mt-4 px-4 py-10 sm:px-8"
          : "relative overflow-hidden bg-ink text-bone"
      }
    >
      {!wire ? (
        <div
          aria-hidden
          className="pointer-events-none absolute -right-16 top-10 h-64 w-64 rotate-12 border border-orange/40"
        />
      ) : null}
      {!wire ? (
        <div
          aria-hidden
          className="pointer-events-none absolute bottom-0 left-0 h-2 w-full bg-orange"
        />
      ) : null}

      <div className="relative mx-auto max-w-6xl px-[var(--spacing-gutter)] py-14 sm:py-20 lg:py-24">
        <SectionLabel
          number="01"
          title="Club introduction"
          mode={mode}
          tone={wire ? "default" : "on-dark"}
        />
        <p className="text-sm font-medium tracking-[0.2em] text-orange uppercase">
          You&apos;ve made it.
        </p>
        <h1
          className={`mt-4 max-w-4xl font-display text-[clamp(3.5rem,14vw,8.5rem)] ${wire ? "text-ink" : "text-bone"}`}
        >
          Welcome to the
          <br />
          <span className={wire ? "text-ink" : "text-orange"}>{club.name}</span>
        </h1>
        <p
          className={`mt-6 max-w-xl text-base leading-relaxed sm:text-lg ${wire ? "text-ink/70" : "text-bone/75"}`}
        >
          Structured seasonal boxing and conditioning with {club.coach} — built for beginners and
          returning athletes alike.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button href="#programs" variant={wire ? "wire" : "primary"}>
            View current programs
          </Button>
          <Button
            href={trialHref}
            variant={wire ? "wire" : "ghost"}
            className={wire ? "" : "!border-bone/30 !text-bone hover:!border-bone"}
          >
            Book your free trial
          </Button>
        </div>
      </div>
    </section>
  );
}
