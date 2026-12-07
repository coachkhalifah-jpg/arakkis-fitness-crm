import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Boutique-style hero (mobile-optimized):
 * black field + huge bold type → scroll pin expands art-only flyer.
 * No aberration. Flyer has no baked-in text.
 */
export function Hero() {
  const rootRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const lineA = root.querySelector<HTMLElement>(".hero-title-a .hero-line");
    const lineB = root.querySelector<HTMLElement>(".hero-title-b .hero-line");
    const headerA = root.querySelector<HTMLElement>(".hero-title-a");
    const headerB = root.querySelector<HTMLElement>(".hero-title-b");
    const imgWrap = root.querySelector<HTMLElement>(".hero-art");
    const img = root.querySelector<HTMLElement>(".hero-art img");
    const footer = root.querySelector<HTMLElement>(".hero-meta");
    const lines = [lineA, lineB].filter(Boolean) as HTMLElement[];

    if (reduceMotion) {
      gsap.set(lines, { yPercent: 0 });
      gsap.set(imgWrap, {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        rotation: 0,
      });
      gsap.set(img, { scale: 1 });
      gsap.set([headerA, headerB], { opacity: 0.15, scale: 1 });
      gsap.set(footer, { opacity: 0.85 });
      return;
    }

    // Entrance: masked slide-up (Codegrid feel, no aberration)
    gsap.set(lines, { yPercent: 115 });
    gsap.set(footer, { opacity: 0, y: 12 });
    gsap.set(imgWrap, {
      rotation: 28,
      clipPath: "polygon(38% 22%, 62% 22%, 62% 78%, 38% 78%)",
    });
    gsap.set(img, { scale: 2.05 });

    const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
    intro
      .to(lines, { yPercent: 0, duration: 1.05, stagger: 0.14 }, 0.15)
      .to(footer, { opacity: 0.85, y: 0, duration: 0.7 }, 0.55);

    const pinDistance = () =>
      `${Math.round(window.innerHeight * (window.innerWidth < 768 ? 2.15 : 2.75))}px`;

    const trigger = ScrollTrigger.create({
      trigger: root,
      start: "top top",
      end: () => `+=${pinDistance()}`,
      pin: true,
      pinSpacing: true,
      scrub: true,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        const p = self.progress;
        const w = window.innerWidth;
        const h = window.innerHeight;

        // Titles fly apart + scale (same energy as boutique, tuned for longer mobile copy)
        if (headerA) {
          gsap.set(headerA, {
            x: -w * 1.35 * p,
            y: -h * 0.35 * p,
            scale: 1 + 4.5 * p,
            opacity: Math.max(0, 1 - p * 1.35),
          });
        }
        if (headerB) {
          gsap.set(headerB, {
            x: w * 1.35 * p,
            y: h * 0.2 * p,
            scale: 1 + 4.5 * p,
            opacity: Math.max(0, 1 - p * 1.35),
          });
        }

        const start = { tl: 38, tt: 22, tr: 62, tb: 22, br: 62, bb: 78, bl: 38, bbt: 78 };
        const end = { tl: 0, tt: 0, tr: 100, tb: 0, br: 100, bb: 100, bl: 0, bbt: 100 };
        const lerp = (a: number, b: number) => a + (b - a) * p;

        if (imgWrap) {
          gsap.set(imgWrap, {
            rotation: 28 * (1 - p),
            clipPath: `polygon(
              ${lerp(start.tl, end.tl)}% ${lerp(start.tt, end.tt)}%,
              ${lerp(start.tr, end.tr)}% ${lerp(start.tb, end.tb)}%,
              ${lerp(start.br, end.br)}% ${lerp(start.bb, end.bb)}%,
              ${lerp(start.bl, end.bl)}% ${lerp(start.bbt, end.bbt)}%
            )`,
          });
        }
        if (img) {
          gsap.set(img, { scale: 2.05 - 1.05 * p });
        }
        if (footer) {
          gsap.set(footer, { opacity: 0.85 * (1 - Math.min(1, p * 1.6)) });
        }
      },
    });

    const refresh = () => requestAnimationFrame(() => ScrollTrigger.refresh());
    refresh();
    window.addEventListener("load", refresh, { once: true });
    const art = root.querySelector<HTMLImageElement>(".hero-art img");
    if (art) {
      if (art.complete) refresh();
      else {
        art.addEventListener("load", refresh, { once: true });
        art.addEventListener("error", refresh, { once: true });
      }
    }
    document.fonts?.ready?.then(refresh).catch(() => {});

    return () => {
      intro.kill();
      trigger.kill();
    };
  }, []);

  return (
    <section
      id="top"
      ref={rootRef}
      className="hero-pin relative h-[100svh] overflow-hidden bg-ink"
      aria-label="You've made it — DAH Boxing Club"
    >
      <div className="hero-art absolute inset-0 z-0 overflow-hidden bg-cream will-change-[transform,clip-path]">
        <img
          src="/flyer-art.jpg"
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-center will-change-transform"
        />
      </div>

      <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-[var(--spacing-gutter)]">
        <h1 className="flex w-full max-w-[22rem] flex-col items-center gap-1 text-center sm:max-w-none">
          <span className="hero-title-a reveal-mask block w-full overflow-hidden">
            <span className="hero-line block whitespace-nowrap text-[clamp(2.15rem,11.5vw,6.5rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.04em] text-cream">
              You&apos;ve made it
            </span>
          </span>
          <span className="hero-title-b reveal-mask mt-1 block w-full overflow-hidden">
            <span className="hero-line block whitespace-nowrap text-[clamp(1.9rem,10vw,5.75rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.04em] text-orange">
              DAH Boxing Club
            </span>
          </span>
        </h1>
      </div>

      <div className="hero-meta absolute inset-x-0 bottom-0 z-20 flex items-end justify-between px-[var(--spacing-gutter)] pb-8 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-cream/80">
        <span>Falls Church, VA</span>
        <span>Winter / 2027</span>
      </div>
    </section>
  );
}
