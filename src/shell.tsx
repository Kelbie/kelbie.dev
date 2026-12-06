import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { profile } from "./projects";

export { Lede, SectionLabel } from "./components/site";

type Page = {
  /** Site-relative path of the page, e.g. "/" or "/debug-cashu/". */
  path: string;
  title: string;
  /** Title for link previews when it should say more than the tab does. */
  socialTitle?: string;
  description: string;
  children: ReactNode;
  /** Module scripts to load at the end of the body, by site-relative URL. */
  scripts?: string[];
  /** An inline script placed at the end of the body. */
  inlineScript?: string;
  /** The children are the whole page: no site header, <main> or footer around them. */
  standalone?: boolean;
  /** Names the page's own palette, as data-surface on <html>; app.css scopes its tokens to that. */
  surface?: string;
  /** The browser chrome's colour, when the page's palette isn't the site's. */
  themeColor?: { light: string; dark: string };
};

/** The head, header and footer every page on the site shares; a standalone page keeps the head and
 *  draws the rest itself. Asset paths are root-absolute so pages at any depth (`/`,
 *  `/debug-cashu/`) resolve them the same way. */
export function Shell(page: Page) {
  const url = new URL(page.path.slice(1), profile.siteUrl).href;
  const gutter = "mx-auto max-w-[1120px] px-4 sm:px-6 lg:px-8";
  return (
    <html lang="en" data-surface={page.surface}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <base target="_blank" />
        <title>{page.title}</title>
        <meta name="description" content={page.description} />
        <meta name="color-scheme" content="light dark" />
        <meta name="theme-color" content={page.themeColor?.light ?? "#f7f6f2"} media="(prefers-color-scheme: light)" />
        <meta name="theme-color" content={page.themeColor?.dark ?? "#171816"} media="(prefers-color-scheme: dark)" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={url} />
        <meta property="og:title" content={page.socialTitle ?? page.title} />
        <meta property="og:description" content={page.description} />
        <meta property="og:image" content={`${profile.siteUrl}og.png`} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <link rel="icon" href="/favicon.ico" sizes="32x32" />
        <link rel="icon" href="/avatar.jpg" type="image/jpeg" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="stylesheet" href="/style.css" />
        <link rel="preconnect" href="https://rsms.me" />
        <link rel="stylesheet" href="https://rsms.me/inter/inter.css" />
      </head>
      <body>
        {page.standalone ? (
          page.children
        ) : (
          <>
            <header className={`${gutter} flex items-center gap-5 py-3.5`}>
              <a className="flex min-h-11 items-center gap-2.5 rounded-[22px] text-[15px] font-semibold" href="/" target="_self">
                <img className="size-8 rounded-full" src="/avatar.jpg" alt="" width={32} height={32} />
                {profile.name}
              </a>
              {/* Equal padding on every link keeps the gaps even; the height is the 44px target. */}
              <nav aria-label="Elsewhere" className="-mr-3 ml-auto flex text-muted-foreground">
                {profile.links.map((l) => (
                  <a key={l.url} className="grid min-h-11 place-items-center rounded-lg px-3 hover:text-foreground active:bg-pill-hover active:text-foreground" href={l.url}>
                    {l.label}
                  </a>
                ))}
              </nav>
            </header>
            <main className={`${gutter} pt-2 pb-12`}>{page.children}</main>
            <footer className={`${gutter} pb-8 text-[12px] text-muted-foreground`}>
              © {new Date().getFullYear()} {profile.name}
            </footer>
          </>
        )}
        {page.scripts?.map((src) => <script key={src} type="module" src={src} />)}
        {page.inlineScript && <script dangerouslySetInnerHTML={{ __html: page.inlineScript }} />}
      </body>
    </html>
  );
}

/** A page as a complete HTML document. Strips React 19's eager image preload tags (which otherwise
 *  queue 1 MB+ of icons ahead of CSS) and loads the external Inter font sheet non-blocking. */
export const toHtml = (page: ReactNode) =>
  `<!doctype html>\n${renderToStaticMarkup(page)
    .replace(/<link rel="preload" as="image"[^>]*\/>/g, "")
    .replace(
      '<link rel="stylesheet" href="https://rsms.me/inter/inter.css"/>',
      '<link rel="stylesheet" href="https://rsms.me/inter/inter.css" media="print" onload="this.media=\'all\'"/><noscript><link rel="stylesheet" href="https://rsms.me/inter/inter.css"/></noscript>',
    )}\n`;
