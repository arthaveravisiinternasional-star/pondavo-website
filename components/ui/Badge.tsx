import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Badge({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-pill bg-surface-tinted-light px-3 py-1 text-sm leading-5 font-medium text-brand",
        className,
      )}
    >
      {children}
    </span>
  );
}
