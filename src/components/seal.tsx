import { useState } from "react"
import { couple, wedding } from "@/content/wedding"

export function Seal({ onOpen }: { onOpen: () => void }) {
  const [opening, setOpening] = useState(false)

  const open = () => {
    if (opening) return
    setOpening(true)
    window.setTimeout(onOpen, 420)
  }

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-between overflow-hidden bg-table px-6 py-10 text-center text-ink ${opening ? "opacity-0 transition-opacity duration-300" : ""}`}
    >
      <div className="max-w-[16rem]">
        <p className="font-display text-[0.72rem] tracking-[0.22em] uppercase text-ink-soft">
          Together with their families
        </p>
        <h1 className="mt-3 font-display text-[2rem] leading-tight font-semibold">You are warmly invited</h1>
      </div>

      <button type="button" onClick={open} aria-label={`Break the seal for ${couple}`}>
        <span className="relative block w-[min(18rem,78vw)]">
          <svg viewBox="0 0 320 190" className="block w-full shadow-[0_22px_40px_rgba(80,40,45,0.14)]" aria-hidden>
            <rect width="320" height="190" fill="#f3efe6" />
            <polygon points="0,190 160,108 320,190" fill="#fbf7f0" />
            <polygon points="0,0 320,0 160,112" fill="#f7f2e8" />
          </svg>
          <span className="absolute top-1/2 left-1/2 grid h-[4.5rem] w-[4.5rem] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-ink font-script text-[1.35rem] text-paper shadow-[0_8px_16px_rgba(80,40,45,0.2)]">
            {wedding.groom.first[0]} & {wedding.bride.first[0]}
          </span>
        </span>
      </button>

      <div className="flex w-full max-w-xs items-center justify-between gap-3">
        <button
          type="button"
          onClick={open}
          className="flex h-12 flex-1 items-center justify-center border border-ink/20 bg-paper px-2 text-center font-display text-sm tracking-[0.12em] uppercase"
        >
          Tap the seal to open
        </button>
        <button type="button" onClick={onOpen} className="h-12 shrink-0 px-3 font-display text-sm tracking-[0.14em] uppercase">
          Skip
        </button>
      </div>
    </div>
  )
}
