import type * as React from "react";

import * as TagsInputPrimitive from "@diceui/tags-input";
import { cn } from "@/lib/utils";
import { X } from "lucide-react";

function TagsInput({
  className,
  ...props
}: React.ComponentProps<typeof TagsInputPrimitive.Root>) {
  return (
    <TagsInputPrimitive.Root
      data-slot="tags-input"
      className={cn("flex w-full flex-col gap-2", className)}
      {...props}
    />
  );
}

function TagsInputLabel({
  className,
  ...props
}: React.ComponentProps<typeof TagsInputPrimitive.Label>) {
  return (
    <TagsInputPrimitive.Label
      data-slot="tags-input-label"
      className={cn("text-[13px] leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70", className)}
      {...props}
    />
  );
}

function TagsInputList({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="tags-input-list"
      className={cn(// The field's hairline on a 16px box that grows a row per line of tags.
        "flex min-h-9 w-full flex-wrap items-center gap-1.5 rounded-2xl bg-pill px-2 py-1.5 text-[13px] shadow-[inset_0_0_0_1px_var(--pill-line)] transition-shadow hover:shadow-[inset_0_0_0_1px_var(--muted-ink)] focus-within:shadow-[inset_0_0_0_1.5px_var(--fg)] disabled:cursor-not-allowed disabled:opacity-50 pointer-coarse:min-h-11", className)}
      {...props}
    />
  );
}

function TagsInputInput({
  className,
  ...props
}: React.ComponentProps<typeof TagsInputPrimitive.Input>) {
  return (
    <TagsInputPrimitive.Input
      data-slot="tags-input-input"
      className={cn("min-w-24 flex-1 bg-transparent px-1.5 outline-hidden placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50 pointer-coarse:text-base", className)}
      {...props}
    />
  );
}

function TagsInputItem({
  className,
  children,
  ...props
}: React.ComponentProps<typeof TagsInputPrimitive.Item>) {
  return (
    <TagsInputPrimitive.Item
      data-slot="tags-input-item"
      className={cn("inline-flex h-6 max-w-[calc(100%-8px)] items-center gap-1 rounded-full bg-muted pr-1 pl-2.5 font-mono text-[12px] focus:outline-hidden data-editable:select-none data-editing:bg-transparent data-editing:shadow-[inset_0_0_0_1.5px_var(--fg)] data-disabled:cursor-not-allowed data-disabled:opacity-50 [&[data-highlighted]:not([data-editing])]:bg-foreground [&[data-highlighted]:not([data-editing])]:text-background", className)}
      {...props}
    >
      <TagsInputPrimitive.ItemText className="truncate">
        {children}
      </TagsInputPrimitive.ItemText>
      <TagsInputPrimitive.ItemDelete className="grid size-4 shrink-0 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-pill-hover hover:text-foreground">
        <X className="size-3" />
      </TagsInputPrimitive.ItemDelete>
    </TagsInputPrimitive.Item>
  );
}

function TagsInputClear({
  ...props
}: React.ComponentProps<typeof TagsInputPrimitive.Clear>) {
  return <TagsInputPrimitive.Clear data-slot="tags-input-clear" {...props} />;
}

export {
  TagsInput,
  TagsInputClear,
  TagsInputInput,
  TagsInputItem,
  TagsInputLabel,
  TagsInputList,
};
