// Debug Cashu is a product of its own: this page draws its whole screen (header, the inspector,
// footer) on its own warm palette, scoped in src/app.css to data-surface="debug-cashu". The start
// screen is rendered here at build, so it's on screen before the decoder's bundle arrives.

import { ShieldCheck, Star } from "lucide-react";
import type { Experiment } from "../../src/experiments";
import { App } from "./app";

const repo = "Kelbie/cashu-debug";

/** Runs before the page paints. A link with something in its hash hides the start screen until
 *  the decoder takes over, and the GitHub pill gets its star count: from the last hour's answer
 *  if there is one, otherwise asked for. No count (a private repo, no network) leaves the pill
 *  as it was drawn. Self-contained, since it ships as its own source. */
function boot(repo: string) {
  if (location.hash.length > 1) document.documentElement.dataset.boot = "";

  const key = "debug-cashu:stars";
  const show = (n: unknown) => {
    if (typeof n !== "number") return;
    const text = n < 1000 ? String(n) : `${(n / 1000).toFixed(n < 10000 ? 1 : 0).replace(/\.0$/, "")}k`;
    for (const el of document.querySelectorAll<HTMLElement>("[data-stars]")) {
      el.querySelector("[data-stars-count]")!.textContent = text;
      el.querySelector("[data-stars-label]")!.textContent = `, ${n.toLocaleString("en")} ${n === 1 ? "star" : "stars"}`;
      for (const part of el.querySelectorAll<HTMLElement>("[hidden]")) part.hidden = false;
    }
  };
  const remember = (n: number | null) => {
    try {
      localStorage.setItem(key, JSON.stringify({ n, at: Date.now() }));
    } catch {}
  };
  try {
    const cached = JSON.parse(localStorage.getItem(key) ?? "null");
    if (cached && Date.now() - cached.at < 3600_000) return show(cached.n);
  } catch {}
  fetch(`https://api.github.com/repos/${repo}`, { headers: { Accept: "application/vnd.github+json" } })
    .then((res) => (res.ok ? res.json() : null))
    .then((body) => {
      const n = typeof body?.stargazers_count === "number" ? body.stargazers_count : null;
      remember(n);
      show(n);
    })
    .catch(() => {});
}

const GitHubMark = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
  </svg>
);

const quietLink = "rounded-sm underline decoration-transparent underline-offset-4 transition-colors hover:text-foreground hover:decoration-pill-line";

export default {
  title: "Debug Cashu",
  description: "Decode and check Cashu payment requests, bitcoin: links, Lightning invoices, offers and addresses, and Bitcoin addresses.",
  year: 2026,
  unlisted: true,
  standalone: true,
  themeColor: { light: "#f7f6f2", dark: "#171816" },
  body: (
    <div className="flex min-h-svh flex-col">
      <header className="mx-auto flex h-[60px] w-full max-w-[1120px] flex-none items-center px-4 sm:h-[68px] sm:px-8">
        {/* The product's own name: pressing it starts over. Home is the quieter link beside it. */}
        <a
          className="-ml-1.5 flex min-h-11 items-center gap-2.5 rounded-[12px] px-1.5 text-[16px] font-semibold tracking-[-0.011em] whitespace-nowrap"
          href="/debug-cashu/"
          target="_self"
          data-start-over
        >
          <img className="size-[30px] rounded-[8px] shadow-[0_0_0_1px_var(--icon-ring)]" src="/icons/tools/debug-cashu.svg" alt="" width={30} height={30} />
          Debug Cashu
        </a>
        <span aria-hidden="true" className="mr-3.5 ml-2.5 h-4 w-px flex-none bg-pill-line max-sm:hidden" />
        <p className="text-[13px] whitespace-nowrap text-muted-foreground max-sm:hidden">
          Payment inspector by{" "}
          <a className={quietLink} href="/" target="_self">
            kelbie.dev
          </a>
        </p>
        <a
          className="relative ml-auto inline-flex h-[34px] flex-none items-center gap-2 rounded-full border border-pill-line bg-pill px-3 text-[13px] font-semibold whitespace-nowrap transition-colors duration-100 before:absolute before:-inset-x-1 before:-inset-y-[5px] before:content-[''] hover:border-muted-ink hover:bg-pill-hover active:bg-pill-press"
          href={`https://github.com/${repo}`}
          data-stars
        >
          <GitHubMark className="size-[15px] flex-none" />
          <span>
            GitHub<span className="sr-only" data-stars-label />
          </span>
          <span aria-hidden="true" hidden className="h-3.5 w-px flex-none bg-pill-line" />
          <span aria-hidden="true" className="-ml-px inline-flex items-center gap-1 font-medium text-muted-foreground tabular-nums">
            <Star className="size-[13px]" strokeWidth={2} />
            <span hidden data-stars-count />
          </span>
        </a>
      </header>
      <script dangerouslySetInnerHTML={{ __html: `(${boot})(${JSON.stringify(repo)})` }} />

      <div id="app" className="flex flex-1 flex-col">
        <App />
      </div>
      <noscript>
        <p className="mx-auto max-w-[48ch] px-4 pb-10 text-center text-[13px] text-text-2">Everything is decoded in your browser, so this page needs JavaScript.</p>
      </noscript>

      <footer className="flex flex-none flex-wrap items-center justify-center gap-x-1.5 gap-y-1 px-4 pt-8 pb-6 text-[12px] text-muted-foreground">
        <ShieldCheck className="size-[13px] flex-none text-pass" strokeWidth={2.25} aria-hidden="true" />
        Decoded in your browser.
        {/* On a phone the header has no room for the way home, so it sits here. */}
        <span className="sm:hidden">
          <span aria-hidden="true" className="mr-1.5">
            ·
          </span>
          <a className={quietLink} href="/" target="_self">
            kelbie.dev
          </a>
        </span>
      </footer>
    </div>
  ),
} satisfies Experiment;
