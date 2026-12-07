// Shared GitHub PR fetcher for kelbie.dev: used both by `bun run fetch` (local snapshot)
// and `scripts/server.ts` (hourly in-memory refresh on Railway). Uses `GITHUB_TOKEN` only
// when provided in the server environment; never logs or exposes the token.

import { githubUser } from "./projects";

export type PullRequest = {
  repo: string;
  number: number;
  title: string;
  url: string;
  state: "open" | "merged";
  draft: boolean;
  createdAt: string;
  updatedAt: string;
  mergedAt?: string;
};

export type CashuPrSnapshot = {
  fetchedAt: string;
  prs: PullRequest[];
};

async function searchPrs(query: string, state: "open" | "merged", headers: Record<string, string>): Promise<PullRequest[]> {
  const prs: PullRequest[] = [];
  for (let page = 1; ; page++) {
    const url = `https://api.github.com/search/issues?q=${encodeURIComponent(query)}&sort=updated&order=desc&per_page=100&page=${page}`;
    const res = await fetch(url, { headers, signal: AbortSignal.timeout(15_000) });
    if (!res.ok) throw new Error(`GitHub search ${res.status}`);
    const data: { items?: any[] } = await res.json();
    const batch = data.items ?? [];
    for (const item of batch) {
      const repo = String(item.repository_url ?? "").split("/").slice(-2).join("/");
      prs.push({
        repo,
        number: item.number,
        title: item.title,
        url: item.html_url,
        state,
        draft: Boolean(item.draft),
        createdAt: item.created_at,
        updatedAt: item.updated_at,
        ...(item.pull_request?.merged_at ? { mergedAt: item.pull_request.merged_at } : {}),
      });
    }
    if (batch.length < 100) return prs;
  }
}

export async function fetchCashuPrs(token = process.env.GITHUB_TOKEN): Promise<CashuPrSnapshot> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "kelbie.dev",
  };
  if (token) headers.Authorization = `Bearer ${token}`;

  const scope = `is:pr is:public author:${githubUser} org:cashubtc repo:swedishfrenchpress/felt`;
  const [open, merged] = await Promise.all([
    searchPrs(`${scope} is:open`, "open", headers),
    searchPrs(`${scope} is:merged`, "merged", headers),
  ]);
  const seen = new Set<string>();
  const prs: PullRequest[] = [];
  open.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  merged.sort((a, b) => (b.mergedAt ?? b.updatedAt).localeCompare(a.mergedAt ?? a.updatedAt));
  for (const pr of [...open, ...merged]) {
    if (seen.has(pr.url)) continue;
    seen.add(pr.url);
    prs.push(pr);
  }
  return { fetchedAt: new Date().toISOString(), prs };
}
