import { RevealText, SectionLabel } from "../components/RevealText";
import { useClub } from "../lib/clubContext";

/**
 * Section 06 — Our seasons.
 * Differentiates structured seasonal training from disconnected workouts.
 * Compact editorial composition; no pin scrub, no How-we-train stage list.
 * Content is data-driven for reuse across organizations / programs.
 */
export function Seasons() {
  const club = useClub();
  const { headlineLines, body, signatureLines } = club.seasons;
  const progressionMarks = 4;

  return (
    <section
      id="seasons"
      className="seasons-editorial bg-cream px-[var(--spacing-gutter)] pb-[var(--spacing-section)] pt-4"
      aria-label="Our seasons"
    >
      <div className="seasons-editorial__frame">
        <SectionLabel index="06" title="Our seasons" />

        <RevealText
          as="h2"
          className="seasons-editorial__headline"
          lines={[...headlineLines]}
          stagger={0.08}
        />

        <div className="seasons-progression" aria-hidden>
          <span className="seasons-progression__rail" />
          {Array.from({ length: progressionMarks }, (_, i) => (
            <span
              key={`mark-${i}`}
              className="seasons-progression__mark"
              style={{
                height: `${0.55 + i * 0.45}rem`,
                opacity: 0.28 + i * 0.18,
              }}
            />
          ))}
        </div>

        <div className="seasons-editorial__body">
          {body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <p className="seasons-editorial__signature">
          {signatureLines.map((line) => (
            <span key={line} className="seasons-editorial__signature-line">
              {line}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
