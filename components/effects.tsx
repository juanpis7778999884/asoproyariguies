"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import type { ReactNode } from "react"
import { AnimatePresence, MotionValue, animate, motion, useInView, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion"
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

/** Cielo que amanece: tinte de color y un sol que acompaña el scroll (amanecer → día → atardecer → noche). */
export function SkyTint() {
  const { scrollYProgress } = useScroll()
  const bg = useTransform(scrollYProgress, [0, 0.25, 0.55, 0.8, 1], ["rgba(247,201,139,.20)", "rgba(124,179,66,.05)", "rgba(217,164,65,.07)", "rgba(200,100,40,.12)", "rgba(26,14,8,.16)"])
  const top = useTransform(scrollYProgress, [0, 1], ["14%", "78%"])
  return <><motion.div className="sky-tint" style={{ background: bg }} aria-hidden="true" /><motion.div className="sky-sun" style={{ top }} aria-hidden="true" /></>
}

function Word({ w, i, n, p }: { w: string; i: number; n: number; p: MotionValue<number> }) {
  const opacity = useTransform(p, [i / n, (i + 1) / n], [0.18, 1])
  return <motion.span style={{ opacity }}>{w} </motion.span>
}

/** Frase que se va "rellenando" palabra por palabra con el scroll. */
export function FillQuote({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] })
  const words = text.split(" ")
  return <p ref={ref} className="fill-quote">{words.map((w, i) => <Word key={i} w={w} i={i} n={words.length} p={scrollYProgress} />)}</p>
}

/** Nombre gigante de contorno que se llena de dorado al llegar. */
export function GiantName({ text }: { text: string }) {
  return (
    <div className="giant" aria-hidden="true">
      <span className="giant__line">{text}</span>
      <motion.span className="giant__fill" initial={{ clipPath: "inset(0 100% 0 0)" }} whileInView={{ clipPath: "inset(0 0% 0 0)" }} viewport={{ once: true, amount: 0.6 }} transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}>{text}</motion.span>
    </div>
  )
}

/** Banda de texto de contorno que se desplaza sola. */
export function Marquee() {
  const t = "CACAO · CHUCURÍ · SANTANDER · FAMILIAS · ORIGEN · "
  return <div className="marquee" aria-hidden="true"><div className="marquee__track"><span>{t.repeat(5)}</span><span>{t.repeat(5)}</span></div></div>
}

/** Tarjeta que se inclina en 3D siguiendo el mouse. */
export function Tilt({ children, className }: { children: ReactNode; className?: string }) {
  const rx = useSpring(0, { stiffness: 150, damping: 16 })
  const ry = useSpring(0, { stiffness: 150, damping: 16 })
  return (
    <motion.article className={className} style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      onPointerMove={(e) => { if (e.pointerType !== "mouse") return; const r = e.currentTarget.getBoundingClientRect(); ry.set(((e.clientX - r.left) / r.width - 0.5) * 10); rx.set(-((e.clientY - r.top) / r.height - 0.5) * 10) }}
      onPointerLeave={() => { rx.set(0); ry.set(0) }}>{children}</motion.article>
  )
}

/** Anillo dorado que sigue al cursor y crece sobre elementos clicables (solo mouse). */
export function CursorRing() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return
    let x = 0, y = 0, tx = 0, ty = 0, raf = 0
    const move = (e: PointerEvent) => {
      tx = e.clientX; ty = e.clientY
      const el = ref.current
      if (el) { el.style.opacity = "1"; el.classList.toggle("is-hover", !!(e.target as Element).closest("a,button,.product-card,.gallery-item")) }
    }
    const loop = () => { x += (tx - x) * 0.18; y += (ty - y) * 0.18; if (ref.current) ref.current.style.transform = `translate3d(${x}px,${y}px,0)`; raf = requestAnimationFrame(loop) }
    window.addEventListener("pointermove", move, { passive: true })
    raf = requestAnimationFrame(loop)
    return () => { window.removeEventListener("pointermove", move); cancelAnimationFrame(raf) }
  }, [])
  return <div ref={ref} className="cursor-ring" aria-hidden="true" />
}
