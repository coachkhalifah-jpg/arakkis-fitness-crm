type Props = {
  number: string;
  title: string;
  mode: "wireframe" | "hifi";
  tone?: "default" | "on-dark" | "on-accent";
};

export function SectionLabel({ number, title, mode, tone = "default" }: Props) {
  if (mode === "wireframe") {
    return (
      <div className="wf-label mb-4 flex items-center gap-3">
        <span className="tabular-nums">{number}</span>
        <span aria-hidden>—</span>
        <span>{title}</span>
      </div>
    );
  }

  const styles = {
    default: {
      wrap: "text-muted",
      index: "text-orange",
      rule: "bg-line",
    },
    "on-dark": {
      wrap: "text-bone/55",
      index: "text-orange",
      rule: "bg-line-light",
    },
    "on-accent": {
      wrap: "text-ink/70",
      index: "text-ink",
      rule: "bg-ink/20",
    },
  }[tone];

  return (
    <div
      className={`mb-6 flex items-center gap-3 text-xs font-medium tracking-[0.18em] uppercase ${styles.wrap}`}
    >
      <span className={`tabular-nums ${styles.index}`}>{number}</span>
      <span className={`h-px flex-1 ${styles.rule}`} aria-hidden />
      <span>{title}</span>
    </div>
  );
}
