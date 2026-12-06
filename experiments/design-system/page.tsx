import { existsSync, readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { Lede } from "@/components/site";
import { AppTile, collect, ContributionRow, ToolRow } from "../../src/home";
import type { Experiment } from "../../src/experiments";
import type { CashuPrSnapshot } from "../../scripts/fetch";

// The homepage's own parts, rendered here at build from the same components and data, so the
// Site patterns entries show exactly what the homepage ships. The client reads them back.
const repos = JSON.parse(readFileSync(new URL("../../data/github.json", import.meta.url), "utf8"));
const prPath = new URL("../../data/cashu-prs.json", import.meta.url);
const prs = existsSync(prPath) ? (JSON.parse(readFileSync(prPath, "utf8")) as CashuPrSnapshot).prs : [];
const items = collect(repos);
const found = items.find((i) => i.category === "app" && i.links.length > 1) ?? items.find((i) => i.category === "app");
// The homepage's asset paths are relative to /; this page lives one level down.
const app = found && { ...found, icon: found.icon && `/${found.icon}`, browsers: found.browsers?.map((b) => ({ ...b, logo: `/${b.logo}` })) };
const tools = items.filter((i) => i.category !== "app");
const samplePrs = [
  prs.find((p) => p.state === "open" && !p.draft),
  prs.find((p) => p.state === "open" && p.draft),
  prs.find((p) => p.state === "merged"),
].filter((p): p is NonNullable<typeof p> => Boolean(p));
const patterns = renderToStaticMarkup(
  <>
    <div data-pattern="app" className="grid max-w-[544px] auto-rows-[auto_auto] max-lg:auto-rows-[auto_auto_auto_auto] max-sm:auto-rows-auto">
      {app && <AppTile item={app} />}
    </div>
    <div data-pattern="tools" className="border-t">
      {tools.slice(0, 3).map((item) => (
        <ToolRow key={item.name} item={item} />
      ))}
    </div>
    <div data-pattern="contributions" className="overflow-hidden rounded-[16px] border bg-background divide-y">
      {samplePrs.map((pr) => (
        <ContributionRow key={pr.url} pr={pr} />
      ))}
    </div>
  </>,
);
const toolData = tools.map(({ name, description, year, url, meta }) => ({ name, description, year, url, meta }));

export default {
  title: "Design system",
  description: "The foundations and components kelbie.dev builds with, each shown in its variants and states on real content.",
  year: 2026,
  unlisted: true,
  body: (
    <>
      <Lede title="Design system">
        The foundations and components kelbie.dev builds with: shadcn/ui and a few of the site's own, restyled to the homepage's look. Each is
        shown in its variants and states on real data from Debug Cashu and the homepage, with when to use it.
      </Lede>
      <div id="app" />
      <template id="site-patterns" dangerouslySetInnerHTML={{ __html: patterns }} />
      <script type="application/json" id="site-tools" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolData).replace(/</g, "\\u003c") }} />
    </>
  ),
} satisfies Experiment;
