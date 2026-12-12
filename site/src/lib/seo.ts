import { defaultLocale, locales, localizedPath, type Locale } from "@/i18n/config";
import { pageRoutes, type PageKey } from "@/i18n/routes";
import { releasesUrl, repositoryUrl } from "@/lib/release";

export const authorUrl = "https://github.com/MichaelChene";

export const pageDates: Record<PageKey, { published: string; modified: string }> = {
  home: { published: "2026-11-20", modified: "2026-12-12" },
  features: { published: "2026-11-22", modified: "2026-12-12" },
  calcbar: { published: "2026-11-22", modified: "2026-12-12" },
  spotlight: { published: "2026-11-22", modified: "2026-12-12" },
  appleCalculator: { published: "2026-12-12", modified: "2026-12-12" },
  numiSoulver: { published: "2026-12-12", modified: "2026-12-12" },
  floating: { published: "2026-11-22", modified: "2026-12-12" },
  expressions: { published: "2026-11-22", modified: "2026-12-12" },
};

export function getShareImagePath(locale: Locale): string {
  return locale.code === defaultLocale.code
    ? "/images/evabar-social.jpg"
    : `/images/og/${locale.code}.jpg`;
}

export function formatIsoDate(dateString: string): string {
  return dateString.slice(0, 10);
}

export function formatDisplayDate(isoDate: string, htmlLang: string): string {
  const [year, month, day] = isoDate.slice(0, 10).split("-").map(Number);
  const date = new Date(Date.UTC(year, (month || 1) - 1, day || 1));
  return new Intl.DateTimeFormat(htmlLang, {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export function organizationId(site: URL | undefined): string {
  return new URL("/#organization", site).href;
}

export function softwareId(site: URL | undefined): string {
  return new URL("/#software", site).href;
}

export function websiteId(site: URL | undefined, locale: Locale): string {
  return `${new URL(localizedPath(locale, pageRoutes.home), site).href}#website`;
}

export function buildOrganization(site: URL | undefined) {
  return {
    "@type": "Organization",
    "@id": organizationId(site),
    name: "EvaBar",
    alternateName: "Eva|Bar",
    url: new URL("/", site).href,
    logo: {
      "@type": "ImageObject",
      url: new URL("/images/favicon-192.png", site).href,
      width: 192,
      height: 192,
    },
    sameAs: [repositoryUrl],
  };
}

export function buildAuthor(name: string) {
  return {
    "@type": "Person",
    name,
    url: authorUrl,
  };
}

export function buildWebSite(site: URL | undefined, locale: Locale, description: string) {
  const homeUrl = new URL(localizedPath(locale, pageRoutes.home), site).href;
  return {
    "@type": "WebSite",
    "@id": websiteId(site, locale),
    name: "EvaBar",
    alternateName: "Eva|Bar",
    url: homeUrl,
    inLanguage: locale.htmlLang,
    description,
    publisher: { "@id": organizationId(site) },
  };
}

interface SoftwareSchemaOptions {
  site: URL | undefined;
  locale: Locale;
  description: string;
  operatingSystem: string;
  authorName: string;
  featureList?: string[];
  downloadUrl?: string;
  releaseNotes?: string;
  softwareVersion?: string;
}

export function buildSoftwareApplication(options: SoftwareSchemaOptions) {
  const {
    site,
    locale,
    description,
    operatingSystem,
    authorName,
    featureList,
    downloadUrl,
    releaseNotes,
    softwareVersion,
  } = options;

  const homeUrl = new URL(localizedPath(locale, pageRoutes.home), site).href;
  const shareImage = new URL(getShareImagePath(locale), site).href;
  const helpUrl = new URL(localizedPath(locale, pageRoutes.features), site).href;
  const notesUrl = releaseNotes ?? releasesUrl;

  return {
    "@type": "SoftwareApplication",
    "@id": softwareId(site),
    name: "EvaBar",
    alternateName: ["Eva|Bar", "CalcBar2"],
    url: homeUrl,
    description,
    operatingSystem,
    softwareRequirements: operatingSystem,
    processorRequirements: "Apple silicon (ARM64) or Intel (x86_64)",
    availableOnDevice: "Mac",
    applicationCategory: "UtilitiesApplication",
    applicationSubCategory: "Calculator",
    isAccessibleForFree: true,
    inLanguage: locales.map((entry) => entry.htmlLang),
    image: shareImage,
    screenshot: shareImage,
    downloadUrl: downloadUrl ?? releasesUrl,
    releaseNotes: notesUrl,
    softwareHelp: helpUrl,
    ...(softwareVersion ? { softwareVersion } : {}),
    ...(featureList?.length ? { featureList } : {}),
    license: `${repositoryUrl}/blob/main/LICENSE`,
    sameAs: repositoryUrl,
    offers: {
      "@type": "Offer",
      price: 0,
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      url: notesUrl,
    },
    author: buildAuthor(authorName),
    publisher: { "@id": organizationId(site) },
  };
}

export function buildBreadcrumbList(
  canonical: string,
  items: { name: string; item: string }[],
) {
  return {
    "@type": "BreadcrumbList",
    "@id": `${canonical}#breadcrumb`,
    itemListElement: items.map((entry, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: entry.name,
      item: entry.item,
    })),
  };
}
