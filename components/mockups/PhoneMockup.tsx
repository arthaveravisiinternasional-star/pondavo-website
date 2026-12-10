import { cn } from "@/lib/utils";

type PhoneMockupProps = {
  /** Exported phone screenshot (bezel included). */
  src: string;
  alt: string;
  className?: string;
};

/**
 * App screen inside a phone bezel. The Figma phone screens are exported as
 * images, so desktop / Electron builds can swap `src` for live screens later.
 */
export function PhoneMockup({ src, alt, className }: PhoneMockupProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} className={cn("block h-auto max-w-none", className)} />
  );
}
