// Experiments are small tools that live on this site at /<folder>/, each a workspace package in
// experiments/<folder>/ with its own package.json and dependencies. A folder needs a page.tsx whose
// default export is an Experiment; a client.tsx beside it is bundled and loaded if present. Styles
// come from the site's one Tailwind stylesheet, which scans experiments/ for class names.

import { readdir } from "node:fs/promises";
import type { ReactNode } from "react";

export type Experiment = {
  title: string;
  /** One line, used for the page's meta description and its row in Tools. */
  description: string;
  year: number;
  /** What goes inside <main>, rendered to static HTML at build. */
  body: ReactNode;
  /** Built and served, but left out of Tools on the homepage. */
  unlisted?: boolean;
  /** A page that is its own product: `body` draws the whole page, header and footer included,
   *  and <html> carries data-surface="<folder>" so app.css can scope a palette to it. */
  standalone?: boolean;
  /** The browser chrome's colour, when the page's palette isn't the site's. */
  themeColor?: { light: string; dark: string };
};

export type LoadedExperiment = Experiment & {
  slug: string;
  dir: string;
  /** The client entry, if the page has one. */
  client?: string;
};

const root = new URL("../experiments/", import.meta.url).pathname;

export async function loadExperiments(): Promise<LoadedExperiment[]> {
  const entries = await readdir(root, { withFileTypes: true }).catch(() => []);
  const found: LoadedExperiment[] = [];
  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const dir = `${root}${entry.name}/`;
    if (!(await Bun.file(`${dir}page.tsx`).exists())) continue;
    const page: Experiment = (await import(`${dir}page.tsx`)).default;
    const client = (await Bun.file(`${dir}client.tsx`).exists()) ? `${dir}client.tsx` : undefined;
    found.push({ ...page, slug: entry.name, dir, client });
  }
  return found;
}
