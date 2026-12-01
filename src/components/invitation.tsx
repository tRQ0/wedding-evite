import { useEffect, useState } from "react"
import type { Wedding } from "@/content/wedding"
import { FloralRule } from "@/components/ornaments"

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

  const cells = [
    { value: String(Math.floor(diff / 86_400_000)), label: "Days" },
    { value: String(Math.floor(diff / 3_600_000) % 24).padStart(2, "0"), label: "Hours" },
    { value: String(Math.floor(diff / 60_000) % 60).padStart(2, "0"), label: "Min" },
    { value: String(Math.floor(diff / 1_000) % 60).padStart(2, "0"), label: "Sec" },
  ]

  return (
    <dl className="mt-6 grid grid-cols-4 gap-2" aria-label="Time until dinner">
      {cells.map((cell) => (
        <div key={cell.label} className="border border-ink/20 bg-paper py-3">
          <dd className="font-display text-2xl leading-none">{cell.value}</dd>
          <dt className="mt-1 font-display text-[0.62rem] tracking-[0.14em] uppercase">{cell.label}</dt>
        </div>
      ))}
    </dl>
  )
}

export function Invitation({ wedding }: { wedding: Wedding }) {
  const { groom, bride, when } = wedding
  const [day, ...dateRest] = when.dateLine.split(" ")

  return (
    <header id="invitation" className="text-center text-ink">
      <p lang="hi" className="font-deva text-2xl">{wedding.blessing.line}</p>
      <p className="mt-1 font-display text-base italic text-ink-soft">{wedding.blessing.meaning}</p>
      <FloralRule className="mx-auto mt-5" />
      <p className="mx-auto mt-6 max-w-xs font-display text-[0.72rem] leading-relaxed tracking-[0.16em] uppercase">
        {wedding.hosts} {wedding.invitationLine}
      </p>
      <h1 className="mt-6 flex flex-col items-center">
        <span className="font-script text-6xl leading-none">{groom.first}</span>
        <span className="my-1 font-display text-2xl italic text-ink-soft">&</span>
        <span className="font-script text-6xl leading-none">{bride.first}</span>
      </h1>
      <p className="mt-6 font-display text-xl italic">
        {when.weekday}, {day} {dateRest.join(" ")}
      </p>
      <p className="font-display text-lg italic text-ink-soft">{when.dinner}</p>
      <h2 className="mt-10 font-display text-[0.72rem] tracking-[0.2em] uppercase text-ink-soft">Until dinner</h2>
      <Countdown target={when.countdownTo} />
    </header>
  )
}
