import { useEffect, useRef, useState } from "react"
import { couple, wedding } from "@/content/wedding"
import { Banquet } from "@/components/banquet"
import { Families } from "@/components/families"
import { Footer } from "@/components/footer"
import { Invitation } from "@/components/invitation/v2"
import { Petals } from "@/components/petals"
import { Rsvp } from "@/components/rsvp"
import { InviteMusic, type InviteMusicHandle } from "@/components/invite-music"
import { Seal } from "@/components/seal"
import { SiteNav } from "@/components/site-nav"

type Stage = "seal" | "card"

const STAGE_KEY = "invite-stage"
const CARD_RISE_FALLBACK_MS = 2200

function readStage(): Stage {
  return sessionStorage.getItem(STAGE_KEY) === "card" ? "card" : "seal"
}

export default function App() {
  const [stage, setStage] = useState<Stage>("seal")
  const [playing, setPlaying] = useState(false)
  const musicRef = useRef<InviteMusicHandle>(null)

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
    if (stage !== "card") return
    musicRef.current?.arm()
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduce) {
      musicRef.current?.startAfterCard()
      return
    }

    const header = document.getElementById("invitation")
    const last = header?.lastElementChild
    if (!header || !last) {
      const timer = window.setTimeout(() => musicRef.current?.startAfterCard(), CARD_RISE_FALLBACK_MS)
      return () => window.clearTimeout(timer)
    }

    let started = false
    const start = () => {
      if (started) return
      started = true
      musicRef.current?.startAfterCard()
    }
    const onEnd = (event: AnimationEvent) => {
      if (event.target === last && event.animationName === "rise") start()
    }
    header.addEventListener("animationend", onEnd)
    const timer = window.setTimeout(start, CARD_RISE_FALLBACK_MS)
    return () => {
      header.removeEventListener("animationend", onEnd)
      window.clearTimeout(timer)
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
      <InviteMusic ref={musicRef} videoId={wedding.music.youtubeId} onPlaying={setPlaying} />
      {stage === "seal" ? (
        <Seal
          onOpen={() => {
            musicRef.current?.arm()
            go("card")
          }}
        />
      ) : null}
      {stage === "card" ? (
        <main className="relative z-10 mx-auto w-full max-w-[28rem] overflow-x-clip px-4 pt-10 pb-28">
          <Invitation wedding={wedding} />
          <div className="mt-14 grid gap-14">
            <Banquet wedding={wedding} />
            <Families wedding={wedding} />
            <Rsvp wedding={wedding} />
          </div>
          <Footer wedding={wedding} />
        </main>
      ) : null}
      {stage === "card" ? (
        <SiteNav playing={playing} title={wedding.music.title} onMusic={() => musicRef.current?.toggle()} />
      ) : null}
    </>
  )
}
