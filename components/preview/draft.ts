import { BusinessData } from "../../lib/templates/types";

const DRAFT_KEY = "leafront:preview-draft";

/** Hands the Studio's current edits to the full-page preview tab. */
export function saveDraft(templateId: string, data: BusinessData) {
  window.localStorage.setItem(DRAFT_KEY, JSON.stringify({ templateId, data }));
}

export function readDraftJson(): string | null {
  return window.localStorage.getItem(DRAFT_KEY);
}

export function subscribeToDraft(onChange: () => void) {
  window.addEventListener("storage", onChange);
  return () => window.removeEventListener("storage", onChange);
}
