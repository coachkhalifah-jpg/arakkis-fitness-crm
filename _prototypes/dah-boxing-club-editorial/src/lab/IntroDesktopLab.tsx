import { useState } from "react";
import { home } from "../data/home";
import "./introDesktopLab.css";

type Variant = "live" | "stack-left" | "wide-band";

const VARIANTS: { id: Variant; label: string; note: string }[] = [
  {
    id: "live",
    label: "Live",
    note: "Current production: second paragraph sits under the portrait column.",
  },
  {
    id: "stack-left",
    label: "A · Stack left",
    note: "Desktop: both paragraphs stack beside the portrait. Mobile unchanged.",
  },
  {
    id: "wide-band",
    label: "B · Wide band",
    note: "Desktop: first paragraph + portrait, then a full-width second paragraph with room to breathe.",
  },
];

/**
 * Local-only lab for desktop intro spacing.
 * Route: /__lab/intro-desktop — not linked from production nav.
 */
export function IntroDesktopLab() {
  const [variant, setVariant] = useState<Variant>("stack-left");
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
            View at ≥900px for desktop differences. Narrow the window to confirm mobile still
            matches live.
          </p>
        </div>
      </header>

      <main className="intro-lab__stage">
        {variant === "live" ? (
          <LiveIntro first={first} second={second} />
        ) : variant === "stack-left" ? (
          <StackLeftIntro first={first} second={second} />
        ) : (
          <WideBandIntro first={first} second={second} />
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

/** Desktop: copy column stacks both paragraphs; portrait stands alone. */
function StackLeftIntro({ first, second }: CopyProps) {
  return (
    <section
      className="home-panel home-panel--bone home-about home-about--landing intro-lab-a"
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

      <div className="intro-lab-a__body">
        <div className="intro-lab-a__copy">
          <p className="home-about__copy">{first}</p>
          {second ? <p className="home-about__copy">{second}</p> : null}
          <p className="home-about__ghost intro-lab-a__ghost" aria-hidden>
            Coach
          </p>
        </div>
        <Portrait />
      </div>
    </section>
  );
}

/** Desktop: keep the first split, give the second paragraph a full-width band. */
function WideBandIntro({ first, second }: CopyProps) {
  return (
    <section
      className="home-panel home-panel--bone home-about home-about--landing intro-lab-b"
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

      <div className="home-about__row home-about__row--split intro-lab-b__split">
        <div className="home-about__col home-about__col--copy">
          <p className="home-about__copy">{first}</p>
        </div>
        <Portrait />
      </div>

      {second ? (
        <div className="intro-lab-b__band">
          <p className="home-about__copy intro-lab-b__copy">{second}</p>
          <p className="home-about__ghost intro-lab-b__ghost" aria-hidden>
            Coach
          </p>
        </div>
      ) : null}
    </section>
  );
}

function Portrait() {
  return (
    <figure className="home-about__media">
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
