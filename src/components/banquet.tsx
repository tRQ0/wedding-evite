import { useState } from "react"
import type { Wedding } from "@/content/wedding"
import { couple } from "@/content/wedding"
import { calendarHref, mapHref, telHref } from "@/lib/invite"
import { Button } from "@/components/ui/button"
import { Reveal } from "@/components/reveal"

export function Banquet({ wedding }: { wedding: Wedding }) {
  const { banquet, when } = wedding
  const [showMap, setShowMap] = useState(false)
  const place = `${banquet.name}, ${banquet.lines.join(", ")}`
  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(banquet.mapQuery)}&z=15&output=embed`

  return (
    <Reveal>
      <section id="banquet" className="text-ink">
        <p className="text-center font-display text-[0.72rem] tracking-[0.2em] uppercase text-ink-soft">The evening</p>
        <h2 className="mt-2 text-center font-display text-4xl leading-none italic">Wedding dinner</h2>

        <article className="mt-6 border border-ink bg-paper px-5 py-6 text-center">
          <p className="font-display text-sm tracking-[0.16em] uppercase">{when.weekday}</p>
          <p className="mt-1 font-display text-2xl">{when.dateLine}</p>
          <p className="mt-1 font-display text-lg italic text-ink-soft">{when.dinner}</p>
          <h3 className="mt-5 font-display text-3xl leading-none">{banquet.name}</h3>
          <p className="mt-2 font-display text-lg">{banquet.lines.join(", ")}</p>
          <p className="font-display text-base italic text-ink-soft">{banquet.landmark}</p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <Button asChild variant="outline">
              <a href={mapHref(banquet.mapQuery)} target="_blank" rel="noreferrer">
                Directions
              </a>
            </Button>
            <Button asChild variant="outline">
              <a
                href={calendarHref({
                  title: `Wedding of ${couple}`,
                  details: `${when.dinner} at ${place}. ${banquet.landmark}`,
                  location: place,
                })}
                target="_blank"
                rel="noreferrer"
              >
                Add to calendar
              </a>
            </Button>
          </div>
          <ul className="mt-4 flex flex-wrap justify-center gap-x-4">
            {banquet.phones.map((phone) => (
              <li key={phone}>
                <a href={telHref(phone)} className="inline-flex min-h-11 items-center font-display text-lg">
                  {phone}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={`mailto:${banquet.email}`}
            className="inline-flex min-h-11 items-center font-display text-base text-ink-soft underline decoration-dotted underline-offset-4"
          >
            {banquet.email}
          </a>
        </article>

        <div className="mt-8">
          <h2 className="text-center font-display text-3xl italic">Finding us</h2>
          <p className="mt-2 text-center font-display text-lg">{place}</p>
          {showMap ? (
            <iframe
              title={`Map of ${banquet.name}`}
              src={mapSrc}
              className="mt-4 h-64 w-full border border-ink"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          ) : (
            <button
              type="button"
              onClick={() => setShowMap(true)}
              className="mt-4 flex h-40 w-full items-center justify-center border border-dashed border-ink/40 bg-paper font-display text-lg"
            >
              Tap to load the map
            </button>
          )}
          <div className="mt-4 text-center">
            <Button asChild variant="outline">
              <a href={mapHref(banquet.mapQuery)} target="_blank" rel="noreferrer">
                Get directions
              </a>
            </Button>
          </div>
        </div>
      </section>
    </Reveal>
  )
}
