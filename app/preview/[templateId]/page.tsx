import type { Metadata } from "next";
import { notFound } from "next/navigation";
import FullPreview from "../../../components/preview/FullPreview";
import { getTemplateById, TEMPLATES } from "../../../lib/templates/registry";

export function generateStaticParams() {
  return TEMPLATES.map((t) => ({ templateId: t.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ templateId: string }>;
}): Promise<Metadata> {
  const template = getTemplateById((await params).templateId);
  return {
    title: template ? `${template.name} preview | Leafront` : "Preview | Leafront",
    // Sample businesses shouldn't show up in search results.
    robots: { index: false, follow: true },
  };
}

export default async function TemplatePreviewPage({
  params,
}: {
  params: Promise<{ templateId: string }>;
}) {
  const template = getTemplateById((await params).templateId);
  if (!template) notFound();
  return <FullPreview templateId={template.id} />;
}
