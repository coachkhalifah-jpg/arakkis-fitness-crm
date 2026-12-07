import { useId, useState, type ReactNode } from "react";

type Item = {
  question: string;
  answer: ReactNode;
};

type Props = {
  items: Item[];
};

export function Accordion({ items }: Props) {
  const baseId = useId();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="border-t border-line">
      {items.map((item, index) => {
        const open = openIndex === index;
        const panelId = `${baseId}-panel-${index}`;
        const buttonId = `${baseId}-button-${index}`;

        return (
          <div key={item.question} className="border-b border-line">
            <button
              id={buttonId}
              type="button"
              aria-expanded={open}
              aria-controls={panelId}
              className="flex w-full items-center justify-between gap-4 py-4 text-left text-[0.95rem] font-medium text-ink"
              onClick={() => setOpenIndex(open ? null : index)}
            >
              <span>{item.question}</span>
              <span
                aria-hidden
                className={`text-lg leading-none transition-transform ${
                  open ? "rotate-45" : ""
                }`}
              >
                +
              </span>
            </button>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!open}
              className="pb-4 text-sm leading-relaxed text-muted"
            >
              {open ? item.answer : null}
            </div>
          </div>
        );
      })}
    </div>
  );
}

type ScheduleProps = {
  children: ReactNode;
  label?: string;
};

export function ScheduleDrawer({
  children,
  label = "View full seasonal schedule",
}: ScheduleProps) {
  const [open, setOpen] = useState(false);
  const id = useId();

  return (
    <div className="mt-8 border border-line bg-cream-deep/40">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left text-sm font-medium text-ink"
        onClick={() => setOpen((v) => !v)}
      >
        <span>{label}</span>
        <span
          aria-hidden
          className={`text-lg leading-none transition-transform ${
            open ? "rotate-45" : ""
          }`}
        >
          +
        </span>
      </button>
      <div id={id} hidden={!open} className="border-t border-line px-4 pb-4 pt-3">
        {open ? children : null}
      </div>
    </div>
  );
}
