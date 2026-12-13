import { useState } from "react";
import { home } from "../data/home";
import "./introDesktopLab.css";

type Variant = "live" | "cluster" | "lockup";

const VARIANTS: { id: Variant; label: string; note: string }[] = [
  {
    id: "live",
    label: "Live",
    note: "Current production — elements spread across rows; second paragraph lands under the portrait.",
  },
  {
    id: "cluster",
    label: "A · Tight cluster",
    note: "Proximity fix: one compact group — name, both paragraphs, and portrait locked together. Less empty field.",
  },
  {
    id: "lockup",
    label: "B · Type lockup",
    note: "Even denser: copy hugs the portrait edge; paragraphs share one short column beside the image.",
  },
];

/**
 * Local-only lab for desktop intro spacing.
 * Route: /__lab/intro-desktop — not linked from production nav.
 */
export function IntroDesktopLab() {
  const [variant, setVariant] = useState<Variant>("cluster");
  const [first, second] = home.intro.paragraphs;

  return (
    <div className={`intro-lab intro-lab--${variant}`}>
      <header className="intro-lab__chrome">
        <div className="intro-lab__chrome-inner">
          <p className="intro-lab__eyebrow">Local desktop lab · The coach</p>
          <div className="intro-lab__tabs" role="tablist" aria-label="Layout variants">
            {VARIANTS.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={variant === item.id}
                className={`intro-lab__tab${variant === item.id ? " is-active" : ""}`}
                onClick={() => setVariant(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
          <p className="intro-lab__note">{VARIANTS.find((v) => v.id === variant)?.note}</p>
          <p className="intro-lab__hint">
            Desktop lab (≥900px). Empty space between related elements breaks proximity — these
            options pull type and portrait into one reading unit.
          </p>
        </div>
      </header>

      <main className="intro-lab__stage">
        {variant === "live" ? (
          <LiveIntro first={first} second={second} />
        ) : variant === "cluster" ? (
          <ClusterIntro first={first} second={second} />
        ) : (
          <LockupIntro first={first} second={second} />
        )}
      </main>
    </div>
  );
}

type CopyProps = {
  first: string;
  second?: string;
};

function LiveIntro({ first, second }: CopyProps) {
  return (
    <section
      className="home-panel home-panel--bone home-about home-about--landing"
      aria-label="The coach"
    >
      <div className="home-about__type-block">
        <p className="home-stack__kicker">{home.intro.sectionLabel}</p>
        <div className="home-about__row">
          <div className="home-about__col">
            <h2 className="home-about__display">{home.intro.nameLine}</h2>
          </div>
        </div>
      </div>

      <div className="home-about__row home-about__row--split">
        <div className="home-about__col home-about__col--copy">
          <p className="home-about__copy">{first}</p>
        </div>
        <Portrait />
      </div>

      {second ? (
        <div className="home-about__row home-about__row--split home-about__row--reverse">
          <div className="home-about__col home-about__col--copy">
            <p className="home-about__copy">{second}</p>
          </div>
          <div className="home-about__col" aria-hidden>
            <p className="home-about__ghost">Coach</p>
          </div>
        </div>
      ) : null}
    </section>
  );
}

/** One compact composition: heading + body + portrait as a single cluster. */
function ClusterIntro({ first, second }: CopyProps) {
  return (
    <section
      className="home-panel home-panel--bone home-about intro-lab-cluster"
      aria-label="The coach"
    >
      <div className="intro-lab-cluster__frame">
        <p className="home-stack__kicker intro-lab-cluster__kicker">{home.intro.sectionLabel}</p>
        <h2 className="home-about__display intro-lab-cluster__name">{home.intro.nameLine}</h2>

        <div className="intro-lab-cluster__body">
          <div className="intro-lab-cluster__copy">
            <p className="home-about__copy">{first}</p>
            {second ? <p className="home-about__copy">{second}</p> : null}
          </div>
          <Portrait className="intro-lab-cluster__media" />
        </div>

        <p className="home-about__ghost intro-lab-cluster__ghost" aria-hidden>
          Coach
        </p>
      </div>
    </section>
  );
}

/** Denser lockup — copy column flush to the portrait. */
function LockupIntro({ first, second }: CopyProps) {
  return (
    <section
      className="home-panel home-panel--bone home-about intro-lab-lockup"
      aria-label="The coach"
    >
      <div className="intro-lab-lockup__frame">
        <div className="intro-lab-lockup__rail">
          <p className="home-stack__kicker">{home.intro.sectionLabel}</p>
          <h2 className="home-about__display intro-lab-lockup__name">{home.intro.nameLine}</h2>
          <div className="intro-lab-lockup__copy">
            <p className="home-about__copy">{first}</p>
            {second ? <p className="home-about__copy">{second}</p> : null}
          </div>
        </div>
        <Portrait className="intro-lab-lockup__media" />
      </div>
    </section>
  );
}

function Portrait({ className = "" }: { className?: string }) {
  return (
    <figure className={`home-about__media${className ? ` ${className}` : ""}`}>
      <img
        src={home.intro.portraitSrc}
        alt={home.intro.portraitAlt}
        width={720}
        height={900}
        loading="eager"
      />
    </figure>
  );
}
