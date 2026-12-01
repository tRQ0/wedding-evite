import { useState } from "react"
import { couple, wedding } from "@/content/wedding"

export function Seal({ onOpen }: { onOpen: () => void }) {
  const [opening, setOpening] = useState(false)

  const open = () => {
    if (opening) return
    setOpening(true)
    window.setTimeout(onOpen, 720)
  }

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-table px-6 py-10 text-center text-ink">
      <div>
        <p className="font-display text-[0.72rem] tracking-[0.22em] uppercase text-ink-soft">
          Together with their families
        </p>
        <h1 className="mt-3 font-display text-4xl leading-tight font-semibold">You are warmly invited</h1>
      </div>

      <button type="button" className="group relative" onClick={open} aria-label={`Break the seal for ${couple}`}>
        <span className={`envelope ${opening ? "is-open" : ""}`}>
          <span className="envelope-pocket" />
          <span className="envelope-flap" />
          <span className="wax">
            {wedding.groom.first[0]} & {wedding.bride.first[0]}
          </span>
        </span>
      </button>

      <div className="flex w-full max-w-xs items-center justify-between gap-3">
        <button
          type="button"
          onClick={open}
          className="flex h-12 flex-1 items-center justify-center border border-ink/20 bg-paper font-display text-sm tracking-[0.12em] uppercase"
        >
          Tap the seal to open
        </button>
        <button type="button" onClick={onOpen} className="h-12 px-3 font-display text-sm tracking-[0.14em] uppercase">
          Skip
        </button>
      </div>
    </div>
  )
}
