"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import data from "@/lib/santander-map.json"

// Límites municipales reales (DANE, Marco Geoestadístico Nacional 2018), simplificados.
const FIX: Record<string, string> = { "El Carmen de Chucuri": "El Carmen de Chucurí" }
const label = (n: string) => FIX[n] ?? n

export default function SantanderMap() {
  const [hover, setHover] = useState<string | null>(null)
  const carmen = data.m.find((x) => x.k === "carmen")
  const vicente = data.m.find((x) => x.k === "vicente")
  return (
    <div className="land__map">
      <svg viewBox={`0 0 ${data.w} ${data.h}`} role="img" aria-label="Mapa de Santander por municipios, con El Carmen de Chucurí y San Vicente de Chucurí resaltados">
        <motion.g initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 1.2 }}>
          {data.m.map((m) => (
            <path key={m.n} d={m.d} className={`muni ${m.k ? "muni--" + m.k : ""}`} onPointerEnter={() => setHover(label(m.n))} onPointerLeave={() => setHover(null)} onClick={() => setHover(label(m.n))} />
          ))}
        </motion.g>
        <motion.path d={data.outline} fill="none" stroke="#D9A441" strokeWidth="2.4" strokeLinejoin="round" pointerEvents="none"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 2.6, ease: "easeInOut" }} />
        {data.m.filter((m) => m.r).map((m) => (
          <g key={m.n} pointerEvents="none"><circle cx={m.c[0]} cy={m.c[1]} r="3" fill="#5C3A21" /><text x={m.c[0] + 7} y={m.c[1] + 4} className="map-label map-label--ref">{m.n}</text></g>
        ))}
        {carmen && vicente && (
          <motion.g pointerEvents="none" initial={{ opacity: 0, y: -8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 1.8 }}>
            <circle className="map-pin-ring" cx={carmen.c[0]} cy={carmen.c[1]} r="7" fill="#D9A441" />
            <circle cx={carmen.c[0]} cy={carmen.c[1]} r="6.5" fill="#D9A441" stroke="#FBF6EE" strokeWidth="2" />
            <text x={carmen.c[0] - 12} y={carmen.c[1] + 22} textAnchor="end" className="map-label" style={{ fontWeight: 600 }}>El Carmen de Chucurí</text>
            <circle cx={vicente.c[0]} cy={vicente.c[1]} r="5" fill="#7CB342" stroke="#FBF6EE" strokeWidth="2" />
            <text x={vicente.c[0] + 12} y={vicente.c[1] - 8} className="map-label">San Vicente de Chucurí</text>
          </motion.g>
        )}
      </svg>
      <p className="map-caption">{hover ?? "Santander · 87 municipios. Toca uno para ver su nombre."}</p>
    </div>
  )
}
