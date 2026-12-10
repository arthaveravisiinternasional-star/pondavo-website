import Image from "next/image";
import { Badge, Button, Container } from "@/components/ui";
import { icons } from "@/lib/assets";
import { pricing } from "@/lib/content/landing";

export function Pricing() {
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="min-h-[844px] lg:min-h-[900px]">
      <Container className="pt-24 pb-12 lg:pt-30 lg:pb-18">
        <div className="text-center" data-aos="fade-up">
          <h2 id="pricing-title" className="text-heading-lg font-bold text-ink lg:text-heading-xl">
            {pricing.title}
          </h2>
          <p className="mx-auto mt-2.5 max-w-[310px] text-base leading-6 text-muted lg:mt-3 lg:max-w-none lg:text-xl lg:leading-[1.5]">
            {pricing.description}
          </p>
        </div>

        <div data-aos="fade-up" data-aos-delay="100" className="mt-7 flex flex-col gap-3 rounded-card-sm bg-surface-subtle p-6 lg:mx-auto lg:mt-12 lg:max-w-[860px] lg:flex-row lg:items-center lg:gap-12 lg:rounded-card lg:p-12">
          <div className="flex flex-col items-start gap-3 lg:flex-1 lg:gap-1">
            <Badge>{pricing.badge}</Badge>
            <p className="text-[72px] leading-none font-bold tracking-[-2.88px] text-ink lg:text-[104px] lg:tracking-[-4.16px]">
              {pricing.price}
            </p>
            <p className="text-base leading-6 text-muted lg:text-lg lg:leading-[1.5]">{pricing.priceNote}</p>
          </div>
          <div className="flex flex-col items-start gap-3 lg:flex-1 lg:gap-3.5">
            <ul className="flex flex-col gap-3 lg:gap-3.5">
              {pricing.included.map((item) => (
                <li key={item} className="flex items-center gap-2.5 lg:gap-3">
                  <Image src={icons.check} alt="" width={20} height={20} className="size-[18px] lg:size-5" />
                  <span className="text-base leading-6 text-ink">{item}</span>
                </li>
              ))}
            </ul>
            <Button href="#waitlist" className="mt-3 w-full lg:mt-2 lg:w-auto">
              {pricing.cta}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
