const PETALS = [
  { left: "6%", delay: "0s", duration: "19s", size: 13, sway: "28px", color: "#e7b7c4" },
  { left: "16%", delay: "4s", duration: "23s", size: 9, sway: "-16px", color: "#d5e3f0" },
  { left: "28%", delay: "1.5s", duration: "21s", size: 11, sway: "18px", color: "#f0e2b8" },
  { left: "42%", delay: "7s", duration: "26s", size: 8, sway: "-22px", color: "#d7e4cc" },
  { left: "57%", delay: "2s", duration: "20s", size: 12, sway: "20px", color: "#e7b7c4" },
  { left: "70%", delay: "5.5s", duration: "24s", size: 9, sway: "-14px", color: "#d5e3f0" },
  { left: "82%", delay: "0.8s", duration: "22s", size: 14, sway: "26px", color: "#f0e2b8" },
  { left: "92%", delay: "6s", duration: "18s", size: 8, sway: "-18px", color: "#e7b7c4" },
] as const

const RESTING = [
  { top: "18%", left: "3%", rotate: "-24deg", color: "#e7b7c4", size: 16 },
  { top: "72%", left: "5%", rotate: "18deg", color: "#f0e2b8", size: 12 },
  { top: "28%", right: "4%", rotate: "16deg", color: "#d7e4cc", size: 14 },
  { top: "78%", right: "6%", rotate: "-12deg", color: "#d5e3f0", size: 11 },
] as const

export function Petals() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
      {RESTING.map((petal) => (
        <span
          key={`${petal.top}-${petal.size}`}
          className="petal absolute hidden sm:block"
          style={{
            top: petal.top,
            left: "left" in petal ? petal.left : undefined,
            right: "right" in petal ? petal.right : undefined,
            width: petal.size,
            height: petal.size * 1.45,
            background: petal.color,
            animation: "none",
            transform: `rotate(${petal.rotate})`,
          }}
        />
      ))}
      {PETALS.map((petal) => (
        <span
          key={`${petal.left}-${petal.delay}`}
          className="petal"
          style={{
            left: petal.left,
            animationDelay: petal.delay,
            animationDuration: petal.duration,
            width: petal.size,
            height: petal.size * 1.45,
            background: petal.color,
            ["--sway" as string]: petal.sway,
          }}
        />
      ))}
    </div>
  )
}
