import Image from "next/image";
import { Button } from "@/components/ui";
import { icons } from "@/lib/assets";
import { navLinks } from "@/lib/content/landing";
import { Logo } from "./Logo";

export function Navbar() {
  return (
    <header id="top" className="mx-auto w-full max-w-[1440px] px-6 lg:px-20">
      <nav aria-label="Main" className="flex h-16 items-center lg:h-20 lg:gap-8">
        <a href="#top" aria-label="Pondavo home" className="shrink-0">
          <Logo />
        </a>
        <ul className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="text-base leading-6 font-medium text-ink">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex-1" />
        <Button href="#waitlist" className="max-lg:hidden">
          Join the waitlist
        </Button>
        <a
          href="#waitlist"
          aria-label="Open menu"
          className="flex size-11 items-center justify-center rounded-full bg-surface-darker lg:hidden"
        >
          <Image src={icons.menu} alt="" width={20} height={20} />
        </a>
      </nav>
    </header>
  );
}
