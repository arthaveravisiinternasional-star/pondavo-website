import { cn } from "@/lib/utils";

type SegmentedControlProps = {
  options: string[];
  value: string;
  onChange: (value: string) => void;
  label: string;
  className?: string;
  itemClassName?: string;
};

/** Pill toggle (e.g. iOS / Android). Fully controlled. */
export function SegmentedControl({
  options,
  value,
  onChange,
  label,
  className,
  itemClassName,
}: SegmentedControlProps) {
  return (
    <div role="radiogroup" aria-label={label} className={cn("flex gap-1 rounded-pill p-1", className)}>
      {options.map((option) => {
        const active = option === value;
        return (
          <button
            key={option}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(option)}
            className={cn(
              "flex items-center justify-center rounded-pill text-base leading-6 font-medium transition-colors",
              active ? "bg-surface text-ink" : "text-muted",
              itemClassName,
            )}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}
