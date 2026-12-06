// Production server for kelbie.dev.
// Serves static assets from dist/ and dynamically renders the homepage with Kelbie's
// public cashubtc/* PRs, refreshing from GitHub at most once an hour using GITHUB_TOKEN
// (held only in server env; never logged or exposed). Falls back to the last good cache
// seeded from data/cashu-prs.json if GitHub is unreachable.

import { resolve } from "node:path";
import { loadExperiments } from "../src/experiments";
import { fetchCashuPrs, type CashuPrSnapshot, type PullRequest } from "../src/github";
import { render } from "../src/home";
import type { Repo } from "./fetch";

const root = resolve(new URL("..", import.meta.url).pathname);
const dist = resolve(root, "dist");
const REFRESH_MS = 60 * 60 * 1000;

const securityHeaders: Record<string, string> = {
  "x-content-type-options": "nosniff",
  "referrer-policy": "no-referrer",
  "x-frame-options": "DENY",
};

const repos: Repo[] = await Bun.file(resolve(root, "data/github.json")).json();
const experiments = await loadExperiments();
const prFile = Bun.file(resolve(root, "data/cashu-prs.json"));
const seed: CashuPrSnapshot = (await prFile.exists()) ? await prFile.json() : { fetchedAt: "", prs: [] };
const cssFile = Bun.file(resolve(dist, "style.css"));
const inlineCss = (await cssFile.exists()) ? await cssFile.text() : "";

function renderHome(prs: PullRequest[]) {
  const raw = render(repos, experiments, prs);
  const html = inlineCss
    ? raw.replace('<link rel="stylesheet" href="/style.css"/>', `<style>${inlineCss}</style>`)
    : raw;
  return { html, gz: Bun.gzipSync(Buffer.from(html)) };
}

let currentPrs: PullRequest[] = seed.prs;
let homeCache = renderHome(currentPrs);
let lastRefreshAt = 0;
let inflight: Promise<void> | null = null;

function maybeRefreshPrs() {
  if (inflight || Date.now() - lastRefreshAt < REFRESH_MS) return;
  inflight = fetchCashuPrs()
    .then((snap) => {
      currentPrs = snap.prs;
      homeCache = renderHome(currentPrs);
      lastRefreshAt = Date.now();
    })
    .catch((err) => {
      // Keep serving the last good cached homepage; never log tokens.
      console.error("PR refresh failed:", err instanceof Error ? err.message : "unknown error");
      lastRefreshAt = Date.now() - REFRESH_MS + 5 * 60 * 1000; // retry after 5 min
    })
    .finally(() => {
      inflight = null;
    });
}

// Kick off an initial refresh on boot without blocking startup.
maybeRefreshPrs();

const server = Bun.serve({
  hostname: process.env.HOST ?? "0.0.0.0",
  port: Number(process.env.PORT ?? 3000),
  async fetch(req) {
    const url = new URL(req.url);
    const path = url.pathname;

    // Redirect legacy /debug-cashu bookmarks to cashu.kelbie.dev/debug
    if (path === "/debug-cashu" || path.startsWith("/debug-cashu/")) {
      return Response.redirect(`https://cashu.kelbie.dev/debug${url.search}`, 301);
    }

    if (path === "/" || path === "/index.html") {
      maybeRefreshPrs();
      const acceptsGzip = req.headers.get("accept-encoding")?.includes("gzip") ?? false;
      return new Response(acceptsGzip ? homeCache.gz : homeCache.html, {
        headers: {
          "content-type": "text/html; charset=utf-8",
          "cache-control": "public, max-age=300",
          "vary": "accept-encoding",
          ...(acceptsGzip ? { "content-encoding": "gzip" } : {}),
          ...securityHeaders,
        },
      });
    }

    if (path.includes("\0")) return new Response("Bad request", { status: 400, headers: securityHeaders });
    const page = !/\.[a-z0-9]+$/i.test(path);
    if (page && !path.endsWith("/")) return Response.redirect(new URL(`${path}/`, req.url).href, 301);
    const rel = path.replace(/^\/+/, "") + (page ? "index.html" : "");
    const target = resolve(dist, rel);
    if (target !== dist && !target.startsWith(`${dist}/`)) {
      return new Response("Forbidden", { status: 403, headers: securityHeaders });
    }
    const file = Bun.file(target);
    if (await file.exists()) {
      return new Response(file, {
        headers: {
          "cache-control": page ? "public, max-age=300" : "public, max-age=3600",
          ...securityHeaders,
        },
      });
    }
    return new Response("Not found", { status: 404, headers: securityHeaders });
  },
});

console.log(`kelbie.dev listening on http://${server.hostname}:${server.port}`);
