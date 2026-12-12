import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";

type Props = {
  children: ReactNode;
  className?: string;
  /** Max tilt in degrees — keep subtle. */
  max?: number;
};

/**
 * Accent 6 — subtle cursor tilt on one display headline only.
 * Pointer-fine + motion-ok only; easy to remove with this wrapper.
 */
export function TiltDisplay({ children, className = "", max = 7 }: Props) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    if (!root || !stage) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (reduce || !fine) return;

    const state = { currentX: 0, currentY: 0, targetX: 0, targetY: 0, inside: false };
    const LERP = 0.07;
    let raf: number | null = null;

    const render = () => {
      state.currentX += (state.targetX - state.currentX) * LERP;
      state.currentY += (state.targetY - state.currentY) * LERP;
      gsap.set(stage, {
        rotateX: state.currentY,
        rotateY: state.currentX,
        transformPerspective: 900,
        transformOrigin: "center center",
        force3D: true,
      });
      const settled =
        Math.abs(state.currentX - state.targetX) < 0.02 &&
        Math.abs(state.currentY - state.targetY) < 0.02;
      if (settled && !state.inside) {
        raf = null;
        return;
      }
      raf = requestAnimationFrame(render);
    };

    const ensure = () => {
      if (!raf) raf = requestAnimationFrame(render);
    };

    const onMove = (event: MouseEvent) => {
      const rect = root.getBoundingClientRect();
      const nx = (event.clientX - rect.left) / Math.max(rect.width, 1) - 0.5;
      const ny = (event.clientY - rect.top) / Math.max(rect.height, 1) - 0.5;
      state.targetX = nx * max;
      state.targetY = -ny * max;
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
      if (raf) cancelAnimationFrame(raf);
      gsap.set(stage, { clearProps: "transform" });
    };
  }, [max]);

  return (
    <div ref={rootRef} className={`home-tilt${className ? ` ${className}` : ""}`}>
      <div ref={stageRef} className="home-tilt__stage">
        {children}
      </div>
    </div>
  );
}
