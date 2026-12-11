"use client";
import Copy from "@/components/Copy/Copy";
import MittInteract from "@/components/MittInteract/MittInteract";
import { home } from "@/data/home";

/** Section 02 / The approach — preserved mitt interaction layout. */
export default function Approach() {
  return (
    <section
      id={home.belief.id}
      className="home-panel home-panel--night"
      aria-label="The approach"
    >
      <div className="container home-belief">
        <div className="home-stack home-stack--belief">
          <Copy type="flicker">
            <p className="home-stack__kicker">{home.belief.sectionLabel}</p>
          </Copy>
          <Copy>
            <h2 className="home-stack__display home-stack__display--belief">
              {home.belief.headline}
            </h2>
          </Copy>
          <Copy>
            <p className="dense-copy dense-copy--mist">{home.belief.body}</p>
          </Copy>
          <Copy>
            <p className="home-stack__emphasis">{home.belief.emphasis}</p>
          </Copy>
          <Copy>
            <p className="dense-copy dense-copy--mist">{home.belief.closing}</p>
          </Copy>
        </div>

        <MittInteract />
      </div>
    </section>
  );
}
