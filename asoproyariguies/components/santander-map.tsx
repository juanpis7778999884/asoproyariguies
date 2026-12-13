"use client"

import { motion } from "framer-motion"

// Mapa ilustrativo (silueta aproximada de Santander, posiciones relativas por coordenadas).
const pins = [
  { name: "San Vicente de Chucurí", x: 156, y: 174, anchor: "start", dx: 14, dy: -8, main: false },
  { name: "El Carmen de Chucurí", x: 141, y: 201, anchor: "end", dx: -14, dy: 20, main: true },
]

export default function SantanderMap() {
  return (
    <div className="land__map">
      <svg viewBox="0 0 300 343" role="img" aria-label="Mapa ilustrativo de Santander con El Carmen de Chucurí y San Vicente de Chucurí marcados">
        <motion.path
          d="M120 12L158 6L190 28L214 24L236 52L226 88L248 118L240 160L262 200L250 246L224 276L196 300L168 330L132 322L104 296L96 262L70 238L78 200L60 172L84 142L74 104L98 70L108 40Z"
          fill="rgba(92,58,33,.12)" stroke="#D9A441" strokeWidth="2.5" strokeLinejoin="round"
          initial={{ pathLength: 0, fillOpacity: 0 }} whileInView={{ pathLength: 1, fillOpacity: 1 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 2.2, ease: "easeInOut" }}
        />
        <circle cx="197" cy="140" r="3" fill="#8A5A36" /><text x="205" y="144" className="map-label" style={{ fontSize: 11, opacity: 0.7 }}>Bucaramanga</text>
        {pins.map((p, i) => (
          <motion.g key={p.name} initial={{ opacity: 0, y: -10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 1.6 + i * 0.3 }}>
            {p.main && <circle className="map-pin-ring" cx={p.x} cy={p.y} r="6" fill="#D9A441" />}
            <circle cx={p.x} cy={p.y} r={p.main ? 6.5 : 4.5} fill={p.main ? "#D9A441" : "#7CB342"} stroke="#FBF6EE" strokeWidth="2" />
            <text x={p.x + p.dx} y={p.y + p.dy} textAnchor={p.anchor as "start" | "end"} className="map-label" style={{ fontWeight: p.main ? 600 : 400 }}>{p.name}</text>
          </motion.g>
        ))}
      </svg>
    </div>
  )
}
