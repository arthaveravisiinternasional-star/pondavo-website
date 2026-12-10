"use client";

import { useState, type FormEvent } from "react";
import { Button, Container, IconCircle, SegmentedControl } from "@/components/ui";
import { categories, waitlist } from "@/lib/content/landing";

export function Waitlist() {
  const [platform, setPlatform] = useState(waitlist.platforms[0]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
  }

  return (
    <section id="waitlist" aria-labelledby="waitlist-title" className="min-h-[844px] lg:min-h-[900px]">
      <Container className="pt-24 pb-12 lg:pt-30 lg:pb-18">
        <h2
          data-aos="fade-up"
          id="waitlist-title"
          className="max-w-[1100px] text-heading-lg font-bold lg:text-[56px] lg:leading-[1.1] lg:tracking-[-1.12px]"
        >
          <span className="block text-ink">{waitlist.titleStrong}</span>
          <span className="block text-subtle">{waitlist.titleSubtle}</span>
        </h2>

        <form
          data-aos="fade-up"
          data-aos-delay="100"
          onSubmit={handleSubmit}
          className="mt-8 flex flex-col gap-2.5 lg:mt-14 lg:flex-row lg:items-center lg:gap-2 lg:rounded-pill lg:bg-surface-subtle lg:p-2"
        >
          <label className="block lg:flex-1">
            <span className="sr-only">Email address</span>
            <input
              type="email"
              required
              placeholder={waitlist.emailPlaceholder}
              className="h-14 w-full rounded-pill bg-surface-subtle pl-5 text-base leading-6 text-ink placeholder:text-subtle focus:outline-2 focus:outline-brand lg:bg-surface lg:pl-6 lg:text-lg"
            />
          </label>
          <SegmentedControl
            label="Platform"
            options={waitlist.platforms}
            value={platform}
            onChange={setPlatform}
            className="bg-surface-subtle lg:bg-surface-darker"
            itemClassName="h-11 flex-1 lg:h-12 lg:flex-none lg:px-6"
          />
          <Button type="submit" className="w-full lg:h-14 lg:w-auto">
            {waitlist.submit}
          </Button>
        </form>
        <p className="mt-2.5 text-xs leading-[1.4] text-muted lg:mt-4 lg:text-sm lg:leading-5">
          {waitlist.note}
        </p>

        <ul className="mt-7 grid grid-cols-5 gap-2.5 lg:mt-14 lg:grid-cols-10 lg:gap-4">
          {categories.map((c, index) => (
            <li
              key={c.id}
              data-aos="zoom-in"
              data-aos-delay={index * 50}
              className="flex h-15 items-center justify-center rounded-2xl bg-surface-subtle lg:h-28 lg:rounded-tile"
            >
              <IconCircle bgClass={c.bgClass} glyphs={c.glyphs} className="size-8 lg:size-14" />
              <span className="sr-only">{c.label}</span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
