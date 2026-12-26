export type BusinessCategoryId =
  | "saas"
  | "restaurant"
  | "agency"
  | "real-estate"
  | "healthcare"
  | "fitness"
  | "ecommerce"
  | "consulting"
  | "education"
  | "hospitality";

export interface StatItem {
  label: string;
  value: string;
}

export interface OfferingItem {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  /** Longer text for the offering's own page. */
  details?: string;
  /** Short points for the offering's own page. */
  highlights?: string[];
  price?: string;
  badge?: string;
  meta?: string;
  image?: string;
}

export interface PricingTier {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  highlighted?: boolean;
  ctaText: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  company?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface BusinessData {
  /** Decides which pages the site has and what they are called. */
  businessType: BusinessCategoryId;

  // Brand & Visuals
  businessName: string;
  tagline: string;
  logoText: string;
  accentColor: string;
  /** Color mode, for templates that have both palettes. Defaults to "both". */
  appearance?: "light" | "dark" | "both";
  heroImage: string;
  secondaryImage: string;

  // Hero Section
  heroBadge: string;
  heroHeadline: string;
  heroSubheadline: string;
  primaryCta: string;
  secondaryCta: string;

  // Story / About
  aboutLabel: string;
  aboutHeadline: string;
  aboutDescription: string;
  /** Further paragraphs for the about page. */
  aboutBody?: string[];
  stats: StatItem[];

  // Industry Offerings (Services / Menu / Properties / Courses / Products / Rooms)
  offeringsLabel: string;
  offeringsHeadline: string;
  offeringsIntro?: string;
  offerings: OfferingItem[];

  // Pricing / Packages / Memberships
  pricingLabel: string;
  pricingHeadline: string;
  pricingIntro?: string;
  pricingTiers: PricingTier[];

  // Social Proof
  testimonials: TestimonialItem[];

  // FAQ
  faqs: FaqItem[];

  // Contact & Location
  email: string;
  phone: string;
  address: string;
  hours: string;
  ctaHeadline: string;
  ctaSubheadline: string;
  /** Button on the pages of single offerings. */
  ctaLabel?: string;

  // Social Links
  socials: {
    website?: string;
    twitter?: string;
    instagram?: string;
    linkedin?: string;
    github?: string;
  };

  // SEO
  seoTitle: string;
  seoDescription: string;
  /** Address of the live site, used for canonical links and the sitemap. */
  siteUrl?: string;
  /** Titles and descriptions for pages other than home. Written automatically when empty. */
  pageSeo?: Partial<
    Record<"offerings" | "pricing" | "about" | "faq" | "contact" | "home", { title?: string; description?: string }>
  >;
}

export interface TemplateFontSpec {
  display: string;
  body: string;
  mono?: string;
  googleFontsUrl: string;
}

export interface TemplateMeta {
  id: string;
  name: string;
  category: BusinessCategoryId;
  tagline: string;
  description: string;
  aesthetic: string;
  isDark: boolean;
  defaultAccent: string;
  palette: [string, string, string, string];
  tags: string[];
  fonts: TemplateFontSpec;
  /** Relative path from project root to the self-contained component file */
  componentPath: string;
}

export interface CategoryMeta {
  id: BusinessCategoryId;
  name: string;
  shortName: string;
  description: string;
  iconName: string;
  offeringsTerm: string;
  pricingTerm: string;
}
