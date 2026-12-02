import { useState, type FormEvent } from "react"
import type { Wedding } from "@/content/wedding"
import { couple } from "@/content/wedding"
import { composeRsvp, whatsappHref } from "@/lib/invite"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Reveal } from "@/components/reveal"

export function Rsvp({ wedding }: { wedding: Wedding }) {
  const [name, setName] = useState("")
  const [attending, setAttending] = useState<"yes" | "no">("yes")
  const [guests, setGuests] = useState("1")
  const [phone, setPhone] = useState("")
  const [note, setNote] = useState("")
  const [targets, setTargets] = useState(() => wedding.phones.map((item) => item.number))
  const [sentTo, setSentTo] = useState<string[]>([])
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
    if (targets.length === 0) {
      setError("Choose at least one person to receive the note.")
      return
    }
    const next = composeRsvp({ name, guests, phone, note, couple, attending })
    const [first, ...rest] = targets
    const recipient = wedding.phones.find((item) => item.number === first)
    const tab = window.open(whatsappHref(first, next), "_blank")
    if (tab) tab.opener = null
    setSentTo(targets)
    setMessage(next)
    setHint(
      tab
        ? rest.length > 0
          ? `WhatsApp opened for ${recipient?.name ?? first}. Open the same note for the others below.`
          : ""
        : "The chat did not open. Use the links below.",
    )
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
      <article id="rsvp" className="paper text-ink">
        <div className="px-6 py-10 text-center sm:px-8">
          <p className="font-display text-[0.72rem] tracking-[0.2em] uppercase text-ink-soft">Kindly reply</p>
          <h2 className="mt-2 font-display text-4xl leading-none italic">A note for the family</h2>
          <p className="mt-2 font-display text-base italic leading-snug text-ink-soft">
            The note opens WhatsApp and nothing is stored.
          </p>

          <form className="mt-8 grid gap-5 text-left" onSubmit={onSubmit} noValidate>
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
            <fieldset className="grid grid-cols-2 gap-2">
              <legend className="sr-only">Will you come</legend>
              {(
                [
                  ["yes", "Joyfully accept"],
                  ["no", "Regretfully decline"],
                ] as const
              ).map(([value, label]) => (
                <label key={value} className="flex min-h-12 items-center gap-2 border border-ink/20 bg-flap px-3">
                  <input
                    type="radio"
                    name="attending"
                    value={value}
                    checked={attending === value}
                    onChange={() => setAttending(value)}
                    className="accent-ink"
                  />
                  <span className="font-display text-base leading-tight">{label}</span>
                </label>
              ))}
            </fieldset>
            <div className="grid gap-5 sm:grid-cols-2">
              {attending === "yes" ? (
                <div className="grid gap-2">
                  <Label htmlFor="guests">Guests</Label>
                  <select
                    id="guests"
                    name="guests"
                    value={guests}
                    onChange={(event) => setGuests(event.target.value)}
                    className="h-12 border border-ink/25 bg-white/60 px-3 font-display text-lg"
                  >
                    <option value="1">Just me</option>
                    {["2", "3", "4", "5", "6"].map((count) => (
                      <option key={count} value={count}>
                        {count} guests
                      </option>
                    ))}
                  </select>
                </div>
              ) : null}
              <div className="grid gap-2">
                <Label htmlFor="guest-phone">Phone, if you want a reply</Label>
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
                  <label key={item.number} className="flex min-h-12 items-center gap-3 border border-ink/15 bg-white/40 px-3">
                    <input
                      type="checkbox"
                      name="target"
                      value={item.number}
                      checked={targets.includes(item.number)}
                      onChange={() =>
                        setTargets((current) =>
                          current.includes(item.number)
                            ? current.filter((number) => number !== item.number)
                            : [...current, item.number],
                        )
                      }
                      className="accent-ink"
                    />
                    <span className="font-display text-lg">{item.number} {item.name}</span>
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
              <Button type="submit" size="lg" className="w-full">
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
                {sentTo.map((number) => {
                  const person = wedding.phones.find((item) => item.number === number)
                  return (
                    <Button key={number} asChild variant="outline">
                      <a href={whatsappHref(number, message)} target="_blank" rel="noreferrer">
                        {person?.name ?? number}
                      </a>
                    </Button>
                  )
                })}
              </div>
              {hint ? <p className="mt-3 font-display text-lg">{hint}</p> : null}
            </div>
          ) : null}
        </div>
      </article>
    </Reveal>
  )
}
