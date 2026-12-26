import type { Metadata } from "next";
import { BusinessCategoryId, BusinessData, OfferingItem } from "../../../lib/templates/types";
import { SitePage, findPage, mainPages } from "./pages";

/**
 * Address of the live site, without a trailing slash. Set "siteUrl" in the site
 * data, or the NEXT_PUBLIC_SITE_URL variable. On Vercel it is found by itself.
 */
export function siteUrl(data: BusinessData): string {
  const candidates = [
    process.env.NEXT_PUBLIC_SITE_URL,
    data.siteUrl,
    process.env.VERCEL_PROJECT_PRODUCTION_URL,
  ];
  for (const value of candidates) {
    const text = value?.trim();
    if (!text) continue;
    const url = /^https?:\/\//.test(text) ? text : `https://${text}`;
    if (URL.canParse(url)) return new URL(url).origin;
  }
  return "http://localhost:3000";
}

/** Search results cut descriptions off at around 155 characters. */
function clip(text: string, max = 155): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  return `${clean.slice(0, max - 1).replace(/\s+\S*$/, "").replace(/[,.;:]$/, "")}…`;
}

export function pageSeo(data: BusinessData, page: SitePage): { title: string; description: string } {
  const own = page.item ? undefined : data.pageSeo?.[page.id];
  const place = `${page.label} | ${data.businessName}`;
  const auto = page.item
    ? { title: place, description: `${page.item.description} ${page.item.details ?? ""}` }
    : {
        home: {
          title: data.seoTitle || data.businessName,
          description: data.seoDescription || data.tagline,
        },
        offerings: {
          title: place,
          description: `${data.offeringsHeadline} ${data.offerings.map((o) => o.title).join(", ")}.`,
        },
        pricing: {
          title: place,
          description: `${data.pricingHeadline} ${data.pricingTiers.map((t) => t.name).join(", ")}.`,
        },
        about: { title: place, description: data.aboutDescription },
        faq: {
          title: `Questions and answers | ${data.businessName}`,
          description: data.faqs.map((f) => f.question).join(" "),
        },
        contact: {
          title: place,
          description: `${data.ctaSubheadline} ${data.address}. ${data.phone}`,
        },
      }[page.id];
  return {
    title: own?.title || auto.title,
    description: clip(own?.description || auto.description),
  };
}

export function pageMetadata(data: BusinessData, path: string): Metadata {
  const page = findPage(data, path);
  if (!page) return {};
  const { title, description } = pageSeo(data, page);
  const image = page.item?.image || data.heroImage;
  return {
    metadataBase: new URL(siteUrl(data)),
    title,
    description,
    alternates: { canonical: page.path },
    openGraph: {
      type: "website",
      siteName: data.businessName,
      title,
      description,
      url: page.path,
      images: image ? [{ url: image, alt: page.item?.title ?? data.businessName }] : undefined,
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

/* ---------- Structured data (schema.org) ---------- */

const BUSINESS_TYPES: Record<BusinessCategoryId, string> = {
  saas: "Organization",
  restaurant: "Restaurant",
  agency: "ProfessionalService",
  "real-estate": "RealEstateAgent",
  healthcare: "MedicalClinic",
  fitness: "HealthClub",
  ecommerce: "OnlineStore",
  consulting: "ProfessionalService",
  education: "EducationalOrganization",
  hospitality: "LodgingBusiness",
};

function itemSchema(data: BusinessData, item: OfferingItem, url: string, businessId: string) {
  const common = {
    name: item.title,
    description: item.details ? `${item.description} ${item.details}` : item.description,
    image: item.image,
    url,
  };
  const provider = { "@id": businessId };
  switch (data.businessType) {
    case "ecommerce": {
      const amount = item.price?.match(/^\s*([$€£])\s*([\d,]+(?:\.\d+)?)\s*$/);
      const currency = amount && { $: "USD", "€": "EUR", "£": "GBP" }[amount[1]];
      return {
        "@type": "Product",
        ...common,
        brand: { "@type": "Brand", name: data.businessName },
        offers: amount
          ? {
              "@type": "Offer",
              price: amount[2].replace(/,/g, ""),
              priceCurrency: currency,
              url,
            }
          : undefined,
      };
    }
    case "education":
      return { "@type": "Course", ...common, provider };
    case "agency":
      return { "@type": "CreativeWork", ...common, creator: provider };
    case "real-estate":
      return { "@type": "Residence", ...common };
    case "hospitality":
      return { "@type": "Accommodation", ...common };
    default:
      return { "@type": "Service", ...common, provider };
  }
}

/** Tells search engines what the business is and where each page sits. */
export function StructuredData({ data, path }: { data: BusinessData; path: string }) {
  const page = findPage(data, path);
  if (!page) return null;
  const root = siteUrl(data);
  const businessId = `${root}/#business`;
  const graph: object[] = [];

  if (page.id === "home" || page.id === "contact" || page.id === "about") {
    const links = Object.values(data.socials).filter(Boolean);
    graph.push({
      "@type": BUSINESS_TYPES[data.businessType],
      "@id": businessId,
      name: data.businessName,
      description: data.seoDescription || data.tagline,
      url: root,
      image: data.heroImage,
      email: data.email,
      telephone: data.phone,
      address: data.address,
      sameAs: links.length > 0 ? links : undefined,
    });
  }
  if (page.id === "home") {
    graph.push({ "@type": "WebSite", name: data.businessName, url: root });
  } else {
    const parent = page.item && mainPages(data).find((p) => p.id === "offerings");
    const trail = [mainPages(data)[0], ...(parent ? [parent] : []), page];
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: trail.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: p.label,
        item: `${root}${p.path}`,
      })),
    });
  }
  if (page.id === "faq") {
    graph.push({
      "@type": "FAQPage",
      mainEntity: data.faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    });
  }
  if (page.item) graph.push(itemSchema(data, page.item, `${root}${page.path}`, businessId));

  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph });
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json.replace(/</g, "\\u003c") }}
    />
  );
}
