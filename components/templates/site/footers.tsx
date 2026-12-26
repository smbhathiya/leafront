"use client";

import React from "react";
import { BusinessData } from "../../../lib/templates/types";
import { EmailLink, PhoneLink } from "../shared";
import { Button, PathLink, Title, useSite, useStyle } from "./context";
import { mainPages } from "./pages";

const SOCIAL_LABELS: Record<keyof BusinessData["socials"], string> = {
  website: "Website",
  twitter: "X",
  instagram: "Instagram",
  linkedin: "LinkedIn",
  github: "GitHub",
};

const LINK = "inline-flex min-h-11 items-center underline-offset-4 hover:underline lg:min-h-8";

function PageLinks() {
  const { data } = useSite();
  return mainPages(data).map((p) => (
    <PathLink key={p.path} path={p.path} className={LINK}>
      {p.label}
    </PathLink>
  ));
}

function SocialLinks() {
  const { data } = useSite();
  return (Object.keys(SOCIAL_LABELS) as (keyof BusinessData["socials"])[])
    .filter((key) => data.socials[key])
    .map((key) => (
      <a key={key} href={data.socials[key]} target="_blank" rel="noreferrer" className={LINK}>
        {SOCIAL_LABELS[key]}
      </a>
    ));
}

function Address({ className = "" }: { className?: string }) {
  const { data } = useSite();
  return (
    <address className={`flex flex-col gap-2 leading-relaxed not-italic ${className}`}>
      <span>{data.address}</span>
      <span>{data.hours}</span>
      <span>
        <PhoneLink phone={data.phone} />
      </span>
      <span>
        <EmailLink email={data.email} />
      </span>
    </address>
  );
}

function Copyright() {
  const { data } = useSite();
  return (
    <span>
      © {new Date().getFullYear()} {data.businessName}
    </span>
  );
}

/** Columns: about, pages, contact, social. */
export function FooterColumns() {
  const { data, logo } = useSite();
  const { wrap } = useStyle();
  return (
    <footer className="border-t border-(--line) bg-(--surface) py-14 text-sm text-(--muted)">
      <div className={`grid gap-10 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1.6fr_1fr] ${wrap}`}>
        <div className="space-y-4">
          <div className="text-(--text)">{logo}</div>
          <p className="max-w-xs leading-relaxed">{data.tagline}</p>
          <p>
            <Copyright />
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-col items-start">
          <PageLinks />
        </nav>
        <Address className="pt-1.5" />
        <div className="flex flex-col items-start">
          <SocialLinks />
        </div>
      </div>
    </footer>
  );
}

/** The business name across the full width. */
export function FooterWordmark() {
  const { data, theme } = useSite();
  const size = `${Math.min(17, 128 / Math.max(data.logoText.length, 5) / (theme.look === "bold" ? 1.45 : 1))}vw`;
  return (
    <footer className="overflow-hidden border-t border-(--line) bg-(--bg) pt-14 text-sm text-(--muted)">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-10 px-6 md:flex-row">
        <Address />
        <nav aria-label="Footer" className="grid grid-cols-[auto_auto] content-start gap-x-10">
          <PageLinks />
        </nav>
        <div className="flex flex-col items-start">
          <SocialLinks />
          <Copyright />
        </div>
      </div>
      <p
        aria-hidden="true"
        className="mt-12 -mb-[0.16em] text-center leading-none whitespace-nowrap text-(--text)"
        style={{ fontFamily: theme.headingFont, fontSize: size, fontWeight: theme.look === "editorial" ? 500 : 800 }}
      >
        {data.logoText}
      </p>
    </footer>
  );
}

/** Everything on a centered axis. */
export function FooterCentered() {
  const { data, logo } = useSite();
  return (
    <footer className="border-t border-(--line) bg-(--bg) px-6 py-16 text-center text-sm text-(--muted)">
      <div className="flex justify-center text-(--text)">{logo}</div>
      <p className="mx-auto mt-4 max-w-md">{data.tagline}</p>
      <nav aria-label="Footer" className="mt-7 flex flex-wrap justify-center gap-x-7">
        <PageLinks />
      </nav>
      <Address className="mt-7 items-center" />
      <div className="mt-6 flex flex-wrap items-center justify-center gap-x-7">
        <SocialLinks />
      </div>
      <p className="mt-6">
        <Copyright />
      </p>
    </footer>
  );
}

/** Large invitation on the left, details on the right. */
export function FooterInvite() {
  const { data, page } = useSite();
  const { wrap, rule } = useStyle();
  // The contact page already says this at the top.
  const invite = page.id !== "contact";
  return (
    <footer className={`bg-(--surface) pb-8 text-sm text-(--muted) ${invite ? "pt-20" : "pt-8"}`}>
      {invite && (
        <div className={`grid gap-12 lg:grid-cols-[1.6fr_1fr] ${wrap}`}>
          <div>
            <Title as="p" size="lg" className="max-w-2xl text-(--text)">
              {data.ctaHeadline}
            </Title>
            <div className="mt-8">
              <Button to="contact">{data.primaryCta}</Button>
            </div>
          </div>
          <Address className="lg:pt-3" />
        </div>
      )}
      <div className={`${invite ? "mt-16" : ""} ${wrap}`}>
        <div className={`flex flex-col gap-x-8 gap-y-3 pt-5 lg:flex-row lg:items-center ${rule}`}>
          <Copyright />
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 lg:mx-auto">
            <PageLinks />
          </nav>
          <div className="flex flex-wrap gap-x-6">
            <SocialLinks />
          </div>
        </div>
      </div>
    </footer>
  );
}

/** Ruled boxes, edge to edge. */
export function FooterCells() {
  const { data, logo } = useSite();
  const { look } = useStyle();
  const t = look === "bold" ? "border-t-2" : "border-t";
  const cell = `p-6 lg:p-8 border-(--line) ${t} ${look === "bold" ? "lg:border-l-2" : "lg:border-l"} lg:first:border-l-0`;
  return (
    <footer className="bg-(--bg) text-sm text-(--muted)">
      <div className="grid md:grid-cols-2 lg:grid-cols-4">
        <div className={`flex flex-col justify-between gap-8 ${cell}`}>
          <div className="text-(--text)">{logo}</div>
          <Copyright />
        </div>
        <nav aria-label="Footer" className={`grid grid-cols-2 content-start ${cell}`}>
          <PageLinks />
        </nav>
        <div className={cell}>
          <Address />
        </div>
        <div className={`flex flex-col items-start justify-between gap-6 ${cell}`}>
          <p className="leading-relaxed">{data.tagline}</p>
          <div className="flex flex-wrap gap-x-5">
            <SocialLinks />
          </div>
        </div>
      </div>
    </footer>
  );
}

/** Two quiet lines. */
export function FooterLine() {
  const { data } = useSite();
  const { wrap } = useStyle();
  return (
    <footer className="border-t border-(--line) bg-(--bg) py-8 text-sm text-(--muted)">
      <div className={`flex flex-col gap-x-10 gap-y-3 lg:flex-row lg:items-center lg:justify-between ${wrap}`}>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6">
          <PageLinks />
        </nav>
        <div className="flex flex-wrap gap-x-6">
          <SocialLinks />
        </div>
      </div>
      <div className={`mt-4 flex flex-col gap-x-6 gap-y-2 sm:flex-row sm:flex-wrap ${wrap}`}>
        <Copyright />
        <span>{data.address}</span>
        <PhoneLink phone={data.phone} />
        <EmailLink email={data.email} />
      </div>
    </footer>
  );
}
