import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { home } from "../../data/home";

gsap.registerPlugin(ScrollTrigger);

/**
 * Near-footer receipt testimonials — same concept as the restaurant
 * receipt treatment, adapted for Coach Khalifah.
 */
export function HomeReceipts() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const slipRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const slip = slipRef.current;
    if (!section || !slip) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const tween = gsap.fromTo(
      slip,
      { y: 48, rotate: -1.4, opacity: 0.35 },
      {
        y: 0,
        rotate: 0.6,
        opacity: 1,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top 85%",
          end: "top 35%",
          scrub: true,
        },
      },
    );

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <section
      id={home.receipts.id}
      ref={sectionRef}
      className="home-receipts"
      aria-label="Testimonials"
    >
      <article ref={slipRef} className="home-receipts__slip">
        <h2 className="home-receipts__brand">{home.receipts.brand}</h2>
        <p className="home-receipts__heading">{home.receipts.heading}</p>
        <div className="home-receipts__rule" aria-hidden>
          - - - - - - - - - - - - - - - - - - - -
        </div>

        <ul className="home-receipts__list">
          {home.receipts.reviews.map((review, index) => (
            <li key={review.name} className="home-receipts__item">
              <p className="home-receipts__quote">“{review.quote}”</p>
              <p className="home-receipts__name">@{review.name}</p>
              {index < home.receipts.reviews.length - 1 ? (
                <div className="home-receipts__rule" aria-hidden>
                  - - - - - - - - - - - - - - - - - - - -
                </div>
              ) : null}
            </li>
          ))}
        </ul>

        <div className="home-receipts__rule" aria-hidden>
          - - - - - - - - - - - - - - - - - - - -
        </div>
        <p className="home-receipts__total">{home.receipts.total}</p>
      </article>
    </section>
  );
}
