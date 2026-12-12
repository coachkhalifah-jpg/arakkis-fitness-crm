import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { home } from "../data/home";

/**
 * Optional mitt tap — curiosity reward only.
 * Cue uses a dashed editorial line toward the mitt (no instructional hint).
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
        <span className="home-mitt__cue-label">{home.mitt.cue}</span>
        <svg
          className="home-mitt__dash"
          viewBox="0 0 88 96"
          fill="none"
          aria-hidden
        >
          <path
            d="M18 8 C28 28, 48 52, 70 82"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeDasharray="3.5 5.5"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <button
        ref={rootRef}
        type="button"
        className="home-mitt__pad"
        aria-label="Hit the focus mitt"
        onClick={() => setHits((n) => n + 1)}
      >
        <img ref={imgRef} src={home.mitt.src} alt={home.mitt.alt} draggable={false} />
      </button>

      <span className="sr-only" aria-live="polite">
        {hits > 0 ? `Mitt hit ${hits} ${hits === 1 ? "time" : "times"}` : ""}
      </span>
    </div>
  );
}
