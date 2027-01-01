import { useEffect, useRef } from "react";
import { CodegridSlide } from "../../components/CodegridSlide";
import { home } from "../../data/home";

function ConversationArrow() {
  return (
    <svg
      className="home-community-copy__cta-arrow"
      viewBox="0 0 78 28"
      width="78"
      height="28"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M3 14h52"
        fill="none"
        stroke="currentColor"
        strokeWidth="5.5"
        strokeLinecap="square"
      />
      <path d="M46 3.5 74 14 46 24.5Z" fill="currentColor" />
    </svg>
  );
}

/**
 * For community organizations — human, partnership-oriented copy + CTA.
 * Night surface and display title follow the organizations Option 2 example.
 * Desktop: type lockup (headline beside body). Mobile: stacked.
 */
export function HomeCommunity() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const ribbonRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const ribbon = ribbonRef.current;
    if (!section || !ribbon) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const rect = section.getBoundingClientRect();
        const total = rect.height + window.innerHeight;
        const progress = Math.min(1, Math.max(0, (window.innerHeight - rect.top) / total));
        ribbon.style.transform = `translateX(${-progress * 280}px)`;
        ticking = false;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      id={home.community.id}
      className="home-panel home-panel--night home-community-copy home-community-copy--lockup home-community-copy--night"
      aria-label="For organizations"
    >
      <div className="home-community-copy__ribbon" aria-hidden="true">
        <span ref={ribbonRef}>
          {home.community.headline.replace(/\.$/, "")} ·{" "}
          {home.community.headline.replace(/\.$/, "")}
        </span>
      </div>

      <div className="home-community-copy__lockup">
        <div className="home-community-copy__lead">
          <p className="home-stack__kicker">{home.community.sectionLabel}</p>
          <CodegridSlide
            as="h2"
            className="home-stack__display home-community-copy__title"
            start="top 88%"
          >
            {home.community.headline}
          </CodegridSlide>
        </div>

        <div className="home-community-copy__rail">
          {home.community.paragraphs.map((paragraph) => (
            <CodegridSlide
              key={paragraph}
              as="p"
              className="home-stack__copy home-community-copy__body"
              start="top 90%"
            >
              {paragraph}
            </CodegridSlide>
          ))}
          <a href={home.community.ctaHref} className="home-community-copy__cta">
            <ConversationArrow />
            <span className="home-community-copy__cta-label">{home.community.ctaLabel}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
