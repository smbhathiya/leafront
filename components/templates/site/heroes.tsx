"use client";

import React, { useState } from "react";
import { EmailLink, PhoneLink } from "../shared";
import { Button, Eyebrow, ItemLink, Photo, Title, useSite, useStyle } from "./context";

function Actions({ center = false }: { center?: boolean }) {
  const { data } = useSite();
  return (
    <div className={`mt-8 flex flex-wrap gap-3 ${center ? "justify-center" : ""}`}>
      <Button to="primary">{data.primaryCta}</Button>
      <Button to="secondary" plain>
        {data.secondaryCta}
      </Button>
    </div>
  );
}

/** The photo fills the screen, with the words along the bottom. */
export function HeroCover() {
  const { data } = useSite();
  return (
    <section className="relative flex min-h-[600px] items-end bg-black lg:min-h-[min(86vh,820px)]">
      <img
        src={data.heroImage}
        alt=""
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/55 to-black/15" />
      <div className="relative mx-auto grid w-full max-w-7xl gap-8 px-6 pt-32 pb-12 text-white lg:grid-cols-[1.5fr_1fr] lg:items-end lg:pb-16">
        <div>
          <p className="text-sm">{data.heroBadge}</p>
          <Title as="h1" size="xl" className="mt-4">
            {data.heroHeadline}
          </Title>
        </div>
        <div>
          <p className="max-w-md text-base leading-relaxed">{data.heroSubheadline}</p>
          <Actions />
        </div>
      </div>
    </section>
  );
}

/** Wide photo with a panel of text overlapping its lower edge. */
export function HeroStage() {
  const { data } = useSite();
  const { round, look } = useStyle();
  return (
    <section className="px-4 pt-4 sm:px-6 sm:pt-6">
      <Photo first src={data.heroImage} alt="" className="h-[340px] w-full sm:h-[480px] lg:h-[580px]" />
      <div
        className={`relative mx-auto -mt-16 max-w-4xl bg-(--bg) px-6 pt-10 text-center sm:-mt-28 sm:px-14 sm:pt-14 ${round} ${
          look === "bold" ? "border-2 border-(--line) pb-10" : ""
        }`}
      >
        <Eyebrow>{data.heroBadge}</Eyebrow>
        <Title as="h1" size="lg" className="mt-4">
          {data.heroHeadline}
        </Title>
        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-(--muted)">
          {data.heroSubheadline}
        </p>
        <Actions center />
      </div>
    </section>
  );
}

/** Headline across the page, then the introduction, photo and numbers side by side. */
export function HeroColumns() {
  const { data } = useSite();
  const { wrap, rule } = useStyle();
  return (
    <section className={`pt-14 pb-16 lg:pt-20 ${wrap}`}>
      <Title as="h1" size="xl" className="max-w-5xl">
        {data.heroHeadline}
      </Title>
      <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1.7fr_0.7fr]">
        <div className="lg:self-end">
          <Eyebrow>{data.heroBadge}</Eyebrow>
          <p className="mt-4 text-base leading-relaxed text-(--muted)">{data.heroSubheadline}</p>
          <Actions />
        </div>
        <Photo first src={data.heroImage} alt="" className="h-72 w-full sm:h-[440px]" />
        <dl className="grid grid-cols-2 gap-x-6 lg:grid-cols-1">
          {data.stats.map((s, i) => (
            <div key={i} className={`flex flex-col-reverse justify-end py-4 ${rule}`}>
              <dt className="text-sm text-(--muted)">{s.label}</dt>
              <dd className="text-2xl font-semibold">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/** Centered words above a row of the first three offerings. */
export function HeroTriptych() {
  const { data } = useSite();
  const { small } = useStyle();
  return (
    <section className="px-6 pt-16 pb-16 lg:pt-20">
      <div className="mx-auto max-w-3xl text-center">
        <Eyebrow>{data.heroBadge}</Eyebrow>
        <Title as="h1" size="lg" className="mt-5">
          {data.heroHeadline}
        </Title>
        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-(--muted)">
          {data.heroSubheadline}
        </p>
        <Actions center />
      </div>
      <div className="mx-auto mt-14 grid max-w-7xl gap-5 sm:grid-cols-3 sm:items-end">
        {data.offerings.slice(0, 3).map((item, i) => (
          <ItemLink key={item.id} item={item} className="group block">
            <Photo
              first
              src={item.image || data.heroImage}
              alt=""
              className={`w-full ${i === 1 ? "h-64 sm:h-[440px]" : "h-56 sm:h-[340px]"}`}
            />
            <span className={`mt-3 block group-hover:underline ${small}`}>{item.title}</span>
          </ItemLink>
        ))}
      </div>
    </section>
  );
}

/** Large list of offerings. The photo follows the one being pointed at. */
export function HeroIndex() {
  const { data } = useSite();
  const { wrap, rule } = useStyle();
  const [active, setActive] = useState(0);
  const shown = data.offerings[active] ?? data.offerings[0];
  return (
    <section className={`pt-14 pb-16 lg:pt-16 ${wrap}`}>
      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <Title as="h1" size="lg">
          {data.heroHeadline}
        </Title>
        <p className="max-w-md text-base leading-relaxed text-(--muted)">{data.heroSubheadline}</p>
      </div>
      <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
        <ul>
          {data.offerings.map((item, i) => (
            <li key={item.id} className={rule} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)}>
              <ItemLink
                item={item}
                className={`flex min-h-16 flex-col justify-center py-4 transition-colors ${
                  i === active ? "text-(--accent-text)" : ""
                }`}
              >
                <Title as="p" size="sm">
                  {item.title}
                </Title>
                <span className="mt-1 text-sm text-(--muted)">{item.subtitle ?? item.meta}</span>
              </ItemLink>
            </li>
          ))}
        </ul>
        <Photo
          first
          src={shown?.image || data.heroImage}
          alt={shown?.title ?? ""}
          className="h-72 w-full sm:h-[460px]"
        />
      </div>
      <Actions />
    </section>
  );
}

/** Text and photos sharing one uneven grid. */
export function HeroMosaic() {
  const { data } = useSite();
  const { panel } = useStyle();
  return (
    <section className="mx-auto max-w-7xl px-4 py-4 sm:px-6 sm:py-6">
      <div className="grid gap-4 lg:grid-cols-4 lg:grid-rows-[340px_250px]">
        <div className={`flex flex-col justify-center p-7 sm:p-10 lg:col-span-2 ${panel}`}>
          <Title as="h1" size="md" className="xl:text-5xl">
            {data.heroHeadline}
          </Title>
          <p className="mt-4 max-w-md text-base leading-relaxed text-(--muted)">
            {data.tagline}
          </p>
          <Actions />
        </div>
        <Photo first src={data.heroImage} alt="" className="h-64 w-full lg:col-span-2 lg:h-full" />
        <Photo
          src={data.offerings[2]?.image || data.secondaryImage}
          alt=""
          className="h-52 w-full lg:h-full"
        />
        <div className={`flex flex-col justify-between gap-6 p-7 lg:col-span-2 ${panel}`}>
          <Eyebrow>{data.heroBadge}</Eyebrow>
          <p className="max-w-lg text-base leading-relaxed">{data.heroSubheadline}</p>
        </div>
        <Photo
          src={data.offerings[3]?.image || data.secondaryImage}
          alt=""
          className="h-52 w-full lg:h-full"
        />
      </div>
    </section>
  );
}

/** Tall photo in the middle, words on the left and practical details on the right. */
export function HeroBookend() {
  const { data } = useSite();
  const { rule } = useStyle();
  return (
    <section className="mx-auto grid max-w-7xl gap-10 px-6 py-12 lg:grid-cols-[1.35fr_1.15fr_0.75fr] lg:gap-10 lg:py-14">
      <div className="flex flex-col justify-between gap-10">
        <Eyebrow>{data.heroBadge}</Eyebrow>
        <div>
          <Title as="h1" size="half">
            {data.heroHeadline}
          </Title>
          <p className="mt-5 max-w-md text-base leading-relaxed text-(--muted)">
            {data.heroSubheadline}
          </p>
          <Actions />
        </div>
      </div>
      <Photo first src={data.heroImage} alt="" className="h-80 w-full sm:h-[460px] lg:h-[600px]" />
      <div className="flex flex-col justify-end text-sm leading-relaxed">
        <p className={`py-4 ${rule}`}>{data.hours}</p>
        <p className={`py-4 ${rule}`}>{data.address}</p>
        <p className={`py-4 ${rule}`}>
          <PhoneLink phone={data.phone} />
          <br />
          <span className="inline-block pt-2">
            <EmailLink email={data.email} />
          </span>
        </p>
      </div>
    </section>
  );
}
