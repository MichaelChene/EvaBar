import type { APIRoute } from "astro";
import { locales, localizedPath } from "@/i18n/config";
import { pageRoutes } from "@/i18n/routes";
import { getMacDownloads, releasesUrl, repositoryUrl } from "@/lib/release";

export const GET: APIRoute = async ({ site }) => {
  const downloads = await getMacDownloads();
  const version = downloads?.arm64?.version ?? downloads?.intel?.version;
  const url = (path: string) => new URL(path, site).href;

  const localeLinks = locales
    .map((locale) => `- ${locale.label} (${locale.htmlLang}): ${url(localizedPath(locale, pageRoutes.home))}`)
    .join("\n");

  const body = `# EvaBar (Eva|Bar)

> EvaBar, formerly CalcBar2, is a free, open-source (MIT), keyboard-first floating menu bar calculator for macOS 13+ (native Apple silicon ARM64 and Intel x86_64).

## Core capabilities

- Global shortcut (default: Control–Shift–Space) to open the floating calculator from any macOS app.
- Press Return to copy the evaluated result to the clipboard, or pin the bar above other windows with the lock button.
- Exact decimal arithmetic for integers and finite decimals (avoids IEEE-754 floating-point errors like 0.1 + 0.2 or large integer rounding past 2^53).
- Wraps long results automatically instead of clipping them.
- Supports 22+ operators, constants, and functions: +, -, *, /, %, ^, pi, abs, sqrt, pow, mod, ln, log(x,y), min, max, avg, round, floor, ceil, sin, cos, tan, arcsin/asin, arccos/acos, arctan/atan, atan2(y,x). Also accepts pasted ×, ÷, −, π, and scientific notation (e.g., 1e6).
- Customizable decimal places (0–15), decimal/grouping separators, 10 menu bar icons (or hide the icon), launch at login, 10 interface languages, and native Liquid Glass (macOS 26+) or classic frosted glass appearance.
- Fully offline with no telemetry, no account, and no paywall.

## Download and source

- Website: ${url(pageRoutes.home)}
- GitHub Repository: ${repositoryUrl}
- GitHub Releases${version ? ` (latest: ${version})` : ""}: ${releasesUrl}
- License: MIT (${repositoryUrl}/blob/main/LICENSE)

## Pages

- [Home](${url(pageRoutes.home)}): Overview, interactive desktop preview, downloads, quick start, and FAQ.
- [Features & Preferences](${url(pageRoutes.features)}): Liquid Glass vs. classic appearance, 10 menu bar icons, global shortcut, result formatting, startup, and languages.
- [Calculator Expressions & Functions](${url(pageRoutes.expressions)}): Complete reference of all supported operators, math/statistics/trigonometry functions, and exact decimal precision.
- [How to Use a Floating Calculator on Mac](${url(pageRoutes.floating)}): Setup, pinning above windows, keyboard workflow, and beta first-launch instructions.
- [CalcBar 1.6 vs. EvaBar](${url(pageRoutes.calcbar)}): Comparison on Apple silicon native support, Rosetta/macOS 28, large-number precision, long results, languages, and price.
- [Mac Spotlight Calculator vs. EvaBar](${url(pageRoutes.spotlight)}): Spotlight quick conversions vs. a pinnable floating calculator bar.
- [Apple Calculator vs. EvaBar](${url(pageRoutes.appleCalculator)}): macOS built-in Calculator app vs. menu bar floating workflow with global shortcut and always-on-top pinning.
- [Numi & Soulver vs. EvaBar](${url(pageRoutes.numiSoulver)}): Multi-line notepad calculators vs. a free, single-bar keyboard-first menu bar calculator.

## Localized editions

${localeLinks}
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
