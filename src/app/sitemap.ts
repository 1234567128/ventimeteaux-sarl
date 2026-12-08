import type { MetadataRoute } from "next";
import { categories, productHref, products } from "@/lib/products";
import { mainNav, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [...mainNav.map((n) => n.href), "/devis"];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p === "/" ? "" : p}`, priority: p === "/" ? 1 : 0.8 })),
    ...categories.map((c) => ({ url: `${site.url}/produits/${c.slug}`, priority: 0.7 })),
    ...products.map((p) => ({ url: `${site.url}${productHref(p)}`, priority: 0.6 })),
  ];
}
