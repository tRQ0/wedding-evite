import { cn } from "@/lib/utils"

const PETAL_COLORS = ["#e7b7c4", "#d5e3f0", "#f0e2b8", "#d7e4cc"] as const

const wreath = Array.from({ length: 18 }, (_, index) => {
  const outer = index % 2 === 0
  return {
    angle: (360 / 18) * index,
    distance: outer ? 64 : 50,
    rx: outer ? 8 : 5,
    ry: outer ? 17 : 10,
    fill: PETAL_COLORS[index % PETAL_COLORS.length],
  }
})

export function FloralDiamond({
  className,
  mark = "none",
}: {
  className?: string
  mark?: "om" | "none"
}) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden>
      <g transform="translate(100 100)">
        {wreath.map((petal) => (
          <ellipse
            key={petal.angle}
            cy={-petal.distance}
            rx={petal.rx}
            ry={petal.ry}
            fill={petal.fill}
            stroke="#6e2a34"
            strokeWidth="0.45"
            transform={`rotate(${petal.angle})`}
          />
        ))}
        <rect
          x="-27"
          y="-27"
          width="54"
          height="54"
          transform="rotate(45)"
          fill="#f7f2e8"
          stroke="#6e2a34"
          strokeWidth="1.25"
        />
        <rect
          x="-18"
          y="-18"
          width="36"
          height="36"
          transform="rotate(45)"
          fill="none"
          stroke="#6e2a34"
          strokeWidth="0.55"
        />
        {mark === "om" ? (
          <text
            y="1"
            textAnchor="middle"
            dominantBaseline="middle"
            fill="#6e2a34"
            fontSize="22"
            fontFamily="Tiro Devanagari Hindi, serif"
          >
            ॐ
          </text>
        ) : null}
      </g>
    </svg>
  )
}

export function Corner({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 52 52" className={cn("text-ink", className)} aria-hidden>
      <path d="M6 40 V10 H36" fill="none" stroke="currentColor" strokeWidth="1" />
      <path d="M10 40 V14 H36" fill="none" stroke="currentColor" strokeWidth="0.5" />
      <path
        d="M18 20c5 0 8 5 5 9 5-1 8-7 4-11-5 1-7 0-9 2z"
        fill="currentColor"
      />
    </svg>
  )
}

export function CornerSpray({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 140 90" className={className} aria-hidden>
      <g stroke="#6e2a34" strokeWidth="0.55">
        <ellipse cx="96" cy="28" rx="18" ry="11" fill="#e7b7c4" transform="rotate(-18 96 28)" />
        <ellipse cx="116" cy="22" rx="13" ry="8" fill="#f0e2b8" transform="rotate(16 116 22)" />
        <ellipse cx="78" cy="46" rx="12" ry="7" fill="#d5e3f0" transform="rotate(28 78 46)" />
        <ellipse cx="104" cy="48" rx="8" ry="5" fill="#d7e4cc" transform="rotate(-30 104 48)" />
        <circle cx="92" cy="40" r="4.5" fill="#f0e2b8" />
        <circle cx="108" cy="36" r="2" fill="#6e2a34" stroke="none" />
      </g>
    </svg>
  )
}

export function Musician({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 92 124" className={cn("text-ink", className)} aria-hidden>
      <g fill="currentColor">
        <path d="M28 36c1-14 10-22 18-16 7 4 8 12 4 18-8 1-16 0-22-2z" />
        <path d="M26 54h30l7 26H22z" />
        <path d="M22 80c-4 16 0 30 8 36 5-12 7-22 4-36z" />
        <path d="M52 80c8 14 18 24 26 32-10-2-18-14-20-32z" />
        <ellipse cx="20" cy="74" rx="13" ry="8" />
        <path d="M86 40l8 5-8 5z" />
      </g>
      <circle cx="46" cy="42" r="7.5" fill="#f7f2e8" stroke="#6e2a34" strokeWidth="1.2" />
      <path d="M52 46c16-3 30-5 38-2" fill="none" stroke="#6e2a34" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

function Walker({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <circle cx="14" cy="22" r="5.5" />
      <path d="M6 30h16l3 24H5z" />
      <path d="M6 54l-4 22h7l3-12 2 12h7l-3-22z" />
    </g>
  )
}

function Palki({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <circle cx="18" cy="28" r="5" />
      <path d="M10 36h16l2 30H10z" />
      <circle cx="168" cy="28" r="5" />
      <path d="M160 36h16l2 30h-18z" />
      <rect x="24" y="46" width="138" height="3.5" rx="1" />
      <path d="M48 22h90v30H48z" />
      <path d="M48 22c22-18 68-18 90 0" />
      <rect x="74" y="30" width="38" height="16" fill="#f7f2e8" />
    </g>
  )
}

export function Procession({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 720 88" className={cn("text-ink", className)} fill="currentColor" aria-hidden>
      <Walker x={0} />
      <Walker x={40} />
      <Walker x={80} />
      <Palki x={130} />
      <Walker x={360} />
      <Walker x={404} />
      <g transform="translate(448 0)">
        <rect x="16" y="14" width="2.4" height="64" />
        <path d="M18 14h26l-7 9 7 9H18z" />
        <circle cx="16" cy="24" r="5" />
        <path d="M8 36h16l2 26H8z" />
      </g>
      <Walker x={510} />
      <Walker x={554} />
      <Walker x={598} />
      <Walker x={642} />
    </svg>
  )
}

export function FloralRule({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 24" className={cn("h-6 w-44 text-ink", className)} aria-hidden>
      <path d="M0 12H70" fill="none" stroke="currentColor" strokeDasharray="2 2" strokeWidth="0.75" />
      <path d="M110 12H180" fill="none" stroke="currentColor" strokeDasharray="2 2" strokeWidth="0.75" />
      <ellipse cx="84" cy="9" rx="3.5" ry="5.5" fill="#d7e4cc" stroke="currentColor" strokeWidth="0.6" transform="rotate(-35 84 9)" />
      <ellipse cx="96" cy="9" rx="3.5" ry="5.5" fill="#d7e4cc" stroke="currentColor" strokeWidth="0.6" transform="rotate(35 96 9)" />
      <circle cx="90" cy="12" r="5" fill="#e7b7c4" stroke="currentColor" strokeWidth="0.75" />
      <circle cx="90" cy="12" r="2.2" fill="#f0e2b8" />
      <ellipse cx="80" cy="14" rx="2" ry="3.5" fill="#d5e3f0" stroke="currentColor" strokeWidth="0.6" transform="rotate(-65 80 14)" />
      <ellipse cx="100" cy="14" rx="2" ry="3.5" fill="#d5e3f0" stroke="currentColor" strokeWidth="0.6" transform="rotate(65 100 14)" />
    </svg>
  )
}

export function Baraat({ className }: { className?: string }) {
  return (
    <div className={cn("h-16 w-full max-w-full overflow-hidden text-ink", className)}>
      <p className="sr-only">A wedding procession</p>
      <div className="baraat-track flex w-[200%]" aria-hidden>
        <Procession className="h-16 w-1/2" />
        <Procession className="h-16 w-1/2" />
      </div>
    </div>
  )
}

export function Kalash({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 70 88" className={cn("text-ink", className)} aria-hidden>
      <g fill="#7d9a78">
        <ellipse cx="26" cy="24" rx="7" ry="14" transform="rotate(-38 26 24)" />
        <ellipse cx="44" cy="24" rx="7" ry="14" transform="rotate(38 44 24)" />
        <ellipse cx="35" cy="16" rx="6" ry="14" />
      </g>
      <circle cx="35" cy="34" r="6.5" fill="#6e2a34" />
      <path
        d="M20 50c1-14 7-20 15-20s14 6 15 20c5 3 7 9 5 16-7 4-15 5-20 5s-13-1-20-5c-2-7 0-13 5-16z"
        fill="currentColor"
      />
      <ellipse cx="35" cy="50" rx="12" ry="3.2" fill="#f0e2b8" />
      <ellipse cx="35" cy="64" rx="14" ry="3" fill="#f0e2b8" />
    </svg>
  )
}

export function Namaste({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 70 88" className={cn("text-ink", className)} aria-hidden fill="none" stroke="currentColor">
      <path d="M35 8c-2 10-2 22 0 34" strokeWidth="1.3" />
      <path d="M35 14c-9 6-14 18-12 40 4 10 8 16 12 18" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M35 14c9 6 14 18 12 40-4 10-8 16-12 18" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M27 28c-4 2-6 6-6 10M43 28c4 2 6 6 6 10" strokeWidth="1.1" />
      <path d="M24 62c6 4 16 4 22 0" strokeWidth="1.2" />
      <path d="M28 74c4 6 10 8 14 6" strokeWidth="1.2" />
    </svg>
  )
}
