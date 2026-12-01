import { useState, type FormEvent } from "react"
import type { Wedding } from "@/content/wedding"
import { couple } from "@/content/wedding"
import { composeRsvp, whatsappHref } from "@/lib/invite"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Corner } from "@/components/ornaments"
import { Reveal } from "@/components/reveal"

export function Rsvp({ wedding }: { wedding: Wedding }) {
  const [name, setName] = useState("")
  const [guests, setGuests] = useState("1")
  const [phone, setPhone] = useState("")
  const [note, setNote] = useState("")
  const [target, setTarget] = useState(wedding.phones[0] ?? "")
  const [error, setError] = useState("")
  const [message, setMessage] = useState("")
  const [copied, setCopied] = useState(false)
  const [hint, setHint] = useState("")

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!name.trim()) {
      setError("Write your name so the family knows who is coming.")
      requestAnimationFrame(() => {
        document.getElementById("rsvp-error")?.scrollIntoView({ block: "center" })
      })
      return
    }
    const next = composeRsvp({ name, guests, phone, note, couple })
    const href = whatsappHref(target, next)
    const opened = window.open(href, "_blank")
    if (opened) opened.opener = null
    setMessage(next)
    setHint(opened ? "" : "WhatsApp did not open. Use the button below.")
    setError("")
    setCopied(false)
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message)
      setCopied(true)
    } catch {
      setCopied(false)
      setHint("Select the note and copy it yourself.")
    }
  }

  return (
    <Reveal>
      <article id="rsvp" className="paper relative mx-auto w-full max-w-3xl text-ink">
        <Corner className="absolute top-3 left-3 h-10 w-10" />
        <Corner className="absolute top-3 right-3 h-10 w-10 -scale-x-100" />
        <Corner className="absolute bottom-3 left-3 h-10 w-10 -scale-y-100" />
        <Corner className="absolute right-3 bottom-3 h-10 w-10 -scale-x-100 -scale-y-100" />

        <div className="px-5 py-10 sm:px-12 sm:py-14">
          <p className="font-display text-xs tracking-[0.28em] uppercase">To the family</p>
          <h2 className="mt-2 font-display text-[2.6rem] leading-[0.95] italic sm:text-6xl">Tell them you are coming</h2>
          <p className="mt-4 max-w-xl font-display text-lg leading-relaxed">
            The note opens in WhatsApp to the Sharma house. Nothing is stored on this page.
          </p>

          <form className="mt-8 grid gap-5" onSubmit={onSubmit} noValidate>
            <div className="grid gap-2">
              <Label htmlFor="guest-name">Your name</Label>
              <Input
                id="guest-name"
                name="name"
                autoComplete="name"
                value={name}
                placeholder="The name they will look for"
                onChange={(event) => setName(event.target.value)}
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? "rsvp-error" : undefined}
                className={error ? "border-ink" : undefined}
                required
              />
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="guests">Guests, including you</Label>
                <Input
                  id="guests"
                  name="guests"
                  type="number"
                  min={1}
                  max={12}
                  inputMode="numeric"
                  value={guests}
                  onChange={(event) => setGuests(event.target.value)}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="guest-phone">Your phone, if you want a reply</Label>
                <Input
                  id="guest-phone"
                  name="tel"
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  value={phone}
                  placeholder="Optional"
                  onChange={(event) => setPhone(event.target.value)}
                />
              </div>
            </div>
            <fieldset className="grid gap-2">
              <legend className="font-display text-lg">Send the note to</legend>
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                {wedding.phones.map((item) => (
                  <label key={item} className="flex min-h-12 items-center gap-3 border border-ink/15 bg-white/40 px-3">
                    <input
                      type="radio"
                      name="target"
                      value={item}
                      checked={target === item}
                      onChange={() => setTarget(item)}
                      className="accent-ink"
                    />
                    <span className="font-display text-lg">{item}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="grid gap-2">
              <Label htmlFor="note">A note</Label>
              <Textarea
                id="note"
                name="note"
                value={note}
                placeholder="Who is travelling with you, or which number to call back"
                onChange={(event) => setNote(event.target.value)}
              />
            </div>
            {error ? (
              <p id="rsvp-error" role="alert" className="border border-ink bg-blush px-4 py-3 font-display text-lg">
                {error}
              </p>
            ) : null}
            <div>
              <Button type="submit" size="lg" className="w-full sm:w-auto">
                Send on WhatsApp
              </Button>
            </div>
          </form>

          {message ? (
            <div className="mt-8 border border-ink/20 bg-white/50 p-5" role="status">
              <p className="font-display text-xl italic">The note</p>
              <p className="mt-3 font-display text-lg whitespace-pre-wrap leading-relaxed">{message}</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Button type="button" variant="outline" onClick={() => void copy()}>
                  {copied ? "Copied" : "Copy the note"}
                </Button>
                <Button asChild variant="outline">
                  <a href={whatsappHref(target, message)} target="_blank" rel="noreferrer">
                    Open WhatsApp again
                  </a>
                </Button>
              </div>
              {hint ? <p className="mt-3 font-display text-lg">{hint}</p> : null}
            </div>
          ) : null}
        </div>
      </article>
    </Reveal>
  )
}
