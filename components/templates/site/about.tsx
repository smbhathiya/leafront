"use client";

import React from "react";
import { Eyebrow, Photo, Title, useSite, useStyle } from "./context";

function Paragraphs({ className = "" }: { className?: string }) {
  const { data } = useSite();
  return (
    <div className={`space-y-5 leading-relaxed ${className}`}>
      {[data.aboutDescription, ...(data.aboutBody ?? [])].map((p, i) => (
        <p key={i}>{p}</p>
      ))}
    </div>
  );
}

function Quotes({ className = "" }: { className?: string }) {
  const { data } = useSite();
  const { rule } = useStyle();
  return (
    <div className={className}>
      {data.testimonials.map((t) => (
        <figure key={t.id} className={`py-7 ${rule}`}>
          <blockquote className="text-xl leading-snug">&ldquo;{t.quote}&rdquo;</blockquote>
          <figcaption className="mt-4 text-sm text-(--muted)">
            {[t.author, t.role, t.company].filter(Boolean).join(", ")}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

function Numbers({ className = "" }: { className?: string }) {
  const { data } = useSite();
  return (
    <dl className={className}>
      {data.stats.map((s, i) => (
        <div key={i} className="flex flex-col-reverse justify-end">
          <dt className="mt-2 text-sm text-(--muted)">{s.label}</dt>
          <dd>
            <Title as="p" size="md">
              {s.value}
            </Title>
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** Reads like a letter: one narrow column, then the photo. */
export function AboutLetter() {
  const { data } = useSite();
  return (
    <div className="py-16 lg:py-24">
      <div className="mx-auto max-w-2xl px-6">
        <Eyebrow>{data.aboutLabel}</Eyebrow>
        <Title as="h1" size="lg" className="mt-5">
          {data.aboutHeadline}
        </Title>
        <Paragraphs className="mt-10 text-lg" />
      </div>
      <div className="mx-auto mt-16 max-w-5xl px-6">
        <Photo first src={data.secondaryImage} alt="" className="h-72 w-full sm:h-[480px]" />
        <Numbers className="mt-12 grid grid-cols-2 gap-8 sm:grid-cols-4" />
      </div>
      <div className="mx-auto mt-16 max-w-2xl px-6">
        <Quotes />
      </div>
    </div>
  );
}

/** Tall photo on one side, the whole story on the other. */
export function AboutPortrait() {
  const { data } = useSite();
  const { round } = useStyle();
  return (
    <div className="grid lg:grid-cols-2">
      <div className="lg:p-6">
        <img
          src={data.secondaryImage || data.heroImage}
          alt=""
          fetchPriority="high"
          className={`h-80 w-full object-cover sm:h-[480px] lg:sticky lg:top-24 lg:h-[calc(100vh-7.5rem)] lg:min-h-[520px] ${round ? "lg:rounded-3xl" : ""}`}
        />
      </div>
      <div className="px-6 py-14 lg:px-10 lg:py-20 xl:px-14">
        <Eyebrow>{data.aboutLabel}</Eyebrow>
        <Title as="h1" size="column" className="mt-5">
          {data.aboutHeadline}
        </Title>
        <Paragraphs className="mt-8 max-w-[60ch] text-lg text-(--muted)" />
        <Numbers className="mt-12 grid grid-cols-2 gap-8" />
        <Quotes className="mt-14" />
      </div>
    </div>
  );
}

/** Opens with the numbers at full size. */
export function AboutNumbers() {
  const { data } = useSite();
  const { wrap, rule } = useStyle();
  return (
    <div className={`py-14 lg:py-20 ${wrap}`}>
      <Title as="h1" size="lg" className="max-w-4xl">
        {data.aboutHeadline}
      </Title>
      <dl className="mt-14">
        {data.stats.map((s, i) => (
          <div key={i} className={`grid items-baseline gap-2 py-6 sm:grid-cols-[1.4fr_1fr] ${rule}`}>
            <dt className="text-base text-(--muted) sm:order-2 sm:text-right">{s.label}</dt>
            <dd>
              <Title as="p" size="lg" className="text-(--accent-text)">
                {s.value}
              </Title>
            </dd>
          </div>
        ))}
      </dl>
      <div className="mt-16 grid gap-12 lg:grid-cols-2 lg:gap-16">
        <Paragraphs className="text-lg text-(--muted)" />
        <Photo src={data.secondaryImage} alt="" className="h-72 w-full lg:h-full lg:min-h-96" />
      </div>
      <Quotes className="mt-16 grid gap-x-12 lg:grid-cols-2" />
    </div>
  );
}

/** Magazine spread: wide photo, headline and text in columns. */
export function AboutSpread() {
  const { data } = useSite();
  const { wrap } = useStyle();
  return (
    <div className="pb-20 lg:pb-24">
      <img
        src={data.secondaryImage || data.heroImage}
        alt=""
        fetchPriority="high"
        className="h-72 w-full object-cover sm:h-[460px]"
      />
      <div className={`mt-14 grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-20 ${wrap}`}>
        <div>
          <Eyebrow>{data.aboutLabel}</Eyebrow>
          <Title as="h1" size="column" className="mt-5">
            {data.aboutHeadline}
          </Title>
        </div>
        <Paragraphs className="text-lg text-(--muted)" />
      </div>
      <div className="mt-16 bg-(--surface) py-12">
        <Numbers className={`grid grid-cols-2 gap-8 sm:grid-cols-4 ${wrap}`} />
      </div>
      <Quotes className={`mt-12 grid gap-x-14 lg:grid-cols-2 ${wrap}`} />
    </div>
  );
}
