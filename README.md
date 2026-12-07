# kelbie.dev

A one-page index of things I've made.

- `bun run fetch` snapshots my public, non-fork GitHub repos into `data/github.json`, my public open and merged pull requests to `cashubtc/*` and `swedishfrenchpress/felt` into `data/cashu-prs.json`, and downloads my X avatar, app icons, and browser logos into `public/`. Set `GITHUB_TOKEN` (a public-repos read-only fine-grained PAT) to avoid rate limits.
- `bun run build` renders `dist/` from the snapshots.
- `bun run dev` serves `dist/` on port 3000 (or `PORT`) and rebuilds on extensionless page requests.
- `bun run start` runs `scripts/server.ts` (deployed on Railway via `Dockerfile` + `railway.json`): serves static assets from `dist/`, dynamically renders `/` with hourly in-memory refreshes of those public PRs using `GITHUB_TOKEN` (falling back to the last good cache / `data/cashu-prs.json` if GitHub is unreachable), and redirects legacy `/debug-cashu` bookmarks to `https://cashu.kelbie.dev/debug`.

Apps, hidden repos, and per-repo name/description/category fixes live in `src/projects.ts`. New repos show up as tools after the next fetch.

## Components

Pages are React, rendered to static HTML at build: the homepage ships no React, only a small inline script. Styling is Tailwind v4 with [shadcn/ui](https://ui.shadcn.com), compiled into one `style.css` that every page shares.

- `src/app.css` holds the theme: kelbie.dev's palette, with shadcn's tokens (`--background`, `--primary`, `--border`…) defined in terms of it, so shadcn components look like the rest of the site in light and dark.
- `src/components/ui/` are shadcn components, owned and edited here; `button.tsx` adds the site's `pill` and `solid` looks. Add more with `bunx --bun shadcn@latest add <name>`, which reads `components.json`. Extensions install the same way by registry name (`@kibo-ui/snippet`, `@diceui/stat`); `src/components/kibo-ui/` holds Kibo's. Two fixes after any install: the CLI writes `import { cn } from "cn"`, which should be `@/lib/utils`, and some registries are built for Base UI (a `render` prop) rather than Radix (`asChild`). Recolour hard-coded Tailwind colours (`green-600`, `sky-500`) to the palette's `pass`, `warn`, `fail` and `muted-foreground`.
- `src/components/` also holds the site's own components: `copy-button` (a pill, or an icon with a tooltip), `data-list` (labelled values with wire keys and copy), `status` (pass, warn, fail and note marks), `code-block`, `qr-code` (scans in either theme), `hash` (a long value shortened in the middle, with copy), `data-table` (sort and filter, on TanStack Table), and `site` (`Lede`, `SectionLabel`). The homepage's `AppTile` and `ToolRow` live in `src/home.tsx`; the design-system page renders them at build from the same data.
- `/design-system/` (`experiments/design-system/`, unlisted) documents the foundations and every component, with variants, states, usage and code, on real Debug Cashu data. Add a new component there, and check it in light, dark and on a phone, before using it on a page.
- `src/shell.tsx` has the head, header and footer every page shares. A `standalone` page keeps the head and draws the rest itself.

## Experiments

Each folder in `experiments/` is a page at `/<folder>/` and a Bun workspace with its own `package.json`, so its dependencies stay out of the site's. A folder needs:

- `page.tsx`, whose default export is an `Experiment` (`src/experiments.ts`): title, description, year and what goes inside `<main>`, rendered to static HTML. Pages get the site's head, header, footer and stylesheet, and are listed under Tools unless `unlisted`. A `standalone` experiment is a product of its own: its `body` is the whole page, header and footer included, and `<html>` carries `data-surface="<folder>"` so `src/app.css` can give it its own palette without touching any other page.
- Optionally `client.tsx`, bundled for the browser: mount interactive React into an element the page renders.

Experiments style with Tailwind classes and the shared components (`@/components/ui/...`); the stylesheet scans `experiments/` for class names, so no per-page CSS is needed.

To start one, add the folder and run `bun install`. `debug-cashu` decodes and checks Cashu payment requests; to make it read something new, add an `Inspector` (`experiments/debug-cashu/inspect.ts`) to `inspectors/`. It is standalone: `page.tsx` draws its header and footer and renders the start screen at build, `app.tsx` is the inspector (one field that docks under the header once something decodes), `report.tsx` draws a report, and `client.tsx` starts it in the browser.
