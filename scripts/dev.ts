// Serves dist/, rebuilding on every page load so edits show up on refresh.
// `bun run dev` restarts it under --watch when src/ changes, since imports are cached.

import { build } from "./build";

const dist = new URL("../dist/", import.meta.url).pathname;

const server = Bun.serve({
  hostname: process.env.HOST ?? "127.0.0.1",
  port: Number(process.env.PORT ?? 3000),
  async fetch(req) {
    const path = new URL(req.url).pathname;
    // A path without an extension is a page: /debug-cashu -> /debug-cashu/index.html.
    const page = !/\.[a-z0-9]+$/i.test(path);
    if (page && !path.endsWith("/")) return Response.redirect(new URL(`${path}/`, req.url).href, 301);
    if (page) await build();
    const file = Bun.file(dist + path.slice(1) + (page ? "index.html" : ""));
    return (await file.exists()) ? new Response(file) : new Response("Not found", { status: 404 });
  },
});

console.log(`http://${server.hostname}:${server.port}`);
