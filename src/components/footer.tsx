import type { Wedding } from "@/content/wedding"
import { couple } from "@/content/wedding"

export function Footer({ wedding }: { wedding: Wedding }) {
  return (
    <footer className="px-6 py-12 text-center text-ink">
      <div className="mx-auto mb-5 h-px w-16 bg-ink/30" />
      <p lang="hi" className="font-deva text-2xl">
        {wedding.blessing.line}
      </p>
      <p className="mt-1 font-display text-base italic text-ink-soft">{wedding.blessing.meaning}</p>
      <p className="mt-6 font-script text-3xl">{couple}</p>
      <p className="mt-2 font-display text-base italic">
        {wedding.when.weekday}, {wedding.when.dateLine}
      </p>
    </footer>
  )
}
