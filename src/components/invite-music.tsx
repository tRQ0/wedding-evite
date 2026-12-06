import { forwardRef, useEffect, useImperativeHandle, useRef } from "react"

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
  arm: () => void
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

type Want = "idle" | "hold" | "play"

export const InviteMusic = forwardRef<InviteMusicHandle, { videoId: string; onPlaying: (playing: boolean) => void }>(
  function InviteMusic({ videoId, onPlaying }, ref) {
    const hostRef = useRef<HTMLDivElement>(null)
    const playerRef = useRef<Player | null>(null)
    const wantRef = useRef<Want>("idle")
    const playingRef = useRef(false)

    const apply = () => {
      const player = playerRef.current
      const want = wantRef.current
      if (!player || want === "idle") return
      if (want === "hold") player.mute()
      else player.unMute()
      player.playVideo()
    }

    useImperativeHandle(ref, () => ({
      arm: () => {
        if (wantRef.current === "play") return
        wantRef.current = "hold"
        apply()
      },
      startAfterCard: () => {
        wantRef.current = "play"
        apply()
        if (!playerRef.current) return
        playingRef.current = true
        onPlaying(true)
      },
      toggle: () => {
        if (playingRef.current && wantRef.current === "play") {
          wantRef.current = "idle"
          playingRef.current = false
          onPlaying(false)
          playerRef.current?.pauseVideo()
          return
        }
        wantRef.current = "play"
        apply()
        if (!playerRef.current) return
        playingRef.current = true
        onPlaying(true)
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
              if (!dead) apply()
            },
            onStateChange: (event) => {
              const state = window.YT?.PlayerState
              const active = event.data === state?.PLAYING || event.data === state?.BUFFERING
              const playing = active && wantRef.current === "play"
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
