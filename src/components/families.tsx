import type { Wedding } from "@/content/wedding"
import { mapHref, telHref, whatsappHref } from "@/lib/invite"
import { Button } from "@/components/ui/button"
import { Reveal } from "@/components/reveal"

export function Families({ wedding }: { wedding: Wedding }) {
  const { groom, bride, home } = wedding
  const hello = `Hello, this is about the wedding of ${groom.first} and ${bride.first}.`

  return (
    <Reveal>
      <article id="families" className="paper text-ink">
        <div className="px-6 py-10 text-center sm:px-8">
          <p className="font-display text-[0.72rem] tracking-[0.2em] uppercase text-ink-soft">With their blessings</p>
          <div className="mt-6 grid gap-4 text-center">
            <section className="border border-ink bg-flap px-4 py-5">
              <p className="font-display text-[0.68rem] tracking-[0.18em] uppercase text-ink-soft">Groom’s family</p>
              <h3 className="mt-2 font-display text-2xl font-semibold">{groom.first}</h3>
              <p className="mt-2 font-display text-lg leading-snug">Son of {groom.parents}</p>
              <div className="mx-auto my-3 h-px w-8 bg-ink/30" />
              <p className="font-display text-base italic leading-snug text-ink-soft">
                Grandparents: {groom.grandparents}
              </p>
              <div className="mt-4 border-t border-ink/15 pt-3">
                <h4 className="font-display text-[0.68rem] tracking-[0.16em] uppercase">Father’s brothers</h4>
                <ul className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1 font-display text-base leading-snug">
                  {groom.brothers.map((name) => (
                    <li key={name}>{name}</li>
                  ))}
                </ul>
              </div>
              <div className="mt-4 border-t border-ink/15 pt-3">
                <h4 className="font-display text-[0.68rem] tracking-[0.16em] uppercase">Home</h4>
                <p className="mt-2 font-display text-base leading-relaxed">
                  {home.lines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </p>
                <ul className="mt-2 flex flex-wrap justify-center gap-x-3">
                  {home.phones.map((phone) => (
                    <li key={phone.number} className="flex items-center gap-2">
                      <a href={telHref(phone.number)} className="inline-flex min-h-11 items-center font-display text-base">
                        {phone.number} {phone.name}
                      </a>
                      <a
                        href={whatsappHref(phone.number, hello)}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-11 items-center font-display text-[0.68rem] tracking-[0.14em] uppercase underline decoration-ink/30 underline-offset-4"
                      >
                        WhatsApp
                      </a>
                    </li>
                  ))}
                </ul>
                <Button asChild variant="outline" className="mt-2">
                  <a href={mapHref(home.mapQuery)} target="_blank" rel="noreferrer">
                    Map the house
                  </a>
                </Button>
              </div>
            </section>

            <section className="border border-ink bg-flap px-4 py-5">
              <p className="font-display text-[0.68rem] tracking-[0.18em] uppercase text-ink-soft">Bride’s family</p>
              <h3 className="mt-2 font-display text-2xl font-semibold">{bride.first}</h3>
              <p className="mt-2 font-display text-lg leading-snug">Daughter of {bride.parents}</p>
              <p className="mt-1 font-display text-base italic text-ink-soft">
                {bride.addressLines.join(", ")}
              </p>
              <div className="mx-auto my-3 h-px w-8 bg-ink/30" />
              <h4 className="font-display text-[0.68rem] tracking-[0.16em] uppercase">{bride.grandparentsLabel}</h4>
              <p className="mt-2 font-display text-base leading-snug">{bride.grandparents}</p>
              <ul className="mt-3 flex flex-wrap justify-center gap-x-3">
                {bride.phones.map((phone) => (
                  <li key={phone.number} className="flex items-center gap-2">
                    <a href={telHref(phone.number)} className="inline-flex min-h-11 items-center font-display text-base">
                      {phone.number} {phone.name}
                    </a>
                    <a
                      href={whatsappHref(phone.number, hello)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-11 items-center font-display text-[0.68rem] tracking-[0.14em] uppercase underline decoration-ink/30 underline-offset-4"
                    >
                      WhatsApp
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </article>
    </Reveal>
  )
}
