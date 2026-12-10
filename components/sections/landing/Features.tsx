import { Container } from "@/components/ui";
import { PhoneMockup } from "@/components/mockups";
import { features, featuresIntro } from "@/lib/content/landing";
import { cn } from "@/lib/utils";

export function Features() {
  return (
    <section id="features" aria-labelledby="features-title" className="min-h-[1688px] lg:min-h-[1800px]">
      <Container className="pt-24 pb-12 lg:pt-30 lg:pb-18">
        <div className="text-center" data-aos="fade-up">
          <h2 id="features-title" className="mx-auto max-w-[1200px] text-heading-lg lg:text-heading-xl font-bold">
            {featuresIntro.title}
          </h2>
          <p className="mt-3 hidden text-xl leading-[1.5] text-muted lg:block">
            {featuresIntro.description}
          </p>
        </div>

        <ul className="mt-5 flex flex-col gap-3.5 lg:mt-12 lg:grid lg:grid-cols-2 lg:gap-x-5 lg:gap-y-[122px]">
          {features.map((feature, index) => (
            <li
              key={feature.id}
              data-aos="fade-up"
              data-aos-delay={(index % 2) * 100}
              className={cn(
                "flex flex-col items-center overflow-hidden rounded-card-sm bg-surface-subtle px-8 pt-7 text-center lg:h-[560px] lg:rounded-card lg:px-0 lg:pt-10",
                feature.mobileHeightClass,
                index === 2 && "mt-[85px] lg:mt-0",
              )}
            >
              <h3 className="text-heading-sm font-bold text-ink lg:text-heading-md">
                {feature.title}
              </h3>
              <p className="mt-1.5 text-sm leading-5 text-muted lg:mt-2 lg:text-base lg:leading-6">
                {feature.description}
              </p>
              <PhoneMockup
                src={feature.image}
                alt={feature.imageAlt}
                className="mt-4 w-[230px] shrink-0 lg:mt-11 lg:w-[300px]"
              />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
