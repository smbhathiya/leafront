"use client";

import React from "react";
import { Check } from "lucide-react";
import { PricingTier } from "../../../lib/templates/types";
import { Button, Title, useSite, useStyle } from "./context";

/** Ways to show plans, packages or services. `heading` adds a title for the home page. */
export interface PlansProps {
  heading?: boolean;
}

function Features({ tier, className = "" }: { tier: PricingTier; className?: string }) {
  return (
    <ul className={`space-y-2.5 text-sm ${className}`}>
      {tier.features.map((f, i) => (
        <li key={i} className="flex gap-2.5">
          <Check className="mt-0.5 h-4 w-4 shrink-0 text-(--accent-text)" />
          {f}
        </li>
      ))}
    </ul>
  );
}

function Price({ tier, size = "md" }: { tier: PricingTier; size?: "sm" | "md" | "lg" }) {
  return (
    <div className="flex flex-wrap items-baseline gap-x-2">
      <Title as="p" size={size}>
        {tier.price}
      </Title>
      <span className="text-sm text-(--muted)">{tier.period}</span>
    </div>
  );
}

function Wrap({ heading, children }: PlansProps & { children: React.ReactNode }) {
  const { data } = useSite();
  const { wrap } = useStyle();
  return (
    <section className={heading ? "py-20 lg:py-24" : "pb-20 lg:pb-24"}>
      <div className={wrap}>
        {heading && <Title className="mb-10 max-w-2xl">{data.pricingHeadline}</Title>}
        {children}
      </div>
    </section>
  );
}

/** One row per plan. */
export function PlansRows({ heading }: PlansProps) {
  const { data } = useSite();
  const { rule } = useStyle();
  return (
    <Wrap heading={heading}>
      {data.pricingTiers.map((tier) => (
        <article key={tier.id} className={`grid gap-6 py-10 lg:grid-cols-[1.2fr_1.2fr_auto] lg:gap-12 ${rule}`}>
          <div>
            <Title as={heading ? "h3" : "h2"} size="sm">
              {tier.name}
            </Title>
            <p className="mt-2 text-base leading-relaxed text-(--muted)">{tier.description}</p>
          </div>
          <Features tier={tier} className="sm:columns-2 lg:columns-1" />
          <div className="space-y-5 lg:text-right">
            <Price tier={tier} />
            <Button to="contact" plain={!tier.highlighted}>
              {tier.ctaText}
            </Button>
          </div>
        </article>
      ))}
    </Wrap>
  );
}

/** The recommended plan large, the others beside it. */
export function PlansSpotlight({ heading }: PlansProps) {
  const { data } = useSite();
  const { panel, round } = useStyle();
  const main = data.pricingTiers.find((t) => t.highlighted) ?? data.pricingTiers[0];
  if (!main) return null;
  const Name = heading ? "h3" : "h2";
  return (
    <Wrap heading={heading}>
      <div className="grid gap-5 lg:grid-cols-[1.3fr_1fr]">
        <article className={`flex flex-col justify-between gap-10 border-2 border-(--accent-text) p-8 sm:p-12 ${round}`}>
          <div>
            <Title as={Name} size="sm">
              {main.name}
            </Title>
            <p className="mt-2 max-w-md text-base leading-relaxed text-(--muted)">{main.description}</p>
            <div className="mt-8">
              <Price tier={main} size="lg" />
            </div>
            <Features tier={main} className="mt-8 sm:text-base" />
          </div>
          <div>
            <Button to="contact">{main.ctaText}</Button>
          </div>
        </article>
        <div className="grid gap-5">
          {data.pricingTiers
            .filter((t) => t.id !== main.id)
            .map((tier) => (
              <article key={tier.id} className={`p-8 ${panel}`}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                  <Title as={Name} size="xs">
                    {tier.name}
                  </Title>
                  <Price tier={tier} size="sm" />
                </div>
                <p className="mt-2 text-sm leading-relaxed text-(--muted)">{tier.description}</p>
                <Features tier={tier} className="mt-5" />
                <div className="mt-6">
                  <Button to="contact" plain>
                    {tier.ctaText}
                  </Button>
                </div>
              </article>
            ))}
        </div>
      </div>
    </Wrap>
  );
}

/** Joined columns with ruled lines, like a price sheet. */
export function PlansSheet({ heading }: PlansProps) {
  const { data } = useSite();
  const { outline, look, round } = useStyle();
  const side = look === "bold" ? "lg:border-l-2" : "lg:border-l";
  const top = look === "bold" ? "border-t-2 lg:border-t-0" : "border-t lg:border-t-0";
  return (
    <Wrap heading={heading}>
      <div className={`grid overflow-hidden lg:auto-cols-fr lg:grid-flow-col ${outline} ${round}`}>
        {data.pricingTiers.map((tier, i) => (
          <article
            key={tier.id}
            className={`flex flex-col p-8 ${i ? `border-(--line) ${side} ${top}` : ""} ${
              tier.highlighted ? "bg-(--surface)" : ""
            }`}
          >
            <Title as={heading ? "h3" : "h2"} size="xs">
              {tier.name}
            </Title>
            <div className="mt-5">
              <Price tier={tier} />
            </div>
            <p className="mt-4 text-sm leading-relaxed text-(--muted)">{tier.description}</p>
            <Features tier={tier} className="mt-7 mb-9" />
            <div className="mt-auto">
              <Button to="contact" plain={!tier.highlighted}>
                {tier.ctaText}
              </Button>
            </div>
          </article>
        ))}
      </div>
    </Wrap>
  );
}

/** Separate cards, the recommended one raised. */
export function PlansCards({ heading }: PlansProps) {
  const { data } = useSite();
  const { panel } = useStyle();
  return (
    <Wrap heading={heading}>
      <div className="grid gap-5 lg:grid-cols-3 lg:items-center">
        {data.pricingTiers.map((tier) => (
          <article key={tier.id} className={`p-8 ${panel} ${tier.highlighted ? "border-2 border-(--accent-text)! lg:py-14" : ""}`}>
            <Title as={heading ? "h3" : "h2"} size="xs">
              {tier.name}
            </Title>
            <p className="mt-2 text-sm leading-relaxed text-(--muted)">{tier.description}</p>
            <div className="mt-6">
              <Price tier={tier} />
            </div>
            <Features tier={tier} className="my-8" />
            <Button to="contact" plain={!tier.highlighted}>
              {tier.ctaText}
            </Button>
          </article>
        ))}
      </div>
    </Wrap>
  );
}
