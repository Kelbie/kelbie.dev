// Hand-curated content. Everything else on the page comes from data/github.json,
// which `bun run fetch` scrapes from GitHub.

export const githubUser = "Kelbie";

export const profile = {
  name: "Kelbie",
  /** Fetched into public/avatar.jpg by `bun run fetch`. */
  avatarSource: "https://unavatar.io/x/KevinKelbie?fallback=false",
  tagline: "Things I've made.",
  /** Absolute URL of the deployed site, for the social card. */
  siteUrl: "https://kelbie.dev/",
  intro: "I'm Kelbie, an independent developer building apps, a browser extension and small tools for Bitcoin, Cashu and Nostr.",
  links: [
    { label: "X", url: "https://x.com/KevinKelbie" },
    {
      label: "Nostr",
      url: "https://njump.me/npub1ceel7z6ly287kz4mzqqcsgtc6nzc30zw2ru9w9e4gj64gw69f7qscyf0p8",
    },
    { label: "GitHub", url: "https://github.com/Kelbie" },
  ],
};

export type Category = "app" | "tool" | "library";

export const categories: { id: Category; label: string }[] = [
  { id: "app", label: "Apps" },
  { id: "tool", label: "Tools" },
  { id: "library", label: "Libraries" },
];

export type Link = { label: string; url: string };

export type Browser = "chrome" | "brave" | "edge" | "vivaldi" | "firefox";

/** Fetched into public/icons/browsers/<id>.png by `bun run fetch`. */
export const browsers: Record<Browser, { name: string; logoSource: string }> = {
  chrome: { name: "Chrome", logoSource: browserLogo("chrome") },
  brave: { name: "Brave", logoSource: browserLogo("brave") },
  edge: { name: "Edge", logoSource: browserLogo("edge") },
  vivaldi: { name: "Vivaldi", logoSource: browserLogo("vivaldi") },
  firefox: { name: "Firefox", logoSource: browserLogo("firefox") },
};

function browserLogo(id: string) {
  return `https://cdnjs.cloudflare.com/ajax/libs/browser-logos/74.1.0/${id}/${id}_64x64.png`;
}

export type App = {
  slug: string;
  name: string;
  description: string;
  year: number;
  url: string;
  links: Link[];
  /** Browser extensions: where each supported browser installs it from. */
  browsers?: { browser: Browser; url: string }[];
  /** Fetched into public/icons/<slug>.png by `bun run fetch`. */
  iconSource: string;
};


const chromeWebStore = "https://chromewebstore.google.com/detail/cashume/adfafhcbnbehkgpkfgpbgagkjlddkohj";

export const apps: App[] = [
  {
    slug: "sovran",
    name: "Sovran",
    description: "Cashu ecash wallet for Bitcoin with Nostr identity and NFC payments.",
    year: 2024,
    url: "https://sovran.money",
    links: [
      { label: "App Store", url: "https://apps.apple.com/app/sovran/id6499554529" },
      { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.sovranbitcoin" },
      { label: "Zapstore", url: "https://zapstore.dev/apps/com.sovranbitcoin" },
      { label: "GitHub", url: "https://github.com/SovranBitcoin/Sovran" },
    ],
    iconSource: "itunes:6499554529",
  },
  {
    slug: "hellohotspot",
    name: "HelloHotspot",
    description: "Pay-as-you-go eSIM data and VPN in 150+ countries, paid over Lightning.",
    year: 2026,
    url: "https://gethellohotspot.com",
    links: [
      { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.gethellohotspot" },
      { label: "Zapstore", url: "https://zapstore.dev/apps/com.gethellohotspot" },
    ],
    iconSource: "https://gethellohotspot.com/apple-touch-icon.png",
  },
  {
    slug: "cashu-me",
    name: "Cashu.me Extension",
    description: "Browser extension that opens the Cashu.me ecash wallet in a popup.",
    year: 2025,
    url: "https://github.com/Kelbie/cashu.me.extension/tree/cashu.me",
    links: [{ label: "GitHub", url: "https://github.com/Kelbie/cashu.me.extension/tree/cashu.me" }],
    // Chromium browsers install from the Chrome Web Store listing (under appeal as of 2026-10-31).
    browsers: [
      { browser: "chrome", url: chromeWebStore },
      { browser: "brave", url: chromeWebStore },
      { browser: "edge", url: chromeWebStore },
      { browser: "vivaldi", url: chromeWebStore },
      { browser: "firefox", url: "https://addons.mozilla.org/firefox/addon/cashu-me/" },
    ],
    iconSource: "https://raw.githubusercontent.com/Kelbie/cashu.me.extension/cashu.me/source/icon.png",
  },
  {
    slug: "aardvark",
    name: "Aardvark",
    description: "Local-first audiobook reader for macOS that narrates EPUBs on\u2011device.",
    year: 2026,
    url: "https://aardvark.up.railway.app",
    links: [
      { label: "macOS", url: "https://github.com/Kelbie/aardvark/releases/latest/download/Aardvark.dmg" },
      { label: "GitHub", url: "https://github.com/Kelbie/aardvark" },
    ],
    iconSource: "https://raw.githubusercontent.com/Kelbie/aardvark/HEAD/Docs/logo.png",
  },
  {
    slug: "cashu-swap",
    name: "Cashu Tools",
    description: "Swap between Lightning and on-chain Bitcoin, inspect payment requests, recover ecash, clean tokens, and read Mastering Cashu.",
    year: 2026,
    url: "https://cashu.kelbie.dev",
    links: [
      { label: "Swap", url: "https://cashu.kelbie.dev/swap" },
      { label: "Debug", url: "https://cashu.kelbie.dev/debug" },
      { label: "Recover", url: "https://cashu.kelbie.dev/recover" },
      { label: "Token", url: "https://cashu.kelbie.dev/token" },
      { label: "Book", url: "https://cashu.kelbie.dev/book" },
      { label: "GitHub", url: "https://github.com/Kelbie/cashu-swap" },
    ],
    iconSource: "https://cashu-swap-production.up.railway.app/apple-touch-icon.png",
  },
];

/** Tools that live on the web without a public repo. */
export const sites: { name: string; description: string; year: number; url: string }[] = [];

/**
 * Repos left off the page: covered by an app above, coursework, or not worth
 * showing. Anything new on GitHub appears as a tool until it's added here.
 */
export const hiddenRepos = new Set([
  // Covered by an app
  "aardvark",
  "hellohotspot",
  "cashu.me.extension",
  "cashu-recovery",
  // Covered by an app (private repo for now)
  "cashu-swap",
  // Coursework and boilerplate
  "portfolio",
  "kelbie.github.io",
  "index",
  "gh2",
  "githubhackathon-hello",
  "hello-github-actions",
  "writing-javascript-actions",
  "github-action-template",
  "student-log",
  "rgu-key-manager",
  // Not shown
  "nutrail",
  "cashu-skills",
  "402.markets",
  "Server402",
  "statechain-core",
  "statechain-server-js",
  "statechain-explorer",
  "bitcoin-graphql",
  "vscode-bitcoin",
  "vscode-bitcoin-3",
  "bitreon",
  "zerolink-util",
  "BitcoinRelay",
  "simple-blockexplorer",
  "hangul-utils",
  "xgql",
]);

/** Per-repo corrections to what GitHub reports. Repos default to "tool". */
export const repoOverrides: Record<
  string,
  { name?: string; description?: string; category?: Category; url?: string }
> = {
  "bitchat.land": { description: "Map of public bitchat geohash channels over Nostr." },
};

export type Disclosure = {
  repo: string;
  title: string;
  summary: string;
  severity: "Critical" | "High" | "Medium" | "Low";
  affected: string;
  fixed: string;
  date: string;
  status: string;
};

/** Hand-curated responsible security disclosures interleaved by date in Cashu contributions. */
export const disclosures: Disclosure[] = [
  {
    repo: "cashubtc/nutshell",
    title: "Cross-unit melt validation vulnerability",
    summary:
      "Missing currency-unit validation during melt settlement allowed proofs from one unit to satisfy quotes denominated in another, risking direct fund loss on multi-unit mints. Privately reported to maintainers and patched in Nutshell 0.20.0.",
    severity: "Critical",
    affected: "< 0.20.0",
    fixed: "0.20.0",
    date: "2026-03-29T14:37:16Z",
    status: "Patched",
  },
];
