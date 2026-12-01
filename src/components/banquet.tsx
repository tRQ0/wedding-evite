import type { Wedding } from "@/content/wedding"
import { mapHref, telHref } from "@/lib/invite"
import { Button } from "@/components/ui/button"
import { Corner } from "@/components/ornaments"
import { Reveal } from "@/components/reveal"

export function Banquet({ wedding }: { wedding: Wedding }) {
  const { banquet, when } = wedding

  return (
    <Reveal>
      <article id="banquet" className="paper relative mx-auto w-full max-w-3xl text-ink">
        <Corner className="absolute top-3 left-3 h-10 w-10" />
        <Corner className="absolute top-3 right-3 h-10 w-10 -scale-x-100" />
        <Corner className="absolute bottom-3 left-3 h-10 w-10 -scale-y-100" />
        <Corner className="absolute right-3 bottom-3 h-10 w-10 -scale-x-100 -scale-y-100" />

        <div className="px-5 py-10 sm:px-12 sm:py-14">
          <p className="font-display text-xs tracking-[0.28em] uppercase">{when.dinner}</p>
          <h2 className="mt-2 font-display text-[2.6rem] leading-none italic sm:text-6xl">{banquet.name}</h2>
          <p className="mt-5 font-display text-2xl leading-snug italic">
            {banquet.lines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </p>
          <p className="mt-3 font-display text-xl italic">{banquet.landmark}</p>
          <p className="mt-4 max-w-md font-display text-lg leading-relaxed">
            {when.weekday}, {when.dateLine}. Guests are received for dinner from 8 in the evening.
          </p>
          <Button asChild className="mt-6 w-full sm:w-auto">
            <a href={mapHref(banquet.mapQuery)} target="_blank" rel="noreferrer">
              Open the map
            </a>
          </Button>
        </div>

        <div className="border-t border-ink/10 px-5 py-8 sm:px-12 sm:py-10">
          <h3 className="font-display text-3xl italic">The hall</h3>
          <ul className="mt-5 divide-y divide-ink/10 border-y border-ink/10">
            {banquet.phones.map((phone) => (
              <li key={phone}>
                <a
                  href={telHref(phone)}
                  className="flex min-h-12 items-center font-display text-2xl tracking-wide hover:text-ink-soft"
                >
                  {phone}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={`mailto:${banquet.email}`}
            className="mt-4 inline-flex min-h-12 items-center font-display text-lg break-all underline decoration-ink/30 underline-offset-4"
          >
            {banquet.email}
          </a>
        </div>
      </article>
    </Reveal>
  )
}
