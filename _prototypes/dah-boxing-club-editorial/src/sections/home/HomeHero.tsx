import { useEffect, useRef } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { home } from "../../data/home";
import { navigate } from "../../lib/usePathname";

gsap.registerPlugin(SplitText);

/**
 * HOME-01 — Lemon Bureau home-hero typography treatment (Humane + slide-words),
 * with approved Coach copy and staged second-line hold.
 * Scroll indicator → #home-intro. No sales CTA.
 */
export function HomeHero() {
  const rootRef = useRef<HTMLElement | null>(null);
  const tiltRef = useRef<HTMLDivElement | null>(null);
  const line1Ref = useRef<HTMLSpanElement | null>(null);
  const line2Ref = useRef<HTMLSpanElement | null>(null);
  const supportRef = useRef<HTMLParagraphElement | null>(null);
  const metaRef = useRef<HTMLAnchorElement | null>(null);

  useEffect(() => {
    const line1 = line1Ref.current;
    const line2 = line2Ref.current;
    const support = supportRef.current;
    const meta = metaRef.current;
    if (!line1 || !line2 || !support || !meta) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      gsap.set([line1, line2, support, meta], { autoAlpha: 1 });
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

    // LB animated-copy: yPercent 100 → 0, power3.out, duration 0.75, stagger 0.1
    const w1 = makeWords(line1);
    const w2 = makeWords(line2);
    const sLines = makeLines(support);

    gsap.set([w1, w2, sLines], { yPercent: 100 });
    gsap.set(meta, { autoAlpha: 0, y: 12 });
    gsap.set([line1, line2, support], { autoAlpha: 1 });

    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    // Beat 1 — first line alone (LB slide-words)
    tl.to(w1, { yPercent: 0, duration: 0.75, stagger: 0.1, delay: 0.35 });
    // Hold so "You're here." owns the viewport
    tl.to({}, { duration: 0.95 });
    // Beat 2 — second line
    tl.to(w2, { yPercent: 0, duration: 0.75, stagger: 0.1 });
    // Beat 3 — support + scroll cue
    tl.to(sLines, { yPercent: 0, duration: 0.75, stagger: 0.08 }, "-=0.1");
    tl.to(meta, { autoAlpha: 1, y: 0, duration: 0.5 }, "-=0.35");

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
        rotateY: x * 5,
        rotateX: -y * 3.5,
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

  return (
    <section id={home.hero.id} ref={rootRef} className="home-hero" aria-label="Coach Khalifah">
      <p className="home-hero__eyebrow">{home.hero.eyebrow}</p>

      <div ref={tiltRef} className="home-hero__tilt">
        <h1 className="home-hero__display">
          <span ref={line1Ref} className="home-hero__line">
            {home.hero.lines[0]}
          </span>
          <span ref={line2Ref} className="home-hero__line home-hero__line--secondary">
            {home.hero.lines[1]}
          </span>
        </h1>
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
