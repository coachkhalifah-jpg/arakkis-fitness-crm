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

  const content = lines?.map((line, i) => {
    const arabic = /[\u0600-\u06FF]/.test(line);
    return (
      <span key={i} className="reveal-mask">
        <span
          className={`reveal-line ${lineClassName}`}
          lang={arabic ? "ar" : undefined}
          dir={arabic ? "rtl" : undefined}
        >
          {line}
        </span>
      </span>
    );
  }) ?? (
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
  /** Skip masked reveal when the label must stay visible (pinned section mark). */
  animate?: boolean;
};

export function SectionLabel({
  index,
  title,
  tone = "ink",
  className = "",
  trailing,
  animate = true,
}: LabelProps) {
  const ref = useRef<HTMLParagraphElement | null>(null);
  useScrollReveal(ref, { start: "top 90%", stagger: 0, duration: 0.75 });

  const color =
    tone === "orange"
      ? "text-orange"
      : tone === "cream"
        ? "text-cream/70"
        : tone === "on-orange"
          ? "text-ink/55"
          : "text-muted";

  const labelText = (
    <>
      {index} / {title}
    </>
  );

  return (
    <div className={`flex items-baseline justify-between gap-4 ${className}`}>
      <p
        ref={animate ? ref : undefined}
        className={`font-sans text-[0.85rem] font-semibold uppercase tracking-[0.12em] sm:tracking-[0.14em] ${color}`}
      >
        {animate ? (
          <span className="reveal-mask">
            <span className="reveal-line">{labelText}</span>
          </span>
        ) : (
          labelText
        )}
      </p>
      {trailing ? (
        <p
          className={`text-[0.85rem] font-semibold uppercase tracking-[0.14em] ${
            tone === "orange" || tone === "cream" ? "text-cream/70" : "text-muted"
          }`}
        >
          {trailing}
        </p>
      ) : null}
    </div>
  );
}
