import { useEffect, useRef } from "react";
import gsap from "gsap";

/**
 * Flyer hero with Codegrid-style big text reveal:
 * "You've made it" → "DAH Boxing Club"
 * No aberration. Mobile-first full-bleed flyer.
 */
export function Hero() {
  const rootRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const lines = root.querySelectorAll<HTMLElement>(".hero-line");
    const image = root.querySelector<HTMLElement>(".hero-image");
    const veil = root.querySelector<HTMLElement>(".hero-veil");

    if (reduceMotion) {
      gsap.set(lines, { yPercent: 0 });
      gsap.set([image, veil], { opacity: 1 });
      return;
    }

    gsap.set(lines, { yPercent: 115 });
    gsap.set(image, { scale: 1.04, opacity: 0.9 });
    gsap.set(veil, { opacity: 0 });

    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.to(image, { scale: 1, opacity: 1, duration: 1.35 }, 0)
      .to(veil, { opacity: 1, duration: 0.75 }, 0.15)
      .to(
        lines,
        {
          yPercent: 0,
          duration: 1.05,
          stagger: 0.16,
        },
        0.3,
      );

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <section
      id="top"
      ref={rootRef}
      className="relative min-h-[100svh] overflow-hidden bg-[#1a1512]"
      aria-label="You've made it — DAH Boxing Club"
    >
      <img
        src="/flyer-hero.jpg"
        alt="Community boxing flyer — DAH Boxing Club in the DMV"
        className="hero-image absolute inset-0 h-full w-full object-cover object-[58%_18%] sm:object-[center_12%]"
      />
      <div className="hero-veil absolute inset-0 bg-gradient-to-t from-ink via-ink/65 to-ink/30" />

      <div className="relative z-10 flex min-h-[100svh] flex-col justify-end px-[var(--spacing-gutter)] pb-14 pt-24">
        <p className="mb-4 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-cream/75">
          Community fitness · Falls Church
        </p>

        <h1 className="text-[clamp(2.35rem,10.5vw,3.75rem)] font-extrabold uppercase leading-[0.94] tracking-[-0.03em] text-cream">
          <span className="reveal-mask block">
            <span className="hero-line reveal-line block whitespace-nowrap">
              You&apos;ve made it
            </span>
          </span>
          <span className="reveal-mask mt-2 block">
            <span className="hero-line reveal-line block text-orange">
              DAH Boxing Club
            </span>
          </span>
        </h1>

        <p className="mt-5 max-w-[28ch] text-sm leading-relaxed text-cream/80">
          A place to learn. A place to grow. A community to grow with.
        </p>

        <div className="mt-9 flex items-center justify-between border-t border-cream/20 pt-4 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-cream/70">
          <span>Falls Church, VA</span>
          <span>Winter / 2027</span>
        </div>
      </div>
    </section>
  );
}
