// A long value shortened in the middle, so both ends stay readable: `bc1qar0s…zwf5mdq`. The whole
// value is in the tooltip and copies on click. For hashes, keys, addresses and invoices in rows.

import { CopyButton } from "@/components/copy-button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

type Props = {
  value: string;
  /** Characters kept at each end. */
  keep?: number;
  /** What it is, for the copy action, e.g. "payment hash". */
  what?: string;
  className?: string;
};

export const shorten = (value: string, keep = 8) => (value.length <= keep * 2 + 1 ? value : `${value.slice(0, keep)}…${value.slice(-keep)}`);

export function Hash({ value, keep = 8, what, className }: Props) {
  return (
    <span className={cn("inline-flex max-w-full items-center gap-1 align-middle", className)}>
      <Tooltip>
        <TooltipTrigger asChild>
          <code tabIndex={0} className="min-w-0 truncate rounded-md font-mono text-[12px] text-foreground">
            {shorten(value, keep)}
          </code>
        </TooltipTrigger>
        <TooltipContent className="max-w-[min(32rem,calc(100vw-32px))] font-mono break-all">{value}</TooltipContent>
      </Tooltip>
      <CopyButton icon quiet value={value} what={what} className="-my-1" />
    </span>
  );
}
