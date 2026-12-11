import { useEffect, useRef } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { home } from "../../data/home";
import { navigate } from "../../lib/usePathname";

gsap.registerPlugin(SplitText);

/**
 * HOME-01 — fitness-brand hero (IVY PARK / Coach mock):
 * overlapping YOU'RE + HERE., then "That's a start.", then support.
 * Approved copy only. Scroll → #home-intro.
 */
export function HomeHero() {
  const rootRef = useRef<HTMLElement | null>(null);
  const tiltRef = useRef<HTMLDivElement | null>(null);
  const youreRef = useRef<HTMLSpanElement | null>(null);
  const hereRef = useRef<HTMLSpanElement | null>(null);
  const startRef = useRef<HTMLSpanElement | null>(null);
  const supportRef = useRef<HTMLParagraphElement | null>(null);
  const metaRef = useRef<HTMLAnchorElement | null>(null);

  useEffect(() => {
    const youre = youreRef.current;
    const here = hereRef.current;
    const start = startRef.current;
    const support = supportRef.current;
    const meta = metaRef.current;
    if (!youre || !here || !start || !support || !meta) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      gsap.set([youre, here, start, support, meta], { autoAlpha: 1 });
      return;
    }

    const splits: InstanceType<typeof SplitText>[] = [];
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
    const makeLines = (el: HTMLElement) => {
      const instance = SplitText.create(el, {
        type: "lines",
        mask: "lines",
        autoSplit: true,
        linesClass: "line",
      });
      splits.push(instance);
      return instance.lines;
    };

    const wYoure = makeWords(youre);
    const wHere = makeWords(here);
    const wStart = makeWords(start);
    const sLines = makeLines(support);

    gsap.set([wYoure, wHere, wStart, sLines], { yPercent: 100 });
    gsap.set(meta, { autoAlpha: 0, y: 12 });
    gsap.set([youre, here, start, support], { autoAlpha: 1 });

    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    // Beat 1 — YOU'RE alone
    tl.to(wYoure, { yPercent: 0, duration: 0.75, stagger: 0.08, delay: 0.3 });
    tl.to({}, { duration: 0.55 });
    // Beat 2 — HERE. stacks under / overlaps
    tl.to(wHere, { yPercent: 0, duration: 0.75, stagger: 0.08 });
    tl.to({}, { duration: 0.45 });
    // Beat 3 — That's a start.
    tl.to(wStart, { yPercent: 0, duration: 0.7, stagger: 0.06 });
    // Beat 4 — support + scroll
    tl.to(sLines, { yPercent: 0, duration: 0.7, stagger: 0.06 }, "-=0.05");
    tl.to(meta, { autoAlpha: 1, y: 0, duration: 0.45 }, "-=0.3");

    return () => {
      tl.kill();
      splits.forEach((s) => s.revert());
    };
  }, []);

  useEffect(() => {
    const container = rootRef.current;
    const target = tiltRef.current;
    if (!container || !target) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (reduce || !fine) return;

    const onMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      gsap.to(target, {
        rotateY: x * 4,
        rotateX: -y * 3,
        duration: 0.6,
        ease: "power2.out",
        transformOrigin: "center center",
      });
    };
    const onLeave = () => {
      gsap.to(target, { rotateX: 0, rotateY: 0, duration: 0.8, ease: "power3.out" });
    };

    container.addEventListener("mousemove", onMove);
    container.addEventListener("mouseleave", onLeave);
    return () => {
      container.removeEventListener("mousemove", onMove);
      container.removeEventListener("mouseleave", onLeave);
      gsap.set(target, { clearProps: "transform" });
    };
  }, []);

  // Visual split of approved line "You're here." — same words, stacked.
  const [youreWord, hereWord] = (() => {
    const raw = home.hero.lines[0].trim();
    const parts = raw.split(/\s+/);
    if (parts.length >= 2) {
      return [parts[0], parts.slice(1).join(" ")];
    }
    return [raw, ""];
  })();

  return (
    <section id={home.hero.id} ref={rootRef} className="home-hero" aria-label="Coach Khalifah">
      <div ref={tiltRef} className="home-hero__tilt">
        <h1 className="home-hero__display">
          <span className="home-hero__stack" aria-label={home.hero.lines[0]}>
            <span ref={youreRef} className="home-hero__word home-hero__word--light">
              {youreWord}
            </span>
            <span
              ref={hereRef}
              className="home-hero__word home-hero__word--ink"
              aria-hidden={hereWord ? undefined : true}
            >
              {hereWord}
            </span>
          </span>
          <span ref={startRef} className="home-hero__sub">
            {home.hero.lines[1]}
          </span>
        </h1>

        <div className="home-hero__rule" aria-hidden />

        <p ref={supportRef} className="home-hero__support">
          {home.hero.support}
        </p>
      </div>

      <a
        ref={metaRef}
        href={home.hero.scrollTarget}
        className="home-hero__meta"
        aria-label="Scroll to the coach"
        onClick={(e) => {
          e.preventDefault();
          navigate(home.hero.scrollTarget);
        }}
      >
        <span aria-hidden>↓</span>
      </a>
    </section>
  );
}
