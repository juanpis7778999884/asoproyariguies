"use client"

import Image from "next/image"
import { useRef, useState } from "react"
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "framer-motion"
import { processStages } from "@/lib/content"
import { ARTS } from "./journey-art"

export default function Journey() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] })
  const [idx, setIdx] = useState(0)
  useMotionValueEvent(scrollYProgress, "change", (v) => setIdx(Math.min(processStages.length - 1, Math.floor(v * processStages.length))))
  const bg = useTransform(scrollYProgress, [0, 0.2, 0.4, 0.6, 0.8, 1], ["#f2e7d5", "#E8EFD3", "#F3E1B5", "#F7D88F", "#E3C196", "#f2e7d5"])
  const fill = useSpring(scrollYProgress, { stiffness: 90, damping: 24 })
  const bean = useTransform(fill, [0, 1], ["0%", "100%"])
  const stage = processStages[idx]
  const Art = ARTS[idx]
  return <motion.section ref={ref} id="viaje" className="journey journey--pinned" style={{ background: bg }}>
    <div className="journey__stick wrap">
      <div className="journey__head"><div><span className="eyebrow eyebrow--green">De la mazorca a tu mano</span><h2>El viaje del <em>cacao.</em></h2></div><p>Desliza y acompaña al grano, paso a paso, desde el árbol hasta tu mesa.</p></div>
      <AnimatePresence mode="wait">
        <motion.div key={idx} className="journey__stage" initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
          <div className="journey__text"><div className="journey__num">{stage.icon}</div><h3>{stage.title}</h3><p>{stage.copy}</p></div>
          <div className="journey__art">{stage.images?.length ? <div className="journey__photos">{stage.images.map((src, i) => <div className="journey__photo journey__photo--pair" key={src}><Image src={src} alt={i === 0 ? "Medición del porcentaje de humedad del cacao con un medidor digital Kett PM-450" : "Granos de cacao seleccionados y almacenados en un saco de fique"} fill sizes="(max-width: 760px) 44vw, 21vw" /></div>)}</div> : stage.image ? <div className="journey__photo"><Image src={stage.image} alt={stage.alt} fill sizes="(max-width: 760px) 90vw, 44vw" priority={idx === 0} /></div> : <Art />}</div>
        </motion.div>
      </AnimatePresence>
      <div><div className="journey__vine"><motion.i className="journey__vinefill" style={{ scaleX: fill }} /><motion.b className="journey__bean" style={{ left: bean }} /></div>
        <div className="journey__vine-labels">{processStages.map((s, i) => <span key={s.title} style={{ opacity: i === idx ? 1 : 0.4, fontWeight: i === idx ? 700 : 400 }}>{s.title}</span>)}</div></div>
    </div>
  </motion.section>
}
