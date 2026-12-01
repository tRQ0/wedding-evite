import type { Wedding } from "@/content/wedding"
import { mapHref, telHref, whatsappHref } from "@/lib/invite"
import { Button } from "@/components/ui/button"
import { Corner } from "@/components/ornaments"
import { Reveal } from "@/components/reveal"

export function Families({ wedding }: { wedding: Wedding }) {
  const { groom, bride, home } = wedding
  const hello = `Hello, this is about the wedding of ${groom.first} and ${bride.first}.`

  return (
    <Reveal>
      <article id="families" className="paper relative mx-auto w-full max-w-3xl text-ink">
        <Corner className="absolute top-3 left-3 h-10 w-10" />
        <Corner className="absolute top-3 right-3 h-10 w-10 -scale-x-100" />
        <Corner className="absolute bottom-3 left-3 h-10 w-10 -scale-y-100" />
        <Corner className="absolute right-3 bottom-3 h-10 w-10 -scale-x-100 -scale-y-100" />

        <div className="px-5 py-10 sm:px-12 sm:py-14">
          <p className="font-display text-xs tracking-[0.28em] uppercase">Two houses</p>
          <h2 className="mt-2 font-display text-[2.6rem] leading-none italic sm:text-6xl">The families</h2>
        </div>

        <div className="grid gap-10 border-t border-ink/10 px-5 py-8 sm:px-12 sm:py-10 md:grid-cols-2">
          <section>
            <h3 className="font-script text-4xl">
              {groom.first}
            </h3>
            <p className="mt-3 font-display text-lg leading-relaxed">Son of {groom.parents}</p>
            <p className="mt-2 font-display text-lg leading-relaxed">Grandson of {groom.grandparents}</p>
            <p className="mt-4 font-display text-lg italic leading-snug">
              {home.lines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </p>
            <ul className="mt-3">
              {home.phones.map((phone) => (
                <li key={phone} className="flex items-center justify-between gap-3">
                  <a href={telHref(phone)} className="flex min-h-12 items-center font-display text-xl">
                    {phone}
                  </a>
                  <a
                    href={whatsappHref(phone, hello)}
                    target="_blank"
                    rel="noreferrer"
                    className="flex min-h-12 items-center font-display text-sm tracking-[0.16em] uppercase underline decoration-ink/30 underline-offset-4"
                  >
                    WhatsApp
                  </a>
                </li>
              ))}
            </ul>
            <Button asChild variant="outline" className="mt-2 w-full sm:w-auto">
              <a href={mapHref(home.mapQuery)} target="_blank" rel="noreferrer">
                Map the house
              </a>
            </Button>
            <h4 className="mt-8 font-display text-2xl italic">Brothers</h4>
            <ul className="mt-3 space-y-1 font-display text-lg">
              {groom.brothers.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          </section>

          <section>
            <h3 className="font-script text-4xl">{bride.first}</h3>
            <p className="mt-3 font-display text-lg leading-relaxed">Daughter of {bride.parents}</p>
            <p className="mt-4 font-display text-lg italic leading-snug">
              {bride.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </p>
            <h4 className="mt-8 font-display text-2xl italic">{bride.grandparentsLabel}</h4>
            <p className="mt-2 font-display text-lg leading-relaxed">{bride.grandparents}</p>
          </section>
        </div>
      </article>
    </Reveal>
  )
}
