import type { MetadataRoute } from "next";

import { designerThemeStates } from "@/data/designer-themes";
import { elphinoProducts } from "@/data/elphino-products";
import { elphinoThemeCollections } from "@/data/elphino-theme-collections";

const BASE = "https://theoutfitco.online";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticPaths = [
    "", "/elphino/collections", "/elphino/women", "/elphino/puzzle", "/elphino/designer", "/elphino/designer-themes", "/elphino/themes",
    "/elphino/designer-themes/zen-samurai", "/elphino/designer-themes/cosmic-journey", "/elphino/designer-themes/geocraft", "/elphino/designer-themes/botanica",
    "/walker", "/walker/collections", "/try-on",
    "/about", "/contact", "/help", "/shipping", "/returns", "/size-guide", "/terms", "/privacy", "/cookies",
  ];
  return [
    ...staticPaths.map((path) => ({ url: `${BASE}${path}`, lastModified: now, changeFrequency: "weekly" as const, priority: path === "" ? 1 : 0.7 })),
    ...elphinoThemeCollections.map(({ slug }) => ({ url: `${BASE}/elphino/themes/${slug}`, lastModified: now })),
    ...designerThemeStates.map((state) => ({ url: `${BASE}/elphino/designer-themes/${state.slug}`, lastModified: now })),
    ...designerThemeStates.flatMap((state) => state.designs.map((design) => ({ url: `${BASE}/elphino/designer-themes/${state.slug}/${design.slug}`, lastModified: now }))),
    ...elphinoProducts.map((product) => ({ url: `${BASE}/elphino/products/${product.id}`, lastModified: now })),
  ];
}
