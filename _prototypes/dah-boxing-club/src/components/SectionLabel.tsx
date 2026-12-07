type Props = {
  number: string;
  title: string;
  mode: "wireframe" | "hifi";
};

export function SectionLabel({ number, title, mode }: Props) {
  if (mode === "wireframe") {
    return (
      <div className="wf-label mb-4 flex items-center gap-3">
        <span className="tabular-nums">{number}</span>
        <span aria-hidden>—</span>
        <span>{title}</span>
      </div>
    );
  }

  return (
    <div className="mb-6 flex items-center gap-3 text-xs font-medium tracking-[0.18em] text-muted uppercase">
      <span className="tabular-nums text-orange">{number}</span>
      <span className="h-px flex-1 bg-line" aria-hidden />
      <span>{title}</span>
    </div>
  );
}
