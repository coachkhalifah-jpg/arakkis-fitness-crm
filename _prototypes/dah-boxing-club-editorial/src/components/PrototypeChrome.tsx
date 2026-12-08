import type { ProgramCount } from "../data/programs";

export type ChallengeType = "a" | "b" | "c";

type Props = {
  programCount: ProgramCount;
  onProgramCount: (n: ProgramCount) => void;
  challengeType: ChallengeType;
  onChallengeType: (t: ChallengeType) => void;
};

/** Local design QA only — not part of the club page chrome. */
export function PrototypeChrome({
  programCount,
  onProgramCount,
  challengeType,
  onChallengeType,
}: Props) {
  return (
    <div className="pointer-events-none fixed bottom-3 left-3 z-[80] max-w-[calc(100vw-1.5rem)]">
      <div
        data-prototype-chrome
        className="pointer-events-auto space-y-2 border border-ink/15 bg-cream/95 px-3 py-2 shadow-sm backdrop-blur-sm"
      >
        <div>
          <p className="text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-muted">
            Prototype · programs
          </p>
          <div className="mt-1.5 flex gap-1">
            {([1, 2, 3] as const).map((n) => (
              <button
                key={n}
                type="button"
                className={`px-2.5 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.1em] ${
                  programCount === n
                    ? "bg-orange text-ink"
                    : "bg-transparent text-ink/55"
                }`}
                onClick={() => onProgramCount(n)}
              >
                {n}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-muted">
            Challenge type
          </p>
          <div className="mt-1.5 flex gap-1">
            {(
              [
                ["a", "A"],
                ["b", "B"],
                ["c", "C"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                className={`px-2.5 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.1em] ${
                  challengeType === id
                    ? "bg-orange text-ink"
                    : "bg-transparent text-ink/55"
                }`}
                onClick={() => onChallengeType(id)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
