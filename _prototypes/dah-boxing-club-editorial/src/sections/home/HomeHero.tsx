import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { home } from "../../data/home";
import { navigate } from "../../lib/usePathname";

gsap.registerPlugin(ScrollTrigger, SplitText);

/**
 * HOME-01 — LB home-hero pattern:
 * vw-clamped display that stays in-bounds, slide-words entrance,
 * then a soft scroll split (self-relative) to reveal the second line.
 * First-page type: Helvetica World (system Helvetica fallbacks).
 */
export function HomeHero() {
  const rootRef = useRef<HTMLElement | null>(null);
  const headerRef = useRef<HTMLDivElement | null>(null);
  const lineRef = useRef<HTMLHeadingElement | null>(null);
  const leftRef = useRef<HTMLSpanElement | null>(null);
  const rightRef = useRef<HTMLSpanElement | null>(null);
  const startRef = useRef<HTMLParagraphElement | null>(null);
  const supportRef = useRef<HTMLParagraphElement | null>(null);
  const footerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    const header = headerRef.current;
    const left = leftRef.current;
    const right = rightRef.current;
    const start = startRef.current;
    const support = supportRef.current;
    const footer = footerRef.current;
    if (!root || !header || !left || !right || !start || !support || !footer) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      gsap.set([left, right, start, support, footer], { autoAlpha: 1, clearProps: "transform" });
      return;
    }

    let cancelled = false;
    const splits: InstanceType<typeof SplitText>[] = [];
    let intro: gsap.core.Timeline | undefined;
    let scrub: gsap.core.Timeline | undefined;
    let tiltRaf: number | null = null;

    const makeWords = (el: HTMLElement) => {
      const instance = SplitText.create(el, {
        type: "words",
        mask: "words",
        autoSplit: true,
        wordsClass: "word",
      });
      splits.push(instance);
      return instance.words;
    };

    const setupTilt = () => {
      const fine = window.matchMedia("(pointer: fine)").matches;
      if (!fine) return () => {};

      const state = { currentX: 0, currentY: 0, targetX: 0, targetY: 0, inside: false };
      const LERP = 0.05;
      const MAX = 12;

      const render = () => {
        state.currentX += (state.targetX - state.currentX) * LERP;
        state.currentY += (state.targetY - state.currentY) * LERP;
        gsap.set(header, {
          rotateX: state.currentY,
          rotateY: state.currentX,
          transformPerspective: 1000,
          transformOrigin: "center center",
          force3D: true,
        });
        const settled =
          Math.abs(state.currentX - state.targetX) < 0.01 &&
          Math.abs(state.currentY - state.targetY) < 0.01;
        if (settled && !state.inside) {
          tiltRaf = null;
          return;
        }
        tiltRaf = requestAnimationFrame(render);
      };

      const ensure = () => {
        if (!tiltRaf) tiltRaf = requestAnimationFrame(render);
      };

      const onMove = (event: MouseEvent) => {
        const rect = root.getBoundingClientRect();
        const nx = (event.clientX - rect.left) / rect.width - 0.5;
        const ny = (event.clientY - rect.top) / rect.height - 0.5;
        state.targetX = nx * MAX;
        state.targetY = -ny * MAX;
        state.inside = true;
        ensure();
      };
      const onLeave = () => {
        state.targetX = 0;
        state.targetY = 0;
        state.inside = false;
        ensure();
      };

      root.addEventListener("mousemove", onMove);
      root.addEventListener("mouseleave", onLeave);
      return () => {
        root.removeEventListener("mousemove", onMove);
        root.removeEventListener("mouseleave", onLeave);
        if (tiltRaf) cancelAnimationFrame(tiltRaf);
        gsap.set(header, { clearProps: "transform" });
      };
    };

    let teardownTilt = () => {};

    const boot = async () => {
      try {
        await document.fonts?.ready;
      } catch {
        /* ignore */
      }
      if (cancelled) return;

      const leftWords = makeWords(left);
      const rightWords = makeWords(right);

      gsap.set([leftWords, rightWords], { yPercent: 100 });
      gsap.set([left, right], { autoAlpha: 1, xPercent: 0, yPercent: 0, scale: 1 });
      gsap.set(start, { autoAlpha: 0, yPercent: 18 });
      gsap.set(support, { autoAlpha: 0, y: 16 });
      gsap.set(footer, { autoAlpha: 0, y: 12 });

      intro = gsap.timeline({ defaults: { ease: "power3.out" } });
      intro.to(leftWords, { yPercent: 0, duration: 0.75, stagger: 0.08, delay: 0.25 });
      intro.to(rightWords, { yPercent: 0, duration: 0.75, stagger: 0.08 }, "-=0.55");
      intro.to(footer, { autoAlpha: 1, y: 0, duration: 0.45 }, "-=0.25");

      // Soft split: travel by self size (not viewport multiples) so edges stay intentional
      scrub = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: () => `+=${Math.round(window.innerHeight * 0.9)}`,
          pin: true,
          scrub: 0.55,
          invalidateOnRefresh: true,
        },
      });

      scrub.to(
        left,
        {
          xPercent: -115,
          yPercent: -18,
          scale: 1.35,
          autoAlpha: 0.15,
          ease: "none",
        },
        0.08,
      );
      scrub.to(
        right,
        {
          xPercent: 115,
          yPercent: -18,
          scale: 1.35,
          autoAlpha: 0.15,
          ease: "none",
        },
        0.08,
      );
      scrub.to(start, { autoAlpha: 1, yPercent: 0, ease: "none" }, 0.22);
      scrub.to(support, { autoAlpha: 1, y: 0, ease: "none" }, 0.4);

      teardownTilt = setupTilt();
      requestAnimationFrame(() => ScrollTrigger.refresh());
    };

    void boot();

    const onRefresh = () => ScrollTrigger.refresh();
    window.addEventListener("resize", onRefresh);

    return () => {
      cancelled = true;
      intro?.kill();
      scrub?.scrollTrigger?.kill();
      scrub?.kill();
      teardownTilt();
      window.removeEventListener("resize", onRefresh);
      splits.forEach((s) => s.revert());
    };
  }, []);

  const [leftWord, rightWord] = (() => {
    const raw = home.hero.lines[0].trim();
    const parts = raw.split(/\s+/);
    if (parts.length >= 2) return [parts[0], parts.slice(1).join(" ")];
    return [raw, ""];
  })();

  const supportLines = (() => {
    const text = home.hero.support.trim();
    const pivot = text.indexOf("here,");
    if (pivot > -1) {
      return [
        text.slice(0, pivot + "here,".length).trim(),
        text.slice(pivot + "here,".length).trim(),
      ];
    }
    const mid = text.lastIndexOf(" ", Math.floor(text.length / 2));
    if (mid > 0) return [text.slice(0, mid), text.slice(mid + 1)];
    return [text];
  })();

  return (
    <section id={home.hero.id} ref={rootRef} className="home-hero" aria-label="Coach Khalifah">
      <div ref={headerRef} className="home-hero__header">
        <h1 ref={lineRef} className="home-hero__display">
          <span className="home-hero__split" aria-label={home.hero.lines[0]}>
            <span ref={leftRef} className="home-hero__half home-hero__half--left">
              {leftWord}
            </span>
            <span ref={rightRef} className="home-hero__half home-hero__half--right">
              {rightWord}
            </span>
          </span>
          <span ref={startRef} className="home-hero__reveal">
            {home.hero.lines[1]}
          </span>
        </h1>

        <p ref={supportRef} className="home-hero__support">
          {supportLines.map((line) => (
            <span key={line} className="home-hero__support-line">
              {line}
            </span>
          ))}
        </p>
      </div>

      <div ref={footerRef} className="home-hero__footer">
        <div className="home-hero__footer-col">
          <p>{home.hero.eyebrow}</p>
          <p>Scroll to begin</p>
        </div>
        <div className="home-hero__footer-col">
          <a
            href={home.hero.scrollTarget}
            aria-label="Scroll to the coach"
            onClick={(e) => {
              e.preventDefault();
              navigate(home.hero.scrollTarget);
            }}
          >
            ↓
          </a>
        </div>
      </div>
    </section>
  );
}
