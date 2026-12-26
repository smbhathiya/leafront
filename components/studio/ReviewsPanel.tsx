"use client";

import React from "react";
import { Plus, Trash2 } from "lucide-react";
import { BusinessData, FaqItem, TestimonialItem } from "../../lib/templates/types";

type Update = <K extends keyof BusinessData>(key: K, value: BusinessData[K]) => void;

const CARD = "space-y-2 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-3.5";

function PanelHeader({ title, action, onAdd }: { title: string; action: string; onAdd: () => void }) {
  return (
    <div className="flex items-center justify-between">
      <h3 className="text-xs font-bold text-zinc-200">{title}</h3>
      <button
        type="button"
        onClick={onAdd}
        className="inline-flex min-h-9 items-center gap-1 rounded-lg border border-white/10 px-3 font-medium text-zinc-200 hover:border-white/30"
      >
        <Plus className="h-3.5 w-3.5" />
        {action}
      </button>
    </div>
  );
}

function RemoveButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex min-h-9 items-center gap-1.5 text-zinc-400 hover:text-rose-300"
    >
      <Trash2 className="h-3.5 w-3.5" />
      {label}
    </button>
  );
}

export default function ReviewsPanel({
  data,
  update,
  inputClass,
}: {
  data: BusinessData;
  update: Update;
  inputClass: string;
}) {
  const setReview = (id: string, patch: Partial<TestimonialItem>) =>
    update("testimonials", data.testimonials.map((t) => (t.id === id ? { ...t, ...patch } : t)));
  const setFaq = (id: string, patch: Partial<FaqItem>) =>
    update("faqs", data.faqs.map((f) => (f.id === id ? { ...f, ...patch } : f)));

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <PanelHeader
          title="Customer reviews"
          action="Add review"
          onAdd={() =>
            update("testimonials", [
              ...data.testimonials,
              { id: `t-${Date.now()}`, quote: "What they said", author: "Customer name", role: "Role" },
            ])
          }
        />
        <p className="leading-relaxed text-zinc-400">
          The samples are placeholders. Replace them with real reviews, or remove them to hide the
          section.
        </p>
        {data.testimonials.map((t) => (
          <div key={t.id} className={CARD}>
            <textarea
              rows={3}
              aria-label="Review"
              value={t.quote}
              onChange={(e) => setReview(t.id, { quote: e.target.value })}
              className={inputClass}
            />
            <input
              aria-label="Name"
              value={t.author}
              onChange={(e) => setReview(t.id, { author: e.target.value })}
              className={inputClass}
            />
            <div className="grid grid-cols-2 gap-2">
              <input
                aria-label="Role"
                placeholder="Role"
                value={t.role}
                onChange={(e) => setReview(t.id, { role: e.target.value })}
                className={inputClass}
              />
              <input
                aria-label="Company"
                placeholder="Company"
                value={t.company ?? ""}
                onChange={(e) => setReview(t.id, { company: e.target.value })}
                className={inputClass}
              />
            </div>
            <RemoveButton
              label="Remove review"
              onClick={() => update("testimonials", data.testimonials.filter((x) => x.id !== t.id))}
            />
          </div>
        ))}
      </div>

      <div className="space-y-3">
        <PanelHeader
          title="Questions and answers"
          action="Add question"
          onAdd={() =>
            update("faqs", [
              ...data.faqs,
              { id: `f-${Date.now()}`, question: "New question", answer: "Your answer" },
            ])
          }
        />
        {data.faqs.map((f) => (
          <div key={f.id} className={CARD}>
            <input
              aria-label="Question"
              value={f.question}
              onChange={(e) => setFaq(f.id, { question: e.target.value })}
              className={inputClass}
            />
            <textarea
              rows={3}
              aria-label="Answer"
              value={f.answer}
              onChange={(e) => setFaq(f.id, { answer: e.target.value })}
              className={inputClass}
            />
            <RemoveButton
              label="Remove question"
              onClick={() => update("faqs", data.faqs.filter((x) => x.id !== f.id))}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
