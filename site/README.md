# EvaBar website

The EvaBar product site is a static Astro project with zero-runtime interactive previews, Tailwind CSS, and shadcn/ui style primitives.

## Develop

Use Node.js 22.12 or later.

```sh
cd site
npm ci
npm run dev
```

Run `npm run check` to type-check the site and `npm run build` to generate it in `dist/`. Use `npm run preview` to serve the production build locally.

For each processor type, the download menu selects the newest stable GitHub release with a compatible package and falls back to a prerelease when needed. Within a release, a processor-specific package takes priority over a universal one. The menu shows the version of each package and lists a shared universal package once. Rebuild the static site after publishing a release to update the download links. If GitHub is unavailable or no matching asset exists, the download button opens the releases page.

The desktop preview layers cropped AppKit calculator captures over `public/images/macos-27-wallpaper.webp`. Each panel starts at (32, 76) in the 2400 × 816 source capture. The WebP files in `public/images/desktop-preview/` preserve the 2336 × 144 source crop’s aspect ratio. Their filenames combine the appearance and example IDs from `src/components/CalculatorPreview.astro`, as in `liquid-glass-split-bill.webp`. The web copy button is positioned over the native copy icon.

## Internationalization

English is the main site and stays at the root. The other supported languages use a locale prefix:

| Language | URL |
| --- | --- |
| English | `/` |
| Simplified Chinese | `/zh-cn/` |
| Traditional Chinese | `/zh-tw/` |
| Japanese | `/ja/` |
| Korean | `/ko/` |
| German | `/de/` |
| French | `/fr/` |
| Spanish | `/es/` |
| Brazilian Portuguese | `/pt-br/` |
| Italian | `/it/` |

Locale metadata lives in `src/i18n/config.ts`. Page copy, metadata, FAQ text, and article Markdown live in `src/i18n/messages/<locale>.ts`. Every locale file is typed against the English source of truth in `src/i18n/messages/en.ts`, so `npm run check` fails when a key is missing. Keep product names, code snippets, placeholders (`{chips}`, `{link}`, `{languages}`), HTML tags, and the `<!-- figure -->` marker intact when editing translations. Internal links in content stay as English root-relative paths; the build adds the locale prefix automatically. There is no automatic language redirect, so crawlers and visitors always get the English page at `/` unless they choose another language.

SEO is localized per page: canonical URLs, `hreflang` alternates (with English as `x-default`), Open Graph locales and localized OG images (`public/images/evabar-social.jpg` and `public/images/og/<locale>.jpg`), unified JSON-LD entities, visible breadcrumbs, `llms.txt`, custom `404.html`, and the multilingual sitemap with `<lastmod>` all use the current locale. `x-default` intentionally points at the English page. When adding a page, add its English path to `pageRoutes` and an entry to `localizedRoutes` in `src/i18n/routes.ts`, register its dates in `src/lib/seo.ts`, and create the English wrapper under `src/pages/` so every locale is generated.

## Production deployment

The [GitHub Actions workflow](../.github/workflows/deploy-site.yml) deploys [evabar.michaeljier.cn](https://evabar.michaeljier.cn/) when a stable GitHub Release is published or when a push to `main` changes `site/`, the imported screenshot at `docs/images/evabar-liquid-glass.png`, or the deploy workflow. Push deployments use GitHub's latest stable release. Release-triggered deployments build the site from the default branch and use the published tag for download links. To deploy with a specific stable release, run the workflow manually from `main` and enter its tag. Set the production URL in `astro.config.mjs` to update the canonical URL, `robots.txt`, and sitemap together.

In the GitHub repository’s Actions settings, add `VERCEL_TOKEN` as a secret and `VERCEL_ORG_ID` and `VERCEL_PROJECT_ID` as variables for the `michaeljiers-projects/evabar` Vercel project.

Tag the release on a commit that includes this workflow and the `site` directory. Before publishing the release, upload `EvaBar-<version>-arm64.zip` and `EvaBar-<version>-x86_64.zip`, or an `EvaBar-<version>-universal.zip`. The deploy job requires downloads for both architectures from the selected release and verifies that every localized home page links to a download from that release and that the sitemap includes `x-default` alternates before uploading the site to Vercel.
