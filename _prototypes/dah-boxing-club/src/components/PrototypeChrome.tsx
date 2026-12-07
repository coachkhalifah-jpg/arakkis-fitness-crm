type Props = {
  mode: "wireframe" | "hifi";
  variant: "single" | "multi";
  onMode: (m: "wireframe" | "hifi") => void;
  onVariant: (v: "single" | "multi") => void;
};

export function PrototypeChrome({ mode, variant, onMode, onVariant }: Props) {
  return (
    <div
      className="sticky top-0 z-[60] border-b border-black/15 bg-bone/95 backdrop-blur-sm"
      role="region"
      aria-label="Prototype controls"
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-[var(--spacing-gutter)] py-2 text-xs sm:text-sm">
        <span className="font-medium tracking-wide text-muted uppercase">
          Prototype
        </span>
        <div className="flex overflow-hidden rounded border border-ink/20">
          <button
            type="button"
            className={`px-3 py-1.5 ${mode === "wireframe" ? "bg-ink text-bone" : "bg-transparent text-ink"}`}
            onClick={() => onMode("wireframe")}
          >
            Wireframe
          </button>
          <button
            type="button"
            className={`px-3 py-1.5 ${mode === "hifi" ? "bg-ink text-bone" : "bg-transparent text-ink"}`}
            onClick={() => onMode("hifi")}
          >
            High-fidelity
          </button>
        </div>
        <div className="flex overflow-hidden rounded border border-ink/20">
          <button
            type="button"
            className={`px-3 py-1.5 ${variant === "single" ? "bg-orange text-bone" : "bg-transparent text-ink"}`}
            onClick={() => onVariant("single")}
          >
            1 program
          </button>
          <button
            type="button"
            className={`px-3 py-1.5 ${variant === "multi" ? "bg-orange text-bone" : "bg-transparent text-ink"}`}
            onClick={() => onVariant("multi")}
          >
            Multi program
          </button>
        </div>
        <span className="ml-auto hidden text-muted sm:inline">
          UX-01 / UX-02 · /clubs/dah · not production
        </span>
      </div>
    </div>
  );
}
