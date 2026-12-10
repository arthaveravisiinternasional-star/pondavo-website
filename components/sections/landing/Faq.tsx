"use client";

import { useState } from "react";
import { AccordionItem, Container } from "@/components/ui";
import { icons } from "@/lib/assets";
import { faq } from "@/lib/content/landing";

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" aria-labelledby="faq-title" className="min-h-[844px] lg:min-h-[900px]">
      <Container className="pt-24 pb-12 lg:pt-30 lg:pb-18">
        <h2 id="faq-title" data-aos="fade-up" className="text-center text-heading-lg font-bold text-ink lg:text-heading-xl">
          {faq.title}
        </h2>
        <div className="mt-6 flex flex-col gap-2 lg:mx-auto lg:mt-10 lg:max-w-[860px]">
          {faq.items.map((item, index) => (
            <div key={item.question} data-aos="fade-up" data-aos-delay={Math.min(index * 50, 300)}>
            <AccordionItem
              question={item.question}
              open={openIndex === index}
              onToggle={() => setOpenIndex(openIndex === index ? null : index)}
              plusSrc={icons.plus}
              minusSrc={icons.minus}
              panelId={`faq-panel-${index}`}
            >
              {item.answer}
            </AccordionItem>
            </div>
          ))}
        </div>
        <p className="mt-3.5 text-center text-[13px] leading-6 text-muted lg:mt-6 lg:text-base">
          {faq.contact.lead}{" "}
          <a href={`mailto:${faq.contact.email}`} className="underline-offset-2 hover:text-ink hover:underline">
            {faq.contact.email}
          </a>
        </p>
      </Container>
    </section>
  );
}
