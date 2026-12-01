import { useEffect, useRef, useState } from "react"
import { couple } from "@/content/wedding"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const LINKS = [
  { href: "#invitation", label: "Invitation" },
  { href: "#banquet", label: "Banquet" },
  { href: "#families", label: "Families" },
  { href: "#rsvp", label: "RSVP" },
] as const

export function SiteNav() {
  const [open, setOpen] = useState(false)
  const [progress, setProgress] = useState(0)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const closeRef = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    const onScroll = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight
      setProgress(height > 0 ? Math.min(1, window.scrollY / height) : 0)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    document.body.classList.toggle("overflow-hidden", open)
    if (open) closeRef.current?.focus()
    return () => document.body.classList.remove("overflow-hidden")
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  const close = () => {
    setOpen(false)
    toggleRef.current?.focus()
  }

  return (
    <>
    <header className="no-print fixed inset-x-0 top-0 z-50 border-b border-ink/15 bg-paper/95">
      <a
        href="#invitation"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-paper focus:px-3 focus:py-2"
      >
        Skip to the invitation
      </a>
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-3 px-3 sm:h-16 sm:px-6">
        <a href="#invitation" className="font-script text-[1.45rem] leading-none text-ink sm:text-[1.85rem]">
          {couple}
        </a>
        <nav className="hidden items-center gap-6 lg:flex" aria-label="On this page">
          {LINKS.map((link) =>
            link.href === "#rsvp" ? (
              <Button key={link.href} asChild size="sm">
                <a href={link.href}>{link.label}</a>
              </Button>
            ) : (
              <a
                key={link.href}
                href={link.href}
                className="font-display text-sm tracking-[0.18em] uppercase hover:text-ink-soft"
              >
                {link.label}
              </a>
            ),
          )}
        </nav>
        <button
          ref={toggleRef}
          type="button"
          className="min-h-11 min-w-16 px-3 font-display text-sm tracking-[0.2em] uppercase lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => (open ? close() : setOpen(true))}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {progress > 0.01 ? (
        <div className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-ink" style={{ transform: `scaleX(${progress})` }} />
      ) : null}
    </header>
    {open ? (
      <nav
        id="mobile-menu"
        className="fixed inset-0 z-40 flex flex-col justify-center gap-1 bg-paper px-8 pt-20 lg:hidden"
        aria-label="On this page"
      >
        {LINKS.map((link, index) => (
          <a
            key={link.href}
            ref={index === 0 ? closeRef : undefined}
            href={link.href}
            onClick={close}
            className={cn(
              "flex min-h-16 items-center border-b border-ink/15 font-display text-5xl italic",
              link.href === "#rsvp" && "not-italic",
            )}
          >
            {link.label}
          </a>
        ))}
      </nav>
    ) : null}
    </>
  )
}
