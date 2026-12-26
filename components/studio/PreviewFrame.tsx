"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { BusinessData } from "../../lib/templates/types";
import { PREVIEW_READY, PREVIEW_UPDATE, PreviewUpdateMessage } from "./previewMessages";

/** Desktop previews are laid out at least this wide, then scaled down to fit. */
const DESKTOP_WIDTH = 1280;
/** Below this the Studio itself is on a phone, so show the template at its real size. */
const MIN_SCALED_WIDTH = 560;

/**
 * Shows the template in an iframe so its responsive breakpoints follow the
 * preview's width instead of the browser window's.
 */
export default function PreviewFrame({
  templateId,
  data,
  desktop,
}: {
  templateId: string;
  data: BusinessData;
  desktop: boolean;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLIFrameElement>(null);
  const [width, setWidth] = useState(0);

  const sendUpdate = useCallback(() => {
    const message: PreviewUpdateMessage = { type: PREVIEW_UPDATE, templateId, data };
    frameRef.current?.contentWindow?.postMessage(message, window.location.origin);
  }, [templateId, data]);

  useEffect(() => {
    function handleMessage(event: MessageEvent) {
      if (event.origin !== window.location.origin) return;
      if (event.source !== frameRef.current?.contentWindow) return;
      if (event.data?.type === PREVIEW_READY) sendUpdate();
    }
    window.addEventListener("message", handleMessage);
    sendUpdate();
    return () => window.removeEventListener("message", handleMessage);
  }, [sendUpdate]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  const scale =
    desktop && width >= MIN_SCALED_WIDTH && width < DESKTOP_WIDTH ? width / DESKTOP_WIDTH : 1;

  return (
    <div ref={containerRef} className="min-h-0 flex-1 overflow-hidden">
      <iframe
        ref={frameRef}
        src="/preview"
        title="Live template preview"
        className="block origin-top-left border-0"
        style={{
          width: `${100 / scale}%`,
          height: `${100 / scale}%`,
          transform: scale === 1 ? undefined : `scale(${scale})`,
        }}
      />
    </div>
  );
}
