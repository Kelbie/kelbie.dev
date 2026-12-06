// Renders the static site into dist/ from data/github.json, data/cashu-prs.json and public/,
// builds each experiment into dist/<folder>/, then compiles the one Tailwind stylesheet every page shares.

import { cp, rm } from "node:fs/promises";
import { buildExperiment } from "../src/build-experiment";
import { loadExperiments } from "../src/experiments";
import { render } from "../src/home";
import type { CashuPrSnapshot } from "./fetch";

const root = new URL("..", import.meta.url).pathname;

export async function build() {
  const repos = await Bun.file(`${root}data/github.json`).json();
  const prFile = Bun.file(`${root}data/cashu-prs.json`);
  const cashuPrs: CashuPrSnapshot = (await prFile.exists()) ? await prFile.json() : { fetchedAt: "", prs: [] };
  const experiments = await loadExperiments();
  await rm(`${root}dist`, { recursive: true, force: true });
  await cp(`${root}public`, `${root}dist`, { recursive: true });
  await Bun.write(`${root}dist/index.html`, render(repos, experiments, cashuPrs.prs));
  for (const e of experiments) await buildExperiment(e, `${root}dist/`);
  const css = Bun.spawnSync([`${root}node_modules/.bin/tailwindcss`, "-i", `${root}src/app.css`, "-o", `${root}dist/style.css`, "--minify"], { cwd: root, stderr: "pipe" });
  if (css.exitCode) throw new Error(`Tailwind failed: ${css.stderr.toString()}`);
}

if (import.meta.main) {
  await build();
  console.log("Built dist/");
}
