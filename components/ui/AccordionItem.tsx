import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type AccordionItemProps = {
  question: string;
  open: boolean;
  onToggle: () => void;
  /** URLs of the plus / minus icons */
  plusSrc: string;
  minusSrc: string;
  panelId: string;
  className?: string;
  children?: ReactNode;
};

/** Controlled accordion row. */
export function AccordionItem({
  question,
  open,
  onToggle,
  plusSrc,
  minusSrc,
  panelId,
  className,
  children,
}: AccordionItemProps) {
  return (
    <div className={cn("rounded-accordion bg-surface-subtle px-4 py-3 lg:px-6 lg:py-4", className)}>
      <h3 className="m-0">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="flex w-full cursor-pointer items-center gap-3 text-left text-[15px] leading-5 font-medium text-ink lg:text-lg lg:leading-normal"
        >
          <span className="min-w-0 flex-1">{question}</span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={open ? minusSrc : plusSrc} alt="" className="size-5 shrink-0" />
        </button>
      </h3>
      {open && children ? (
        <div id={panelId} className="mt-1.5 pr-4 text-sm leading-5 text-muted lg:mt-2 lg:pr-12 lg:text-base lg:leading-6">
          {children}
        </div>
      ) : null}
    </div>
  );
}
