"use client";

import React, { createContext, useCallback, useContext, useState } from "react";
import { CATEGORY_DEFAULTS } from "../../lib/templates/defaults";
import { BusinessData, TemplateMeta } from "../../lib/templates/types";

interface StudioDraft {
  template: TemplateMeta;
  data: BusinessData;
}

const StudioDraftContext = createContext<
  [StudioDraft | null, React.Dispatch<React.SetStateAction<StudioDraft | null>>] | null
>(null);

/**
 * Holds the user's edits above the [templateId] page, which Next.js remounts on
 * every template switch.
 */
export default function StudioDraftProvider({ children }: { children: React.ReactNode }) {
  const state = useState<StudioDraft | null>(null);
  return <StudioDraftContext.Provider value={state}>{children}</StudioDraftContext.Provider>;
}

function resolveData(draft: StudioDraft | null, template: TemplateMeta): BusinessData {
  if (draft?.template.id === template.id) return draft.data;
  // Edits carry over between templates of one category; each keeps its own accent.
  const base =
    draft?.template.category === template.category
      ? draft.data
      : CATEGORY_DEFAULTS[template.category];
  return { ...base, accentColor: template.defaultAccent };
}

export function useStudioData(template: TemplateMeta) {
  const context = useContext(StudioDraftContext);
  if (!context) throw new Error("useStudioData must be used inside StudioDraftProvider");
  const [draft, setDraft] = context;

  const setData = useCallback(
    (update: (prev: BusinessData) => BusinessData) =>
      setDraft((prev) => ({ template, data: update(resolveData(prev, template)) })),
    [setDraft, template]
  );

  return [resolveData(draft, template), setData] as const;
}
