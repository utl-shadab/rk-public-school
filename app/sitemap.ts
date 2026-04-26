import type { MetadataRoute } from "next";
import { siteConfig } from "@/services/site-config";
import { classes, classFilters, galleryCategories } from "@/services/site-content";

const routes = [
  "",
  "/about",
  "/admissions",
  "/academics",
  "/parent-desk",
  "/documents",
  "/notices",
  "/gallery",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date("2026-04-26T00:00:00.000Z");

  const classRoutes = classes.map((item) => `/academics/${item.slug}`);
  const documentRoutes = classFilters
    .filter((item) => item.slug !== "all")
    .map((item) => `/documents/${item.slug}`);
  const galleryRoutes = galleryCategories
    .filter((item) => item.slug !== "all")
    .map((item) => `/gallery/${item.slug}`);

  return [...routes, ...classRoutes, ...documentRoutes, ...galleryRoutes].map(
    (route, index) => ({
      url: `${siteConfig.baseUrl}${route}`,
      lastModified: now,
      changeFrequency: index === 0 ? "weekly" : "monthly",
      priority: index === 0 ? 1 : 0.72,
    }),
  );
}
