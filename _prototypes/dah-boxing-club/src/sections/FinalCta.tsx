import { Button } from "../components/Button";
import { SectionLabel } from "../components/SectionLabel";

type Props = { mode: "wireframe" | "hifi"; multi: boolean };

export function FinalCta({ mode, multi }: Props) {
  const wire = mode === "wireframe";

  return (
    <section
      className={
        wire
          ? "mx-[var(--spacing-gutter)] mb-4"
          : "bg-orange text-ink"
      }
    >
      <div
        className={`mx-auto max-w-6xl px-[var(--spacing-gutter)] py-[var(--spacing-section)] ${wire ? "wf-box p-6" : ""}`}
      >
        <SectionLabel number="11" title="Final invitation" mode={mode} />
        <h2 className="max-w-3xl font-display text-[clamp(3rem,10vw,6.5rem)]">
          Come here. Get stronger. Together.
        </h2>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button
            href="#programs"
            variant={wire ? "wire" : "secondary"}
          >
            {multi ? "View current programs" : "Book your free trial"}
          </Button>
          {!multi ? (
            <Button href="#programs" variant={wire ? "wire" : "ghost"}>
              Review program details
            </Button>
          ) : null}
        </div>
      </div>
    </section>
  );
}
