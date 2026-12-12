import type { APIRoute } from "astro";
import { locales, localizedPath } from "@/i18n/config";
import { pageRoutes, resourceKeys, type PageKey } from "@/i18n/routes";
import { getMacDownloads } from "@/lib/release";
import { formatIsoDate, pageDates } from "@/lib/seo";

export const GET: APIRoute = async ({ site }) => {
  const downloads = await getMacDownloads();
  const latestReleaseDate = [downloads?.arm64?.publishedAt, downloads?.intel?.publishedAt]
    .filter((value): value is string => Boolean(value))
    .map(formatIsoDate)
    .sort()
    .at(-1);

  const pageKeys: PageKey[] = ["home", ...resourceKeys];
  const urls = pageKeys.flatMap((key) => {
    const path = pageRoutes[key];
    const baseModified = pageDates[key].modified;
    const lastmod = key === "home" && latestReleaseDate && latestReleaseDate > baseModified
      ? latestReleaseDate
      : baseModified;

    return locales.map((locale) => {
      const loc = new URL(localizedPath(locale, path), site).href;
      const alternates = locales
        .map((alternate) => {
          const href = new URL(localizedPath(alternate, path), site).href;
          return `    <xhtml:link rel="alternate" hreflang="${alternate.htmlLang}" href="${href}" />`;
        })
        .join("\n");
      const defaultHref = new URL(path, site).href;

      return `  <url>
    <loc>${loc}</loc>
    <lastmod>${lastmod}</lastmod>
${alternates}
    <xhtml:link rel="alternate" hreflang="x-default" href="${defaultHref}" />
  </url>`;
    });
  }).join("\n");

  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
