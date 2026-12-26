"use client";

import React from "react";
import { Check } from "lucide-react";
import { OfferingItem } from "../../../lib/templates/types";
import { Button, ItemLink, PathLink, Photo, Title, useSite, useStyle } from "./context";
import { useOtherItems } from "./lists";
import { mainPages } from "./pages";

/** Pages for a single service, project, property or product. */
export interface DetailProps {
  item: OfferingItem;
}

export function Breadcrumbs() {
  const { data, page } = useSite();
  const parent = mainPages(data).find((p) => p.id === "offerings");
  if (!page.item || !parent) return null;
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-(--muted)">
      <ol className="flex flex-wrap items-center gap-x-2">
        <li>
          <PathLink path="/" className="inline-flex min-h-11 items-center hover:underline">
            Home
          </PathLink>
        </li>
        <li aria-hidden="true">/</li>
        <li>
          <PathLink path={parent.path} className="inline-flex min-h-11 items-center hover:underline">
            {parent.label}
          </PathLink>
        </li>
        <li aria-hidden="true">/</li>
        <li aria-current="page" className="text-(--text)">
          {page.label}
        </li>
      </ol>
    </nav>
  );
}

function Highlights({ item }: DetailProps) {
  if (!item.highlights?.length) return null;
  return (
    <ul className="space-y-3 text-base">
      {item.highlights.map((h, i) => (
        <li key={i} className="flex gap-3">
          <Check className="mt-1 h-4 w-4 shrink-0 text-(--accent-text)" />
          {h}
        </li>
      ))}
    </ul>
  );
}

function Facts({ item, className = "" }: DetailProps & { className?: string }) {
  const { rule } = useStyle();
  const rows = [item.price, item.meta, item.subtitle, item.badge].filter(Boolean);
  return (
    <ul className={`text-sm ${className}`}>
      {rows.map((r, i) => (
        <li key={i} className={`py-3 ${rule} ${i === 0 ? "text-lg font-semibold" : "text-(--muted)"}`}>
          {r}
        </li>
      ))}
    </ul>
  );
}

function Others({ item }: DetailProps) {
  const { data } = useSite();
  const { wrap } = useStyle();
  const others = useOtherItems(item);
  if (others.length === 0) return null;
  return (
    <section className="bg-(--surface) py-16 lg:py-20">
      <div className={wrap}>
        <Title size="sm">You may also like</Title>
        <ul className="mt-8 grid gap-6 sm:grid-cols-3">
          {others.map((o) => (
            <li key={o.id}>
              <ItemLink item={o} className="group block">
                <Photo src={o.image || data.secondaryImage} alt="" className="h-48 w-full" />
                <span className="mt-3 block text-base font-semibold group-hover:underline">{o.title}</span>
                <span className="mt-1 block text-sm text-(--muted)">{o.price ?? o.meta}</span>
              </ItemLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Wide photo on top, text and a facts column below. */
export function DetailFeature({ item }: DetailProps) {
  const { data } = useSite();
  const { wrap } = useStyle();
  return (
    <>
      <article className={`pt-6 pb-20 ${wrap}`}>
        <Breadcrumbs />
        <Title as="h1" size="lg" className="mt-6 max-w-4xl">
          {item.title}
        </Title>
        <Photo first src={item.image || data.heroImage} alt={item.title} className="mt-10 h-72 w-full sm:h-[500px]" />
        <div className="mt-12 grid gap-12 lg:grid-cols-[1.8fr_1fr] lg:gap-20">
          <div className="space-y-6">
            <p className="text-xl leading-relaxed">{item.description}</p>
            {item.details && <p className="text-base leading-relaxed text-(--muted)">{item.details}</p>}
            <Highlights item={item} />
          </div>
          <div>
            <Facts item={item} />
            <div className="mt-6">
              <Button to="contact">{data.ctaLabel ?? "Get in touch"}</Button>
            </div>
          </div>
        </div>
      </article>
      <Others item={item} />
    </>
  );
}

/** Photo held on one side while the text scrolls, like a product page. */
export function DetailSplit({ item }: DetailProps) {
  const { data } = useSite();
  const { wrap } = useStyle();
  return (
    <>
      <article className={`pt-6 pb-20 ${wrap}`}>
        <Breadcrumbs />
        <div className="mt-6 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <Photo
            first
            src={item.image || data.heroImage}
            alt={item.title}
            className="h-80 w-full sm:h-[520px] lg:sticky lg:top-24 lg:h-[620px]"
          />
          <div className="space-y-7 lg:py-6">
            <p className="text-sm text-(--accent-text)">{[item.badge, item.subtitle].filter(Boolean).join(" · ")}</p>
            <Title as="h1" size="detail">
              {item.title}
            </Title>
            {(item.price || item.meta) && <p className="text-2xl font-semibold">{item.price ?? item.meta}</p>}
            <p className="text-lg leading-relaxed">{item.description}</p>
            <Button to="contact">{data.ctaLabel ?? "Get in touch"}</Button>
            {item.details && <p className="text-base leading-relaxed text-(--muted)">{item.details}</p>}
            <Highlights item={item} />
          </div>
        </div>
      </article>
      <Others item={item} />
    </>
  );
}

/** Single reading column. */
export function DetailArticle({ item }: DetailProps) {
  const { data } = useSite();
  return (
    <>
      <article className="mx-auto max-w-3xl px-6 pt-6 pb-20">
        <Breadcrumbs />
        <Title as="h1" size="lg" className="mt-8">
          {item.title}
        </Title>
        <p className="mt-6 text-xl leading-relaxed text-(--muted)">{item.description}</p>
        <Photo first src={item.image || data.heroImage} alt={item.title} className="mt-10 h-64 w-full sm:h-[400px]" />
        <div className="mt-10 space-y-8">
          {item.details && <p className="text-lg leading-relaxed">{item.details}</p>}
          <Highlights item={item} />
          <Facts item={item} />
          <Button to="contact">{data.ctaLabel ?? "Get in touch"}</Button>
        </div>
      </article>
      <Others item={item} />
    </>
  );
}

/** Title and facts side by side, photo filling the width underneath. */
export function DetailDossier({ item }: DetailProps) {
  const { data } = useSite();
  const { wrap } = useStyle();
  return (
    <>
      <article className="pt-6 pb-20">
        <div className={wrap}>
          <Breadcrumbs />
          <div className="mt-6 grid gap-10 lg:grid-cols-[1.8fr_1fr] lg:items-end lg:gap-16">
            <div>
              <Title as="h1" size="lg">
                {item.title}
              </Title>
              <p className="mt-6 max-w-[58ch] text-lg leading-relaxed text-(--muted)">{item.description}</p>
            </div>
            <Facts item={item} />
          </div>
        </div>
        <img
          src={item.image || data.heroImage}
          alt={item.title}
          fetchPriority="high"
          className="mt-12 h-72 w-full object-cover sm:h-[560px]"
        />
        <div className={`mt-12 grid gap-10 lg:grid-cols-2 lg:gap-16 ${wrap}`}>
          <p className="text-lg leading-relaxed">{item.details ?? data.tagline}</p>
          <div className="space-y-8">
            <Highlights item={item} />
            <Button to="contact">{data.ctaLabel ?? "Get in touch"}</Button>
          </div>
        </div>
      </article>
      <Others item={item} />
    </>
  );
}
