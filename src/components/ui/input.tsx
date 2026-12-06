import * as React from "react"
import { cn } from "@/lib/utils"

// A single-line field: a pill like the buttons, white with a hairline that darkens on hover and
// turns red when invalid. 36px, 44px on touch screens.
function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "h-9 w-full min-w-0 rounded-full bg-pill px-3.5 text-[13px] text-foreground shadow-[inset_0_0_0_1px_var(--pill-line)] transition-shadow outline-none focus-visible:shadow-[inset_0_0_0_1.5px_var(--fg)] placeholder:text-muted-foreground hover:shadow-[inset_0_0_0_1px_var(--muted-ink)] disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-muted disabled:text-muted-foreground disabled:shadow-none pointer-coarse:h-11 pointer-coarse:text-base",
        "file:mr-2 file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-[13px] file:font-medium file:text-foreground",
        "aria-invalid:shadow-[inset_0_0_0_1.5px_var(--fail)]",
        className
      )}
      {...props}
    />
  )
}

export { Input }
