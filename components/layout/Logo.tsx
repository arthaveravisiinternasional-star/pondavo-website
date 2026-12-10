import Image from "next/image";
import { brand } from "@/lib/assets";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("relative block aspect-[140/23.507] w-30 lg:w-35", className)}>
      <span className="absolute inset-[16.52%_79.25%_5.26%_0]">
        <Image src={brand.logoMark} alt="" fill sizes="40px" className="max-w-none" />
      </span>
      <span className="absolute inset-[0_0_-18.98%_23.18%]">
        <Image src={brand.logoWordmark} alt="Pondavo" fill sizes="120px" className="max-w-none" />
      </span>
    </span>
  );
}
