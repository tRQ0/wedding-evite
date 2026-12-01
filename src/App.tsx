import { useEffect, useState } from "react"
import { couple, wedding } from "@/content/wedding"
import { Banquet } from "@/components/banquet"
import { Families } from "@/components/families"
import { Footer } from "@/components/footer"
import { Invitation } from "@/components/invitation"
import { Petals } from "@/components/petals"
import { Rsvp } from "@/components/rsvp"
import { Scratch } from "@/components/scratch"
import { Seal } from "@/components/seal"
import { SiteNav } from "@/components/site-nav"

type Stage = "seal" | "date" | "card"

const STAGE_KEY = "invite-stage"

function readStage(): Stage {
  const saved = sessionStorage.getItem(STAGE_KEY)
  return saved === "date" || saved === "card" ? saved : "seal"
}

export default function App() {
  const [stage, setStage] = useState<Stage>("seal")
  const [day, ...dateRest] = wedding.when.dateLine.split(" ")

  useEffect(() => {
    setStage(readStage())
  }, [])

  useEffect(() => {
    document.body.style.overflow = stage === "card" ? "" : "hidden"
    return () => {
      document.body.style.overflow = ""
    }
  }, [stage])

  useEffect(() => {
    document.title = `${couple} · ${wedding.when.dateLine}`
    const description = document.querySelector('meta[name="description"]')
    if (description) {
      description.setAttribute(
        "content",
        `${couple}, ${wedding.when.weekday} ${wedding.when.dateLine}. ${wedding.when.dinner} at ${wedding.banquet.name}, ${wedding.banquet.lines.join(", ")}. ${wedding.banquet.landmark}.`,
      )
    }
  }, [])

  const go = (next: Stage) => {
    sessionStorage.setItem(STAGE_KEY, next)
    setStage(next)
  }

  return (
    <>
      {stage === "card" ? <Petals /> : null}
      {stage === "seal" ? <Seal onOpen={() => go("date")} /> : null}
      {stage === "date" ? (
        <Scratch
          day={day}
          rest={dateRest.join(" ")}
          dinner={wedding.when.dinner}
          onDone={() => go("card")}
        />
      ) : null}
      <main
        className="relative z-10 mx-auto w-full max-w-[28rem] overflow-x-clip px-4 pt-10 pb-28"
        hidden={stage !== "card"}
      >
        <Invitation wedding={wedding} />
        <div className="mt-14 grid gap-14">
          <Banquet wedding={wedding} />
          <Families wedding={wedding} />
          <Rsvp wedding={wedding} />
        </div>
        <Footer wedding={wedding} />
      </main>
      {stage === "card" ? <SiteNav /> : null}
    </>
  )
}
