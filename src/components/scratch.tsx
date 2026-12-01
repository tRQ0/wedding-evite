import { useRef, useState } from "react"

const COLS = 10
const ROWS = 6
const CELLS = COLS * ROWS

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
  const board = useRef<HTMLDivElement>(null)
  const finished = useRef(false)
  const [open, setOpen] = useState<boolean[]>(() => Array.from({ length: CELLS }, () => false))

  const reveal = (clientX: number, clientY: number) => {
    const node = board.current
    if (!node || finished.current) return
    const rect = node.getBoundingClientRect()
    const col = Math.floor(((clientX - rect.left) / rect.width) * COLS)
    const row = Math.floor(((clientY - rect.top) / rect.height) * ROWS)
    if (col < 0 || row < 0 || col >= COLS || row >= ROWS) return
    setOpen((current) => {
      if (finished.current) return current
      const next = current.slice()
      for (let y = row - 1; y <= row + 1; y += 1) {
        for (let x = col - 1; x <= col + 1; x += 1) {
          if (x < 0 || y < 0 || x >= COLS || y >= ROWS) continue
          next[y * COLS + x] = true
        }
      }
      const cleared = next.filter(Boolean).length
      if (cleared / CELLS > 0.45) {
        finished.current = true
        window.setTimeout(onDone, 180)
      }
      return next
    })
  }

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-table px-6 text-ink">
      <p className="font-display text-[0.72rem] tracking-[0.22em] uppercase text-ink-soft">The date</p>
      <div className="relative mt-6 h-52 w-full max-w-sm border border-ink bg-paper">
        <div className="flex h-full flex-col items-center justify-center px-4 text-center">
          <p className="font-display text-6xl leading-none font-semibold">{day}</p>
          <p className="mt-2 font-display text-lg tracking-[0.14em] uppercase">{rest}</p>
          <p className="mt-2 font-display text-lg italic text-ink-soft">{dinner}</p>
        </div>
        <div
          ref={board}
          className="absolute inset-0 grid touch-none"
          style={{ gridTemplateColumns: `repeat(${COLS}, 1fr)`, gridTemplateRows: `repeat(${ROWS}, 1fr)` }}
          aria-label="Scratch to reveal the wedding date"
          onPointerDown={(event) => {
            event.currentTarget.setPointerCapture(event.pointerId)
            reveal(event.clientX, event.clientY)
          }}
          onPointerMove={(event) => {
            if (event.buttons === 0 && event.pointerType === "mouse") return
            reveal(event.clientX, event.clientY)
          }}
        >
          {open.map((cleared, index) => (
            <span
              key={index}
              className={cleared ? "bg-transparent" : "bg-blush"}
              style={
                cleared
                  ? undefined
                  : {
                      backgroundImage:
                        "repeating-linear-gradient(180deg, transparent, transparent 12px, rgba(110,42,52,0.18) 12px, rgba(110,42,52,0.18) 13px)",
                    }
              }
            />
          ))}
          {open.filter(Boolean).length === 0 ? (
            <span className="pointer-events-none absolute inset-x-0 top-3 text-center font-display text-sm tracking-[0.16em] uppercase">
              Scratch to reveal
            </span>
          ) : null}
        </div>
      </div>
      <button type="button" onClick={onDone} className="mt-8 font-display text-base underline decoration-ink/30 underline-offset-4">
        Show me the date
      </button>
    </div>
  )
}
