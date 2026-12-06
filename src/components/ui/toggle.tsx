import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { Toggle as TogglePrimitive } from "radix-ui"

// An on/off button. On is the ink pill; off is quiet text that gets a surface on hover.
const toggleVariants = cva(
  "inline-flex items-center justify-center gap-1.5 rounded-full text-[13px] font-medium whitespace-nowrap text-text-2 transition-colors hover:bg-pill-hover hover:text-foreground disabled:pointer-events-none disabled:opacity-50 data-[state=on]:bg-foreground data-[state=on]:text-background [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-transparent",
        // Sits on its own: a hairline pill like the secondary button.
        outline: "bg-pill shadow-[inset_0_0_0_1px_var(--pill-line)] data-[state=on]:shadow-none",
      },
      size: {
        default: "h-9 min-w-9 px-3 pointer-coarse:h-11",
        sm: "h-7 min-w-7 px-2.5 text-[12px] pointer-coarse:h-9",
        lg: "h-11 min-w-11 px-4 text-[14px]",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Toggle({
  className,
  variant,
  size,
  ...props
}: React.ComponentProps<typeof TogglePrimitive.Root> &
  VariantProps<typeof toggleVariants>) {
  return (
    <TogglePrimitive.Root
      data-slot="toggle"
      className={cn(toggleVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Toggle, toggleVariants }
