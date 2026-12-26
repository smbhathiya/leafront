"use client";

import React from "react";
import { PhoneLink, solid } from "../shared";
import { Button, Photo, SiteLink, TextLink, Title, useSite, useStyle } from "./context";
import { pathOf } from "./pages";

/** One review in large type. */
export function QuoteBand({ index = 0 }: { index?: number }) {
  const { data } = useSite();
  const t = data.testimonials[index] ?? data.testimonials[0];
  if (!t) return null;
  return (
    <section className="bg-(--surface) px-6 py-20 lg:py-28">
      <figure className="mx-auto max-w-4xl text-center">
        <blockquote>
          <Title as="p" size="md">
            &ldquo;{t.quote}&rdquo;
          </Title>
        </blockquote>
        <figcaption className="mt-7 text-sm text-(--muted)">
          {[t.author, t.role, t.company].filter(Boolean).join(", ")}
        </figcaption>
      </figure>
    </section>
  );
}

/** Address, hours and phone in one row, for places people visit. */
export function VisitBand() {
  const { data } = useSite();
  const { wrap, rule } = useStyle();
  return (
    <section className="py-16 lg:py-20">
      <div className={`grid gap-10 lg:grid-cols-[1.2fr_2fr] lg:gap-16 ${wrap}`}>
        <div>
          <Title>{data.ctaHeadline}</Title>
          <div className="mt-7">
            <Button to="contact">{data.primaryCta}</Button>
          </div>
        </div>
        <ul className="grid content-start gap-x-8 text-base leading-relaxed sm:grid-cols-3">
          <li className={`py-5 ${rule}`}>{data.address}</li>
          <li className={`py-5 ${rule}`}>{data.hours}</li>
          <li className={`py-5 ${rule}`}>
            <PhoneLink phone={data.phone} />
          </li>
        </ul>
      </div>
    </section>
  );
}

/** Short story with a link to the full page. */
export function StoryBand({ flip = false, photo }: { flip?: boolean; photo?: "hero" }) {
  const { data } = useSite();
  const { wrap } = useStyle();
  return (
    <section className="py-20 lg:py-24">
      <div className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${wrap}`}>
        <Photo
          src={(photo !== "hero" && data.secondaryImage) || data.heroImage}
          alt=""
          className={`h-72 w-full sm:h-[420px] ${flip ? "lg:order-2" : ""}`}
        />
        <div>
          <Title>{data.aboutHeadline}</Title>
          <p className="mt-5 text-base leading-relaxed text-(--muted) lg:text-lg">{data.aboutDescription}</p>
          <div className="mt-4">
            <TextLink path={pathOf(data, "about")}>Read more</TextLink>
          </div>
        </div>
      </div>
    </section>
  );
}

/** The headline of the story on its own, very large. */
export function StatementBand() {
  const { data } = useSite();
  const { wrap } = useStyle();
  return (
    <section className={`py-20 lg:py-32 ${wrap}`}>
      <Title size="lg" className="max-w-4xl">
        {data.aboutHeadline}
      </Title>
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <p className="text-base leading-relaxed text-(--muted) lg:col-start-2 lg:text-lg">{data.aboutDescription}</p>
        <div className="lg:col-start-2">
          <TextLink path={pathOf(data, "about")}>Read more</TextLink>
        </div>
      </div>
    </section>
  );
}

/** Block of the accent color with one action. */
export function ActionBand() {
  const { data, theme } = useSite();
  const { button } = useStyle();
  const fill = solid(theme.accent);
  return (
    <section className="px-6 py-16 lg:py-20" style={fill}>
      <div className="mx-auto flex max-w-6xl flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <Title>{data.ctaHeadline}</Title>
          <p className="mt-3 max-w-xl text-base leading-relaxed">{data.ctaSubheadline}</p>
        </div>
        <SiteLink
          to="contact"
          className={`inline-flex min-h-12 shrink-0 items-center justify-center px-7 text-sm font-semibold hover:opacity-85 ${button}`}
          style={{ backgroundColor: fill.color, color: fill.backgroundColor }}
        >
          {data.primaryCta}
        </SiteLink>
      </div>
    </section>
  );
}

/** Wide photo between sections. */
export function PhotoBand() {
  const { data } = useSite();
  if (!data.secondaryImage) return null;
  return (
    <img
      src={data.secondaryImage}
      alt=""
      loading="lazy"
      className="block h-72 w-full object-cover sm:h-[520px]"
    />
  );
}
