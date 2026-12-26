import type { Metadata } from "next";
import { notFound } from "next/navigation";
import StudioClient from "../../../components/studio/StudioClient";
import { getTemplateById, TEMPLATES } from "../../../lib/templates/registry";

export function generateStaticParams() {
  return TEMPLATES.map((t) => ({ templateId: t.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ templateId: string }>;
}): Promise<Metadata> {
  const { templateId } = await params;
  const template = getTemplateById(templateId);
  if (!template) return {};
  return {
    title: `${template.name} — Free Next.js Template | LaunchCraft`,
    description: template.description,
    alternates: { canonical: `/studio/${template.id}` },
  };
}

export default async function StudioPage({
  params,
}: {
  params: Promise<{ templateId: string }>;
}) {
  const { templateId } = await params;
  const template = getTemplateById(templateId);
  if (!template) {
    notFound();
  }
  return <StudioClient templateId={template.id} />;
}
