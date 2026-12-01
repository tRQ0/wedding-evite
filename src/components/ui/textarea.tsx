import type { ComponentProps } from "react"
import { cn } from "@/lib/utils"
import { fieldClass } from "@/components/ui/input"

export function Textarea({ className, ...props }: ComponentProps<"textarea">) {
  return <textarea className={cn(fieldClass, "min-h-28 resize-y", className)} {...props} />
}
