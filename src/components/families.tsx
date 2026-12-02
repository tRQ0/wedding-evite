import type { Phone, Wedding } from "@/content/wedding"
import { mapHref, telHref, whatsappHref } from "@/lib/invite"
import { Button } from "@/components/ui/button"
import { Reveal } from "@/components/reveal"

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current text-ink" aria-hidden>
      <path d="M12 2C6.5 2 2 6.5 2 12c0 1.8.5 3.5 1.4 5L2 22l5.1-1.3A10 10 0 0 0 12 22c5.5 0 10-4.5 10-10S17.5 2 12 2zm5.4 14.2c-.2.6-1.2 1.1-1.7 1.2-.4.1-1 .1-1.6-.1-.4-.1-.9-.3-1.5-.5-2.6-1.1-4.3-3.8-4.4-4-.1-.2-.9-1.2-.9-2.3s.6-1.6.8-1.8c.2-.2.4-.3.6-.3h.4c.1 0 .3 0 .5.4.2.5.6 1.6.7 1.7.1.1.1.3 0 .4-.1.2-.2.3-.3.4l-.3.3c-.1.1-.2.2-.1.4.1.2.6 1 1.3 1.6.9.8 1.6 1 1.9 1.1.2.1.4.1.5-.1l.6-.7c.2-.2.3-.2.5-.1.2.1 1.4.7 1.6.8.2.1.4.2.4.3.1.3 0 .9-.3 1.5z" />
    </svg>
  )
}

function PhoneList({ phones, hello }: { phones: readonly Phone[]; hello: string }) {
  return (
    <ul className="mt-3 grid gap-2 text-left">
      {phones.map((phone) => (
        <li key={phone.number} className="flex items-center gap-3 border border-ink/15 bg-paper px-3">
          <a href={telHref(phone.number)} className="flex min-h-12 min-w-0 flex-1 flex-col justify-center py-2">
            <span className="font-display text-base leading-none">{phone.number}</span>
            <span className="mt-1 font-display text-sm leading-none text-ink-soft">{phone.name}</span>
          </a>
          <a
            href={whatsappHref(phone.number, hello)}
            target="_blank"
            rel="noreferrer"
            aria-label={`WhatsApp ${phone.name}`}
            className="grid h-11 w-11 shrink-0 place-items-center"
          >
            <WhatsAppIcon />
          </a>
        </li>
      ))}
    </ul>
  )
}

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
                <PhoneList phones={home.phones} hello={hello} />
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
              <PhoneList phones={bride.phones} hello={hello} />
            </section>
          </div>
        </div>
      </article>
    </Reveal>
  )
}
