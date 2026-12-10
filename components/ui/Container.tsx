import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

type ContainerProps = {
  as?: ElementType;
  className?: string;
  children: ReactNode;
  id?: string;
};

/** Centered page container: 24px gutters on mobile, 80px on desktop (max 1440). */
export function Container({ as: Tag = "div", className, children, id }: ContainerProps) {
  return (
    <Tag id={id} className={cn("mx-auto w-full max-w-[1440px] px-6 lg:px-20", className)}>
      {children}
    </Tag>
  );
}
