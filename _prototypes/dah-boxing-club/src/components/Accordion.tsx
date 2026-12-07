import { useId, useState } from "react";

export type AccordionItem = {
  id: string;
  title: string;
  content: string;
  meta?: string;
};

type Props = {
  items: AccordionItem[];
  mode: "wireframe" | "hifi";
  allowMultiple?: boolean;
};

export function Accordion({ items, mode, allowMultiple = false }: Props) {
  const [open, setOpen] = useState<string[]>([]);
  const baseId = useId();

  function toggle(id: string) {
    setOpen((prev) => {
      const isOpen = prev.includes(id);
      if (allowMultiple) {
        return isOpen ? prev.filter((x) => x !== id) : [...prev, id];
      }
      return isOpen ? [] : [id];
    });
  }

  return (
    <div className={`divide-y ${mode === "wireframe" ? "divide-ink/30 border border-dashed border-ink/40" : "divide-line border-y border-line"}`}>
      {items.map((item, index) => {
        const isOpen = open.includes(item.id);
        const panelId = `${baseId}-panel-${item.id}`;
        const buttonId = `${baseId}-btn-${item.id}`;
        return (
          <div key={item.id} className={mode === "wireframe" ? "wf-box" : ""}>
            <h3 className="m-0">
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                className="flex w-full items-start gap-4 px-0 py-4 text-left sm:py-5"
                onClick={() => toggle(item.id)}
              >
                <span
                  className={`mt-1 w-8 shrink-0 tabular-nums text-sm ${mode === "hifi" ? "text-orange" : "text-muted"}`}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="flex-1">
                  <span className="block text-base font-semibold sm:text-lg">
                    {item.title}
                  </span>
                  {item.meta ? (
                    <span className="mt-1 block text-xs tracking-wide text-muted uppercase">
                      {item.meta}
                    </span>
                  ) : null}
                </span>
                <span aria-hidden className="mt-1 text-lg leading-none">
                  {isOpen ? "−" : "+"}
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="pb-5 pl-12 pr-8 text-sm leading-relaxed text-ink/80 sm:pl-12"
            >
              {item.content}
            </div>
          </div>
        );
      })}
    </div>
  );
}
