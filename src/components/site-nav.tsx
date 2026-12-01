import { useState } from "react"
import { couple } from "@/content/wedding"

export function SiteNav() {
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
      <div className="mx-auto grid h-14 max-w-md grid-cols-3">
        <a href="#rsvp" className="flex items-center justify-center font-display text-sm tracking-[0.14em] uppercase">
          RSVP
        </a>
        <a href="#banquet" className="flex items-center justify-center font-display text-sm tracking-[0.14em] uppercase">
          Venue
        </a>
        <button
          type="button"
          onClick={() => void share()}
          className="font-display text-sm tracking-[0.14em] uppercase"
        >
          {shared === "Link copied" ? "Copied" : "Share"}
        </button>
      </div>
      {shared && shared !== "Link copied" ? (
        <p className="px-4 pb-2 text-center font-display text-sm break-all">{shared}</p>
      ) : null}
    </nav>
  )
}
