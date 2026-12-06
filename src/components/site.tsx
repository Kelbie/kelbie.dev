// Building blocks every page on the site shares, safe to use in client bundles.

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** The page heading and intro every page opens with. */
export function Lede({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mt-4 mb-7 sm:mt-8 sm:mb-10">
      <h1 className="mb-2 text-[24px] font-semibold tracking-[-0.025em] text-balance sm:text-[32px]">{title}</h1>
      <p className="max-w-[56ch] text-[15px] text-balance text-text-2 sm:text-[16px]">{children}</p>
    </div>
  );
}

/** An uppercase section label, as the homepage's Apps and Tools. */
export function SectionLabel({ id, children, className = "" }: { id?: string; children: ReactNode; className?: string }) {
  return (
    <h2 id={id} className={cn("mb-3 text-[12px] font-normal tracking-[0.06em] text-muted-foreground uppercase", className)}>
      {children}
    </h2>
  );
}
