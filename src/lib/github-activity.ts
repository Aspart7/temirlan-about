export interface EngineeringCommitItem {
  id: string;
  repo: string;
  type: "feat" | "fix" | "chore" | "init";
  title: string;
  dateIso: string;
  url: string;
}

export interface EngineeringActivityResult {
  source: "github" | "snapshot";
  items: EngineeringCommitItem[];
}

const TARGET_REPOS = [
  "pre-release-auditor",
  "temirlan-about",
  "funnellens",
  "web-security-auditor",
  "telegram-audit-archiver",
] as const;

/**
 * Verified snapshot observed directly from GitHub REST API (2026-11-29).
 * Used automatically whenever GitHub API returns an error / rate-limit or simulateGithubError=1.
 */
export const FALLBACK_ACTIVITY: EngineeringCommitItem[] = [
  {
    id: "4884da2",
    repo: "pre-release-auditor",
    type: "feat",
    title: "style: place logic card bottom-left to keep form unobstructed",
    dateIso: "2026-11-29T12:20:00Z",
    url: "https://github.com/Aspart7/pre-release-auditor/commit/4884da2ff4f6e3d121579efcdf4d2009d3391cdd",
  },
  {
    id: "57d2c7b",
    repo: "temirlan-about",
    type: "feat",
    title: "Merge PR #6: reusable hero showcase scene, compact nav, clean resume brief",
    dateIso: "2026-11-29T11:25:00Z",
    url: "https://github.com/Aspart7/temirlan-about/commit/57d2c7b15314b0531e91b0fb1448e9c518ef8e11",
  },
  {
    id: "734271d",
    repo: "funnellens",
    type: "feat",
    title: "feat(deeplink): add ?lang=&issue= selection, RU sample audits, clean visitor CTA (#8)",
    dateIso: "2026-11-28T21:01:38Z",
    url: "https://github.com/Aspart7/funnellens/commit/734271d88c6c1bde6b06dc1887f23b2d4bfb6ea9",
  },
  {
    id: "cc566ce",
    repo: "funnellens",
    type: "feat",
    title: "feat(integrations): wire Firebase Google Auth, Stripe Test Checkout & Trigger config (#7)",
    dateIso: "2026-11-28T20:35:57Z",
    url: "https://github.com/Aspart7/funnellens/commit/cc566ced617d0a6a9807ad6b9ea0222dcbc86888",
  },
  {
    id: "6bc9d7b",
    repo: "telegram-audit-archiver",
    type: "init",
    title: "Initial commit: containerized personal Telegram message archiver and audit bot",
    dateIso: "2026-11-24T15:49:35Z",
    url: "https://github.com/Aspart7/telegram-audit-archiver/commit/6bc9d7b0ff268aa86105f72fad8ae0d14d33a684",
  },
  {
    id: "59249ec",
    repo: "web-security-auditor",
    type: "init",
    title: "Initial commit: OWASP web security headers, cookies, CORS and TLS auditor",
    dateIso: "2026-11-24T15:48:58Z",
    url: "https://github.com/Aspart7/web-security-auditor/commit/59249ec23a8c3ba0e397d3811794e4a09748770a",
  },
];

function classifyCommit(message: string): EngineeringCommitItem["type"] {
  const lower = message.trim().toLowerCase();
  if (lower.startsWith("fix")) return "fix";
  if (lower.startsWith("feat")) return "feat";
  if (lower.startsWith("chore") || lower.startsWith("docs") || lower.startsWith("test")) {
    return "chore";
  }
  return "init";
}

interface RawGitHubCommit {
  sha?: string;
  html_url?: string;
  commit?: {
    message?: string;
    author?: { date?: string };
  };
}

export async function getEngineeringActivity(options?: {
  forceFallback?: boolean;
}): Promise<EngineeringActivityResult> {
  if (options?.forceFallback) {
    return { source: "snapshot", items: FALLBACK_ACTIVITY };
  }

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 3500);

    const results = await Promise.all(
      TARGET_REPOS.map(async (repo) => {
        const resp = await fetch(
          `https://api.github.com/repos/Aspart7/${repo}/commits?per_page=2`,
          {
            headers: {
              Accept: "application/vnd.github+json",
              "User-Agent": "temirlan-about-portfolio",
            },
            next: { revalidate: 3600 },
            signal: controller.signal,
          }
        );
        if (!resp.ok) {
          throw new Error(`GitHub API ${repo} HTTP ${resp.status}`);
        }
        const json = (await resp.json()) as unknown;
        if (!Array.isArray(json)) return [];

        return (json as RawGitHubCommit[])
          .filter((c) => Boolean(c.sha && c.commit?.message && c.html_url))
          .map((c) => {
            const firstLine = (c.commit?.message ?? "").split("\n")[0] ?? "";
            return {
              id: (c.sha ?? "").slice(0, 7),
              repo,
              type: classifyCommit(firstLine),
              title: firstLine.slice(0, 110),
              dateIso: c.commit?.author?.date ?? "2026-11-28T00:00:00Z",
              url: c.html_url ?? `https://github.com/Aspart7/${repo}`,
            } satisfies EngineeringCommitItem;
          });
      })
    );

    clearTimeout(timeoutId);

    const merged = results
      .flat()
      .sort((a, b) => new Date(b.dateIso).getTime() - new Date(a.dateIso).getTime())
      .slice(0, 6);

    if (merged.length === 0) {
      return { source: "snapshot", items: FALLBACK_ACTIVITY };
    }

    return { source: "github", items: merged };
  } catch {
    return { source: "snapshot", items: FALLBACK_ACTIVITY };
  }
}
