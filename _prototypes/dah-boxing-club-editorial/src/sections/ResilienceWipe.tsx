import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Interstitial curved wipe: RESILIENCE. pins, then next content wipes up.
 * Used once — not a full-page wipe system.
 */
export function ResilienceWipe() {
  const rootRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const word = root.querySelector<HTMLElement>(".resilience-word");
    const wipe = root.querySelector<HTMLElement>(".resilience-wipe");

    if (reduceMotion) {
      gsap.set(word, { opacity: 1, scaleY: 1 });
      gsap.set(wipe, { yPercent: 100 });
      return;
    }

    gsap.set(word, { scaleY: 0.2, opacity: 0.85, transformOrigin: "50% 50%" });
    gsap.set(wipe, { yPercent: 100 });

    const trigger = ScrollTrigger.create({
      trigger: root,
      start: "top top",
      end: () => `+=${Math.round(window.innerHeight * 1.1)}px`,
      pin: true,
      pinSpacing: true,
      scrub: true,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        const p = self.progress;
        // 0–0.35: word expands; 0.35–1: curved panel wipes up
        const wordP = Math.min(1, p / 0.35);
        const wipeP = Math.max(0, (p - 0.35) / 0.65);

        if (word) {
          gsap.set(word, {
            scaleY: 0.2 + 0.8 * wordP,
            opacity: 1 - wipeP * 0.85,
          });
        }
        if (wipe) {
          gsap.set(wipe, { yPercent: 100 - 100 * wipeP });
        }
      },
    });

    const refresh = () => requestAnimationFrame(() => ScrollTrigger.refresh());
    refresh();

    return () => {
      trigger.kill();
    };
  }, []);

  return (
    <section
      ref={rootRef}
      className="relative h-[100svh] overflow-hidden bg-ink"
      aria-label="Resilience"
    >
      <div className="absolute inset-0 z-0 flex items-center justify-center px-[var(--spacing-gutter)]">
        <p className="resilience-word text-center font-[family-name:var(--font-display)] text-[clamp(3.5rem,18vw,7.5rem)] font-normal uppercase leading-none tracking-[0.01em] text-orange will-change-transform">
          Resilience.
        </p>
      </div>

      {/* Curved wipe panel — visual beat before coach; content lives in next section */}
      <div className="resilience-wipe wipe-curve absolute inset-x-0 bottom-0 z-10 h-[115%] origin-bottom bg-cream will-change-transform" />
    </section>
  );
}
