import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { club } from "../data/club";

gsap.registerPlugin(ScrollTrigger);

/**
 * Black oversized type → scroll-reveal campaign art.
 * Pin distance ~50% of prior; explore CTA + skip control for bypass.
 */
export function Hero() {
  const rootRef = useRef<HTMLElement | null>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);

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
    const eyebrow = root.querySelector<HTMLElement>(".hero-eyebrow");
    const invite = root.querySelector<HTMLElement>(".hero-invite");
    const lines = [lineA, lineB].filter(Boolean) as HTMLElement[];

    if (reduceMotion) {
      gsap.set(lines, { yPercent: 0 });
      gsap.set([eyebrow, footer, invite], { opacity: 1, y: 0 });
      gsap.set(imgWrap, {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        rotation: 0,
      });
      gsap.set(img, { scale: 1 });
      gsap.set([headerA, headerB], { opacity: 0.12 });
      return;
    }

    gsap.set(lines, { yPercent: 115 });
    gsap.set([eyebrow, footer, invite], { opacity: 0, y: 10 });
    gsap.set(imgWrap, {
      rotation: 28,
      clipPath: "polygon(38% 22%, 62% 22%, 62% 78%, 38% 78%)",
    });
    gsap.set(img, { scale: 2.05 });

    const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
    intro
      .to(eyebrow, { opacity: 1, y: 0, duration: 0.55 }, 0.05)
      .to(lines, { yPercent: 0, duration: 1, stagger: 0.1 }, 0.12)
      .to(invite, { opacity: 1, y: 0, duration: 0.65 }, 0.4)
      .to(footer, { opacity: 0.85, y: 0, duration: 0.65 }, 0.45);

    // ~50% of previous pin (was ~2.05 / 2.6 viewports)
    const pinDistance = () =>
      `${Math.round(window.innerHeight * (window.innerWidth < 768 ? 1.05 : 1.3))}px`;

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

        if (headerA) {
          gsap.set(headerA, {
            x: -w * 1.2 * p,
            y: -h * 0.28 * p,
            scale: 1 + 3.8 * p,
            opacity: Math.max(0, 1 - p * 1.4),
          });
        }
        if (headerB) {
          gsap.set(headerB, {
            x: w * 1.2 * p,
            y: h * 0.18 * p,
            scale: 1 + 3.8 * p,
            opacity: Math.max(0, 1 - p * 1.4),
          });
        }
        if (eyebrow) {
          gsap.set(eyebrow, { opacity: Math.max(0, 0.95 * (1 - p * 1.8)) });
        }
        if (invite) {
          gsap.set(invite, {
            opacity: Math.max(0, 1 - p * 1.6),
            y: -12 * p,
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
        if (img) gsap.set(img, { scale: 2.05 - 1.05 * p });
        if (footer) {
          gsap.set(footer, { opacity: 0.85 * (1 - Math.min(1, p * 1.7)) });
        }
      },
    });
    triggerRef.current = trigger;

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
      triggerRef.current = null;
    };
  }, []);

  const skipOpening = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const programs = document.getElementById("programs");
    if (reduce) {
      programs?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    const st = triggerRef.current;
    if (st) {
      const end = st.end;
      window.scrollTo({ top: end + 8, behavior: "smooth" });
      return;
    }
    programs?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="top"
      ref={rootRef}
      className="hero-pin relative h-[100svh] overflow-hidden bg-ink"
      aria-label={club.name}
    >
      <div className="hero-art absolute inset-0 z-0 overflow-hidden bg-cream will-change-[transform,clip-path]">
        <img
          src={club.campaignArtSrc}
          alt={club.campaignArtAlt}
          className="absolute inset-0 h-full w-full object-cover object-center will-change-transform"
        />
      </div>

      <div className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-center px-[var(--spacing-gutter)] pt-10">
        <p className="hero-eyebrow mb-4 text-[0.85rem] font-medium text-cream/80">
          You&apos;ve made it.
        </p>
        <h1 className="flex w-full flex-col">
          <span className="hero-title-a block w-full overflow-hidden">
            <span className="hero-line block font-[family-name:var(--font-display)] text-[clamp(4.25rem,22vw,8rem)] font-normal uppercase leading-[0.84] tracking-[0.01em] text-cream">
              {club.shortName} Boxing
            </span>
          </span>
          <span className="hero-title-b mt-1 block w-full overflow-hidden">
            <span className="hero-line block font-[family-name:var(--font-display)] text-[clamp(4.25rem,22vw,8rem)] font-normal uppercase leading-[0.84] tracking-[0.01em] text-orange">
              Club.
            </span>
          </span>
        </h1>

        <div className="hero-invite pointer-events-auto mt-8 flex flex-wrap items-center gap-4">
          <a
            href="#programs"
            className="inline-flex h-11 items-center bg-orange px-4 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-ink"
          >
            Explore current programs
          </a>
          <button
            type="button"
            onClick={skipOpening}
            className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-cream/75 underline decoration-cream/35 underline-offset-[0.35em]"
          >
            Skip to programs
          </button>
        </div>
      </div>

      <div className="hero-meta absolute inset-x-0 bottom-0 z-20 flex items-end justify-between px-[var(--spacing-gutter)] pb-8 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-cream/80">
        <span>{club.tagline}</span>
        <span aria-hidden>↓</span>
      </div>
    </section>
  );
}
