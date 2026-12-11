import { useEffect, useRef } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { home } from "../../data/home";
import { navigate } from "../../lib/usePathname";

gsap.registerPlugin(SplitText);

/**
 * HOME-01 — typography hero. "You're here." holds alone, then second line, then support.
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
    tl.to(w1, { yPercent: 0, duration: 0.9, stagger: 0.07, delay: 0.2 });
    tl.to({}, { duration: 1.05 });
    tl.to(w2, { yPercent: 0, duration: 0.85, stagger: 0.06 });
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

    const onMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      gsap.to(target, {
        rotateY: x * 6,
        rotateX: -y * 4,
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
    <section
      id={home.hero.id}
      ref={rootRef}
      className="home-hero"
      aria-label="Coach Khalifah"
    >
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
