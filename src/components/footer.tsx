import type { Wedding } from "@/content/wedding"
import { couple } from "@/content/wedding"

export function Footer({ wedding }: { wedding: Wedding }) {
  return (
    <footer className="mx-auto max-w-3xl px-6 py-16 text-center text-ink">
      <p lang="hi" className="font-deva text-3xl">
        {wedding.blessing.line}
      </p>
      <p className="mt-2 font-display text-lg italic">{wedding.blessing.meaning}</p>
      <p className="mt-8 font-script text-4xl">{couple}</p>
      <p className="mt-2 font-display text-lg italic">
        {wedding.when.weekday}, {wedding.when.dateLine}
      </p>
      <p className="mt-2 font-display text-lg italic">{wedding.when.dinner}</p>
      <p className="mt-3 font-display text-lg italic">
        {wedding.banquet.name}, {wedding.banquet.lines.join(", ")}
      </p>
    </footer>
  )
}
