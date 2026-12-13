"use client"

import Image from "next/image"
import { useRef } from "react"
import { motion, useScroll, useSpring } from "framer-motion"
import { ArrowDownRight, ArrowRight } from "lucide-react"
import { processStages } from "@/lib/content"

export default function Journey() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 65%", "end 75%"] })
  const scaleX = useSpring(scrollYProgress, { stiffness: 90, damping: 24 })
  return <section ref={ref} id="viaje" className="journey section-pad"><div className="wrap">
    <div className="journey__head"><div><span className="eyebrow eyebrow--green">De la mazorca a tu mano</span><h2>El viaje<br/>del <em>cacao.</em></h2></div><p>Una transformación que no se apresura. Cada paso suma el cuidado de las familias y el carácter de nuestras montañas.</p></div>
    <div className="journey__line"><motion.div className="journey__fill" style={{ scaleX }} /><span/><span/><span/><span/><span/></div>
    <div className="journey__steps">{processStages.map((stage,index)=><motion.article className="journey-card" key={stage.title} initial={{ opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.7, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}><div className="journey-card__number">{stage.icon}</div><div className="journey-card__image"><Image src={stage.image} alt={`${stage.title}: proceso del cacao en Santander`} fill sizes="(max-width: 700px) 80vw, 24vw"/><span className="journey-card__step">PASO {stage.icon}</span></div><h3>{stage.title}</h3><p>{stage.copy}</p><ArrowDownRight className="journey-card__arrow" size={22}/></motion.article>)}</div>
    <div className="journey__end"><span>El origen se siente en cada grano.</span><ArrowRight size={20}/></div>
  </div></section>
}
