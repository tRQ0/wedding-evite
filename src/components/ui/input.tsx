import type { ComponentProps } from "react"
import { cn } from "@/lib/utils"

export const fieldClass =
  "w-full border border-ink/25 bg-white/60 px-3 py-2.5 font-display text-lg text-ink outline-none placeholder:text-ink-soft/80 focus-visible:border-ink focus-visible:bg-white"

export function Input({ className, ...props }: ComponentProps<"input">) {
  return <input className={cn(fieldClass, "h-12", className)} {...props} />
}
