import type { ComponentProps } from "react"
import { cn } from "@/lib/utils"

export function Label({ className, ...props }: ComponentProps<"label">) {
  return <label className={cn("font-display text-lg text-ink", className)} {...props} />
}
