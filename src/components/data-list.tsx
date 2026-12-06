// Labelled values, read down the page: a fixed label column and values that start at the same
// edge, with hairlines between rows, like the homepage's Tools list. A row can show its wire key
// (the field's name in the encoding) and a copy action. Labels narrow on tablets; on phones each
// label sits above its value, which then gets the full width. `dataListHtml` draws the same rows
// as markup, for parts of a page written as HTML (live lookups, inspector output).

import type { ReactNode } from "react";
import { CopyButton, copyButtonHtml } from "@/components/copy-button";
import { cn } from "@/lib/utils";

/** The data list's classes, shared by the component and its HTML form. */
export const dataList = {
  list: "border-t text-[13px]",
  row: "group/row grid min-h-10 grid-cols-[170px_minmax(0,1fr)_auto] items-start gap-x-4 border-b py-2.5 max-lg:grid-cols-[140px_minmax(0,1fr)_auto] max-sm:grid-cols-[minmax(0,1fr)_auto] max-sm:gap-x-2 max-sm:gap-y-0.5",
  label: "flex items-baseline gap-1.5 text-muted-foreground max-sm:col-start-1 max-sm:text-[12px]",
  hint: "rounded bg-muted px-1 font-mono text-[11px] leading-4 text-foreground",
  value: "min-w-0 wrap-break-word text-foreground max-sm:col-start-1",
  /** Encoded data inside a value: hashes, keys, addresses, URLs. */
  mono: "font-mono text-[12px] leading-5 wrap-anywhere",
  copy: "-my-1 max-sm:col-start-2 max-sm:row-span-2 max-sm:row-start-1 max-sm:self-center",
};

export function DataList({ children, className }: { children: ReactNode; className?: string }) {
  return <dl className={cn(dataList.list, className)}>{children}</dl>;
}

type ItemProps = {
  label: ReactNode;
  /** The field's name on the wire, e.g. `d` or `amount`. */
  hint?: string;
  /** Plain text to copy; shows a copy action at the row's end. */
  copy?: string;
  /** Monospace, for encoded data. */
  mono?: boolean;
  children: ReactNode;
};

export function DataListItem({ label, hint, copy, mono, children }: ItemProps) {
  return (
    <div className={dataList.row}>
      <dt className={dataList.label}>
        {label}
        {hint && (
          <code title="The field's tag on the wire" className={dataList.hint}>
            {hint}
          </code>
        )}
      </dt>
      <dd className={cn(dataList.value, mono && dataList.mono)}>{children}</dd>
      {copy !== undefined ? <CopyButton icon quiet value={copy} className={dataList.copy} /> : <span />}
    </div>
  );
}

const esc = (v: string) => v.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/** The same rows as markup. `value` is HTML; `hint` and `copy` are plain text. */
export function dataListHtml(rows: { label: string; hint?: string; value: string; copy?: string }[]) {
  return `<dl class="${dataList.list}">${rows
    .map(
      (r) =>
        `<div class="${dataList.row}"><dt class="${dataList.label}">${esc(r.label)}${r.hint ? ` <code title="The field's tag on the wire" class="${dataList.hint}">${esc(r.hint)}</code>` : ""}</dt><dd class="${dataList.value}">${r.value}</dd>${r.copy ? copyButtonHtml(r.copy, { quiet: true, className: dataList.copy }) : "<span></span>"}</div>`,
    )
    .join("")}</dl>`;
}
