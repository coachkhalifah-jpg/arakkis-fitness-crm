import { ProofClip } from "../../components/ProofClip";
import { home } from "../../data/home";

/** Daylight proof band — outdoor clips after The coach. */
export function HomeProofBand() {
  return (
    <section
      id={home.proof.daylight.id}
      className="home-proof-band home-proof-band--day"
      aria-label={home.proof.daylight.label}
    >
      <div className="home-proof-band__row">
        {home.proof.daylight.clips.map((clip) => (
          <ProofClip key={clip.src} src={clip.src} label={clip.label} tone="day" />
        ))}
      </div>
    </section>
  );
}
