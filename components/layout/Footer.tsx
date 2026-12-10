import Image from "next/image";
import { brand } from "@/lib/assets";
import { footer } from "@/lib/content/landing";
import { Container } from "@/components/ui";
import { cn } from "@/lib/utils";

export function Footer() {
  const [product, contact, legal] = footer.columns;
  return (
    <footer
      // Height = content area + visible slice of the wordmark. The wordmark scales with the
      // viewport (Figma: 390 mobile / 1440 desktop frames), so the footer grows with it.
      className="relative h-[max(460px,calc(410px+12.82vw))] overflow-hidden bg-ink text-on-brand lg:h-[max(520px,calc(363.85px+10.843vw))]"
    >
      <Container className="pt-14 lg:pt-22">
        <div className="lg:flex">
          <div className="flex flex-col gap-3 lg:flex-1">
            <p className="text-2xl leading-8 font-bold lg:text-[28px] lg:leading-[1.5]">
              {footer.brand}
            </p>
            <p className="text-sm leading-5 opacity-60 lg:text-base lg:leading-normal">{footer.tagline}</p>
          </div>

          {/* Mobile: two columns (Contact & legal merged). Desktop: three 208px columns. */}
          <div className="mt-7 grid grid-cols-2 gap-4 lg:mt-0 lg:flex lg:gap-0">
            <FooterColumn title={product.title} links={product.links} className="lg:w-52" />
            <div className="flex flex-col gap-2 lg:contents">
              <FooterColumn
                title={contact.title}
                mobileTitle="Contact & legal"
                links={contact.links}
                className="lg:w-52"
              />
              <FooterColumn title={legal.title} links={legal.links} className="lg:w-52" hideTitleOnMobile />
            </div>
          </div>
        </div>
        <p className="mt-8 text-xs leading-4 opacity-50 lg:mt-16 lg:text-sm lg:leading-5">{footer.copyright}</p>
      </Container>
      <div
        aria-hidden="true"
        // Full-bleed watermark sized in vw (Figma px / frame width) and anchored to the footer
        // bottom, so it keeps the design's proportions on any screen width.
        className="pointer-events-none absolute -bottom-[6.667vw] -left-[0.256vw] h-[19.49vw] w-[115.38vw] lg:-bottom-[6.647vw] lg:-left-[2.083vw] lg:h-[17.49vw] lg:w-[104.17vw]"
      >
        <span className="absolute inset-[16.52%_79.25%_5.26%_0]">
          <Image src={brand.footerMark} alt="" fill sizes="25vw" className="max-w-none" />
        </span>
        <span className="absolute inset-[0_0_-18.98%_23.18%]">
          <Image src={brand.footerWordmark} alt="" fill sizes="85vw" className="max-w-none" />
        </span>
      </div>
    </footer>
  );
}

type FooterColumnProps = {
  title: string;
  mobileTitle?: string;
  links: { label: string; href: string; desktopOnly?: boolean }[];
  className?: string;
  hideTitleOnMobile?: boolean;
};

function FooterColumn({ title, mobileTitle, links, className, hideTitleOnMobile }: FooterColumnProps) {
  return (
    <nav aria-label={title} className={cn("flex flex-col gap-2 lg:gap-3", className)}>
      <p
        className={cn("text-sm leading-5 font-medium opacity-50", hideTitleOnMobile && "hidden lg:block")}
      >
        {mobileTitle ? (
          <>
            <span className="lg:hidden">{mobileTitle}</span>
            <span className="hidden lg:inline">{title}</span>
          </>
        ) : (
          title
        )}
      </p>
      {links.map((link) => (
        <a
          key={link.label}
          href={link.href}
          className={cn("text-sm leading-5 lg:text-base lg:leading-6", link.desktopOnly && "hidden lg:block")}
        >
          {link.label}
        </a>
      ))}
    </nav>
  );
}
