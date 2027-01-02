type Props = {
  src: string;
  poster?: string;
  label: string;
  tone?: "day" | "night";
  className?: string;
};

/**
 * Editorial proof clip — muted autoplay loop.
 * Vertical source; framed to feel intentional, not social-feed.
 */
export function ProofClip({ src, poster, label, tone = "day", className = "" }: Props) {
  return (
    <figure
      className={`home-proof-clip home-proof-clip--${tone}${className ? ` ${className}` : ""}`}
      aria-label={label}
    >
      <div className="home-proof-clip__frame">
        <video
          className="home-proof-clip__video"
          src={src}
          poster={poster}
          muted
          playsInline
          autoPlay
          loop
          preload="metadata"
        />
      </div>
    </figure>
  );
}
