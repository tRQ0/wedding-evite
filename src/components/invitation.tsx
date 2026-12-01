import { useEffect, useState } from "react"
import type { Wedding } from "@/content/wedding"
import { telHref } from "@/lib/invite"
import {
  Corner,
  CornerSpray,
  FloralDiamond,
  Kalash,
  Musician,
  Namaste,
  Procession,
} from "@/components/ornaments"

function Countdown({ target }: { target: string }) {
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(id)
  }, [])

  const diff = new Date(target).getTime() - now
  if (Number.isNaN(new Date(target).getTime()) || diff <= 0) {
    return <p className="mt-4 font-display text-lg italic">The evening has begun.</p>
  }

  const days = Math.floor(diff / 86_400_000)
  const hours = Math.floor(diff / 3_600_000) % 24
  const minutes = Math.floor(diff / 60_000) % 60
  const seconds = Math.floor(diff / 1_000) % 60

  const cells = [
    { value: String(days), label: "Days" },
    { value: String(hours).padStart(2, "0"), label: "Hours" },
    { value: String(minutes).padStart(2, "0"), label: "Min" },
    { value: String(seconds).padStart(2, "0"), label: "Sec" },
  ]

  return (
    <div className="mt-5">
      <p className="sr-only">Time until dinner.</p>
      <dl className="grid grid-cols-4 gap-1.5 sm:gap-3" aria-hidden>
        {cells.map((cell) => (
          <div key={cell.label} className="border border-ink/15 px-1 py-2">
            <dd className="font-display text-2xl leading-none sm:text-3xl">{cell.value}</dd>
            <dt className="mt-1 font-display text-[0.65rem] tracking-[0.14em] uppercase">{cell.label}</dt>
          </div>
        ))}
      </dl>
    </div>
  )
}

export function Invitation({ wedding }: { wedding: Wedding }) {
  const { groom, bride, when, banquet, home } = wedding

  return (
    <div className="relative mx-auto w-full max-w-[38rem]">
      <div className="absolute inset-0 hidden translate-x-2 translate-y-2 border border-ink/15 bg-sage sm:block" aria-hidden />
      <div className="absolute inset-0 hidden -translate-x-1.5 translate-y-1 border border-ink/15 bg-butter sm:block" aria-hidden />
      <article id="invitation" className="paper relative z-10 text-ink">
        <Corner className="absolute top-2 left-2 z-10 h-8 w-8 sm:top-3 sm:left-3 sm:h-10 sm:w-10" />
        <Corner className="absolute top-2 right-2 z-10 h-8 w-8 -scale-x-100 sm:top-3 sm:right-3 sm:h-10 sm:w-10" />
        <Corner className="absolute bottom-2 left-2 z-10 h-8 w-8 -scale-y-100 sm:bottom-3 sm:left-3 sm:h-10 sm:w-10" />
        <Corner className="absolute right-2 bottom-2 z-10 h-8 w-8 -scale-x-100 -scale-y-100 sm:right-3 sm:bottom-3 sm:h-10 sm:w-10" />

        <header className="flap relative overflow-hidden bg-flap px-4 pt-8 pb-5 sm:px-10 sm:pt-12 sm:pb-8">
          <CornerSpray className="absolute top-3 left-1 w-16 -scale-x-100 opacity-90 sm:top-4 sm:left-2 sm:w-28" />
          <CornerSpray className="absolute top-3 right-1 w-16 opacity-90 sm:top-4 sm:right-2 sm:w-28" />
          <FloralDiamond mark="om" className="bloom relative mx-auto w-28 sm:w-48" />
        </header>

        <div className="relative z-20 border-b border-ink/10 px-4 py-7 text-center sm:px-8 sm:py-10">
          <h1 className="flex flex-col items-center">
            <span className="font-script text-[clamp(3.25rem,14vw,5.2rem)] leading-none">{groom.first}</span>
            <span className="mt-1 font-script text-4xl leading-none sm:text-5xl">&</span>
            <span className="font-script text-[clamp(3.25rem,14vw,5.2rem)] leading-none">{bride.first}</span>
          </h1>
          <p className="mt-5 font-display text-[1.65rem] italic leading-tight sm:text-3xl">
            {when.weekday}, {when.dateLine}
          </p>
          <p className="font-display text-xl italic">{when.dinner}</p>
          <Countdown target={when.countdownTo} />
        </div>

        <div className="px-4 pt-5 pb-8 sm:px-8 sm:pt-6 sm:pb-10">
          <div className="grid grid-cols-[2.75rem_minmax(0,1fr)_2.75rem] items-center gap-1 sm:grid-cols-[4.5rem_minmax(0,1fr)_4.5rem] sm:gap-2">
            <Musician className="w-full" />
            <FloralDiamond className="bloom w-full" />
            <Musician className="w-full -scale-x-100" />
          </div>

          <Procession className="mt-2 h-12 w-full sm:h-20" />

          <div className="mx-auto mt-5 max-w-sm text-center">
            <p className="font-display text-[1.65rem] italic leading-tight">{banquet.name}</p>
            {banquet.lines.map((line) => (
              <p key={line} className="font-display text-lg italic leading-snug">
                {line}
              </p>
            ))}
            <p className="mt-1 font-display text-base italic leading-snug">{banquet.landmark}</p>
            <p className="mt-5 font-script text-[1.85rem] leading-snug sm:text-[2.2rem]">
              {wedding.hosts.split(" & ").map((part, index, parts) => (
                <span key={part} className="block">
                  {index < parts.length - 1 ? `${part} &` : part}
                </span>
              ))}
            </p>
            <p className="mt-2 font-display text-lg italic leading-snug">{wedding.invitationLine}</p>
            <p className="mt-3 font-display text-lg italic leading-snug">
              {home.lines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </p>
            <ul className="mt-4 border-y border-ink/10">
              {home.phones.map((phone) => (
                <li key={phone} className="border-b border-ink/10 last:border-b-0">
                  <a
                    href={telHref(phone)}
                    className="flex min-h-12 items-center justify-center font-display text-xl tracking-wide"
                  >
                    {phone}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="mx-auto mt-6 flex w-28 items-end justify-between">
            <Kalash className="w-12" />
            <Namaste className="w-10" />
          </div>
        </div>
      </article>
    </div>
  )
}
