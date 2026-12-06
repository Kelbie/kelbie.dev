// Code or encoded data to read and copy: monospace on the soft tile, wrapping (encoded strings have
// no spaces to break on), with a copy action in its corner. A title names what it is.

import type { ReactNode } from "react";
import { CopyButton } from "@/components/copy-button";
import { cn } from "@/lib/utils";

type Props = {
  value: string;
  title?: ReactNode;
  /** Keep long lines whole and scroll sideways, for code; encoded data wraps by default. */
  nowrap?: boolean;
  className?: string;
};

export function CodeBlock({ value, title, nowrap, className }: Props) {
  return (
    <figure className={cn("overflow-hidden rounded-2xl bg-card shadow-[inset_0_0_0_1px_var(--tile-edge)]", className)}>
      <div className="flex min-h-10 items-center justify-between gap-3 border-b pr-1.5 pl-4">
        <figcaption className="text-[12px] font-medium text-text-2">{title}</figcaption>
        <CopyButton icon quiet value={value} what={typeof title === "string" ? title.toLowerCase() : undefined} />
      </div>
      <pre className={cn("px-4 py-3 font-mono text-[12px] leading-5 text-foreground", nowrap ? "overflow-x-auto max-sm:break-all max-sm:whitespace-pre-wrap" : "break-all whitespace-pre-wrap")}>
        {value}
      </pre>
    </figure>
  );
}
