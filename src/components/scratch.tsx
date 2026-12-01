import { useEffect, useRef, useState, type ReactNode } from "react"

const BRUSH = 46
const SCRATCHED_KEY = "invite-scratched"

function alreadyScratched() {
  try {
    return localStorage.getItem(SCRATCHED_KEY) === "1"
  } catch {
    return false
  }
}

function paintFoil(ctx: CanvasRenderingContext2D, width: number, height: number) {
  ctx.globalCompositeOperation = "source-over"
  ctx.clearRect(0, 0, width, height)
  const wash = ctx.createLinearGradient(0, 0, width, height)
  wash.addColorStop(0, "#f3d5de")
  wash.addColorStop(0.5, "#e7b7c4")
  wash.addColorStop(1, "#d39aab")
  ctx.fillStyle = wash
  ctx.fillRect(0, 0, width, height)
  ctx.strokeStyle = "rgba(110,42,52,0.18)"
  ctx.lineWidth = 1
  for (let y = 14; y < height; y += 16) {
    ctx.beginPath()
    ctx.moveTo(0, y)
    ctx.lineTo(width, y)
    ctx.stroke()
  }
  ctx.fillStyle = "#6e2a34"
  ctx.font = "600 13px 'Cormorant Garamond', Palatino, serif"
  ctx.textAlign = "center"
  ctx.fillText("SCRATCH TO REVEAL", width / 2, height - 22)
}

export function Scratch({
  weekday,
  date,
  children,
}: {
  weekday: string
  date: string
  children: ReactNode
}) {
  const card = useRef<HTMLDivElement>(null)
  const foil = useRef<HTMLCanvasElement>(null)
  const dust = useRef<HTMLCanvasElement>(null)
  const touched = useRef(false)
  const finished = useRef(alreadyScratched())
  const [open, setOpen] = useState(finished.current)
  const [rubbing, setRubbing] = useState(false)
  const kept = useRef(finished.current)

  useEffect(() => {
    const node = card.current
    const canvas = foil.current
    if (!node || !canvas) return
    const ctx = canvas.getContext("2d", { willReadFrequently: true })
    if (!ctx) return
    let width = 0
    let height = 0

    const size = () => {
      if (touched.current || finished.current) return
      const rect = node.getBoundingClientRect()
      if (rect.width < 2 || (width > 0 && Math.abs(rect.width - width) < 1)) return
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      width = rect.width
      height = rect.height
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      const dustCanvas = dust.current
      if (dustCanvas) {
        dustCanvas.width = canvas.width
        dustCanvas.height = canvas.height
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      paintFoil(ctx, width, height)
    }

    size()
    const later = window.setTimeout(size, 400)
    const onResize = () => size()
    window.addEventListener("resize", onResize)
    return () => {
      window.clearTimeout(later)
      window.removeEventListener("resize", onResize)
    }
  }, [])

  const reveal = (quiet: boolean) => {
    if (finished.current) return
    finished.current = true
    setOpen(true)
    setRubbing(false)
    try {
      localStorage.setItem(SCRATCHED_KEY, "1")
    } catch {
      /* private mode can refuse storage */
    }
    if (!quiet && navigator.vibrate) navigator.vibrate(12)
  }

  const rub = (fromX: number, fromY: number, toX: number, toY: number) => {
    const canvas = foil.current
    const ctx = canvas?.getContext("2d")
    if (!ctx || finished.current) return
    ctx.globalCompositeOperation = "destination-out"
    ctx.lineCap = "round"
    ctx.lineJoin = "round"
    ctx.strokeStyle = "rgba(0,0,0,1)"
    ctx.lineWidth = BRUSH
    ctx.beginPath()
    ctx.moveTo(fromX, fromY)
    ctx.lineTo(toX, toY)
    ctx.stroke()
  }

  const point = (event: React.PointerEvent) => {
    const rect = card.current?.getBoundingClientRect()
    if (!rect) return null
    return [event.clientX - rect.left, event.clientY - rect.top] as const
  }

  const last = useRef<[number, number] | null>(null)
  const moves = useRef(0)

  const cleared = () => {
    const canvas = foil.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return 0
    const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data
    let gone = 0
    let total = 0
    for (let i = 3; i < data.length; i += 124) {
      total += 1
      if (data[i] < 40) gone += 1
    }
    return total ? gone / total : 0
  }

  return (
    <div className={`scratch${open ? " is-open" : ""}`}>
      <div
        ref={card}
        className={`scratch-card${rubbing ? " is-rubbing" : ""}${open ? " is-open" : ""}${kept.current ? " is-kept" : ""}`}
        role="button"
        tabIndex={0}
        aria-label="Scratch to reveal the wedding date"
        onPointerDown={(event) => {
          if (finished.current) return
          touched.current = true
          const at = point(event)
          if (!at) return
          last.current = [at[0], at[1]]
          setRubbing(true)
          rub(at[0], at[1], at[0], at[1])
          event.currentTarget.setPointerCapture(event.pointerId)
        }}
        onPointerMove={(event) => {
          const at = point(event)
          if (!at || !last.current || finished.current) return
          if (event.pointerType === "mouse" && event.buttons === 0) return
          rub(last.current[0], last.current[1], at[0], at[1])
          last.current = [at[0], at[1]]
          moves.current += 1
          if (moves.current % 6 === 0 && cleared() >= 0.36) reveal(false)
        }}
        onPointerUp={() => {
          setRubbing(false)
          if (!finished.current && cleared() >= 0.24) reveal(false)
        }}
      >
        <div className="scratch-under">
          <p className="font-display text-[0.72rem] tracking-[0.28em] uppercase text-ink-soft">{weekday}</p>
          <p className="font-display text-4xl leading-none">{date}</p>
        </div>
        <canvas ref={foil} className="scratch-foil" />
        <canvas ref={dust} className="scratch-dust" />
      </div>
      <button type="button" className="scratch-show" hidden={open} onClick={() => reveal(true)}>
        Can't scratch? Show me the date
      </button>
      <div className="scratch-after">{children}</div>
    </div>
  )
}
