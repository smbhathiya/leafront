"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Download } from "lucide-react";
import { downloadTemplate } from "../../lib/downloadTemplate";
import { CATEGORY_DEFAULTS } from "../../lib/templates/defaults";
import { getTemplateById, TEMPLATES } from "../../lib/templates/registry";
import TemplateRenderer from "../templates/TemplateRenderer";
import { RoutingProvider } from "../templates/site/context";

const LABELS = { idle: "Download", busy: "Preparing", failed: "Try again" };

/** A template as a normal website with all its pages. */
export default function FullPreview({ templateId, path }: { templateId: string; path: string }) {
  const template = getTemplateById(templateId) ?? TEMPLATES[0];
  const [status, setStatus] = useState<keyof typeof LABELS>("idle");
  const data = useMemo(
    () => ({ ...CATEGORY_DEFAULTS[template.category], accentColor: template.defaultAccent }),
    [template]
  );
  const routing = useMemo(() => ({ base: `/preview/${template.id}` }), [template.id]);

  async function download() {
    setStatus("busy");
    try {
      await downloadTemplate(template.id);
      setStatus("idle");
    } catch (err) {
      console.error(err);
      setStatus("failed");
    }
  }

  return (
    <>
      <RoutingProvider value={routing}>
        <TemplateRenderer templateId={template.id} data={data} path={path} />
      </RoutingProvider>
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
        <button
          type="button"
          onClick={download}
          disabled={status === "busy"}
          className="flex min-h-11 items-center gap-2 rounded-full bg-white px-4 text-zinc-950 hover:bg-zinc-200 disabled:opacity-70"
        >
          <Download className="h-4 w-4" />
          <span aria-live="polite">{LABELS[status]}</span>
        </button>
      </nav>
    </>
  );
}
