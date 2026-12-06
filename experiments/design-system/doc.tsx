// The page's own documentation parts: a group of entries, an entry per foundation or component,
// examples on the page's surface, and when to use it. Each group is one capture for the council.

import { Check, ChevronRight, X } from "lucide-react";
import type { ReactNode } from "react";
import { CodeBlock } from "@/components/code-block";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { cn } from "@/lib/utils";

/** A top-level part of the page: Foundations, Actions, Inputs… */
export function Group({ id, title, intro, children }: { id: string; title: string; intro: string; children: ReactNode }) {
  return (
    <section id={id} data-capture={id} className="scroll-mt-6 border-t pt-10 pb-14 first:border-t-0 first:pt-0">
      <h2 className="text-[12px] tracking-[0.06em] text-muted-foreground uppercase">{title}</h2>
      <p className="mt-2 max-w-[60ch] text-[15px] text-text-2">{intro}</p>
      <div className="mt-10 grid gap-16 max-sm:gap-12">{children}</div>
    </section>
  );
}

/** One foundation or component: its name, where it lives, what it's for, then examples, guidance
 *  and, folded, the code to use it. */
export type Prop = [name: string, values: string, fallback?: string];

export function Entry({ id, title, source, summary, code, props, children }: { id: string; title: string; source?: string; summary: ReactNode; code?: string; props?: Prop[]; children: ReactNode }) {
  return (
    <article id={id} className="min-w-0 scroll-mt-6">
      <header className="mb-5">
        <h3 className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-[20px] font-semibold tracking-[-0.015em]">
          {title}
          {source && <code className="font-mono text-[11px] font-normal tracking-normal text-muted-foreground">{source}</code>}
        </h3>
        <p className="mt-1.5 max-w-[64ch] text-text-2">{summary}</p>
      </header>
      <div className="grid gap-4">
        {children}
        {props && <Props props={props} />}
        {code && <Code code={code} />}
      </div>
    </article>
  );
}

/** An example on a bordered tile: the page's own surface, so components sit as they will on a page. */
export function Example({ title, children, className, flush }: { title?: string; children: ReactNode; className?: string; flush?: boolean }) {
  return (
    <figure className="min-w-0 overflow-hidden rounded-tile border">
      {title && <figcaption className="border-b px-5 py-2.5 text-[12px] text-muted-foreground max-sm:px-4">{title}</figcaption>}
      <div className={cn(!flush && "p-6 max-sm:p-4", className)}>{children}</div>
    </figure>
  );
}

/** A row of examples with a small caption under each, for variants and states side by side. */
export function Specimens({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("flex flex-wrap items-end gap-x-6 gap-y-5", className)}>{children}</div>;
}

export function Specimen({ label, children, className }: { label: string; children: ReactNode; className?: string }) {
  return (
    <div className={cn("grid justify-items-start gap-2", className)}>
      {children}
      <span className="font-mono text-[11px] text-muted-foreground">{label}</span>
    </div>
  );
}

/** How it behaves from the keyboard and on touch. */
export function Keys({ children }: { children: ReactNode }) {
  return (
    <p className="flex gap-2 text-[13px] text-text-2 max-sm:flex-col max-sm:gap-1">
      <b className="flex-none text-[12px] font-semibold text-foreground">Keys and touch</b>
      <span>{children}</span>
    </p>
  );
}

/** When to reach for it, and when not to. */
export function Usage({ use, avoid }: { use: ReactNode[]; avoid: ReactNode[] }) {
  return (
    <div className="grid grid-cols-2 gap-x-8 gap-y-5 text-[13px] max-sm:grid-cols-1">
      {[
        ["Use for", use, Check],
        ["Not for", avoid, X],
      ].map(([label, items, Icon]) => (
        <div key={label as string}>
          <h4 className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold">
            {(() => {
              const Glyph = Icon as typeof Check;
              return <Glyph className="size-3.5 stroke-[2.5]" />;
            })()}
            {label as string}
          </h4>
          <ul className="grid gap-1.5 text-text-2">
            {(items as ReactNode[]).map((item, i) => (
              <li key={i} className="text-pretty">
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

/** The import and a minimal use, folded under its entry. */
function Code({ code }: { code: string }) {
  return (
    <Collapsible className="group/code">
      <CollapsibleTrigger className="-mx-2 flex h-9 items-center gap-1.5 rounded-full px-2 text-[13px] font-medium text-text-2 hover:text-foreground pointer-coarse:h-11">
        <ChevronRight className="size-3.5 transition-transform group-data-[state=open]/code:rotate-90" />
        Code
      </CollapsibleTrigger>
      <CollapsibleContent className="pt-2">
        <CodeBlock title="TSX" value={code.trim()} nowrap />
      </CollapsibleContent>
    </Collapsible>
  );
}

/** The props that change how it looks or behaves, with their values and default. */
function Props({ props }: { props: Prop[] }) {
  // A table that becomes one stacked row per prop on phones, so values never break mid-list.
  return (
    <table className="w-full table-fixed text-left text-[12px] max-sm:block">
      <caption className="sr-only">Props</caption>
      <thead className="max-sm:hidden">
        <tr className="border-b text-muted-foreground">
          <th className="w-[34%] py-1.5 pr-4 font-normal">Prop</th>
          <th className="py-1.5 pr-4 font-normal">Values</th>
          <th className="w-[18%] py-1.5 font-normal">Default</th>
        </tr>
      </thead>
      <tbody className="max-sm:block max-sm:border-t">
        {props.map(([name, values, fallback]) => (
          <tr key={name} className="border-b align-baseline max-sm:grid max-sm:gap-0.5 max-sm:py-2">
            <td className="py-1.5 pr-4 font-mono text-foreground max-sm:py-0">{name}</td>
            <td className="py-1.5 pr-4 font-mono text-text-2 max-sm:py-0">
              {values.split(" | ").map((v, i) => (
                <span key={v}>
                  {i > 0 && " | "}
                  <span className={values.includes(" | ") ? "whitespace-nowrap" : undefined}>{v}</span>
                </span>
              ))}
            </td>
            <td className="py-1.5 font-mono text-muted-foreground max-sm:py-0">
              <span className="sm:hidden">Default: </span>
              {fallback ?? "–"}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
