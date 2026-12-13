import Image from "next/image"
import { ArrowDown, ArrowUpRight, Leaf, MapPin, Sprout } from "lucide-react"
import { whatsappLink } from "@/lib/content"

function CacaoPod() {
  return <svg className="hero-pod" viewBox="0 0 430 520" role="img" aria-label="Ilustración dorada de una mazorca de cacao abierta">
    <defs><linearGradient id="pod" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#f1cf84"/><stop offset=".5" stopColor="#b87537"/><stop offset="1" stopColor="#4a2418"/></linearGradient><radialGradient id="seed"><stop stopColor="#fff1c9"/><stop offset="1" stopColor="#dca247"/></radialGradient></defs>
    <path d="M213 59C150 57 96 116 77 209c-19 96 2 195 72 229 44 21 91-5 106-53 16 42 61 66 102 41 67-42 84-143 52-235C378 108 311 51 250 62c-18 3-31 14-37 32Z" fill="url(#pod)" fillOpacity=".18" stroke="url(#pod)" strokeWidth="3"/>
    <path d="M215 91c-17 84-20 201-2 294m-57-265c21 69 29 163 20 236m111-235c-20 67-28 154-18 230m-164-173c30 27 57 45 85 55m-98 22c29 25 57 39 91 48m-78 30c28 19 55 32 83 37m179-193c-30 24-56 40-84 49m96 25c-31 23-59 36-93 43m81 35c-27 16-52 27-82 32" fill="none" stroke="url(#pod)" strokeWidth="2.5" strokeLinecap="round"/>
    {[[170,187],[252,175],[150,250],[239,240],[312,228],[174,319],[269,315],[227,376]].map(([cx,cy],i)=><ellipse key={i} cx={cx} cy={cy} rx="14" ry="23" transform={`rotate(${i%2?28:-24} ${cx} ${cy})`} fill="url(#seed)" fillOpacity=".9"/>)}
    <path d="M207 75c-17-35-39-51-72-56 14 24 34 39 72 56Z" fill="none" stroke="#d9a441" strokeWidth="2"/><path d="M212 68c12-31 35-48 68-51-11 23-33 40-68 51Z" fill="none" stroke="#d9a441" strokeWidth="2"/>
  </svg>
}

export default function Hero() {
  return <section id="inicio" className="hero">
    <Image className="hero__landscape" src="/cacao-montana.png" alt="Montañas verdes de Santander al amanecer" fill priority sizes="100vw" />
    <div className="hero__shade" />
    <div className="hero__content wrap">
      <div className="hero__copy">
        <span className="eyebrow"><MapPin size={13} /> El Carmen de Chucurí · Santander · Colombia</span>
        <h1>Del corazón de Santander,<br />el <em>cacao</em> que <em>enamora.</em></h1>
        <p className="hero__intro">Miles de familias cultivan, fermentan y secan con sus manos un cacao nacido en una de las tierras cacaoteras más importantes de Colombia.</p>
        <div className="hero__actions"><a className="button button--gold" href={whatsappLink("Hola, quiero comprar cacao de El Carmen de Chucurí.")} target="_blank" rel="noreferrer">Quiero comprar cacao <ArrowUpRight size={17} /></a><a className="button button--outline" href="#tierra">Conoce nuestra historia <ArrowDown size={15} /></a></div>
        <div className="hero__trust"><span><Leaf /> Origen Chucurí</span><span><Sprout /> Cultivado por familias</span><span><span className="trust-dot" /> Trazabilidad</span></div>
      </div>
      <div className="hero__art"><div className="hero__art-glow"/><CacaoPod/><span className="hero__art-caption">La cosecha guarda<br/>el pulso de la tierra.</span></div>
    </div>
    <a className="hero__scroll" href="#tierra" aria-label="Desplazarse a Nuestra tierra"><span/><small>Desliza para descubrir</small></a>
    <div className="hero__index"><span>01</span><i/> 08</div>
  </section>
}
