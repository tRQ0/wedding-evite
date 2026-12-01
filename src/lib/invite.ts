export type RsvpNote = {
  name: string
  guests: string
  phone: string
  note: string
  couple: string
}

export function composeRsvp(input: RsvpNote): string {
  return [
    `RSVP for ${input.couple}`,
    `Name: ${input.name.trim()}`,
    `Guests: ${input.guests}`,
    input.phone.trim() ? `Phone: ${input.phone.trim()}` : "",
    input.note.trim() ? `Note: ${input.note.trim()}` : "",
  ]
    .filter(Boolean)
    .join("\n")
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
