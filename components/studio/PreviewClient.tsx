"use client";

import { useEffect, useState } from "react";
import TemplateRenderer from "../templates/TemplateRenderer";
import { PREVIEW_READY, PREVIEW_UPDATE, PreviewUpdateMessage } from "./previewMessages";

/** Renders a template inside the Studio's iframe, driven by messages from the Studio. */
export default function PreviewClient() {
  const [preview, setPreview] = useState<PreviewUpdateMessage | null>(null);
  const templateId = preview?.templateId;

  useEffect(() => {
    function handleMessage(event: MessageEvent) {
      if (event.origin !== window.location.origin || event.source !== window.parent) return;
      if (event.data?.type === PREVIEW_UPDATE) setPreview(event.data);
    }
    window.addEventListener("message", handleMessage);
    window.parent.postMessage({ type: PREVIEW_READY }, window.location.origin);
    return () => window.removeEventListener("message", handleMessage);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [templateId]);

  if (!preview) return null;
  return <TemplateRenderer templateId={preview.templateId} data={preview.data} />;
}
