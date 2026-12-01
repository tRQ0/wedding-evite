import { useEffect, useRef } from "react"

export function Scratch({
  day,
  rest,
  dinner,
  onDone,
}: {
  day: string
  rest: string
  dinner: string
  onDone: () => void
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const finished = useRef(false)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const paint = () => {
      const rect = canvas.getBoundingClientRect()
      const ratio = window.devicePixelRatio || 1
      canvas.width = Math.floor(rect.width * ratio)
      canvas.height = Math.floor(rect.height * ratio)
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      ctx.fillStyle = "#e7b7c4"
      ctx.fillRect(0, 0, rect.width, rect.height)
      ctx.strokeStyle = "#6e2a34"
      ctx.globalAlpha = 0.35
      for (let y = 8; y < rect.height; y += 14) {
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(rect.width, y + 6)
        ctx.stroke()
      }
      ctx.globalAlpha = 1
    }

    paint()
    const observer = new ResizeObserver(paint)
    observer.observe(canvas)
    return () => observer.disconnect()
  }, [])

  const scratchAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx || finished.current) return
    const rect = canvas.getBoundingClientRect()
    const x = clientX - rect.left
    const y = clientY - rect.top
    ctx.globalCompositeOperation = "destination-out"
    ctx.beginPath()
    ctx.arc(x, y, 22, 0, Math.PI * 2)
    ctx.fill()

    const sample = ctx.getImageData(0, 0, canvas.width, canvas.height).data
    let clear = 0
    let total = 0
    for (let i = 3; i < sample.length; i += 64) {
      total += 1
      if (sample[i] < 24) clear += 1
    }
    if (total > 0 && clear / total > 0.42) {
      finished.current = true
      onDone()
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-table px-6 text-ink">
      <p className="font-display text-[0.72rem] tracking-[0.22em] uppercase text-ink-soft">The date</p>
      <div className="relative mt-6 h-52 w-full max-w-sm border border-ink bg-paper">
        <div className="flex h-full flex-col items-center justify-center text-center">
          <p className="font-display text-6xl leading-none font-semibold">{day}</p>
          <p className="mt-2 font-display text-lg tracking-[0.14em] uppercase">{rest}</p>
          <p className="mt-2 font-display text-lg italic text-ink-soft">{dinner}</p>
        </div>
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full touch-none"
          aria-label="Scratch to reveal the wedding date"
          onPointerDown={(event) => {
            event.currentTarget.setPointerCapture(event.pointerId)
            scratchAt(event.clientX, event.clientY)
          }}
          onPointerMove={(event) => {
            if (event.buttons === 0 && event.pointerType === "mouse") return
            scratchAt(event.clientX, event.clientY)
          }}
        />
        <p className="pointer-events-none absolute inset-x-0 top-4 text-center font-display text-sm tracking-[0.16em] uppercase">
          Scratch to reveal
        </p>
      </div>
      <button type="button" onClick={onDone} className="mt-8 font-display text-base underline decoration-ink/30 underline-offset-4">
        Show me the date
      </button>
    </div>
  )
}
