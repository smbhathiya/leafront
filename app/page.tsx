import GalleryClient from "../components/gallery/GalleryClient";
import { allPages } from "../components/templates/site/pages";
import { BUSINESS_CATEGORIES } from "../lib/templates/categories";
import { CATEGORY_DEFAULTS } from "../lib/templates/defaults";
import { BusinessCategoryId } from "../lib/templates/types";

const pages = Object.fromEntries(
  BUSINESS_CATEGORIES.map(({ id }) => {
    const all = allPages(CATEGORY_DEFAULTS[id]);
    const names = all.filter((p) => !p.item).map((p) => p.label);
    const list = all.find((p) => p.id === "offerings");
    const details = all.some((p) => p.item);
    return [id, details && list ? [...names, `plus one for each entry in ${list.label}`] : names];
  })
) as Record<BusinessCategoryId, string[]>;

export default function HomePage() {
  return <GalleryClient pages={pages} />;
}
