"use client";

import { useMemo, useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowLeft, PenLine } from "lucide-react";
import { CATEGORY_DEFAULTS } from "../../lib/templates/defaults";
import { getTemplateById, TEMPLATES } from "../../lib/templates/registry";
import { BusinessData } from "../../lib/templates/types";
import TemplateRenderer from "../templates/TemplateRenderer";
import { readDraftJson, subscribeToDraft } from "./draft";

/** A template as a normal, full-page website. "?draft" shows the Studio's edits. */
export default function FullPreview({ templateId }: { templateId: string }) {
  const template = getTemplateById(templateId) ?? TEMPLATES[0];
  const draftJson = useSyncExternalStore(
    subscribeToDraft,
    () => (window.location.search.includes("draft") ? readDraftJson() : null),
    () => null
  );

  const data = useMemo<BusinessData>(() => {
    const defaults = {
      ...CATEGORY_DEFAULTS[template.category],
      accentColor: template.defaultAccent,
    };
    try {
      const draft = draftJson ? JSON.parse(draftJson) : null;
      return draft?.templateId === template.id ? { ...defaults, ...draft.data } : defaults;
    } catch {
      return defaults;
    }
  }, [draftJson, template]);

  return (
    <>
      <TemplateRenderer templateId={template.id} data={data} />
      <nav
        aria-label="Leafront"
        className="fixed bottom-4 left-1/2 z-[60] flex -translate-x-1/2 items-center rounded-full bg-zinc-950 p-1 text-sm font-medium whitespace-nowrap text-white shadow-lg ring-1 ring-white/20"
      >
        <Link
          href="/#templates"
          className="flex min-h-11 items-center gap-2 rounded-full px-4 hover:bg-white/10"
        >
          <ArrowLeft className="h-4 w-4" />
          Templates
        </Link>
        <Link
          href={`/studio/${template.id}`}
          className="flex min-h-11 items-center gap-2 rounded-full bg-white px-4 text-zinc-950 hover:bg-zinc-200"
        >
          <PenLine className="h-4 w-4" />
          Customize
        </Link>
      </nav>
    </>
  );
}
