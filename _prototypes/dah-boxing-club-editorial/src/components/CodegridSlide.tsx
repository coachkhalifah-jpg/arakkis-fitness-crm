import { useRef, type ElementType, type ReactNode } from "react";
import { useCodegridSlide } from "../lib/useCodegridSlide";

type Props = {
  as?: ElementType;
  className?: string;
  children: ReactNode;
  split?: "lines" | "words";
  start?: string;
  duration?: number;
  stagger?: number;
  delay?: number;
};

/**
 * Boutique Codegrid text unit — one stacked display line (or copy block)
 * with SplitText masked slide-up on scroll.
 */
export function CodegridSlide({
  as: Tag = "h2",
  className = "",
  children,
  split = "lines",
  start = "top 70%",
  duration = 0.75,
  stagger = 0.1,
  delay = 0,
}: Props) {
  const ref = useRef<HTMLElement | null>(null);
  useCodegridSlide(ref, { split, start, duration, stagger, delay });

  return (
    <Tag ref={ref as never} className={className}>
      {children}
    </Tag>
  );
}
