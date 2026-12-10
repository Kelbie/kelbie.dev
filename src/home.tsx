import { readFileSync } from "node:fs";
import type { ReactNode } from "react";
import { ArrowLeftRight, BookOpen, Coins, GitMerge, GitPullRequest, GitPullRequestDraft, RotateCcw, ScanSearch, ShieldCheck } from "lucide-react";
import type { PullRequest, Repo } from "../scripts/fetch";
import type { Experiment } from "./experiments";
import {
  apps,
  browsers,
  categories,
  disclosures,
  hiddenRepos,
  profile,
  repoOverrides,
  sites,
  type Category,
  type Disclosure,
  type Link,
} from "./projects";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Lede, SectionLabel, Shell, toHtml } from "./shell";

export type Item = {
  name: string;
  description: string;
  category: Category;
  year: number;
  url: string;
  meta: string;
  links: Link[];
  browsers?: { name: string; url: string; logo: string }[];
  icon?: string;
};

const withScheme = (url: string) => (!url || /^https?:\/\//.test(url) ? url : `https://${url}`);

const host = (url: string) => new URL(url).host.replace(/^www\./, "");

export function collect(repos: Repo[], experiments: (Experiment & { slug: string })[] = []): Item[] {
  const appItems: Item[] = apps.map((app) => ({
    ...app,
    links: [
      ...(!app.url.startsWith("https://github.com/") ? [{ label: "Website", url: app.url }] : []),
      ...app.links,
    ],
    category: "app",
    meta: host(app.url),
    browsers: app.browsers?.map((b) => ({
      name: browsers[b.browser].name,
      url: b.url,
      logo: `icons/browsers/${b.browser}.png`,
    })),
    icon: `icons/${app.slug}.png`,
  }));

  const repoItems: Item[] = repos
    .filter((r) => !hiddenRepos.has(r.name))
    .sort((a, b) => b.pushedAt.localeCompare(a.pushedAt))
    .map((r) => {
      const o = repoOverrides[r.name] ?? {};
      const homepage = o.url ?? withScheme(r.homepage);
      return {
        name: o.name ?? r.name,
        description: o.description ?? r.description,
        category: o.category ?? "tool",
        year: new Date(r.pushedAt).getFullYear(),
        url: homepage || r.url,
        meta: host(homepage || r.url),
        links: [
          ...(homepage && homepage !== r.url ? [{ label: "Website", url: homepage }] : []),
          { label: "GitHub", url: r.url },
        ],
      };
    });

  const siteItems: Item[] = sites.map((site) => ({
    ...site,
    category: "tool",
    meta: host(site.url),
    links: [{ label: site.url.startsWith("https://github.com/") ? "GitHub" : "Website", url: site.url }],
  }));

  // Experiments live on this site, so they link by path and show where they are.
  const experimentItems: Item[] = experiments.filter((e) => !e.unlisted).map((e) => ({
    name: e.title,
    description: e.description,
    category: "tool",
    year: e.year,
    url: `/${e.slug}/`,
    meta: `${host(profile.siteUrl)}/${e.slug}`,
    links: [],
  }));

  // Stable sort keeps repos in push order within a year.
  const tools = [...experimentItems, ...siteItems, ...repoItems].sort((a, b) => b.year - a.year);
  return [...appItems, ...tools];
}

// Monochrome marks for destinations without a colour logo (Simple Icons, Lucide globe, Zapstore).
const glyphFiles: Record<string, string> = {
  Website: "globe",
  "App Store": "apple",
  macOS: "apple",
  "Google Play": "googleplay",
  Zapstore: "zapstore",
  GitHub: "github",
};

const glyphs = Object.fromEntries(
  Object.entries(glyphFiles).map(([label, file]) => {
    const svg = readFileSync(new URL(`glyphs/${file}.svg`, import.meta.url), "utf8")
      .replace(/<!--.*?-->|<title>.*?<\/title>/gs, "")
      .replace(/\s(width|height|class)="[^"]*"/g, "")
      .replace(/fill="(?!none)[^"]*"/g, 'fill="currentColor"')
      // Zapstore's mark is tall: an inline size keeps its 19:32 shape over the button's square icon rule.
      .replace("<svg", `<svg class="size-4 flex-none"${file === "zapstore" ? ' style="width:9.5px;height:16px"' : ""} aria-hidden="true"`)
      .trim();
    return [label, file === "globe" ? svg : svg.replace("<svg", '<svg fill="currentColor"')];
  }),
);

/** The visitor each destination suits; the inline script leads with the match. */
const platforms: Record<string, string> = {
  "App Store": "ios",
  macOS: "mac",
  "Google Play": "android",
  Zapstore: "android",
  Chrome: "chrome",
  Brave: "brave",
  Edge: "edge",
  Vivaldi: "vivaldi",
  Firefox: "firefox",
};

type Destination = Link & { verb: string; mark: ReactNode; kind?: "browser" };

const featureIcons: Record<string, ReactNode> = {
  Swap: <ArrowLeftRight className="size-4 flex-none" aria-hidden="true" />,
  Debug: <ScanSearch className="size-4 flex-none" aria-hidden="true" />,
  Recover: <RotateCcw className="size-4 flex-none" aria-hidden="true" />,
  Token: <Coins className="size-4 flex-none" aria-hidden="true" />,
  Book: <BookOpen className="size-4 flex-none" aria-hidden="true" />,
};

function destinations(item: Item) {
  const browserDests: Destination[] = (item.browsers ?? []).map((b) => ({
    label: b.name,
    url: b.url,
    verb: "Add to",
    kind: "browser",
    mark: <img className="size-4 flex-none" src={b.logo} alt="" width={16} height={16} />,
  }));
  const dest = (l: Link, verb: string): Destination => ({
    ...l,
    verb,
    mark: featureIcons[l.label] ?? <Glyph label={l.label} />,
  });
  const stores = item.links
    .filter((l) => l.label !== "Website" && l.label !== "GitHub")
    .map((l) => dest(l, l.label in featureIcons ? "Open" : l.label === "macOS" ? "Download for" : "Get on"));
  const website = item.links.filter((l) => l.label === "Website");
  const source = item.links.filter((l) => l.label === "GitHub");
  const installs = [...browserDests, ...stores];
  // A desktop download only suits some visitors: the website leads, and the script promotes the
  // download for the platform it fits.
  if (installs.length && installs.every((d) => d.label === "macOS") && website.length)
    return { actions: [...website.map((l) => dest(l, "Open")), ...installs], aside: [...website, ...source] };
  // Installs lead; with none, the website (or failing that the repo) becomes the action.
  if (installs.length) return { actions: installs, aside: [...website, ...source] };
  if (website.length) return { actions: website.map((l) => dest(l, "Open")), aside: [...website, ...source] };
  return { actions: source.map((l) => dest(l, "View on")), aside: [] };
}

/** A destination's monochrome mark, inlined so it takes the text colour. */
function Glyph({ label, className }: { label: string; className?: string }) {
  const svg = glyphs[label];
  return svg ? <span className={cn("contents", className)} dangerouslySetInnerHTML={{ __html: svg }} /> : null;
}

// The two button looks; the inline script swaps them when another destination suits the visitor.
const looks = {
  primary: cn(buttonVariants({ variant: "solid", size: "pill" }), "max-sm:justify-center"),
  pill: cn(buttonVariants({ variant: "pill", size: "pill" }), "max-sm:justify-center"),
};

function DestinationButton({ d, primary }: { d: Destination; primary: boolean }) {
  return (
    <a
      className={primary ? looks.primary : looks.pill}
      href={d.url}
      data-look={primary ? "primary" : "pill"}
      data-for={platforms[d.label]}
      data-kind={d.kind}
      data-label={d.label}
      data-verb={d.verb}
    >
      {d.mark}
      <span>{primary ? `${d.verb} ${d.label}` : d.label}</span>
    </a>
  );
}

const meta = (item: Item) => (
  <>
    <span className="tabular-nums">{item.year}</span> · {item.meta}
  </>
);

/** An app: the whole tile opens it; buttons and icon links sit above that link. Tiles span two
 *  subgrid rows so each pair's dividers and button rows line up. */
export function AppTile({ item }: { item: Item }) {
  const { actions, aside } = destinations(item);
  return (
    <article className="relative row-span-2 grid grid-cols-[auto_minmax(0,1fr)] grid-rows-subgrid gap-x-5 gap-y-4 rounded-tile bg-card p-5 shadow-[inset_0_0_0_1px_var(--tile-edge)] has-[.title:focus-visible]:outline-2 has-[.title:focus-visible]:outline-offset-2 has-[.title:focus-visible]:outline-foreground max-lg:row-span-4 max-lg:gap-x-3.5 max-lg:gap-y-0 max-sm:row-auto max-sm:grid-rows-[auto]">
      {item.icon ? (
        <img className="size-20 rounded-[18px] shadow-[0_0_0_1px_var(--icon-ring)] max-lg:row-span-2 max-lg:size-14 max-lg:self-start max-lg:rounded-[13px] max-sm:size-12 max-sm:rounded-[11px]" src={item.icon} alt="" width={80} height={80} />
      ) : (
        <div aria-hidden="true" className="grid size-20 place-items-center rounded-[18px] bg-pill text-[28px] font-semibold text-muted-foreground shadow-[0_0_0_1px_var(--icon-ring)] max-lg:row-span-2 max-lg:size-14 max-lg:self-start max-lg:rounded-[13px] max-sm:size-12 max-sm:rounded-[11px]">
          {item.name[0] ?? ""}
        </div>
      )}
      <div className="max-lg:contents">
        <div className="flex items-center justify-between gap-3 max-lg:col-start-2 max-lg:self-end">
          <h3 className="text-[17px] font-semibold">
            <a className="title focus-visible:outline-none after:absolute after:inset-0 after:rounded-[inherit] after:content-['']" href={item.url}>
              {item.name}
            </a>
          </h3>
          {aside.length > 0 && (
            <div className="-my-3 -mr-3 flex">
              {aside.map((l) => {
                const name = l.label === "GitHub" ? "Source" : l.label;
                return (
                  <a key={l.url + l.label} className={cn(buttonVariants({ variant: "ghost", size: "icon-lg" }), "relative z-1 text-muted-foreground active:scale-[0.94] active:text-foreground [&_svg]:size-[18px]")} href={l.url} aria-label={name} title={name}>
                    <Glyph label={l.label} />
                  </a>
                );
              })}
            </div>
          )}
        </div>
        <div className="mt-0.5 truncate text-[12px] text-muted-foreground max-lg:col-start-2 max-lg:self-start max-sm:whitespace-normal max-sm:[overflow-wrap:anywhere]" title={item.meta}>
          {meta(item)}
        </div>
        <p className="mt-2 leading-normal text-text-2 max-lg:col-span-full max-lg:mt-3.5">{item.description}</p>
      </div>
      <div className="col-span-full self-start border-t pt-4 max-lg:mt-4">
        {/* On phones the buttons form a grid: the primary on its own row, a lone last pill across both columns. */}
        <div className="buttons flex flex-wrap items-center gap-2 max-sm:grid max-sm:grid-cols-2 max-sm:[&>[data-look=pill]:last-child:nth-child(even)]:col-span-full max-sm:[&>[data-look=primary]]:col-span-full">
          {actions.map((d, i) => (
            <DestinationButton key={d.url + d.label} d={d} primary={i === 0} />
          ))}
        </div>
      </div>
    </article>
  );
}

/** `owner/name` when a tool is only a GitHub repository: nothing hosted, nothing to install. */
const repoPath = (item: Item) => item.url.match(/^https:\/\/github\.com\/([^/]+)\/([^/#?]+)\/?$/)?.slice(1, 3);

// A source tile's layout. On the Apps grid's rows it is an app tile without the icon: the same
// title, meta, description and divider rows, so they line up with the app beside it.
const sourceLayouts = {
  aligned: {
    tile: "row-span-2 grid grid-cols-[minmax(0,1fr)] grid-rows-subgrid gap-y-4 max-lg:row-span-4 max-lg:gap-y-0 max-sm:row-auto max-sm:grid-rows-[auto]",
    text: "max-lg:contents",
    description: "max-lg:mt-3.5 max-sm:mt-2",
    foot: "self-start max-lg:mt-4",
  },
  free: {
    tile: "flex flex-col gap-y-4 last:odd:col-span-full max-sm:last:odd:col-auto",
    text: "flex-1",
    description: "line-clamp-2",
    foot: "",
  },
};

/** A tool that is only source code. Where an app tile has an icon and install buttons, this has
 *  the repository's path in mono and one quiet pill to the code; the whole tile is that link. */
export function SourceTile({ item, layout = "aligned" }: { item: Item; layout?: keyof typeof sourceLayouts }) {
  const repo = repoPath(item);
  const l = sourceLayouts[layout];
  return (
    <a
      className={cn("group rounded-tile bg-card p-5 shadow-[inset_0_0_0_1px_var(--tile-edge)] max-lg:px-4 max-sm:px-5", l.tile)}
      href={item.url}
    >
      <div className={cn("min-w-0", l.text)}>
        {repo ? (
          // Set on an app title's line height, so the lines under it fall level with the app's. The
          // owner takes its own line on tablets, where the tiles are too narrow for the whole path.
          <h3 className="font-mono text-[15px] leading-[calc(17px*1.45)] font-semibold [overflow-wrap:anywhere] max-lg:self-end max-lg:text-[14px] max-sm:text-[15px]">
            <span className="font-normal text-muted-foreground max-lg:block max-sm:inline">{repo[0]}/</span>
            <wbr />
            {repo[1]}
          </h3>
        ) : (
          <h3 className="text-[17px] font-semibold [overflow-wrap:anywhere] max-lg:self-end">{item.name}</h3>
        )}
        <div className="mt-0.5 truncate text-[12px] text-muted-foreground max-lg:self-start" title={item.meta}>
          {meta(item)}
        </div>
        {item.description && <p className={cn("mt-2 leading-normal text-text-2", l.description)}>{item.description}</p>}
      </div>
      <div className={cn("border-t pt-4", l.foot)}>
        {/* Drawn as the app tiles' pill, and lit by the tile's hover since the tile is the link. */}
        <span
          className={cn(
            buttonVariants({ variant: "pill", size: "pill" }),
            "group-hover:bg-pill-hover group-hover:shadow-[inset_0_0_0_1px_var(--muted-ink)] group-active:scale-[0.97] group-active:bg-pill-press max-sm:flex",
          )}
        >
          <Glyph label={repo ? "GitHub" : "Website"} />
          {repo ? (
            <span>
              Source<span className="max-lg:hidden max-sm:inline"> code</span>
            </span>
          ) : (
            <span>Open</span>
          )}
        </span>
      </div>
    </a>
  );
}

/** The tools, in the last slot of the Apps grid: each a tile of its own, with no card around them.
 *  One or two stand side by side on the grid's rows; more wrap two to a row at their own height. */
export function ToolsTile({ items }: { items: Item[] }) {
  const aligned = items.length <= 2;
  return (
    <div
      role="group"
      aria-label={items.every(repoPath) ? "Source code" : "Tools"}
      className={cn(
        "row-span-2 grid gap-4 max-lg:row-span-4 max-sm:row-auto max-sm:grid-cols-1",
        aligned ? "grid-rows-subgrid max-lg:gap-y-0 max-sm:grid-rows-[auto] max-sm:gap-y-4" : "content-start",
        items.length === 1 ? "grid-cols-1" : "grid-cols-2",
      )}
    >
      {items.map((item) => (
        <SourceTile key={item.name} item={item} layout={aligned ? "aligned" : "free"} />
      ))}
    </div>
  );
}

/** A tool: one hairline row (name, description, year · host, arrow). Text and dividers sit on the
 *  content edge; only the hover fill bleeds 8px either side. */
export function ToolRow({ item }: { item: Item }) {
  return (
    <a
      className="group grid grid-cols-[170px_minmax(0,1fr)_auto_16px] items-baseline gap-5 rounded-[2px] border-b py-[13px] hover:bg-card hover:shadow-[-8px_0_0_var(--soft),8px_0_0_var(--soft)] focus-visible:rounded-lg focus-visible:outline-offset-4 active:bg-pill-press active:shadow-[-8px_0_0_var(--pill-press),8px_0_0_var(--pill-press)] max-lg:grid-cols-[140px_minmax(0,1fr)_auto_16px] max-lg:gap-4 max-sm:grid-cols-[minmax(0,1fr)_16px] max-sm:gap-x-3 max-sm:gap-y-0.5 max-sm:py-3.5"
      href={item.url}
    >
      <h3 className="font-semibold">{item.name}</h3>
      <p className="text-text-2 max-sm:col-start-1">{item.description}</p>
      <div className="truncate text-right text-[12px] text-muted-foreground max-sm:col-start-1 max-sm:text-left" title={item.meta}>
        {meta(item)}
      </div>
      <span className="text-text-2 group-hover:text-foreground max-sm:col-start-2 max-sm:row-start-1" aria-hidden="true">
        ↗
      </span>
    </a>
  );
}

const shortDate = (iso: string) =>
  new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" }).format(new Date(iso));

const repoShort = (repo: string) => repo.replace(/^cashubtc\//, "");

/** The mark Cashu contribution rows lead with. */
const cashuLogo = "/icons/cashu/cashubtc.png";

/** Standalone projects that lead with their own main logo and no sub-badge. */
const standaloneContributionLogos: Record<string, string> = {
  "swedishfrenchpress/felt": "/icons/felt.png",
};

/** A Cashu project's own logo, worn as a badge on the Cashu mark. `art` fits artwork that wasn't
 *  drawn to fill a small tile: a zoom for a logo with wide margins, a backing for a transparent one. */
const contributionLogos: Record<string, { src: string; art?: string }> = {
  "cashu.me": { src: "/icons/cashu/cashu-me.png", art: "scale-[1.4]" },
  wallet: { src: "/icons/cashu/wallet.png", art: "scale-[1.4]" },
  Numo: { src: "/icons/cashu/numo.png" },
  coco: { src: "/icons/cashu/coco.png", art: "bg-white scale-[1.12]" },
};

/** A contribution row's icon: standalone projects use their own 32px mark; Cashu projects lead with
 *  the 32px Cashu mark and, where the project has a logo of its own, wear it as a 16px badge hung
 *  5px off the bottom-right corner. The badge is absolute, so the icon's box stays 32px with or
 *  without one and the text column never moves. The ring cut around the badge is filled with the
 *  row's own surface, and follows it through a link row's hover and press (the row must be the
 *  `group`); in a row that isn't a link it stays the list's colour. */
function ContributionIcon({ repo, className }: { repo: string; className?: string }) {
  const standalone = standaloneContributionLogos[repo];
  const main = standalone ?? cashuLogo;
  const badge = standalone ? undefined : contributionLogos[repo];
  return (
    <span className={cn("relative block size-8 shrink-0", className)}>
      <img src={main} alt="" width={32} height={32} className="size-8 rounded-[8px] object-cover shadow-[0_0_0_1px_var(--icon-ring)]" />
      {badge && (
        <span className="absolute -right-[5px] -bottom-[5px] rounded-[7px] bg-background p-[2px] transition-colors group-hover:bg-card group-active:bg-pill-press">
          {/* The tile's hairline is an overlay inside its edge, so the ring around it stays a clean
              2px and a zoomed logo can't paint over it. It is stronger in dark mode, where a black
              tile would otherwise sink into the ring. */}
          <span className="relative block size-4 overflow-hidden rounded-[5px] after:absolute after:inset-0 after:rounded-[inherit] after:inset-ring after:inset-ring-icon-ring dark:after:inset-ring-foreground/30">
            <img src={badge.src} alt="" width={16} height={16} className={cn("size-4 object-cover", badge.art)} />
          </span>
        </span>
      )}
    </span>
  );
}

const prStates = {
  open: { label: "Open", Icon: GitPullRequest, variant: "pass", className: "" },
  draft: { label: "Draft", Icon: GitPullRequestDraft, variant: "outline", className: "" },
  merged: { label: "Merged", Icon: GitMerge, variant: "secondary", className: "bg-merged/12 text-merged" },
} as const;

/** A pull request row modeled on GitHub's activity inbox: Cashu mark and project badge, stacked repo/# + title,
 *  a state badge, and a timestamp. One set of markup: on phones the badge and time drop under
 *  the title. */
export function ContributionRow({ pr }: { pr: PullRequest }) {
  const shortRepo = repoShort(pr.repo);
  const [org, name] = pr.repo.includes("/") ? pr.repo.split("/", 2) : ["", pr.repo];
  const dateIso = pr.state === "merged" ? (pr.mergedAt ?? pr.updatedAt) : pr.updatedAt;
  const state = prStates[pr.state === "merged" ? "merged" : pr.draft ? "draft" : "open"];

  return (
    <a
      data-pr-row=""
      data-state={pr.state}
      data-repo={shortRepo}
      className="group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-3.5 px-4 py-3 transition-colors hover:bg-card focus-visible:relative focus-visible:z-1 focus-visible:rounded-[14px] focus-visible:outline-offset-[-2px] active:bg-pill-press max-sm:grid-cols-[auto_minmax(0,1fr)] max-sm:gap-x-3 max-sm:px-3.5 max-sm:py-3.5"
      href={pr.url}
    >
      <ContributionIcon repo={shortRepo} className="max-sm:mt-0.5 max-sm:self-start" />
      <div className="min-w-0">
        <div className="flex gap-1.5 text-[12px] leading-4 text-muted-foreground">
          <span className="truncate">
            {org && `${org}/`}
            <span className="font-medium text-text-2">{name}</span>
          </span>
          <span className="shrink-0 tabular-nums">#{pr.number}</span>
        </div>
        <p className="mt-0.5 text-[14px] leading-snug font-medium text-pretty text-foreground">{pr.title}</p>
      </div>
      <div className="ml-2 flex items-center gap-3 text-[12px] text-muted-foreground max-sm:col-start-2 max-sm:mt-2 max-sm:ml-0 max-sm:gap-2.5">
        <span className="flex w-[74px] max-sm:w-auto">
          <Badge variant={state.variant} className={state.className}>
            <state.Icon aria-hidden="true" />
            {state.label}
          </Badge>
        </span>
        <time
          dateTime={dateIso}
          data-pr-time={dateIso}
          className="w-[96px] text-right tabular-nums max-sm:w-auto max-sm:text-left"
          title={`${pr.state === "merged" ? "Merged" : "Updated"} ${dateIso.slice(0, 10)}`}
        >
          {shortDate(dateIso)}
        </time>
      </div>
    </a>
  );
}

/** A responsible disclosure in the Cashu contributions list: not a link, and as quiet as the pull
 *  requests around it, with its logo, gold Patched tag and date on their columns. */
export function DisclosureRow({ disclosure }: { disclosure: Disclosure }) {
  const shortRepo = repoShort(disclosure.repo);
  const [org, name] = disclosure.repo.includes("/") ? disclosure.repo.split("/", 2) : ["", disclosure.repo];

  return (
    <article
      data-disclosure-row=""
      data-repo={shortRepo}
      className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-x-3.5 px-4 py-3 max-sm:grid-cols-[auto_minmax(0,1fr)] max-sm:gap-x-3 max-sm:px-3.5 max-sm:py-3.5"
    >
      {/* The icon and the status line are placed as a pull request row centres them on its two lines. */}
      <ContributionIcon repo={shortRepo} className="mt-[2.5px] max-sm:mt-0.5" />
      <div className="min-w-0">
        <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5 text-[12px] leading-4 text-muted-foreground">
          <span className="truncate">
            {org && `${org}/`}
            <span className="font-medium text-text-2">{name}</span>
          </span>
          <span aria-hidden="true" className="max-sm:hidden">
            ·
          </span>
          <span className="text-[10.5px] font-semibold tracking-[0.12em] text-text-2 uppercase max-sm:basis-full">Responsible disclosure</span>
        </div>
        <h3 className="mt-0.5 text-[14px] leading-snug font-medium text-pretty text-foreground">{disclosure.title}</h3>
        <p className="mt-1.5 max-w-[700px] text-[13px] leading-relaxed text-pretty text-text-2">{disclosure.summary}</p>
        {/* Each fact after the first carries its own leading dot; the list is pulled left by that
            much and clipped, so a fact that wraps to a new line starts clean. */}
        <div className="mt-2 overflow-hidden">
          <dl className="-ml-[21px] flex flex-wrap gap-y-1 text-[12px] leading-4 text-muted-foreground tabular-nums *:relative *:flex *:items-center *:gap-1 *:pl-[21px] *:before:absolute *:before:top-1/2 *:before:left-[9px] *:before:size-[2.5px] *:before:-translate-y-1/2 *:before:rounded-full *:before:bg-current *:before:opacity-70">
            <div>
              <dt className="sr-only">Severity</dt>
              <dd className="font-semibold text-foreground">{disclosure.severity}</dd>
            </div>
            <div>
              <dt>Affected</dt>
              <dd className="font-mono font-medium text-text-2">{disclosure.affected}</dd>
            </div>
            <div>
              <dt>Fixed in</dt>
              <dd className="font-mono font-medium text-text-2">{disclosure.fixed}</dd>
            </div>
          </dl>
        </div>
      </div>
      <div className="ml-2 flex h-[37px] items-center gap-3 text-[12px] text-muted-foreground max-sm:col-start-2 max-sm:mt-2 max-sm:ml-0 max-sm:h-auto max-sm:gap-2.5">
        <span className="flex w-[74px] max-sm:w-auto">
          <span className="gold-pill inline-flex w-fit shrink-0 items-center justify-center gap-1 rounded-full px-2 py-0.5 text-[11px] leading-4 font-semibold whitespace-nowrap">
            <ShieldCheck aria-hidden="true" className="size-3 pointer-events-none" />
            {disclosure.status}
          </span>
        </span>
        <time
          dateTime={disclosure.date}
          className="w-[96px] text-right whitespace-nowrap tabular-nums max-sm:w-auto max-sm:text-left"
          title={`Disclosed ${disclosure.date.slice(0, 10)}`}
        >
          {shortDate(disclosure.date)}
        </time>
      </div>
    </article>
  );
}

type CashuEntry =
  | { kind: "pr"; date: string; pr: PullRequest }
  | { kind: "disclosure"; date: string; disclosure: Disclosure };

function CashuSection({ prs, items }: { prs: PullRequest[]; items: Disclosure[] }) {
  const openPrs = prs.filter((pr) => pr.state === "open");
  const completed: CashuEntry[] = [
    ...prs
      .filter((pr) => pr.state !== "open")
      .map((pr): CashuEntry => ({ kind: "pr", date: pr.mergedAt ?? pr.updatedAt, pr })),
    ...items.map((disclosure): CashuEntry => ({ kind: "disclosure", date: disclosure.date, disclosure })),
  ].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <section aria-labelledby="h-cashu" className="mt-12" data-cashu-prs="">
      <SectionLabel id="h-cashu">Contributions</SectionLabel>
      <div className="overflow-hidden rounded-[16px] border bg-background divide-y">
        {openPrs.map((pr) => (
          <ContributionRow key={pr.url} pr={pr} />
        ))}
        {completed.map((entry) =>
          entry.kind === "pr" ? (
            <ContributionRow key={entry.pr.url} pr={entry.pr} />
          ) : (
            <DisclosureRow key={`${entry.disclosure.repo}:${entry.disclosure.title}`} disclosure={entry.disclosure} />
          ),
        )}
      </div>
    </section>
  );
}

export function render(repos: Repo[], experiments: (Experiment & { slug: string })[] = [], cashuPrs: PullRequest[] = []) {
  const items = collect(repos, experiments);
  const toolItems = items.filter((i) => i.category === "tool");
  const sections = categories
    .filter((c) => c.id !== "tool")
    .map((c) => ({ ...c, items: items.filter((i) => i.category === c.id) }))
    .filter((c) => c.items.length);

  return toHtml(
    <Shell path="/" title={profile.name} socialTitle={`${profile.name}: ${profile.tagline}`} description={profile.intro} inlineScript={leadScript}>
      <Lede title={profile.tagline}>{profile.intro}</Lede>
      {sections.map((c, i) => (
        <section key={c.id} aria-labelledby={`h-${c.id}`} className={i ? "mt-12" : ""}>
          <SectionLabel id={`h-${c.id}`}>{c.label}</SectionLabel>
          {c.id === "app" ? (
            <div className="grid auto-rows-[auto_auto] grid-cols-2 gap-4 max-lg:auto-rows-[auto_auto_auto_auto] max-sm:auto-rows-auto max-sm:grid-cols-1">
              {c.items.map((item) => (
                <AppTile key={item.name} item={item} />
              ))}
              {toolItems.length > 0 && <ToolsTile items={toolItems} />}
            </div>
          ) : (
            <div className="border-t">
              {c.items.map((item) => (
                <ToolRow key={item.name} item={item} />
              ))}
            </div>
          )}
        </section>
      ))}
      {(disclosures.length > 0 || cashuPrs.length > 0) && <CashuSection prs={cashuPrs} items={disclosures} />}
    </Shell>,
  );
}

// Lead each app with the destination that suits this visitor; markup order is the fallback.
// Also formats relative timestamps in the Cashu PR section without shipping React to the homepage.
const leadScript = `
const looks = ${JSON.stringify(looks)};
const has = (s) => navigator.userAgent.includes(s);
const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (has("Macintosh") && navigator.maxTouchPoints > 1);
// Everything this visitor could use, best first: their OS, then their browser.
const phone = ios || has("Android");
// Firefox for Android takes add-ons; no other phone browser can install an extension.
const mine = [
  ios ? "ios" : has("Android") ? "android" : has("Macintosh") ? "mac" : "",
  has("Firefox/") || has("Android") ? "firefox" : phone ? "" : has("Edg/") ? "edge" : has("Vivaldi") ? "vivaldi"
    : navigator.brave ? "brave" : has("Chrome/") ? "chrome" : "",
].filter(Boolean);
const look = (a, primary) => {
  a.className = primary ? looks.primary : looks.pill;
  a.dataset.look = primary ? "primary" : "pill";
  a.querySelector("span").textContent = primary ? a.dataset.verb + " " + a.dataset.label : a.dataset.label;
};
for (const row of document.querySelectorAll(".buttons")) {
  const lead = row.querySelector('[data-look="primary"]');
  const match = mine.map((p) => row.querySelector('[data-for="' + p + '"]')).find(Boolean);
  if (!match && phone && lead.dataset.kind === "browser") {
    // Nothing here installs on this phone: no button gets the filled treatment.
    look(lead, false);
    continue;
  }
  if (!match || match === lead) continue;
  look(lead, false);
  look(match, true);
  row.prepend(match);
}
const cashu = document.querySelector("[data-cashu-prs]");
if (cashu) {
  const now = Date.now();
  const fmtRel = (iso) => {
    const sec = Math.max(0, Math.floor((now - Date.parse(iso)) / 1000));
    if (sec < 60) return "just now";
    const min = Math.floor(sec / 60);
    if (min < 60) return min === 1 ? "1 minute ago" : min + " minutes ago";
    const hr = Math.floor(min / 60);
    if (hr < 24) return hr === 1 ? "1 hour ago" : hr + " hours ago";
    const day = Math.floor(hr / 24);
    if (day < 30) return day === 1 ? "1 day ago" : day + " days ago";
    return null;
  };
  for (const el of cashu.querySelectorAll("[data-pr-time]")) {
    const rel = fmtRel(el.dataset.prTime);
    if (rel) el.textContent = rel;
  }
}
`;
