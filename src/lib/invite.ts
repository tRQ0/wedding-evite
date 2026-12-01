export type RsvpNote = {
  name: string
  guests: string
  phone: string
  note: string
  couple: string
  attending?: "yes" | "no"
}

export function composeRsvp(input: RsvpNote): string {
  const coming =
    input.attending === "no" ? "Regretfully declines" : input.attending === "yes" ? "Joyfully accepts" : ""
  return [
    `RSVP for ${input.couple}`,
    `Name: ${input.name.trim()}`,
    coming,
    input.attending === "no" ? "" : `Guests: ${input.guests}`,
    input.phone.trim() ? `Phone: ${input.phone.trim()}` : "",
    input.note.trim() ? `Note: ${input.note.trim()}` : "",
  ]
    .filter(Boolean)
    .join("\n")
}

export function calendarHref(input: {
  title: string
  details: string
  location: string
}): string {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: input.title,
    dates: "20270214T143000Z/20270214T173000Z",
    details: input.details,
    location: input.location,
  })
  return `https://calendar.google.com/calendar/render?${params}`
}

function withCountry(phone: string): string {
  const digits = phone.replace(/\D/g, "")
  return digits.length === 10 ? `91${digits}` : digits
}

export function whatsappHref(phone: string, message: string): string {
  return `https://wa.me/${withCountry(phone)}?text=${encodeURIComponent(message)}`
}

export function telHref(phone: string): string {
  return `tel:+${withCountry(phone)}`
}

export function mapHref(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`
}
