// The homepage's own patterns, read from markup the page renders at build with the homepage's
// components, so these entries can't drift from what the homepage ships.

import { Entry, Example, Group, Usage } from "./doc";

const pattern = (name: string) =>
  (document.getElementById("site-patterns") as HTMLTemplateElement | null)?.content.querySelector(`[data-pattern="${name}"]`)?.outerHTML ?? "";

export function Site() {
  return (
    <Group id="site" title="Site patterns" intro="The homepage's own building blocks, shown from the same components and data. New pages reuse them before inventing their own.">
      <Entry
        id="app-tile"
        title="App tile"
        source="src/home.tsx · AppTile"
        summary="An app on the soft tile: its icon, name, a line of where it runs, what it does, and a row of ways to get it. The whole tile opens the app; the buttons and icon links sit above that link."
        props={[["item", "Item: name, description, year, meta, links, icon"], ["primary", "The first destination is solid; a script leads with the visitor's platform"]]}
      >
        <Example title="One app, as the homepage shows it">
          <div dangerouslySetInnerHTML={{ __html: pattern("app") }} />
        </Example>
        <Usage
          use={["Things people install or open: apps, extensions, sites with an icon.", "Two per row on desktop; tiles in a row share their dividers and button rows."]}
          avoid={["Lists of many small things: use tools rows.", "More than one solid button per tile."]}
        />
      </Entry>

      <Entry
        id="tool-row"
        title="Tools row"
        source="src/home.tsx · ToolRow"
        summary="A tool as one hairline row: its name, what it does, the year and where it lives, and an arrow. The fill on hover bleeds 8px past the content edge; the text never moves."
        props={[["item", "Item: name, description, year, meta, url"]]}
      >
        <Example title="Three tools, as the homepage shows them" flush className="px-6 py-2 max-sm:px-4">
          <div dangerouslySetInnerHTML={{ __html: pattern("tools") }} />
        </Example>
        <Usage use={["A list where each thing is one link: tools, posts, projects."]} avoid={["Rows that hold actions or several links: use items.", "Comparing fields across rows: use a data table."]} />
      </Entry>

      <Entry
        id="contribution-row"
        title="Contribution row"
        source="src/home.tsx · ContributionRow"
        summary="A pull request row modeled on GitHub's activity inbox: the Cashu mark with the project's own logo as a small badge on its bottom-right corner (no badge where the project has none), the repo and number over the PR title, a state badge (Open in pass, Draft outlined, Merged in the merged purple) and a timestamp, inside a bordered list. On phones the badge and time drop under the title."
        props={[["pr", "PullRequest: repo, number, title, url, state, draft, createdAt, updatedAt, mergedAt"]]}
      >
        <Example title="Open, draft and merged PRs, as the homepage shows them" flush className="px-6 py-4 max-sm:px-4">
          <div dangerouslySetInnerHTML={{ __html: pattern("contributions") }} />
        </Example>
        <Usage use={["Lists of pull requests or GitHub activity where each row carries a logo, a state badge and a relative time."]} avoid={["Generic projects without status or activity metadata: use tools rows."]} />
      </Entry>
    </Group>
  );
}
