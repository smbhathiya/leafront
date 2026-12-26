import type { Metadata } from "next";
import { notFound } from "next/navigation";
import FullPreview from "../../../../components/preview/FullPreview";
import { allPages, findPage } from "../../../../components/templates/site/pages";
import { CATEGORY_DEFAULTS } from "../../../../lib/templates/defaults";
import { getTemplateById, TEMPLATES } from "../../../../lib/templates/registry";

interface Props {
  params: Promise<{ templateId: string; slug?: string[] }>;
}

export function generateStaticParams() {
  return TEMPLATES.flatMap((t) =>
    allPages(CATEGORY_DEFAULTS[t.category]).map((page) => ({
      templateId: t.id,
      slug: page.path.split("/").filter(Boolean),
    }))
  );
}

function pathOf(slug: string[] = []) {
  return `/${slug.map(decodeURIComponent).join("/")}`;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { templateId, slug } = await params;
  const template = getTemplateById(templateId);
  const page = template && findPage(CATEGORY_DEFAULTS[template.category], pathOf(slug));
  return {
    title: template
      ? `${page ? `${page.label}, ` : ""}${template.name} preview | Leafront`
      : "Preview | Leafront",
    // Sample businesses shouldn't show up in search results.
    robots: { index: false, follow: true },
  };
}

export default async function TemplatePreviewPage({ params }: Props) {
  const { templateId, slug } = await params;
  const template = getTemplateById(templateId);
  if (!template) notFound();
  const path = pathOf(slug);
  if (!findPage(CATEGORY_DEFAULTS[template.category], path)) notFound();
  return <FullPreview templateId={template.id} path={path} />;
}
