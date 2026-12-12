const repository = "MichaelChene/EvaBar";
export const repositoryUrl = `https://github.com/${repository}`;
export const releasesUrl = `${repositoryUrl}/releases`;

type GitHubRelease = {
  tag_name: string;
  html_url: string;
  draft: boolean;
  prerelease: boolean;
  published_at: string | null;
  assets: { name: string; state: string; browser_download_url: string }[];
};

type MacDownload = { url: string; version: string; releaseUrl: string; prerelease: boolean; publishedAt: string };
type MacDownloads = { arm64?: MacDownload; intel?: MacDownload };

const githubToken = process.env.GITHUB_TOKEN?.trim();

let downloadsPromise: Promise<MacDownloads | null> | undefined;

/**
 * Resolves once per build so the ten localized home pages share one GitHub
 * request instead of spending ten unauthenticated API calls.
 */
export function getMacDownloads(): Promise<MacDownloads | null> {
  downloadsPromise ??= loadMacDownloads();
  return downloadsPromise;
}

async function loadMacDownloads(): Promise<MacDownloads | null> {
  const releaseTag = process.env.RELEASE_TAG;
  const deployLatestRelease = process.env.DEPLOY_LATEST_RELEASE === "true";
  const requireStableRelease = Boolean(releaseTag) || deployLatestRelease;
  try {
    const endpoint = releaseTag ? `/tags/${encodeURIComponent(releaseTag)}`
      : deployLatestRelease ? "/latest" : "?per_page=100";
    const response = await fetch(`https://api.github.com/repos/${repository}/releases${endpoint}`, {
      headers: {
        Accept: "application/vnd.github+json",
        ...(githubToken ? { Authorization: `Bearer ${githubToken}` } : {}),
      },
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) throw new Error(`GitHub returned HTTP ${response.status}`);

    const data = await response.json();
    const releases: GitHubRelease[] = requireStableRelease ? [data] : data;
    releases.sort((left, right) => {
      if (left.prerelease !== right.prerelease) return left.prerelease ? 1 : -1;
      return (right.published_at ?? "").localeCompare(left.published_at ?? "");
    });

    let arm64: MacDownload | undefined;
    let intel: MacDownload | undefined;
    for (const release of releases) {
      if (release.draft || !release.published_at) continue;
      if (requireStableRelease && (release.prerelease || (releaseTag && release.tag_name !== releaseTag))) continue;
      const uploaded = release.assets.filter(({ state }) => state === "uploaded");
      const universal = uploaded.find(({ name }) => /^EvaBar(?:-.+)?-universal\.(zip|dmg)$/i.test(name));
      const arm64Asset = uploaded.find(({ name }) => /^EvaBar(?:-.+)?-arm64\.(zip|dmg)$/i.test(name)) ?? universal;
      const intelAsset = uploaded.find(({ name }) => /^EvaBar(?:-.+)?-(x86_64|intel)\.(zip|dmg)$/i.test(name)) ?? universal;
      const releaseDetails = {
        version: release.tag_name,
        releaseUrl: release.html_url,
        prerelease: release.prerelease,
        publishedAt: release.published_at,
      };
      if (!arm64 && arm64Asset) {
        arm64 = { url: arm64Asset.browser_download_url, ...releaseDetails };
      }
      if (!intel && intelAsset) {
        intel = { url: intelAsset.browser_download_url, ...releaseDetails };
      }
      if (arm64 && intel) break;
    }
    if (requireStableRelease && (!arm64 || !intel)) {
      const release = releaseTag ?? "The latest release";
      throw new Error(`${release} must be a published stable release with Apple silicon and Intel downloads.`);
    }
    if (arm64 || intel) return { arm64, intel };
  } catch (error) {
    if (requireStableRelease) throw error;
    console.warn("Could not fetch EvaBar releases. Linking to the releases page.", error);
  }

  return null;
}
