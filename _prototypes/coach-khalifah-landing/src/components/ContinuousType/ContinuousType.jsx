import { home } from "@/data/home";

/**
 * Frozen from draft — LEARN • TRAIN • PROGRESS • GROW moving bar.
 * Static when prefers-reduced-motion.
 */
export default function ContinuousType({ className = "" }) {
  const sequence = [...home.marquee.words, ...home.marquee.words, ...home.marquee.words];
  const label = home.marquee.words.join(" · ");

  return (
    <div
      className={`home-marquee${className ? ` ${className}` : ""}`}
      role="presentation"
      aria-hidden="true"
      data-label={label}
    >
      <div className="home-marquee__track">
        {sequence.map((word, i) => (
          <span key={`${word}-${i}`} className="home-marquee__item">
            <span>{word}</span>
            <span className="home-marquee__dot" aria-hidden>
              •
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
