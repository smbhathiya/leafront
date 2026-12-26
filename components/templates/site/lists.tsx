"use client";

import React from "react";
import { OfferingItem } from "../../../lib/templates/types";
import { ItemLink, Photo, TextLink, Title, useSite, useStyle } from "./context";
import { hasDetails, pathOf } from "./pages";

/**
 * Ways to show the offerings. Each one works as a whole page and, with
 * `heading`, as a section of the home page.
 */
export interface ListProps {
  heading?: boolean;
  limit?: number;
}

function Section({ heading, children }: { heading?: boolean; children: React.ReactNode }) {
  const { data } = useSite();
  const { wrap } = useStyle();
  return (
    <section className={heading ? "py-20 lg:py-24" : "pb-20 lg:pb-24"}>
      <div className={wrap}>
        {heading && (
          <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-10">
            <Title className="max-w-2xl">{data.offeringsHeadline}</Title>
            <div className="shrink-0">
              <TextLink path={pathOf(data, "offerings")}>See all</TextLink>
            </div>
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

function useItems({ limit }: ListProps) {
  const { data } = useSite();
  return limit ? data.offerings.slice(0, limit) : data.offerings;
}

const facts = (item: OfferingItem) => [item.subtitle, item.meta].filter(Boolean).join(" · ");

/** Headings on a page sit one level below its title. */
const level = (heading?: boolean) => (heading ? "h3" : "h2") as "h3" | "h2";

/** Ruled rows, no photos. */
export function ListRows(props: ListProps) {
  const { rule } = useStyle();
  return (
    <Section heading={props.heading}>
      <ul>
        {useItems(props).map((item) => (
          <li key={item.id} className={`grid gap-x-8 gap-y-2 py-8 lg:grid-cols-[1.1fr_1.6fr_auto] ${rule}`}>
            <div>
              <Title as={level(props.heading)} size="sm">
                <ItemLink item={item}>{item.title}</ItemLink>
              </Title>
              <p className="mt-1 text-sm text-(--muted)">{item.subtitle}</p>
            </div>
            <p className="max-w-[60ch] text-base leading-relaxed text-(--muted)">{item.description}</p>
            <p className="text-sm font-semibold lg:text-right">{item.price ?? item.meta}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/** Photo and text trading sides down the page. */
export function ListAlternating(props: ListProps) {
  const { data } = useSite();
  return (
    <Section heading={props.heading}>
      <div className="space-y-16 lg:space-y-24">
        {useItems(props).map((item, i) => (
          <article key={item.id} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
            <Photo
              src={item.image || data.secondaryImage}
              alt={item.title}
              className={`h-64 w-full sm:h-96 lg:col-span-7 ${i % 2 ? "lg:order-2" : ""}`}
            />
            <div className="lg:col-span-5">
              <p className="text-sm text-(--muted)">{facts(item)}</p>
              <Title as={level(props.heading)} className="mt-2">
                <ItemLink item={item}>{item.title}</ItemLink>
              </Title>
              <p className="mt-4 text-base leading-relaxed text-(--muted)">{item.description}</p>
              {item.price && <p className="mt-4 text-lg font-semibold">{item.price}</p>}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

/** Uneven tiles with the words over the photo. */
export function ListMosaic(props: ListProps) {
  const { data } = useSite();
  const { round } = useStyle();
  const spans = ["sm:col-span-4", "sm:col-span-2", "sm:col-span-2", "sm:col-span-4"];
  return (
    <Section heading={props.heading}>
      <ul className="grid gap-4 sm:grid-cols-6">
        {useItems(props).map((item, i) => (
          <li key={item.id} className={spans[i % 4]}>
            <ItemLink
              item={item}
              className={`group relative flex h-72 items-end overflow-hidden bg-black p-6 text-white sm:h-96 ${round}`}
            >
              <img
                src={item.image || data.secondaryImage}
                alt=""
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />
              <span className="relative block">
                <Title as={level(props.heading)} size="xs">
                  {item.title}
                </Title>
                <span className="mt-1.5 block text-sm">{[item.price, item.subtitle].filter(Boolean).join(" · ")}</span>
              </span>
            </ItemLink>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/** Price list in two columns, like a printed menu. */
export function ListMenu(props: ListProps) {
  return (
    <Section heading={props.heading}>
      <ul className="grid gap-x-16 gap-y-11 md:grid-cols-2">
        {useItems(props).map((item) => (
          <li key={item.id}>
            <p className="text-sm text-(--accent-text)">{item.subtitle}</p>
            <div className="mt-1.5 flex items-baseline gap-3">
              <Title as={level(props.heading)} size="xs">
                <ItemLink item={item}>{item.title}</ItemLink>
              </Title>
              <span aria-hidden="true" className="min-w-6 flex-1 border-b border-dotted border-(--muted)" />
              <span className="text-lg font-semibold">{item.price ?? item.meta}</span>
            </div>
            <p className="mt-2 text-base leading-relaxed text-(--muted)">{item.description}</p>
            {item.price && item.meta && <p className="mt-2 text-sm text-(--muted)">{item.meta}</p>}
          </li>
        ))}
      </ul>
    </Section>
  );
}

/** A strip of tall photos that scrolls sideways. */
export function ListStrip(props: ListProps) {
  const { data } = useSite();
  const { wrap } = useStyle();
  return (
    <section className={props.heading ? "py-20 lg:py-24" : "pb-20 lg:pb-24"}>
      {props.heading && (
        <div className={`mb-10 flex flex-wrap items-end justify-between gap-4 ${wrap}`}>
          <Title className="max-w-2xl">{data.offeringsHeadline}</Title>
          <TextLink path={pathOf(data, "offerings")}>See all</TextLink>
        </div>
      )}
      <ul
        tabIndex={0}
        aria-label={data.offeringsHeadline}
        className="flex snap-x scroll-px-6 gap-5 overflow-x-auto px-6 pb-4"
      >
        {useItems(props).map((item, i) => (
          <li key={item.id} className="w-[78vw] max-w-[420px] shrink-0 snap-start">
            <Photo
              src={item.image || data.secondaryImage}
              alt={item.title}
              className={`w-full ${i % 2 ? "h-[340px] sm:h-[440px]" : "h-[380px] sm:h-[520px]"}`}
            />
            <Title as={level(props.heading)} size="xs" className="mt-5">
              <ItemLink item={item}>{item.title}</ItemLink>
            </Title>
            <p className="mt-1 text-sm font-semibold">{item.price ?? item.meta}</p>
            <p className="mt-2 text-sm leading-relaxed text-(--muted)">{item.description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Introduction that stays in view while the list scrolls past. */
export function ListPinned(props: ListProps) {
  const { data } = useSite();
  const { wrap, panel } = useStyle();
  return (
    <section className={props.heading ? "py-20 lg:py-24" : "pb-20 lg:pb-24"}>
      <div className={`grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-16 ${wrap}`}>
        <div className="lg:sticky lg:top-28 lg:self-start">
          {props.heading ? (
            <Title>{data.offeringsHeadline}</Title>
          ) : (
            <Photo src={data.secondaryImage} alt="" className="h-60 w-full lg:h-96" />
          )}
          {props.heading && (
            <div className="mt-4">
              <TextLink path={pathOf(data, "offerings")}>See all</TextLink>
            </div>
          )}
        </div>
        <ul className="space-y-5">
          {useItems(props).map((item) => (
            <li key={item.id} className={`p-6 sm:p-8 ${panel}`}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <Title as={level(props.heading)} size="xs">
                  <ItemLink item={item}>{item.title}</ItemLink>
                </Title>
                <span className="text-sm font-semibold">{item.price ?? item.meta}</span>
              </div>
              <p className="mt-1 text-sm text-(--muted)">{item.subtitle}</p>
              <p className="mt-4 text-base leading-relaxed text-(--muted)">{item.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Even grid with the price under each photo. */
export function ListCatalog(props: ListProps) {
  const { data } = useSite();
  return (
    <Section heading={props.heading}>
      <ul className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {useItems(props).map((item) => (
          <li key={item.id}>
            <Photo src={item.image || data.secondaryImage} alt={item.title} className="aspect-[4/5] w-full" />
            <Title as={level(props.heading)} size="xs" className="mt-4">
              <ItemLink item={item}>{item.title}</ItemLink>
            </Title>
            <p className="mt-1 text-sm text-(--muted)">{item.subtitle}</p>
            <p className="mt-2 text-base font-semibold">{item.price ?? item.meta}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/** One large feature with the others listed beside it. */
export function ListFeature(props: ListProps) {
  const { data } = useSite();
  const { rule } = useStyle();
  const [first, ...rest] = useItems(props);
  if (!first) return null;
  return (
    <Section heading={props.heading}>
      <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
        <article>
          <Photo src={first.image || data.secondaryImage} alt={first.title} className="h-72 w-full sm:h-[460px]" />
          <Title as={level(props.heading)} className="mt-7">
            <ItemLink item={first}>{first.title}</ItemLink>
          </Title>
          <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-(--muted)">{first.description}</p>
          <p className="mt-3 text-sm font-semibold">{[first.price, first.meta].filter(Boolean).join(" · ")}</p>
        </article>
        <ul>
          {rest.map((item) => (
            <li key={item.id} className={`grid grid-cols-[1fr_104px] gap-5 py-6 ${rule}`}>
              <div>
                <Title as={level(props.heading)} size="xs">
                  <ItemLink item={item}>{item.title}</ItemLink>
                </Title>
                <p className="mt-2 text-sm leading-relaxed text-(--muted)">{item.description}</p>
                <p className="mt-2 text-sm font-semibold">{item.price ?? item.meta}</p>
              </div>
              <Photo src={item.image || data.secondaryImage} alt="" className="h-28 w-full" />
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

export function useOtherItems(current: OfferingItem) {
  const { data } = useSite();
  return hasDetails(data) ? data.offerings.filter((o) => o.id !== current.id).slice(0, 3) : [];
}
