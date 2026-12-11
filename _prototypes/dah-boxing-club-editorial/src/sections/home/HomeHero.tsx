import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { home } from "../../data/home";
import { navigate } from "../../lib/usePathname";

gsap.registerPlugin(ScrollTrigger, SplitText);

/**
 * HOME-01 — draft v2 hero.
 * LB home slide-words + studio-hero split-apart on scroll; LB hero-footer meta.
 */
export function HomeHero() {
  const rootRef = useRef<HTMLElement | null>(null);
  const leftRef = useRef<HTMLSpanElement | null>(null);
  const rightRef = useRef<HTMLSpanElement | null>(null);
  const startRef = useRef<HTMLParagraphElement | null>(null);
  const supportRef = useRef<HTMLParagraphElement | null>(null);
  const footerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    const left = leftRef.current;
    const right = rightRef.current;
    const start = startRef.current;
    const support = supportRef.current;
    const footer = footerRef.current;
    if (!root || !left || !right || !start || !support || !footer) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      gsap.set([left, right, start, support, footer], { autoAlpha: 1, clearProps: "transform" });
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

    const leftWords = makeWords(left);
    const rightWords = makeWords(right);

    gsap.set([leftWords, rightWords], { yPercent: 100 });
    gsap.set(start, { autoAlpha: 0, scale: 0.92 });
    gsap.set(support, { autoAlpha: 0, y: 16 });
    gsap.set(footer, { autoAlpha: 0, y: 12 });
    gsap.set([left, right], { autoAlpha: 1, x: 0, y: 0, scale: 1 });

    const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
    intro.to(leftWords, { yPercent: 0, duration: 0.75, stagger: 0.1, delay: 0.35 });
    intro.to(rightWords, { yPercent: 0, duration: 0.75, stagger: 0.1 }, "-=0.55");
    intro.to(footer, { autoAlpha: 1, y: 0, duration: 0.45 }, "-=0.2");

    const scrub = gsap.timeline({
      scrollTrigger: {
        trigger: root,
        start: "top top",
        end: () => `+=${Math.round(window.innerHeight * 1.15)}`,
        pin: true,
        scrub: 0.65,
        invalidateOnRefresh: true,
      },
    });

    scrub.to(
      left,
      {
        x: () => -window.innerWidth * 0.55,
        y: () => window.innerHeight * 0.18,
        scale: 2.4,
        ease: "none",
      },
      0.12,
    );
    scrub.to(
      right,
      {
        x: () => window.innerWidth * 0.55,
        y: () => window.innerHeight * 0.18,
        scale: 2.4,
        ease: "none",
      },
      0.12,
    );
    scrub.to(start, { autoAlpha: 1, scale: 1, ease: "none" }, 0.28);
    scrub.to(support, { autoAlpha: 1, y: 0, ease: "none" }, 0.48);

    const onRefresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", onRefresh);
    document.fonts?.ready?.then(onRefresh).catch(() => {});

    return () => {
      intro.kill();
      scrub.scrollTrigger?.kill();
      scrub.kill();
      window.removeEventListener("load", onRefresh);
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
      <div className="home-hero__stage">
        <h1 className="home-hero__display">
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
