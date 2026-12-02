import type { Phone, Wedding } from "@/content/wedding"
import { mapHref, telHref, whatsappHref } from "@/lib/invite"
import { Button } from "@/components/ui/button"
import { Reveal } from "@/components/reveal"

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 30.667 30.667" className="h-5 w-5 fill-current text-ink" aria-hidden>
      <path d="M30.667,14.939c0,8.25-6.74,14.938-15.056,14.938c-2.639,0-5.118-0.675-7.276-1.857L0,30.667l2.717-8.017c-1.37-2.25-2.159-4.892-2.159-7.712C0.559,6.688,7.297,0,15.613,0C23.928,0.002,30.667,6.689,30.667,14.939z M15.61,2.382c-6.979,0-12.656,5.634-12.656,12.56c0,2.748,0.896,5.292,2.411,7.362l-1.58,4.663l4.862-1.545c2,1.312,4.393,2.076,6.963,2.076c6.979,0,12.658-5.633,12.658-12.559C28.27,8.016,22.59,2.382,15.61,2.382z M23.214,18.38c-0.094-0.151-0.34-0.243-0.708-0.427c-0.367-0.184-2.184-1.069-2.521-1.189c-0.34-0.123-0.586-0.185-0.832,0.182c-0.243,0.367-0.951,1.191-1.168,1.437c-0.215,0.245-0.43,0.276-0.799,0.095c-0.369-0.186-1.559-0.57-2.969-1.817c-1.097-0.972-1.838-2.169-2.052-2.536c-0.217-0.366-0.022-0.564,0.161-0.746c0.165-0.165,0.369-0.428,0.554-0.643c0.185-0.213,0.246-0.364,0.369-0.609c0.121-0.245,0.06-0.458-0.031-0.643c-0.092-0.184-0.829-1.984-1.138-2.717c-0.307-0.732-0.614-0.611-0.83-0.611c-0.215,0-0.461-0.03-0.707-0.03S9.897,8.215,9.56,8.582s-1.291,1.252-1.291,3.054c0,1.804,1.321,3.543,1.506,3.787c0.186,0.243,2.554,4.062,6.305,5.528c3.753,1.465,3.753,0.976,4.429,0.914c0.678-0.062,2.184-0.885,2.49-1.739C23.307,19.268,23.307,18.533,23.214,18.38z" />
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
              <p className="mt-2 font-display text-base italic leading-snug text-ink-soft">
                Presentaries: {groom.presentaries}
              </p>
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
              <div className="mx-auto my-3 h-px w-8 bg-ink/30" />
              <p className="font-display text-base italic leading-snug text-ink-soft">
                Grandparents: {bride.grandparents}
              </p>
              <div className="mt-4 border-t border-ink/15 pt-3">
                <h4 className="font-display text-[0.68rem] tracking-[0.16em] uppercase">Home</h4>
                <p className="mt-2 font-display text-base leading-relaxed">
                  {bride.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </p>
                <PhoneList phones={bride.phones} hello={hello} />
              </div>
            </section>
          </div>
        </div>
      </article>
    </Reveal>
  )
}
