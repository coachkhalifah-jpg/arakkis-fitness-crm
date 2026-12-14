import { CodegridSlide } from "../../components/CodegridSlide";
import { MittInteract } from "../../components/MittInteract";
import { ProofClip } from "../../components/ProofClip";
import { home } from "../../data/home";

/**
 * HOME-03 — The approach + night proof clip + mitt.
 * Desktop trial: LB-ABOUT-STACK denser row rhythm (`home-belief--about-stack`).
 * Snapshot to undo: `saved/home-belief-pre-about-stack/`.
 */
export function HomeBelief() {
  return (
    <section id={home.belief.id} className="home-panel home-panel--night" aria-label="The approach">
      <div className="home-belief home-belief--about-stack">
        <div className="home-belief__stack">
          <p className="home-stack__kicker">{home.belief.sectionLabel}</p>

          <div className="home-belief__row">
            <div className="home-belief__col">
              <CodegridSlide
                as="h2"
                className="home-stack__display home-stack__display--belief"
                start="top 88%"
              >
                {home.belief.headline}
              </CodegridSlide>
            </div>
          </div>

          <div className="home-belief__row">
            <div className="home-belief__col home-belief__col--copy">
              <CodegridSlide as="p" className="home-stack__copy home-belief__copy" start="top 90%">
                {home.belief.body}
              </CodegridSlide>
            </div>
          </div>

          <div className="home-belief__row">
            <div className="home-belief__col">
              <CodegridSlide as="p" className="home-stack__emphasis" start="top 90%">
                {home.belief.emphasis}
              </CodegridSlide>
            </div>
          </div>

          <div className="home-belief__row">
            <div className="home-belief__col home-belief__col--copy">
              <CodegridSlide as="p" className="home-stack__copy home-belief__copy" start="top 92%">
                {home.belief.closing}
              </CodegridSlide>
            </div>
          </div>
        </div>

        <div className="home-belief__aside">
          <ProofClip
            src={home.proof.approach.src}
            label={home.proof.approach.label}
            tone="night"
            className="home-belief__clip"
          />
          <MittInteract />
        </div>
      </div>
    </section>
  );
}
