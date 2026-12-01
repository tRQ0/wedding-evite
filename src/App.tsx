import { useEffect } from "react"
import { couple, wedding } from "@/content/wedding"
import { Banquet } from "@/components/banquet"
import { Families } from "@/components/families"
import { Footer } from "@/components/footer"
import { Invitation } from "@/components/invitation"
import { Baraat } from "@/components/ornaments"
import { Petals } from "@/components/petals"
import { Rsvp } from "@/components/rsvp"
import { SiteNav } from "@/components/site-nav"

export default function App() {
  useEffect(() => {
    document.title = `${couple} · ${wedding.when.dateLine}`
    const description = document.querySelector('meta[name="description"]')
    if (description) {
      description.setAttribute(
        "content",
        `${couple}, ${wedding.when.weekday} ${wedding.when.dateLine}. ${wedding.when.dinner} at ${wedding.banquet.name}, ${wedding.banquet.lines.join(", ")}.`,
      )
    }
  }, [])

  return (
    <>
      <Petals />
      <SiteNav />
      <main className="relative z-10 px-3 pt-[4.75rem] pb-10 sm:px-6 sm:pt-24">
        <Invitation wedding={wedding} />
        <Baraat className="mx-auto my-6 max-w-5xl sm:my-10" />
        <div className="mx-auto grid max-w-3xl gap-8 sm:gap-12">
          <Banquet wedding={wedding} />
          <Families wedding={wedding} />
          <Rsvp wedding={wedding} />
        </div>
        <Footer wedding={wedding} />
      </main>
    </>
  )
}
