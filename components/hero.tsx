import Image from "next/image"
import { ArrowDown, ArrowUpRight, Leaf, MapPin, Sprout } from "lucide-react"
import { whatsappLink } from "@/lib/content"
import { Beans, CacaoPod } from "./hero-art"

export default function Hero() {
  return <section id="inicio" className="hero">
    <Image className="hero__landscape" src="/cacao-montana.png" alt="Montañas verdes de Santander al amanecer" fill priority sizes="100vw" />
    <div className="hero__shade" />
    <div className="hero__content wrap">
      <div className="hero__copy">
        <span className="eyebrow"><MapPin size={13} /> El Carmen de Chucurí · Santander · Colombia</span>
        <h1>Del corazón de Santander,<br />el <em>cacao</em> que <em>enamora.</em></h1>
        <p className="hero__intro">Miles de familias cultivan, fermentan y secan con sus manos un cacao nacido en una de las tierras cacaoteras más importantes de Colombia.</p>
        <div className="hero__actions"><a className="button button--gold" href={whatsappLink("Hola, ASOPROYARIGUIES. Quisiera saber más sobre el cacao de El Carmen de Chucurí.")} target="_blank" rel="noreferrer">Escríbenos <ArrowUpRight size={17} /></a><a className="button button--outline" href="#tierra">Conoce nuestra historia <ArrowDown size={15} /></a></div>
        <div className="hero__trust"><span><Leaf /> Origen Chucurí</span><span><Sprout /> Cultivado por familias</span><span><span className="trust-dot" /> Trazabilidad</span></div>
      </div>
      <div className="hero__art"><div className="hero__art-glow"/><Beans/><CacaoPod/><span className="hero__art-caption">La cosecha guarda<br/>el pulso de la tierra.</span></div>
    </div>
    <a className="hero__scroll" href="#tierra" aria-label="Desplazarse a Nuestra tierra"><span/><small>Desliza para descubrir</small></a>
    <div className="hero__index"><span>01</span><i/> 08</div>
  </section>
}
