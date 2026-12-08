import { useRef, type ReactNode } from "react";
import { useScrollReveal } from "../lib/useScrollReveal";

type Props = {
  as?: "h1" | "h2" | "h3" | "p" | "span" | "div";
  className?: string;
  lineClassName?: string;
  children?: ReactNode;
  lines?: string[];
  start?: string;
  stagger?: number;
};

export function RevealText({
  as: Tag = "div",
  className = "",
  lineClassName = "",
  children,
  lines,
  start,
  stagger,
}: Props) {
  const ref = useRef<HTMLElement | null>(null);
  useScrollReveal(ref, { start, stagger });

  const content =
    lines?.map((line, i) => (
      <span key={i} className="reveal-mask">
        <span className={`reveal-line ${lineClassName}`}>{line}</span>
      </span>
    )) ?? (
      <span className="reveal-mask">
        <span className={`reveal-line ${lineClassName}`}>{children}</span>
      </span>
    );

  return (
    <Tag ref={ref as never} className={className}>
      {content}
    </Tag>
  );
}

type LabelProps = {
  index: string;
  title: string;
  tone?: "ink" | "orange" | "cream" | "on-orange";
  className?: string;
  trailing?: string;
};

/**
 * Editorial section mark — more present than a micro-kicker,
 * still subordinate to the stack display type.
 */
export function SectionLabel({
  index,
  title,
  tone = "ink",
  className = "",
  trailing,
}: LabelProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  useScrollReveal(ref, { start: "top 92%", stagger: 0.06, duration: 0.8 });

  const tones = {
    ink: {
      index: "text-orange",
      title: "text-ink",
      trailing: "text-muted",
      rule: "border-ink/20",
    },
    orange: {
      index: "text-orange",
      title: "text-cream",
      trailing: "text-cream/55",
      rule: "border-cream/20",
    },
    cream: {
      index: "text-orange",
      title: "text-cream",
      trailing: "text-cream/55",
      rule: "border-cream/20",
    },
    "on-orange": {
      index: "text-ink/70",
      title: "text-ink",
      trailing: "text-ink/50",
      rule: "border-ink/20",
    },
  }[tone];

  return (
    <div ref={ref} className={`section-label ${className}`}>
      <div className="flex items-end justify-between gap-4">
        <p className="m-0 flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span
            className={`reveal-mask inline-block`}
          >
            <span
              className={`reveal-line section-label__index font-semibold uppercase tracking-[0.14em] ${tones.index}`}
            >
              {index}
            </span>
          </span>
          <span className="reveal-mask inline-block">
            <span
              className={`reveal-line section-label__title font-semibold uppercase ${tones.title}`}
            >
              {title}
            </span>
          </span>
        </p>
        {trailing ? (
          <p
            className={`reveal-mask m-0 shrink-0 text-[0.72rem] font-semibold uppercase tracking-[0.14em] ${tones.trailing}`}
          >
            <span className="reveal-line">{trailing}</span>
          </p>
        ) : null}
      </div>
      <div
        className={`section-label__rule mt-3 border-t ${tones.rule}`}
        aria-hidden="true"
      />
    </div>
  );
}
