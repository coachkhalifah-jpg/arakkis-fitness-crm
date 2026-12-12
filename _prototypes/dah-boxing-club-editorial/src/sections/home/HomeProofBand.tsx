import { ProofClip } from "../../components/ProofClip";
import { home } from "../../data/home";

/** Daylight proof band — sits after The coach (bone → outdoor clip). */
export function HomeProofBand() {
  return (
    <section
      id={home.proof.daylight.id}
      className="home-proof-band home-proof-band--day"
      aria-label={home.proof.daylight.label}
    >
      <ProofClip
        src={home.proof.daylight.src}
        label={home.proof.daylight.label}
        tone="day"
      />
    </section>
  );
}
