// Foundations: the palette, type, spacing, radii, surfaces, focus and icons every component is
// built from. Values are read from src/app.css; the swatches draw the live tokens, so they follow
// the reader's light or dark mode.

import { ArrowUpRight, Check, ChevronDown, Copy, ExternalLink, Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Entry, Example, Group, Usage } from "./doc";

const palette: { token: string; light: string; dark: string; role: string }[] = [
  { token: "--bg", light: "#ffffff", dark: "#0c0c0c", role: "The page" },
  { token: "--fg", light: "#111111", dark: "#eeeeee", role: "Ink: text, the primary button, focus" },
  { token: "--text-2", light: "#6b6b6b", dark: "#989898", role: "Secondary text to read: ledes, descriptions (62% ink)" },
  { token: "--muted-ink", light: "#6e6e6e", dark: "#8c8c8c", role: "Labels, hints, captions: text to scan" },
  { token: "--soft", light: "#f3f3f3", dark: "#181818", role: "Tiles and tracks" },
  { token: "--line", light: "#ececec", dark: "#222222", role: "Hairlines between rows and parts" },
  { token: "--pill", light: "#ffffff", dark: "#242424", role: "Buttons and fields" },
  { token: "--pill-line", light: "#e0e0e0", dark: "#3a3a3a", role: "The hairline on a button or field" },
  { token: "--pill-hover", light: "#f0f0f0", dark: "#2e2e2e", role: "Hover on a pill or ghost" },
];

const status: { token: string; light: string; dark: string; role: string }[] = [
  { token: "--pass", light: "#1a7f37", dark: "#3fb950", role: "Valid, payable, done · 5.1:1 on light, 7.7:1 on dark" },
  { token: "--warn", light: "#8a5c00", dark: "#d29922", role: "Works, with something to know · 5.8:1 on light, 7.8:1 on dark" },
  { token: "--fail", light: "#cf222e", dark: "#f85149", role: "Invalid, can't be paid, destroys · 5.4:1 on light, 5.8:1 on dark" },
];

function Swatches({ items }: { items: typeof palette }) {
  return (
    <div className="grid grid-cols-3 gap-px overflow-hidden rounded-tile border bg-border max-lg:grid-cols-2 max-sm:grid-cols-1">
      {items.map((c) => (
        <div key={c.token} className="flex items-center gap-3.5 bg-background p-4">
          <span className="size-11 flex-none rounded-xl shadow-[inset_0_0_0_1px_var(--tile-edge),inset_0_0_0_1px_var(--line)]" style={{ background: `var(${c.token})` }} />
          <div className="min-w-0 text-[12px]">
            <code className="font-mono text-[12px] font-medium text-foreground">{c.token}</code>
            <p className="text-muted-foreground">
              {c.light} · {c.dark}
            </p>
            <p className="text-text-2">{c.role}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

const typeScale: { name: string; size: string; spec: string; sample: string; className: string; mono?: boolean }[] = [
  { name: "Display", size: "40 / 32", spec: "semibold, −0.03em, tabular", sample: "21,000 sat", className: "text-[40px] leading-[1.1] font-semibold tracking-[-0.03em] tabular-nums max-sm:text-[32px]" },
  { name: "Title", size: "32 / 24", spec: "semibold, −0.025em", sample: "Debug Cashu", className: "text-[32px] leading-tight font-semibold tracking-[-0.025em] max-sm:text-[24px]" },
  { name: "Heading", size: "20", spec: "semibold, −0.015em", sample: "Lightning invoice", className: "text-[20px] font-semibold tracking-[-0.015em]" },
  { name: "Lede", size: "16 / 15", spec: "regular, text-2", sample: "Decoded and checked against the specs, in your browser.", className: "text-[16px] text-text-2 max-sm:text-[15px]" },
  { name: "Body", size: "14", spec: "regular, 1.45", sample: "The signature is valid and names the payee's node.", className: "text-[14px]" },
  { name: "Small", size: "13", spec: "controls, tables, checks", sample: "Payable until Sep 28, 2036.", className: "text-[13px]" },
  { name: "Label", size: "12", spec: "uppercase, 0.06em, muted", sample: "Ways to pay", className: "text-[12px] tracking-[0.06em] text-muted-foreground uppercase" },
  { name: "Field", size: "13 / 16", spec: "16 on touch screens, so phones don't zoom", sample: "https://mint.minibits.cash/Bitcoin", className: "text-[13px] pointer-coarse:text-[16px]" },
  { name: "Mono", size: "12", spec: "ui-monospace, for encoded data", sample: "lnbc210u1p4tmg5qpp5ncqwjwfcy89509", className: "font-mono text-[12px]", mono: true },
];

const spacing = [4, 8, 12, 16, 24, 32, 40, 64];
const radii: { name: string; value: string; className: string; use: string }[] = [
  { name: "full", value: "999px", className: "rounded-full", use: "Buttons, fields, badges, tabs" },
  { name: "tile", value: "20px", className: "rounded-tile", use: "Tiles and dialogs" },
  { name: "2xl", value: "16px", className: "rounded-2xl", use: "Textareas, alerts, code" },
  { name: "xl", value: "12px", className: "rounded-xl", use: "Menus, popovers, QR frames" },
  { name: "lg", value: "8px", className: "rounded-lg", use: "Items inside a menu" },
];

export function Foundations() {
  return (
    <Group id="foundations" title="Foundations" intro="Everything below is built from these: one ink on the page colour, three status colours, Inter at a few fixed sizes, a 4px spacing step and pills.">
      <Entry id="colour" title="Colour" source="src/app.css" summary="Monochrome first. Ink and four greys carry the whole interface; shadcn's tokens (--background, --primary, --border…) are defined from these, so stock components match.">
        <Swatches items={palette} />
        <Swatches items={status} />
        <Usage
          use={["Ink for anything that must be read or pressed first.", "Status colours only for a result: a check, a verdict, a destructive action."]}
          avoid={["Status colours as decoration or for links.", "Colour as the only signal: a status always has a mark and words."]}
        />
      </Entry>

      <Entry id="type" title="Type" source="Inter · cv11, ss01" summary="Inter at fixed sizes, not a fluid scale. Three change on phones (display, title and lede); everything else holds.">
        <Example title="Scale" flush>
          <div className="divide-y">
            {typeScale.map((t) => (
              <div key={t.name} className="grid grid-cols-[140px_minmax(0,1fr)] items-baseline gap-4 px-6 py-4 max-sm:grid-cols-1 max-sm:gap-1 max-sm:px-4">
                <div className="text-[12px]">
                  <b className="font-semibold">{t.name}</b> <span className="font-mono text-muted-foreground">{t.size}</span>
                  <p className="text-muted-foreground">{t.spec}</p>
                </div>
                <p className={`${t.className} min-w-0 text-pretty wrap-break-word`}>{t.sample}</p>
              </div>
            ))}
          </div>
        </Example>
      </Entry>

      <Entry id="spacing" title="Spacing" summary="Steps of 4px. Rows and controls use 8–16; parts of a page are 24–40 apart; groups 64.">
        <Example title="Steps">
          <div className="grid gap-2.5">
            {spacing.map((s) => (
              <div key={s} className="grid grid-cols-[48px_minmax(0,1fr)] items-center gap-4 text-[12px]">
                <span className="font-mono text-muted-foreground">{s}px</span>
                <span className="h-3 rounded-sm bg-foreground" style={{ width: s * 3 }} />
              </div>
            ))}
          </div>
        </Example>
      </Entry>

      <Entry id="shape" title="Shape and surfaces" summary="Anything you press is a pill. Containers are rounder the larger they are. A tile is the soft grey with a faint edge; a floating surface is the page colour lifted by a hairline and a shadow.">
        <div className="grid grid-cols-5 items-start gap-3 max-lg:grid-cols-3 max-sm:grid-cols-2">
          {radii.map((r) => (
            <div key={r.name} className="grid gap-2 text-[12px]">
              <span className={`size-16 bg-card shadow-[inset_0_0_0_1px_var(--line)] ${r.className}`} />
              <span>
                <b className="font-semibold">{r.name}</b> <span className="font-mono text-muted-foreground">{r.value}</span>
              </span>
              <span className="text-muted-foreground">{r.use}</span>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-3 max-sm:grid-cols-1">
          {[
            ["Page", "bg-background shadow-[inset_0_0_0_1px_var(--line)]", "Where content sits. Examples on this page sit on it in a hairline frame."],
            ["Tile", "bg-card shadow-[inset_0_0_0_1px_var(--tile-edge)]", "Groups a thing: an app, a QR, an alert."],
            ["Floating", "surface-float", "surface-float: a hairline and a soft shadow, a step lighter in dark mode."],
          ].map(([name, cls, use]) => (
            <div key={name} className={`grid h-28 content-end rounded-tile p-4 text-[12px] ${cls}`}>
              <b className="font-semibold">{name}</b>
              <span className="text-muted-foreground">{use}</span>
            </div>
          ))}
        </div>
      </Entry>

      <Entry id="focus" title="Focus and targets" summary="One focus ring everywhere: 2px ink, 2px off the control, following its shape. Fields darken their own hairline instead. Every target is at least 44px on a touch screen.">
        <Example title="Rings and targets">
          <div className="flex flex-wrap items-center gap-4">
            <Button variant="solid" className="outline-2 outline-offset-2 outline-foreground">
              Paste
            </Button>
            <Button className="outline-2 outline-offset-2 outline-foreground">Clear</Button>
            <span className="flex h-9 w-52 items-center rounded-full bg-pill px-3.5 text-[13px] text-muted-foreground shadow-[inset_0_0_0_1.5px_var(--fg)]">Focused field</span>
            <span className="relative grid h-9 place-items-center rounded-full px-3.5 text-[13px] shadow-[inset_0_0_0_1px_var(--pill-line)]">
              36px
              <span className="absolute -inset-y-1 inset-x-0 rounded-full border border-dashed border-muted-foreground/60" />
            </span>
            <span className="text-[12px] text-muted-foreground">36px pill, 44px target</span>
          </div>
        </Example>
      </Entry>

      <Entry id="icons" title="Icons" source="lucide-react" summary="Lucide, 16px in buttons and 14px in small controls, at its 2px stroke, in the text's colour. An icon-only button always has a label and a tooltip.">
        <Example title="Sizes">
          <div className="grid gap-4">
            {[
              ["16 · buttons, fields", "size-4 text-foreground"],
              ["14 · small controls, rows", "size-3.5 text-muted-foreground"],
            ].map(([label, cls]) => (
              <div key={label} className="grid grid-cols-[180px_minmax(0,1fr)] items-center gap-4 max-sm:grid-cols-1 max-sm:gap-2">
                <span className="font-mono text-[11px] text-muted-foreground">{label}</span>
                <div className="flex flex-wrap gap-5">
                  {[Copy, Check, X, Search, ChevronDown, ExternalLink, ArrowUpRight].map((Icon, i) => (
                    <Icon key={i} className={cls} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Example>
      </Entry>

      <Entry id="layout" title="Layout and layering" summary="One column, 1120px at most, with the page's gutters. Three widths: phone to 680px, tablet to 999px, desktop beyond. Floating layers all sit at z 50 and stack in the order they open, which gives the order below.">
        <Example title="Widths and gutters" flush>
          <div className="divide-y text-[13px]">
            {[
              ["Phone", "≤ 680px", "16px gutters; one column; contents as a row of links that sticks to the top."],
              ["Tablet", "681–999px", "24px gutters; labels in data lists narrow to 140px."],
              ["Desktop", "≥ 1000px", "32px gutters; 1120px content width; contents in a sticky sidebar."],
            ].map(([name, width, use]) => (
              <div key={name} className="grid grid-cols-[120px_120px_minmax(0,1fr)] items-baseline gap-4 px-6 py-3 max-sm:grid-cols-[88px_minmax(0,1fr)] max-sm:px-4">
                <b className="font-semibold">{name}</b>
                <span className="font-mono text-[12px] text-muted-foreground max-sm:hidden">{width}</span>
                <span className="text-text-2">{use}</span>
              </div>
            ))}
          </div>
        </Example>
        <Example title="Layers, bottom to top">
          <ol className="grid gap-2 text-[13px]">
            {[
              ["Page", "content, sticky contents"],
              ["Popover, menu, hover card", "beside their trigger, 16px from the screen edge"],
              ["Dialog, sheet, confirm", "over a 50% black scrim; on phones they rise from the bottom, padded for the home bar"],
              ["Tooltip", "above whatever it names, even inside a dialog"],
              ["Toast", "above everything, 16px from the bottom edge and the home bar"],
            ].map(([what, how], i) => (
              <li key={what} className="grid grid-cols-[24px_minmax(0,1fr)] gap-2">
                <span className="font-mono text-[12px] text-muted-foreground">{i + 1}</span>
                <span>
                  <b className="font-semibold">{what}</b> <span className="text-text-2">· {how}</span>
                </span>
              </li>
            ))}
          </ol>
        </Example>
      </Entry>

      <Entry id="formats" title="Formats" summary="Numbers and dates as Debug Cashu shows them, everywhere.">
        <Example title="Numbers and dates" flush>
          <div className="divide-y text-[13px]">
            {[
              ["Amount", "21,000 sat", "Grouped thousands, then the unit; tabular figures in tables."],
              ["Bitcoin", "0.00021 BTC", "Only where the source gave BTC, beside the sat amount."],
              ["Date and time", "Oct 1, 2026, 12:00 AM UTC (last month)", "In UTC, then how long ago or until, muted, in brackets."],
              ["Date", "Sep 28, 2036", "When the time doesn't matter."],
            ].map(([name, sample, use]) => (
              <div key={name} className="grid grid-cols-[120px_220px_minmax(0,1fr)] items-baseline gap-4 px-6 py-3 max-lg:grid-cols-[120px_minmax(0,1fr)] max-sm:grid-cols-1 max-sm:gap-1 max-sm:px-4">
                <b className="font-semibold">{name}</b>
                <span className="tabular-nums">{sample.replace(/ \(.*\)$/, "")}{/\(.*\)$/.test(sample) && <span className="text-muted-foreground"> {sample.match(/\(.*\)$/)![0]}</span>}</span>
                <span className="text-text-2 max-lg:col-start-2 max-sm:col-start-1">{use}</span>
              </div>
            ))}
          </div>
        </Example>
      </Entry>

      <Entry id="text" title="Text and links" summary="Links are ink with a muted underline that darkens on hover; a link that leaves the site carries ↗. Code and keys sit in the text at its size.">
        <Example title="In running text">
          <p className="max-w-[60ch] text-[14px] leading-relaxed">
            The request follows{" "}
            <a href="https://github.com/cashubtc/nuts/blob/main/18.md" className="font-medium underline decoration-muted-ink underline-offset-3 hover:decoration-foreground">
              NUT-18 <ArrowUpRight className="inline size-3.5 align-[-2px]" />
            </a>
            ; its <code className="rounded bg-muted px-1 font-mono text-[0.9em]">a</code> field is the amount. Paste with <kbd className="rounded border border-b-2 px-1 font-mono text-[0.85em] text-text-2">⌘V</kbd>, or read{" "}
            <a href="/" target="_self" className="font-medium underline decoration-muted-ink underline-offset-3 hover:decoration-foreground">
              how it works
            </a>
            .
          </p>
        </Example>
      </Entry>

      <Entry id="frame" title="Page frame" summary="Every page opens the same way: the site header, then a title and one-paragraph lede, then sections under uppercase labels, and the footer. These come from the shell, not the page.">
        <Example title="Top of a page" flush>
          <div className="px-6 py-5 max-sm:px-4">
            <div className="flex items-center gap-2.5 text-[15px] font-semibold">
              <span className="size-7 rounded-full bg-muted" /> Kelbie
              <span className="ml-auto flex gap-5 text-[14px] font-normal text-muted-foreground">
                <span>X</span>
                <span>Nostr</span>
                <span>GitHub</span>
              </span>
            </div>
            <p className="mt-8 text-[28px] leading-tight font-semibold tracking-[-0.025em] max-sm:text-[24px]">Debug Cashu</p>
            <p className="mt-2 max-w-[56ch] text-[15px] text-text-2">Paste a payment request, a link, an invoice or an address. It's decoded and checked against the specs.</p>
            <p className="mt-8 text-[12px] tracking-[0.06em] text-muted-foreground uppercase">Ways to pay</p>
          </div>
        </Example>
      </Entry>

      <Entry id="motion" title="Motion" summary="Small and quick: motion confirms a press or shows where something came from, then gets out of the way. With reduced motion on, things appear without moving.">
        <Example title="Timing" flush>
          <div className="divide-y text-[13px]">
            {[
              ["Press", "80ms · ease-out", "Pills shrink to 97% while held."],
              ["Hover", "150ms · ease", "Hairlines and surfaces change colour; nothing moves."],
              ["Overlays", "150ms in, 150ms out · ease-out", "Menus and popovers fade and scale from their trigger; dialogs fade and zoom."],
              ["Sheets", "500ms in, 300ms out · ease-in-out", "Slide from their edge."],
              ["Copy", "1.2s hold", "A copy button reads Copied, then returns."],
            ].map(([name, time, use]) => (
              <div key={name} className="grid grid-cols-[120px_200px_minmax(0,1fr)] items-baseline gap-4 px-6 py-3 max-lg:grid-cols-[120px_minmax(0,1fr)] max-sm:grid-cols-[96px_minmax(0,1fr)] max-sm:px-4">
                <b className="font-semibold">{name}</b>
                <span className="font-mono text-[12px] text-muted-foreground max-lg:hidden">{time}</span>
                <span className="text-text-2">{use}</span>
              </div>
            ))}
          </div>
        </Example>
      </Entry>
    </Group>
  );
}
