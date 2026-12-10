import Image from "next/image";
import { Button, Container, IconCircle } from "@/components/ui";
import { PhoneMockup } from "@/components/mockups";
import { icons, images, mockups } from "@/lib/assets";
import { categories, hero } from "@/lib/content/landing";

const byId = (id: string) => categories.find((c) => c.id === id)!;

function HeroIcon({ id }: { id: string }) {
  const c = byId(id);
  return <IconCircle bgClass={c.bgClass} glyphs={c.glyphs} className="size-[38px] lg:size-[72px]" />;
}

const lineClass = "flex items-center justify-center gap-2.5 lg:gap-[18px]";
const textClass = "text-[44px] leading-[1.04] font-bold tracking-[-1.32px] whitespace-nowrap lg:text-display";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="pt-9 lg:pt-22">
      <Container className="flex flex-col items-center text-center">
        <h1 id="hero-title" className="text-ink" data-aos="fade-up">
          <span className="sr-only">Personal finance, made easier</span>
          {/* Mobile: three lines */}
          <span aria-hidden="true" className="flex flex-col items-center lg:hidden">
            <span className={lineClass}>
              <span className={textClass}>Personal</span>
              <HeroIcon id="food" />
            </span>
            <span className={lineClass}>
              <HeroIcon id="transport" />
              <span className={textClass}>finance,</span>
            </span>
            <span className={lineClass}>
              <span className={textClass}>made easier</span>
              <HeroIcon id="shopping" />
            </span>
          </span>
          {/* Desktop: two lines */}
          <span aria-hidden="true" className="hidden flex-col items-center lg:flex">
            <span className={lineClass}>
              <span className={textClass}>Personal</span>
              <HeroIcon id="food" />
              <span className={textClass}>finance,</span>
            </span>
            <span className={lineClass}>
              <HeroIcon id="transport" />
              <span className={textClass}>made easier</span>
              <HeroIcon id="shopping" />
            </span>
          </span>
        </h1>

        <p data-aos="fade-up" data-aos-delay="100" className="mt-4 max-w-[343px] text-lg leading-6 text-muted lg:mt-6 lg:max-w-[543px] lg:text-xl lg:leading-7">
          <span className="lg:hidden">{hero.descriptionMobile}</span>
          <span className="hidden lg:inline">{hero.description}</span>
        </p>

        <div data-aos="fade-up" data-aos-delay="200" className="mt-6 flex w-full flex-col gap-2.5 lg:mt-9 lg:w-auto lg:flex-row">
          <Button href="#waitlist">{hero.primaryCta}</Button>
          <Button href="#features" variant="secondary">
            {hero.secondaryCta}
            <Image src={icons.arrowRight} alt="" width={18} height={18} />
          </Button>
        </div>
      </Container>

      {/* Product panel rising out of the hero */}
      <div data-aos="fade-up" data-aos-delay="300" data-aos-offset="0" className="mx-3 mt-7 overflow-hidden rounded-t-[28px] bg-surface-subtle lg:mx-auto lg:mt-16 lg:max-w-[1360px] lg:rounded-t-[40px]">
        {/* Mobile: single phone */}
        <div className="flex justify-center pt-6 lg:hidden">
          <PhoneMockup
            src={mockups.homeMobile}
            alt="Pondavo home screen showing net worth and a six-month growth chart"
            className="w-60"
          />
        </div>
        {/* Desktop: three phones in a window */}
        <div className="hidden px-10 pt-10 lg:block">
          <Image
            src={images.heroPanelDesktop}
            alt="Three Pondavo app screens: budgets, home with net worth, and savings goals"
            width={1280}
            height={296}
            preload
            className="h-auto w-full"
          />
        </div>
      </div>
    </section>
  );
}
