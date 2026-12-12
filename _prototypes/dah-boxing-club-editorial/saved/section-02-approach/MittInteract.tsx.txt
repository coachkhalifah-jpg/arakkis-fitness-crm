import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { home } from "../data/home";

/**
 * 04 / Object interaction — optional mitt tap.
 * Reward curiosity only; not a conversion control.
 */
export function MittInteract() {
  const rootRef = useRef<HTMLButtonElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [hits, setHits] = useState(0);

  useEffect(() => {
    const img = imgRef.current;
    if (!img || hits === 0) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    gsap.fromTo(
      img,
      { scale: 0.92, rotate: -4 },
      {
        scale: 1,
        rotate: 0,
        duration: 0.45,
        ease: "back.out(2.4)",
      },
    );
  }, [hits]);

  return (
    <div className="home-mitt">
      <div className="home-mitt__cue" aria-hidden>
        <span>{home.mitt.cue}</span>
        <svg className="home-mitt__arrow" viewBox="0 0 72 48" fill="none" aria-hidden>
          <path
            d="M8 8c18 4 34 14 52 28"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M48 28l12 8-10 6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <button
        ref={rootRef}
        type="button"
        className="home-mitt__pad"
        aria-label="Tap the focus mitt"
        onClick={() => setHits((n) => n + 1)}
      >
        <img ref={imgRef} src={home.mitt.src} alt={home.mitt.alt} draggable={false} />
      </button>

      <p className="home-mitt__hint">{home.mitt.hint}</p>
      <span className="sr-only" aria-live="polite">
        {hits > 0 ? `Mitt tapped ${hits} ${hits === 1 ? "time" : "times"}` : ""}
      </span>
    </div>
  );
}
