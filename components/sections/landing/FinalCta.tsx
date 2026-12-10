import Image from "next/image";
import { Button, Container, IconCircle } from "@/components/ui";
import { icons } from "@/lib/assets";
import { categories, finalCta } from "@/lib/content/landing";

export function FinalCta() {
  const iconRow = finalCta.icons.map((id) => categories.find((c) => c.id === id)!);
  return (
    <section aria-labelledby="cta-title" className="min-h-[523px] lg:min-h-[540px]">
      <Container className="flex flex-col items-center pt-18 text-center lg:py-24">
        <div className="flex gap-2 lg:gap-3" aria-hidden="true">
          {iconRow.map((c, index) => (
            <IconCircle key={c.id} data-aos="zoom-in" data-aos-delay={index * 50} bgClass={c.bgClass} glyphs={c.glyphs} className="size-11 lg:size-14" />
          ))}
        </div>
        <h2 id="cta-title" data-aos="fade-up" data-aos-delay="150" className="mt-6 text-heading-lg font-bold text-ink lg:mt-8 lg:text-heading-xl">
          {finalCta.title}
        </h2>
        <p data-aos="fade-up" data-aos-delay="200" className="mt-2.5 max-w-[343px] text-base leading-6 text-muted lg:mt-3 lg:max-w-none lg:text-xl lg:leading-[1.5]">
          {finalCta.description}
        </p>
        <div data-aos="fade-up" data-aos-delay="250" className="mt-6 flex w-full gap-2.5 lg:mt-8 lg:w-auto">
          <Button href="#waitlist" className="w-full lg:w-auto">
            {finalCta.primary}
          </Button>
          <Button href="#pricing" variant="secondary" className="max-lg:hidden">
            {finalCta.secondary}
            <Image src={icons.arrowRight} alt="" width={18} height={18} />
          </Button>
        </div>
      </Container>
    </section>
  );
}
