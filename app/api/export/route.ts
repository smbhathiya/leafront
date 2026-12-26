import { NextRequest, NextResponse } from "next/server";
import { getTemplateById } from "../../../lib/templates/registry";
import { CATEGORY_DEFAULTS } from "../../../lib/templates/defaults";
import { buildNextProjectZip } from "../../../lib/exporter/buildNextProjectZip";
import { BusinessData } from "../../../lib/templates/types";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as { templateId?: string };

    if (!body.templateId) {
      return NextResponse.json(
        { error: "Missing templateId" },
        { status: 400 }
      );
    }

    const template = getTemplateById(body.templateId);
    if (!template) {
      return NextResponse.json(
        { error: `Unknown template: ${body.templateId}` },
        { status: 404 }
      );
    }

    const data: BusinessData = {
      ...CATEGORY_DEFAULTS[template.category],
      accentColor: template.defaultAccent,
      businessType: template.category,
    };
    const { buffer, filename } = await buildNextProjectZip(template, data);

    return new NextResponse(Buffer.from(buffer), {
      status: 200,
      headers: {
        "Content-Type": "application/zip",
        "Content-Disposition": `attachment; filename="${filename}"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error("ZIP export error:", error);
    return NextResponse.json(
      { error: "Failed to generate Next.js ZIP archive." },
      { status: 500 }
    );
  }
}
