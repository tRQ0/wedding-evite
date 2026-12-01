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

export function Petals() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 hidden overflow-hidden sm:block" aria-hidden>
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
