/** Ilustraciones de línea dorada para cada etapa del viaje del cacao. */
export function ArtCosecha() {
  return <svg viewBox="0 0 300 260" aria-hidden="true"><path d="M10 30C90 18 190 22 290 42"/><path d="M150 34v26"/><path d="M150 60c-30 8-42 62-28 102 10 24 36 28 54 4 18-26 8-90-26-106Z"/><path d="M150 66c-8 40-8 80 2 104M130 80c6 30 8 60 4 86M172 82c-4 28-6 56-2 84"/><path d="M84 26c-18 10-30 26-34 46 20-4 34-18 34-46Z"/><path d="M222 150c28-30 52-40 74-38-6 22-30 44-70 52z"/><path d="M222 150l-26 40"/></svg>
}
export function ArtFermentacion() {
  return <svg viewBox="0 0 300 260" aria-hidden="true"><path d="M56 130h188l-16 100H72z"/><path d="M84 162h132M80 196h140"/>{[104, 150, 196].map((x, i) => <path key={x} className="steam" style={{ animationDelay: `${i * 0.6}s` }} d={`M${x} 112c-12-16 12-26 0-44s12-26 0-42`}/>)}</svg>
}
export function ArtSecado() {
  return <svg viewBox="0 0 300 260" aria-hidden="true"><circle cx="150" cy="72" r="30"/><g className="spin"><path d="M150 22v-14M150 122v14M100 72h-14M200 72h14M115 37l-10-10M185 37l10-10M115 107l-10 10M185 107l10 10"/></g><path d="M44 196h212l-16 32H60z"/>{[78, 110, 142, 174, 206].map((x) => <ellipse key={x} cx={x} cy="186" rx="10" ry="7"/>)}</svg>
}
export function ArtSeleccion() {
  return <svg viewBox="0 0 300 260" aria-hidden="true"><circle cx="140" cy="116" r="72"/><circle cx="140" cy="116" r="54"/><path d="M194 172l54 56"/>{[[112, 100], [150, 92], [168, 128], [124, 140]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx="11" ry="16" transform={`rotate(${i * 35 - 20} ${x} ${y})`} fill={i === 1 ? "#D9A441" : "none"}/>)}<path d="M236 56l14 14 28-32"/></svg>
}
export function ArtEmpaque() {
  return <svg viewBox="0 0 300 260" aria-hidden="true"><path d="M92 92c-14 32-30 64-22 118 44 16 116 16 160 0 8-54-8-86-22-118z"/><path d="M120 66c12 12 48 12 60 0l12 26H108z"/>{[126, 150, 174].map((x, i) => <ellipse key={x} className="drop" style={{ animationDelay: `${i * 0.5}s` }} cx={x} cy="30" rx="7" ry="10"/>)}<text x="150" y="168" textAnchor="middle" stroke="none" fill="#b07a23" style={{ fontFamily: "var(--font-display), serif", fontSize: 18, fontStyle: "italic" }}>Chucurí</text></svg>
}
export const ARTS = [ArtCosecha, ArtFermentacion, ArtSecado, ArtSeleccion, ArtEmpaque]
