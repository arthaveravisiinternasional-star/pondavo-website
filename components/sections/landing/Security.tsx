import Image from "next/image";
import { Container } from "@/components/ui";
import { icons } from "@/lib/assets";
import { security } from "@/lib/content/landing";

export function Security() {
  return (
    <section
      id="security"
      aria-labelledby="security-title"
      className="flex min-h-[844px] flex-col bg-surface-subtle lg:min-h-[900px]"
    >
      <Container className="flex flex-1 flex-col pt-24 pb-12 lg:flex-none lg:pt-30 lg:pb-18">
        <div data-aos="fade-up">
          <Image src={icons.shield} alt="" width={44} height={44} className="size-9 lg:size-11" />
        <h2
          id="security-title"
          className="mt-5 max-w-[1100px] text-heading-lg font-bold text-ink lg:mt-8 lg:text-[56px] lg:leading-[1.1] lg:tracking-[-1.12px]"
        >
          {security.title}
        </h2>
        <p className="max-w-[1100px] text-[26px] leading-[1.18] font-bold tracking-[-0.52px] text-subtle lg:text-[44px] lg:leading-[1.14] lg:tracking-[-0.88px]">
          <span className="lg:hidden">{security.bodyMobile}</span>
          <span className="hidden lg:inline">{security.bodyDesktop}</span>
        </p>
        </div>

        <div className="flex-1 lg:h-16 lg:flex-none" />

        <ul className="flex flex-col gap-0 lg:flex-row lg:gap-6">
          {security.claims.map((claim, index) => (
            <li key={claim.title} data-aos="fade-up" data-aos-delay={index * 100} className="flex items-center gap-3.5 pb-4 lg:flex-1 lg:gap-4 lg:pb-0">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-pill bg-surface lg:size-12">
                <Image src={icons.check} alt="" width={20} height={20} className="size-[18px] lg:size-5" />
              </span>
              <div className="flex flex-col gap-0.5">
                <p className="text-base leading-6 font-bold text-ink lg:text-heading-sm">{claim.title}</p>
                <p className="text-sm leading-5 text-muted lg:text-base lg:leading-6">{claim.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
