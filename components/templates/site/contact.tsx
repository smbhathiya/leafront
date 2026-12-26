"use client";

import React from "react";
import { EmailLink, PhoneLink, solid } from "../shared";
import { Photo, Title, useSite, useStyle } from "./context";

const mapUrl = (address: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

/** Opens the visitor's email app with the message filled in, so no server is needed. */
function MessageForm() {
  const { data, theme } = useSite();
  const { button, look } = useStyle();
  const field = `mt-1.5 w-full border border-(--muted) bg-(--bg) px-4 py-3 text-base text-(--text) outline-none focus:border-(--accent-text) focus:ring-1 focus:ring-(--accent-text) ${
    look === "soft" ? "rounded-xl" : look === "technical" ? "rounded-md" : ""
  }`;
  function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const subject = `Message from ${form.get("name")}`;
    const body = `${form.get("message")}\n\n${form.get("name")}\n${form.get("phone") || ""}`;
    window.location.href = `mailto:${data.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }
  return (
    <form onSubmit={send} className="space-y-5">
      <label className="block text-sm font-semibold">
        Name
        <input name="name" required autoComplete="name" className={field} />
      </label>
      <label className="block text-sm font-semibold">
        Phone (optional)
        <input name="phone" type="tel" autoComplete="tel" className={field} />
      </label>
      <label className="block text-sm font-semibold">
        Message
        <textarea name="message" required rows={5} className={field} />
      </label>
      <button
        type="submit"
        className={`inline-flex min-h-12 items-center px-7 text-sm font-semibold hover:opacity-85 ${button}`}
        style={solid(theme.accent)}
      >
        Write email
      </button>
      <p className="text-sm text-(--muted)">This opens your email app with the message ready to send.</p>
    </form>
  );
}

function Details({ className = "", large = false }: { className?: string; large?: boolean }) {
  const { data } = useSite();
  const { rule, small } = useStyle();
  const rows: [string, React.ReactNode][] = [
    ["Phone", <PhoneLink key="p" phone={data.phone} />],
    ["Email", <EmailLink key="e" email={data.email} />],
    [
      "Address",
      <a
        key="a"
        href={mapUrl(data.address)}
        target="_blank"
        rel="noreferrer"
        className="underline underline-offset-4 hover:no-underline"
      >
        {data.address}
      </a>,
    ],
    ["Hours", data.hours],
  ];
  return (
    <dl className={className}>
      {rows.map(([label, value]) => (
        <div key={label} className={`min-w-0 py-5 ${rule}`}>
          <dt className={`${small} text-(--muted)`}>{label}</dt>
          <dd className={`mt-1.5 break-words ${large ? "text-lg sm:text-2xl" : "text-base"}`}>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function Intro({ size = "md" }: { size?: "md" | "lg" | "xl" }) {
  const { data } = useSite();
  return (
    <>
      <Title as="h1" size={size}>
        {data.ctaHeadline}
      </Title>
      <p className="mt-5 max-w-[56ch] text-lg leading-relaxed text-(--muted)">{data.ctaSubheadline}</p>
    </>
  );
}

/** Details on the left, form on the right. */
export function ContactSplit() {
  const { wrap, panel } = useStyle();
  return (
    <div className={`grid gap-12 py-14 lg:grid-cols-2 lg:gap-20 lg:py-20 ${wrap}`}>
      <div>
        <Intro />
        <Details className="mt-10" />
      </div>
      <div className={`p-6 sm:p-10 lg:self-start ${panel}`}>
        <MessageForm />
      </div>
    </div>
  );
}

/** Very large details, no form. */
export function ContactDirect() {
  const { wrap } = useStyle();
  return (
    <div className={`py-16 lg:py-24 ${wrap}`}>
      <Intro size="xl" />
      <Details large className="mt-14 grid gap-x-14 lg:grid-cols-2" />
    </div>
  );
}

/** Photo beside the form, details in a row underneath. */
export function ContactPhoto() {
  const { data } = useSite();
  const { wrap } = useStyle();
  return (
    <div className={`py-12 lg:py-16 ${wrap}`}>
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <Photo first src={data.heroImage} alt="" className="h-64 w-full sm:h-96 lg:h-full lg:min-h-[640px]" />
        <div>
          <Intro />
          <div className="mt-10">
            <MessageForm />
          </div>
        </div>
      </div>
      <Details className="mt-14 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4" />
    </div>
  );
}

/** Everything in one centered column. */
export function ContactColumn() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-16 lg:py-24">
      <div className="text-center [&_p]:mx-auto">
        <Intro />
      </div>
      <div className="mt-12">
        <MessageForm />
      </div>
      <Details className="mt-14" />
    </div>
  );
}
