import { BusinessCategoryId, BusinessData, OfferingItem } from "../../../lib/templates/types";

export type PageId = "home" | "offerings" | "pricing" | "about" | "faq" | "contact";

export interface SitePage {
  id: PageId;
  /** Address on the finished site, e.g. "/menu". */
  path: string;
  label: string;
  /** Set on the page of a single service, project, property or product. */
  item?: OfferingItem;
}

type Entry = [slug: string, label: string];

interface SiteMap {
  offerings: Entry;
  pricing: Entry;
  about: Entry;
  contact: Entry;
  /** Whether every offering gets a page of its own. */
  details: boolean;
  /** Where the two main buttons lead. */
  primary: PageId;
  secondary: PageId;
}

const SITE_MAPS: Record<BusinessCategoryId, SiteMap> = {
  saas: {
    offerings: ["features", "Features"],
    pricing: ["pricing", "Pricing"],
    about: ["about", "About"],
    contact: ["contact", "Contact"],
    details: true,
    primary: "pricing",
    secondary: "offerings",
  },
  restaurant: {
    offerings: ["menu", "Menu"],
    pricing: ["experiences", "Experiences"],
    about: ["our-story", "Our Story"],
    contact: ["reservations", "Reservations"],
    details: false,
    primary: "contact",
    secondary: "offerings",
  },
  agency: {
    offerings: ["work", "Work"],
    pricing: ["services", "Services"],
    about: ["studio", "Studio"],
    contact: ["contact", "Contact"],
    details: true,
    primary: "contact",
    secondary: "offerings",
  },
  "real-estate": {
    offerings: ["properties", "Properties"],
    pricing: ["advisory", "Advisory"],
    about: ["about", "About"],
    contact: ["contact", "Contact"],
    details: true,
    primary: "offerings",
    secondary: "contact",
  },
  healthcare: {
    offerings: ["treatments", "Treatments"],
    pricing: ["memberships", "Memberships"],
    about: ["our-care", "Our Care"],
    contact: ["book", "Book a Visit"],
    details: true,
    primary: "contact",
    secondary: "offerings",
  },
  fitness: {
    offerings: ["programs", "Programs"],
    pricing: ["memberships", "Memberships"],
    about: ["the-club", "The Club"],
    contact: ["visit", "Visit"],
    details: true,
    primary: "contact",
    secondary: "offerings",
  },
  ecommerce: {
    offerings: ["shop", "Shop"],
    pricing: ["sets", "Sets"],
    about: ["our-craft", "Our Craft"],
    contact: ["contact", "Contact"],
    details: true,
    primary: "offerings",
    secondary: "about",
  },
  consulting: {
    offerings: ["practice-areas", "Practice Areas"],
    pricing: ["engagements", "Engagements"],
    about: ["firm", "The Firm"],
    contact: ["contact", "Contact"],
    details: true,
    primary: "contact",
    secondary: "offerings",
  },
  education: {
    offerings: ["curriculum", "Curriculum"],
    pricing: ["tuition", "Tuition"],
    about: ["about", "About"],
    contact: ["apply", "Apply"],
    details: true,
    primary: "contact",
    secondary: "offerings",
  },
  hospitality: {
    offerings: ["stays", "Stays"],
    pricing: ["packages", "Packages"],
    about: ["the-place", "The Place"],
    contact: ["availability", "Availability"],
    details: true,
    primary: "contact",
    secondary: "offerings",
  },
};

export function siteMap(data: BusinessData): SiteMap {
  return SITE_MAPS[data.businessType];
}

function slugify(text: string): string {
  return (
    text
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "item"
  );
}

/** The last part of an item's address. Items with the same title get a number. */
export function itemSlug(data: BusinessData, item: OfferingItem): string {
  const base = slugify(item.title);
  const twins = data.offerings.filter((o) => slugify(o.title) === base);
  const position = twins.findIndex((o) => o.id === item.id);
  return position > 0 ? `${base}-${position + 1}` : base;
}

export function hasDetails(data: BusinessData): boolean {
  return siteMap(data).details;
}

/** The site's main pages, in menu order. */
export function mainPages(data: BusinessData): SitePage[] {
  const map = siteMap(data);
  const page = (id: "offerings" | "pricing" | "about" | "contact"): SitePage => ({
    id,
    path: `/${map[id][0]}`,
    label: map[id][1],
  });
  const pages: SitePage[] = [{ id: "home", path: "/", label: "Home" }];
  if (data.offerings.length > 0) pages.push(page("offerings"));
  if (data.pricingTiers.length > 0) pages.push(page("pricing"));
  pages.push(page("about"));
  if (data.faqs.length > 0) pages.push({ id: "faq", path: "/faq", label: "FAQ" });
  pages.push(page("contact"));
  return pages;
}

/** Every page of the site, including one per offering. */
export function allPages(data: BusinessData): SitePage[] {
  const pages = mainPages(data);
  const list = pages.find((p) => p.id === "offerings");
  if (!list || !hasDetails(data)) return pages;
  const items = data.offerings.map((item): SitePage => ({
    id: "offerings",
    path: `${list.path}/${itemSlug(data, item)}`,
    label: item.title,
    item,
  }));
  return [...pages, ...items];
}

export function findPage(data: BusinessData, path: string): SitePage | undefined {
  return allPages(data).find((p) => p.path === path);
}

/** Address of a main page, or of the closest page if that one isn't on the site. */
export function pathOf(data: BusinessData, id: PageId | "primary" | "secondary"): string {
  const map = siteMap(data);
  const target = id === "primary" ? map.primary : id === "secondary" ? map.secondary : id;
  const pages = mainPages(data);
  return (pages.find((p) => p.id === target) ?? pages[pages.length - 1]).path;
}

export function itemPath(data: BusinessData, item: OfferingItem): string {
  const list = pathOf(data, "offerings");
  return hasDetails(data) ? `${list}/${itemSlug(data, item)}` : list;
}
