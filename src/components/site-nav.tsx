import { useState } from "react"
import { couple } from "@/content/wedding"

export function SiteNav({ playing, title, onMusic }: { playing: boolean; title: string; onMusic: () => void }) {
  const [shared, setShared] = useState("")

  const share = async () => {
    const url = window.location.href
    const data = { title: document.title, text: couple, url }
    if (navigator.share) {
      try {
        await navigator.share(data)
        return
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return
      }
    }
    try {
      await navigator.clipboard.writeText(url)
      setShared("Link copied")
    } catch {
      setShared(url)
    }
  }

  return (
    <nav
      className="no-print fixed inset-x-0 bottom-0 z-40 border-t border-ink/15 bg-paper/95"
      aria-label="Quick actions"
    >
      <div className="relative mx-auto h-14 max-w-md">
        <div className="grid h-full grid-cols-3">
          <a href="#rsvp" className="flex items-center justify-center font-display text-sm tracking-[0.14em] uppercase">
            RSVP
          </a>
          <a href="#banquet" className="flex items-center justify-center font-display text-sm tracking-[0.14em] uppercase">
            Venue
          </a>
          <button
            type="button"
            onClick={() => void share()}
            className="flex items-center justify-center font-display text-sm tracking-[0.14em] uppercase"
          >
            {shared === "Link copied" ? "Copied" : "Share"}
          </button>
        </div>
        <button
          type="button"
          onClick={onMusic}
          aria-label={playing ? `Pause ${title}` : `Play ${title}`}
          aria-pressed={playing}
          className="group absolute bottom-[calc(100%+0.5rem)] right-3 grid h-11 w-11 place-items-center rounded-full border border-ink bg-paper shadow-[0_12px_28px_rgba(80,40,45,0.16)]"
        >
          <span className="pointer-events-none absolute right-0 bottom-[calc(100%+0.45rem)] hidden border border-ink bg-paper px-2 py-1 font-display text-sm whitespace-nowrap text-ink group-hover:block group-focus-visible:block">
            {title}
          </span>
          <span className="grid h-5 w-5 place-items-center">
            <svg
              viewBox="0 0 12 14"
              className={`play-mark col-start-1 row-start-1 h-3.5 w-3 fill-current${playing ? " is-gone" : ""}`}
              aria-hidden
            >
              <path d="M0 0v14l12-7z" />
            </svg>
            <svg
              viewBox="0 0 28 24"
              className={`wave col-start-1 row-start-1 h-5 w-5${playing ? " is-on" : " is-gone"}`}
              aria-hidden
            >
              <rect x="1.5" y="8" width="3" height="8" rx="1.5" />
              <rect x="6.75" y="5" width="3" height="14" rx="1.5" />
              <rect x="12" y="2" width="3" height="20" rx="1.5" />
              <rect x="17.25" y="5" width="3" height="14" rx="1.5" />
              <rect x="22.5" y="8" width="3" height="8" rx="1.5" />
            </svg>
          </span>
        </button>
      </div>
      {shared && shared !== "Link copied" ? (
        <p className="px-4 pb-2 text-center font-display text-sm break-all">{shared}</p>
      ) : null}
    </nav>
  )
}
