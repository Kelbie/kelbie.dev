import {
  CircleCheckIcon,
  InfoIcon,
  Loader2Icon,
  CircleXIcon,
  TriangleAlertIcon,
} from "lucide-react"
import { Toaster as Sonner, type ToasterProps } from "sonner"

const Toaster = ({ ...props }: ToasterProps) => {
  return (
    <Sonner
      theme="system"
      offset={16}
      mobileOffset={{ bottom: "calc(16px + env(safe-area-inset-bottom))" }}
      className="toaster group"
      icons={{
        success: <CircleCheckIcon className="size-4" />,
        info: <InfoIcon className="size-4" />,
        warning: <TriangleAlertIcon className="size-4" />,
        error: <CircleXIcon className="size-4" />,
        loading: <Loader2Icon className="size-4 animate-spin" />,
      }}
      style={
        {
          "--normal-bg": "var(--popover)",
          "--normal-text": "var(--popover-foreground)",
          "--normal-border": "var(--border)",
          "--border-radius": "var(--radius)",
        } as React.CSSProperties
      }
      toastOptions={{
        // Icons carry the status colour; the action is the site's small pill.
        classNames: {
          toast: "rounded-2xl! text-[13px]! gap-2.5! items-start!",
          icon: "mt-0.5!",
          description: "text-text-2!",
          success: "[&_[data-icon]]:text-pass",
          error: "[&_[data-icon]]:text-fail",
          warning: "[&_[data-icon]]:text-warn",
          actionButton: "rounded-full! bg-foreground! text-background! h-8! pointer-coarse:h-10! px-3.5! text-[12px]! font-semibold!",
        },
      }}
      {...props}
    />
  )
}

export { Toaster }
