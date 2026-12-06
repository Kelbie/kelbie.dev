import { useState } from "react"

async function writeText(value: string): Promise<boolean> {
  if (typeof window === "undefined") return false
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(value)
      return true
    } catch {
      // Fall through to execCommand fallback below.
    }
  }
  try {
    const active = document.activeElement as HTMLElement | null
    const el = Object.assign(document.createElement("textarea"), { value, readOnly: true })
    el.style.cssText = "position:fixed;top:0;left:0;opacity:0"
    document.body.append(el)
    el.select()
    const ok = document.execCommand("copy")
    el.remove()
    active?.focus({ preventScroll: true })
    return ok
  } catch {
    return false
  }
}

export function useCopyToClipboard({
  timeout = 2000,
  onCopy,
}: {
  timeout?: number
  onCopy?: () => void
} = {}) {
  const [isCopied, setIsCopied] = useState(false)

  const copyToClipboard = (value: string) => {
    if (!value) return

    void writeText(value).then((ok) => {
      if (!ok) return
      setIsCopied(true)

      if (onCopy) {
        onCopy()
      }

      if (timeout !== 0) {
        setTimeout(() => {
          setIsCopied(false)
        }, timeout)
      }
    })
  }

  return { isCopied, copyToClipboard }
}