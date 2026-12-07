import { useId, useState, type ReactNode } from "react";

type Item = {
  question: string;
  answer: ReactNode;
};

type Props = {
  items: Item[];
  tone?: "cream" | "ink";
};

export function Accordion({ items, tone = "cream" }: Props) {
  const baseId = useId();
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const line = tone === "ink" ? "border-line-light" : "border-line";
  const q = tone === "ink" ? "text-cream" : "text-ink";
  const a = tone === "ink" ? "text-cream/70" : "text-muted";

  return (
    <div className={`border-t ${line}`}>
      {items.map((item, index) => {
        const open = openIndex === index;
        const panelId = `${baseId}-panel-${index}`;
        const buttonId = `${baseId}-button-${index}`;

        return (
          <div key={item.question} className={`border-b ${line}`}>
            <button
              id={buttonId}
              type="button"
              aria-expanded={open}
              aria-controls={panelId}
              className={`flex w-full items-center justify-between gap-4 py-4 text-left text-[0.95rem] font-medium ${q}`}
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
              className={`pb-4 text-sm leading-relaxed ${a}`}
            >
              {open ? item.answer : null}
            </div>
          </div>
        );
      })}
    </div>
  );
}
