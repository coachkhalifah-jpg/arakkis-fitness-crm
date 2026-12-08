type Variant = "single" | "multi";

type Props = {
  variant: Variant;
  onVariant: (v: Variant) => void;
};

/** Local design QA only — not part of the club page chrome. */
export function PrototypeChrome({ variant, onVariant }: Props) {
  return (
    <div className="pointer-events-none fixed bottom-3 left-3 z-[80] max-w-[calc(100vw-1.5rem)]">
      <div className="pointer-events-auto border border-ink/15 bg-cream/95 px-3 py-2 shadow-sm backdrop-blur-sm">
        <p className="text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-muted">
          Prototype · programs
        </p>
        <div className="mt-1.5 flex gap-1">
          <button
            type="button"
            className={`px-2.5 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.1em] ${
              variant === "single"
                ? "bg-orange text-ink"
                : "bg-transparent text-ink/55"
            }`}
            onClick={() => onVariant("single")}
          >
            1 program
          </button>
          <button
            type="button"
            className={`px-2.5 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.1em] ${
              variant === "multi"
                ? "bg-orange text-ink"
                : "bg-transparent text-ink/55"
            }`}
            onClick={() => onVariant("multi")}
          >
            Multi
          </button>
        </div>
      </div>
    </div>
  );
}
