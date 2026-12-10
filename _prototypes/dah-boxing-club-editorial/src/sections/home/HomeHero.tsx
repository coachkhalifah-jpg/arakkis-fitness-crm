import { useEffect, useRef } from "react";
import gsap from "gsap";
import { CodegridSlide } from "../../components/CodegridSlide";
import { home } from "../../data/home";

/**
 * Typography-led parent hero — Lemon Bureau LB-HOME pattern:
 * oversized display + LB-SLIDE word/line reveals (no campaign photography).
 * Desktop: light cursor tilt on the header stack (LB-HOME-HERO).
 */
export function HomeHero() {
  const rootRef = useRef<HTMLElement | null>(null);
  const tiltRef = useRef<HTMLDivElement | null>(null);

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
    const MAX_ROTATION = 8;

    const render = () => {
      state.currentX += (state.targetX - state.currentX) * LERP;
      state.currentY += (state.targetY - state.currentY) * LERP;
      gsap.set(target, {
        rotateX: state.currentY,
        rotateY: state.currentX,
        transformPerspective: 1000,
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
    <section
      id="top"
      ref={rootRef}
      className="home-hero relative flex min-h-[100svh] flex-col justify-center bg-cream px-[var(--spacing-gutter)] pb-16 pt-24 text-ink"
      aria-label="Coach Khalifah"
    >
      <div ref={tiltRef} className="home-hero__tilt will-change-transform">
        <div className="flex flex-col gap-2">
          {home.hero.lines.map((line, i) => (
            <CodegridSlide
              key={line}
              as="h1"
              className="font-display text-[clamp(3.5rem,16vw,8rem)] font-normal uppercase leading-[0.88] tracking-[0.01em]"
              split="words"
              start="top 100%"
              duration={0.85}
              stagger={0.08}
              delay={0.15 + i * 0.12}
            >
              {line}
            </CodegridSlide>
          ))}
        </div>
        <CodegridSlide
          as="p"
          className="mt-8 max-w-[28ch] text-[1.05rem] leading-relaxed text-ink/75"
          start="top 100%"
          duration={0.7}
          delay={0.55}
        >
          {home.hero.support}
        </CodegridSlide>
      </div>

      <div className="home-hero__meta absolute inset-x-0 bottom-0 flex justify-between px-[var(--spacing-gutter)] pb-8 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-ink/45">
        <span>Coach Khalifah</span>
        <span aria-hidden>↓</span>
      </div>
    </section>
  );
}
