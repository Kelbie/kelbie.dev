import * as React from "react"
import { type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { ToggleGroup as ToggleGroupPrimitive } from "radix-ui"

import { toggleVariants } from "@/components/ui/toggle"

const ToggleGroupContext = React.createContext<
  VariantProps<typeof toggleVariants> & {
    spacing?: number
  }
>({
  size: "default",
  variant: "default",
  spacing: 0,
})

function ToggleGroup({
  className,
  variant,
  size,
  spacing = 0,
  children,
  ...props
}: React.ComponentProps<typeof ToggleGroupPrimitive.Root> &
  VariantProps<typeof toggleVariants> & {
    spacing?: number
  }) {
  return (
    <ToggleGroupPrimitive.Root
      data-slot="toggle-group"
      data-variant={variant}
      data-size={size}
      data-spacing={spacing}
      style={{ "--gap": spacing } as React.CSSProperties}
      className={cn(
        // A segmented control: a soft track holding pills, the chosen one a white raised chip as in tabs.
        "group/toggle-group flex w-fit items-center data-[disabled]:opacity-50 data-[disabled]:[&>[data-state=on]]:shadow-none data-[disabled]:[&>[data-state=on]]:bg-transparent gap-[--spacing(var(--gap))] rounded-full data-[spacing=0]:gap-0.5 data-[spacing=0]:bg-muted data-[spacing=0]:p-0.5 data-[spacing=0]:shadow-[inset_0_0_0_1px_var(--tile-edge)]",
        className
      )}
      {...props}
    >
      <ToggleGroupContext.Provider value={{ variant, size, spacing }}>
        {children}
      </ToggleGroupContext.Provider>
    </ToggleGroupPrimitive.Root>
  )
}

function ToggleGroupItem({
  className,
  children,
  variant,
  size,
  ...props
}: React.ComponentProps<typeof ToggleGroupPrimitive.Item> &
  VariantProps<typeof toggleVariants>) {
  const context = React.useContext(ToggleGroupContext)

  return (
    <ToggleGroupPrimitive.Item
      data-slot="toggle-group-item"
      data-variant={context.variant || variant}
      data-size={context.size || size}
      data-spacing={context.spacing}
      className={cn(
        toggleVariants({
          variant: context.variant || variant,
          size: context.size || size,
        }),
        "w-auto min-w-0 shrink-0 focus:z-10 focus-visible:z-10",
        "data-[spacing=0]:h-8 data-[spacing=0]:bg-transparent data-[spacing=0]:shadow-none data-[spacing=0]:hover:bg-transparent data-[spacing=0]:data-[state=on]:bg-chip data-[spacing=0]:data-[state=on]:text-foreground data-[spacing=0]:data-[state=on]:shadow-[inset_0_0_0_1px_var(--pill-line),0_1px_2px_rgb(0_0_0/0.06)] dark:shadow-none pointer-coarse:data-[spacing=0]:h-10 data-[spacing=0]:data-[size=sm]:h-6",
        className
      )}
      {...props}
    >
      {children}
    </ToggleGroupPrimitive.Item>
  )
}

export { ToggleGroup, ToggleGroupItem }
