import { forwardRef, useEffect, useImperativeHandle, useRef } from "react"

const CARD_RISE_MS = 1600

type Player = {
  playVideo: () => void
  pauseVideo: () => void
  mute: () => void
  unMute: () => void
  destroy: () => void
}

type PlayerEvent = { data: number }

type PlayerCtor = new (
  host: HTMLElement,
  options: {
    videoId: string
    width: number
    height: number
    playerVars: Record<string, number | string>
    events: {
      onReady: () => void
      onReady: (event: { target: Player }) => void
      onStateChange: (event: PlayerEvent) => void
      onError: (event: PlayerEvent) => void
    }
  },
) => Player

declare global {
  interface Window {
    YT?: { Player: PlayerCtor; PlayerState: { PLAYING: number; BUFFERING: number } }
    onYouTubeIframeAPIReady?: () => void
  }
}

export type InviteMusicHandle = {
  startAfterCard: () => void
  toggle: () => void
}

function loadApi(): Promise<void> {
  if (window.YT?.Player) return Promise.resolve()
  return new Promise((resolve) => {
    const previous = window.onYouTubeIframeAPIReady
    window.onYouTubeIframeAPIReady = () => {
      previous?.()
      resolve()
    }
    if (!document.querySelector("script[data-invite-music]")) {
      const script = document.createElement("script")
      script.src = "https://www.youtube.com/iframe_api"
      script.dataset.inviteMusic = "1"
      document.head.appendChild(script)
    }
  })
}

function soundDelay(): number {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : CARD_RISE_MS
}

export const InviteMusic = forwardRef<InviteMusicHandle, { videoId: string; onPlaying: (playing: boolean) => void }>(
  function InviteMusic({ videoId, onPlaying }, ref) {
    const hostRef = useRef<HTMLDivElement>(null)
    const playerRef = useRef<Player | null>(null)
    const armedAt = useRef<number | null>(null)
    const unmuteTimer = useRef(0)
    const playingRef = useRef(false)

    const kick = () => {
      const player = playerRef.current
      if (!player || armedAt.current == null) return
      player.mute()
      player.playVideo()
      window.clearTimeout(unmuteTimer.current)
      const remaining = Math.max(0, soundDelay() - (performance.now() - armedAt.current))
      unmuteTimer.current = window.setTimeout(() => player.unMute(), remaining)
    }

    useImperativeHandle(ref, () => ({
      startAfterCard: () => {
        armedAt.current = performance.now()
        kick()
      },
      toggle: () => {
        const player = playerRef.current
        if (!player) {
          armedAt.current = performance.now() - soundDelay()
          return
        }
        window.clearTimeout(unmuteTimer.current)
        if (playingRef.current) {
          player.pauseVideo()
          return
        }
        player.unMute()
        player.playVideo()
      },
    }))

    useEffect(() => {
      const host = hostRef.current
      if (!host) return
      let dead = false

      void loadApi().then(() => {
        const Player = window.YT?.Player
        if (dead || !Player || !hostRef.current) return
        playerRef.current = new Player(hostRef.current, {
          videoId,
          width: 200,
          height: 200,
          playerVars: {
            autoplay: 0,
            controls: 0,
            disablekb: 1,
            fs: 0,
            modestbranding: 1,
            playsinline: 1,
            rel: 0,
            loop: 1,
            playlist: videoId,
            origin: window.location.origin,
          },
          events: {
            onReady: (event) => {
              playerRef.current = event.target
              if (!dead) kick()
            },
            onStateChange: (event) => {
              const state = window.YT?.PlayerState
              const playing = event.data === state?.PLAYING || event.data === state?.BUFFERING
              playingRef.current = playing
              onPlaying(playing)
            },
            onError: () => {
              playingRef.current = false
              onPlaying(false)
            },
          },
        })
      })

      return () => {
        dead = true
        window.clearTimeout(unmuteTimer.current)
        playerRef.current?.destroy()
        playerRef.current = null
      }
    }, [onPlaying, videoId])

    return (
      <div className="pointer-events-none fixed right-0 bottom-14 h-[200px] w-[200px] opacity-0" aria-hidden>
        <div ref={hostRef} />
      </div>
    )
  },
)
