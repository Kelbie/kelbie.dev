// Snapshots public GitHub repos into data/github.json, Kelbie's cashubtc/* PRs into
// data/cashu-prs.json, and downloads the avatar and app icons into public/.
// Run with `bun run fetch`; the build reads only the snapshots.

import { fetchCashuPrs, type CashuPrSnapshot, type PullRequest } from "../src/github";
import { apps, browsers, githubUser, profile } from "../src/projects";

export type { CashuPrSnapshot, PullRequest };

export type Repo = {
  name: string;
  description: string;
  url: string;
  homepage: string;
  language: string;
  stars: number;
  createdAt: string;
  pushedAt: string;
};

const root = new URL("..", import.meta.url).pathname;
const headers: Record<string, string> = {
  Accept: "application/vnd.github+json",
  "User-Agent": "kelbie.dev",
};
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

async function fetchRepos(): Promise<Repo[]> {
  const repos: Repo[] = [];
  for (let page = 1; ; page++) {
    const res = await fetch(
      `https://api.github.com/users/${githubUser}/repos?type=owner&per_page=100&page=${page}`,
      { headers },
    );
    if (!res.ok) throw new Error(`GitHub ${res.status}: ${await res.text()}`);
    const batch: any[] = await res.json();
    for (const r of batch) {
      if (r.fork || r.private || r.archived || r.size === 0) continue;
      repos.push({
        name: r.name,
        description: r.description ?? "",
        url: r.html_url,
        homepage: r.homepage ?? "",
        language: r.language ?? "",
        stars: r.stargazers_count,
        createdAt: r.created_at,
        pushedAt: r.pushed_at,
      });
    }
    if (batch.length < 100) return repos;
  }
}

async function resolveIcon(source: string): Promise<string> {
  if (!source.startsWith("itunes:")) return source;
  const res = await fetch(`https://itunes.apple.com/lookup?id=${source.slice(7)}`);
  const { results } = await res.json();
  return results[0].artworkUrl512;
}

async function download(url: string, path: string) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url}: ${res.status}`);
  await Bun.write(`${root}${path}`, res);
}

async function downloadImages() {
  await Promise.all([
    download(profile.avatarSource, "public/avatar.jpg"),
    ...apps.map(async (app) => download(await resolveIcon(app.iconSource), `public/icons/${app.slug}.png`)),
    ...Object.entries(browsers).map(([id, b]) => download(b.logoSource, `public/icons/browsers/${id}.png`)),
  ]);
}

const [repos, cashuPrs] = await Promise.all([fetchRepos(), fetchCashuPrs(), downloadImages()]);
await Promise.all([
  Bun.write(`${root}data/github.json`, JSON.stringify(repos, null, 2) + "\n"),
  Bun.write(`${root}data/cashu-prs.json`, JSON.stringify(cashuPrs, null, 2) + "\n"),
]);
const images = apps.length + Object.keys(browsers).length + 1;
console.log(`Saved ${repos.length} repos, ${cashuPrs.prs.length} cashubtc PRs, and ${images} images.`);
