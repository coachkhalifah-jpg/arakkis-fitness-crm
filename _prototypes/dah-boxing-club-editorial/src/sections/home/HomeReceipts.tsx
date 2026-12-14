import { useEffect, useRef } from "react";
import { home } from "../../data/home";

/**
 * Near-footer receipt testimonials — thermal slip refinement.
 * HTML text stays selectable; edges/barcode are lightweight SVG.
 */
export function HomeReceipts() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const slipRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const slip = slipRef.current;
    if (!section || !slip) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      slip.classList.add("is-settled");
      return;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        slip.classList.add("is-printing");
        window.setTimeout(() => {
          slip.classList.add("is-settled");
          slip.classList.remove("is-printing");
        }, 780);
        io.disconnect();
      },
      { threshold: 0.28 },
    );

    io.observe(section);
    return () => io.disconnect();
  }, []);

  return (
    <section
      id={home.receipts.id}
      ref={sectionRef}
      className="home-receipts"
      aria-label="Testimonials"
    >
      <article ref={slipRef} className="home-receipts__slip">
        <div className="home-receipts__shell">
          <img
            className="home-receipts__edge home-receipts__edge--top"
            src="/receipt-edge-top.svg"
            alt=""
            aria-hidden
            draggable={false}
          />

          <div className="home-receipts__ink">
            <h2 className="home-receipts__brand">{home.receipts.brand}</h2>

            <p className="home-receipts__meta home-receipts__meta--proposed">
              {home.receipts.proposedMeta.map((line) => (
                <span key={line}>
                  {line}
                  <br />
                </span>
              ))}
            </p>

            <p className="home-receipts__heading">{home.receipts.heading}</p>
            <div className="home-receipts__rule" role="presentation" />

            <ul className="home-receipts__list">
              {home.receipts.reviews.map((review, index) => (
                <li key={review.ref} className="home-receipts__item">
                  <p className="home-receipts__ref">{review.ref}</p>
                  <p className="home-receipts__quote">“{review.quote}”</p>
                  {"name" in review && review.name ? (
                    <p className="home-receipts__name">@{review.name}</p>
                  ) : null}
                  {index < home.receipts.reviews.length - 1 ? (
                    <div className="home-receipts__rule" role="presentation" />
                  ) : null}
                </li>
              ))}
            </ul>

            <div className="home-receipts__rule" role="presentation" />
            <p className="home-receipts__total">{home.receipts.total}</p>

            <img
              className="home-receipts__barcode"
              src="/receipt-barcode.svg"
              alt=""
              aria-hidden
              draggable={false}
            />
            <p className="home-receipts__barcode-caption home-receipts__meta--proposed">
              {home.receipts.proposedBarcodeCaption}
            </p>
          </div>

          <img
            className="home-receipts__edge home-receipts__edge--bottom"
            src="/receipt-edge-top.svg"
            alt=""
            aria-hidden
            draggable={false}
          />
        </div>
      </article>
    </section>
  );
}
