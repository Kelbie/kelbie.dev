import type { LoadedExperiment } from "./experiments";
import { Shell, toHtml } from "./shell";

/** Bundles the experiment's client and writes its page into out/<slug>/. */
export async function buildExperiment(e: LoadedExperiment, out: string) {
  const dest = `${out}${e.slug}/`;
  if (e.client) {
    const result = await Bun.build({
      entrypoints: [e.client],
      outdir: dest,
      naming: "client.js",
      target: "browser",
      minify: true,
      sourcemap: process.env.NODE_ENV === "development" ? "linked" : "none",
      define: { "process.env.NODE_ENV": JSON.stringify("production") },
    });
    if (!result.success) throw new AggregateError(result.logs, `Building ${e.slug} failed`);
  }
  const html = toHtml(
    <Shell
      path={`/${e.slug}/`}
      title={`${e.title} · Kelbie`}
      description={e.description}
      scripts={e.client ? [`/${e.slug}/client.js`] : []}
      standalone={e.standalone}
      surface={e.standalone ? e.slug : undefined}
      themeColor={e.themeColor}
    >
      {e.body}
    </Shell>,
  );
  await Bun.write(`${dest}index.html`, html);
}
