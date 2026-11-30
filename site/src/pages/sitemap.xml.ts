import type { APIRoute } from "astro";
import { locales, localizedPath } from "@/i18n/config";
import { pageRoutes, resourceKeys } from "@/i18n/routes";

export const GET: APIRoute = ({ site }) => {
  const paths = [pageRoutes.home, ...resourceKeys.map((key) => pageRoutes[key])];
  const urls = paths.flatMap((path) =>
    locales.map((locale) => {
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
${alternates}
    <xhtml:link rel="alternate" hreflang="x-default" href="${defaultHref}" />
  </url>`;
    }),
  ).join("\n");

  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
