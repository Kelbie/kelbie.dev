import * as React from "react"
import { cn } from "@/lib/utils"
import { CheckIcon } from "lucide-react"
import { Checkbox as CheckboxPrimitive } from "radix-ui"

function Checkbox({
  className,
  ...props
}: React.ComponentProps<typeof CheckboxPrimitive.Root>) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        // A square that fills with ink when ticked; the one control that isn't round, so it reads as a checkbox.
        "peer relative size-[18px] shrink-0 rounded-[5px] bg-pill shadow-[inset_0_0_0_1.5px_color-mix(in_srgb,var(--muted-ink)_70%,var(--bg))] transition-colors hover:shadow-[inset_0_0_0_1.5px_var(--muted-ink)] disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:shadow-[inset_0_0_0_1.5px_var(--fail)] data-[state=checked]:bg-foreground data-[state=checked]:text-background data-[state=checked]:shadow-none before:absolute before:-inset-[13px] before:content-[''] pointer-coarse:before:-inset-[13px]",
        className
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="grid place-content-center text-current transition-none"
      >
        <CheckIcon className="size-3.5" />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox }
