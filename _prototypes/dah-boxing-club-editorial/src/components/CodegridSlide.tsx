import { useRef, type ElementType, type ReactNode } from "react";
import { useCodegridSlide } from "../lib/useCodegridSlide";

type Props = {
  as?: ElementType;
  className?: string;
  children: ReactNode;
  split?: "lines" | "words";
  start?: string;
  end?: string;
  duration?: number;
  stagger?: number;
  delay?: number;
  scrub?: boolean | number;
};

/**
 * Boutique Codegrid text unit — SplitText masked slide.
 * Use scrub on stacked display rows for scroll-driven line-by-line reveals.
 */
export function CodegridSlide({
  as: Tag = "h2",
  className = "",
  children,
  split = "lines",
  start = "top 70%",
  end = "top 45%",
  duration = 0.75,
  stagger = 0.1,
  delay = 0,
  scrub = false,
}: Props) {
  const ref = useRef<HTMLElement | null>(null);
  useCodegridSlide(ref, { split, start, end, duration, stagger, delay, scrub });

  return (
    <Tag ref={ref as never} className={className}>
      {children}
    </Tag>
  );
}
