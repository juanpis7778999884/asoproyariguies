"use client"

import { motion, useReducedMotion } from "framer-motion"

const seeds = [[170, 187], [252, 175], [150, 250], [239, 240], [312, 228], [174, 319], [269, 315], [227, 376]]
const beans = Array.from({ length: 14 }, (_, i) => ({
  x: `${(i * 37) % 100}%`, d: `${14 + ((i * 5) % 11)}s`, delay: `${-((i * 3) % 13)}s`, r: `${(i * 53) % 180}deg`,
}))

export function Beans() {
  return (
    <div className="hero__beans" aria-hidden="true">
      {beans.map((b, i) => (
        <span key={i} className="bean" style={{ "--x": b.x, "--d": b.d, "--delay": b.delay, "--r": b.r } as React.CSSProperties} />
      ))}
    </div>
  )
}

/** Mazorca que se dibuja, "se abre" y revela las semillas con pulpa. */
export function CacaoPod() {
  const reduce = useReducedMotion()
  const draw = (delay: number, duration = 2) =>
    reduce ? {} : { initial: { pathLength: 0, opacity: 0 }, animate: { pathLength: 1, opacity: 1 }, transition: { duration, delay, ease: "easeInOut" as const } }
  return (
    <svg className="hero-pod" viewBox="0 0 430 520" role="img" aria-label="Ilustración dorada de una mazorca de cacao abierta">
      <defs>
        <linearGradient id="pod" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#f1cf84" /><stop offset=".5" stopColor="#b87537" /><stop offset="1" stopColor="#4a2418" /></linearGradient>
        <radialGradient id="seed"><stop stopColor="#fff1c9" /><stop offset="1" stopColor="#dca247" /></radialGradient>
      </defs>
      <motion.path d="M213 59C150 57 96 116 77 209c-19 96 2 195 72 229 44 21 91-5 106-53 16 42 61 66 102 41 67-42 84-143 52-235C378 108 311 51 250 62c-18 3-31 14-37 32Z" fill="url(#pod)" stroke="url(#pod)" strokeWidth="3"
        initial={reduce ? false : { pathLength: 0, fillOpacity: 0.9 }} animate={{ pathLength: 1, fillOpacity: 0.18 }} transition={{ pathLength: { duration: 2, ease: "easeInOut" }, fillOpacity: { duration: 1.4, delay: 2.1 } }} />
      <motion.path d="M215 91c-17 84-20 201-2 294m-57-265c21 69 29 163 20 236m111-235c-20 67-28 154-18 230m-164-173c30 27 57 45 85 55m-98 22c29 25 57 39 91 48m-78 30c28 19 55 32 83 37m179-193c-30 24-56 40-84 49m96 25c-31 23-59 36-93 43m81 35c-27 16-52 27-82 32" fill="none" stroke="url(#pod)" strokeWidth="2.5" strokeLinecap="round" {...draw(0.8, 2.2)} />
      {seeds.map(([cx, cy], i) => (
        <motion.ellipse key={i} cx={cx} cy={cy} rx="14" ry="23" transform={`rotate(${i % 2 ? 28 : -24} ${cx} ${cy})`} fill="url(#seed)" style={{ transformBox: "fill-box", transformOrigin: "center" }}
          initial={reduce ? false : { scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 0.92 }} transition={{ delay: 2.3 + i * 0.12, type: "spring", stiffness: 140, damping: 12 }} />
      ))}
      <motion.path d="M207 75c-17-35-39-51-72-56 14 24 34 39 72 56Z" fill="none" stroke="#d9a441" strokeWidth="2" {...draw(1.6, 1)} />
      <motion.path d="M212 68c12-31 35-48 68-51-11 23-33 40-68 51Z" fill="none" stroke="#d9a441" strokeWidth="2" {...draw(1.8, 1)} />
    </svg>
  )
}
