import { useEffect, useRef } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { home } from "../../data/home";

gsap.registerPlugin(SplitText);

/**
 * LB-HOME typography hero — "You're here." holds alone, then second line, then support.
 * Desktop: light cursor tilt (LB-HOME-HERO). No DAH orange / no photography.
 */
export function HomeHero() {
  const rootRef = useRef<HTMLElement | null>(null);
  const tiltRef = useRef<HTMLDivElement | null>(null);
  const line1Ref = useRef<HTMLHeadingElement | null>(null);
  const line2Ref = useRef<HTMLHeadingElement | null>(null);
  const supportRef = useRef<HTMLParagraphElement | null>(null);
  const metaRef = useRef<HTMLDivElement | null>(null);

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
    const make = (el: HTMLElement, type: "words" | "lines") => {
      const instance = SplitText.create(el, {
        type,
        mask: type,
        autoSplit: true,
        wordsClass: "word",
        linesClass: "line",
      });
      splits.push(instance);
      return type === "words" ? instance.words : instance.lines;
    };

    const w1 = make(line1, "words");
    const w2 = make(line2, "words");
    const sLines = make(support, "lines");

    gsap.set([w1, w2, sLines], { yPercent: 110 });
    gsap.set(meta, { autoAlpha: 0, y: 12 });
    gsap.set(line2, { autoAlpha: 1 });
    gsap.set(support, { autoAlpha: 1 });

    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    // Beat 1 — "You're here." alone
    tl.to(w1, { yPercent: 0, duration: 0.9, stagger: 0.07, delay: 0.2 });
    // Hold so the first line owns the viewport
    tl.to({}, { duration: 1.05 });
    // Beat 2 — "That's a start."
    tl.to(w2, { yPercent: 0, duration: 0.85, stagger: 0.06 });
    // Beat 3 — support + footer meta
    tl.to(sLines, { yPercent: 0, duration: 0.7, stagger: 0.04 }, "-=0.15");
    tl.to(meta, { autoAlpha: 1, y: 0, duration: 0.55 }, "-=0.35");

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

    const state = {
      currentX: 0,
      currentY: 0,
      targetX: 0,
      targetY: 0,
      raf: 0 as number | null,
      isInside: false,
    };
    const LERP = 0.05;
    const MAX_ROTATION = 7;

    const render = () => {
      state.currentX += (state.targetX - state.currentX) * LERP;
      state.currentY += (state.targetY - state.currentY) * LERP;
      gsap.set(target, {
        rotateX: state.currentY,
        rotateY: state.currentX,
        transformPerspective: 1100,
        transformOrigin: "center center",
        force3D: true,
      });
      const settled =
        Math.abs(state.currentX - state.targetX) < 0.01 &&
        Math.abs(state.currentY - state.targetY) < 0.01;
      if (settled && !state.isInside) {
        state.raf = null;
        return;
      }
      state.raf = requestAnimationFrame(render);
    };

    const ensure = () => {
      if (!state.raf) state.raf = requestAnimationFrame(render);
    };

    const onMove = (event: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = (event.clientX - rect.left) / rect.width - 0.5;
      const ny = (event.clientY - rect.top) / rect.height - 0.5;
      state.targetX = nx * MAX_ROTATION;
      state.targetY = -ny * MAX_ROTATION;
      state.isInside = true;
      ensure();
    };

    const onLeave = () => {
      state.targetX = 0;
      state.targetY = 0;
      state.isInside = false;
      ensure();
    };

    container.addEventListener("mousemove", onMove);
    container.addEventListener("mouseleave", onLeave);
    return () => {
      container.removeEventListener("mousemove", onMove);
      container.removeEventListener("mouseleave", onLeave);
      if (state.raf) cancelAnimationFrame(state.raf);
      gsap.set(target, { clearProps: "transform" });
    };
  }, []);

  return (
    <section id="top" ref={rootRef} className="home-hero" aria-label="Coach Khalifah">
      <div ref={tiltRef} className="home-hero__tilt">
        <h1 className="home-hero__display">
          <span ref={line1Ref} className="home-hero__line">
            {home.hero.lines[0]}
          </span>
          <span ref={line2Ref} className="home-hero__line">
            {home.hero.lines[1]}
          </span>
        </h1>
        <p ref={supportRef} className="home-hero__support">
          {home.hero.support}
        </p>
      </div>

      <div ref={metaRef} className="home-hero__meta" aria-hidden={false}>
        <span>Coach Khalifah</span>
        <span aria-hidden>↓</span>
      </div>
    </section>
  );
}
