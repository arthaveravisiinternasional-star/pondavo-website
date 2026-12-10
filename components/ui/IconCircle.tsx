import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export type IconGlyph = { src: string; className: string };

type IconCircleProps = Omit<HTMLAttributes<HTMLSpanElement>, "children"> & {
  /** Tailwind background utility, e.g. `bg-cat-food` */
  bgClass: string;
  glyphs: IconGlyph[];
  /** Size utilities, e.g. `size-14` */
  className?: string;
};

/** Round category icon: coloured disc + white glyph(s) positioned inside a 24x24 box. */
export function IconCircle({ bgClass, glyphs, className, ...rest }: IconCircleProps) {
  return (
    <span
      aria-hidden="true"
      {...rest}
      className={cn("relative inline-block shrink-0 rounded-full", bgClass, className)}
    >
      <span className="absolute inset-[18.75%] block">
        {glyphs.map((g) => (
          // A replaced element (<img>) ignores left+right insets for sizing, so the
          // inset box is a <span> and the glyph fills it. Keeps glyphs scaled at any disc size.
          <span key={g.src} className={cn("absolute block", g.className)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={g.src} alt="" className="block size-full max-w-none" />
          </span>
        ))}
      </span>
    </span>
  );
}
