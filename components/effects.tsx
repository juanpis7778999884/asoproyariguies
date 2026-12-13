"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import { AnimatePresence, animate, motion, useInView, useReducedMotion } from "framer-motion"
import { LOGO_SRC } from "@/lib/content"

/** Pantalla de entrada: logo + hoja que se dibuja. Se omite con movimiento reducido. */
export function Splash() {
  const reduce = useReducedMotion()
  const [show, setShow] = useState(true)
  useEffect(() => {
    const t = setTimeout(() => setShow(false), reduce ? 0 : 1900)
    return () => clearTimeout(t)
  }, [reduce])
  return (
    <AnimatePresence>
      {show && (
        <motion.div className="splash" exit={{ opacity: 0 }} transition={{ duration: 0.7 }} aria-hidden="true">
          <Image src={LOGO_SRC} alt="" width={96} height={96} unoptimized priority />
          <svg viewBox="0 0 120 60" fill="none" stroke="#D9A441" strokeWidth="2" strokeLinecap="round">
            <motion.path d="M10 40C30 8 70 6 108 20C90 54 40 62 10 40Z" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.3, ease: "easeInOut" }} />
            <motion.path d="M10 40C40 34 70 28 108 20" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.1, delay: 0.5 }} />
          </svg>
          <p>Cacao de El Carmen de Chucurí</p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/** Brillo dorado que sigue el cursor (solo escritorio con mouse). */
export function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return
    const move = (e: PointerEvent) => {
      const el = ref.current
      if (!el) return
      el.style.opacity = "1"
      el.style.transform = `translate3d(${e.clientX}px,${e.clientY}px,0)`
    }
    window.addEventListener("pointermove", move, { passive: true })
    return () => window.removeEventListener("pointermove", move)
  }, [])
  return <div ref={ref} className="cursor-glow" aria-hidden="true" />
}

/** Contador animado. Si value es null muestra "—" hasta que pongas el dato real. */
export function Counter({ value }: { value: number | null }) {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true })
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!inView || value === null) return
    const controls = animate(0, value, { duration: 1.8, ease: "easeOut", onUpdate: (v) => setN(Math.round(v)) })
    return () => controls.stop()
  }, [inView, value])
  return <strong ref={ref}>{value === null ? "—" : n.toLocaleString("es-CO")}</strong>
}

/** Divisor orgánico en forma de ola/hoja entre secciones. */
export function Divider({ from, to }: { from: string; to: string }) {
  return (
    <div className="divider" style={{ background: to }} aria-hidden="true">
      <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
        <path d="M0 0H1440V28C1330 70 1230 80 1090 42C970 8 880 6 760 44C640 82 540 76 420 38C300 2 130 8 0 62Z" fill={from} />
      </svg>
    </div>
  )
}
