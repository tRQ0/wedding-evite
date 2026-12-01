import { useState } from "react"
import { couple, wedding } from "@/content/wedding"

type Phase = "shut" | "open" | "done"

export function Seal({ onOpen }: { onOpen: () => void }) {
  const [phase, setPhase] = useState<Phase>("shut")

  const open = () => {
    if (phase !== "shut") return
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduce) {
      onOpen()
      return
    }
    setPhase("open")
    window.setTimeout(() => setPhase("done"), 1900)
  }

  const mark = `${wedding.groom.first[0]} & ${wedding.bride.first[0]}`

  return (
    <div className={`invite-gate${phase === "shut" ? "" : " is-open"}${phase === "done" ? " is-done" : ""}`} role="dialog" aria-label="Wedding invitation">
      <div className="gate-scene" aria-hidden>
        <div className="gate-linen" />
        <div className="gate-halo" />
      </div>

      <div className="gate-ritual">
        <div className="env">
          <div className="env-back" />
          <div className="env-letter">
            <span className="font-deva text-sm text-ink-soft">{wedding.blessing.line}</span>
            <span className="font-display text-3xl">{mark}</span>
            <em>14 · 02 · 2027</em>
          </div>
          <div className="env-pocket" />
          <div className="env-flap">
            <div className="env-flap-in" />
          </div>
          <button type="button" className="wax" onClick={open} aria-label={`Break the seal for ${couple}`}>
            <span className="wax-half left" />
            <span className="wax-half right" />
            <span className="wax-mark font-script">{mark}</span>
          </button>
        </div>
      </div>

      <div className="gate-top">
        <small>Together with their families</small>
        <p>You are warmly invited</p>
      </div>

      <div className="gate-hint">
        <i />
        <span>Tap the seal to open</span>
      </div>
      <button type="button" className="gate-skip" onClick={onOpen}>
        Skip
      </button>

      <div className="gate-done">
        <div className="gate-card">
          <div className="gate-mono" aria-hidden>
            <svg viewBox="0 0 120 120">
              <circle cx="60" cy="60" r="57" />
              <circle cx="60" cy="60" r="50" />
            </svg>
            <span className="font-display text-3xl">{mark}</span>
          </div>
          <small>Together with their families</small>
          <h1 className="font-script">{couple}</h1>
          <p className="gate-date">{wedding.when.weekday}, {wedding.when.dateLine}</p>
          <button type="button" className="gate-enter" onClick={onOpen}>
            Open invitation
          </button>
          <p className="gate-sub">{wedding.when.dinner} at {wedding.banquet.name}</p>
        </div>
      </div>
    </div>
  )
}
