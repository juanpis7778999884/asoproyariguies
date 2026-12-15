import Image from "next/image"
import { ArrowUpRight, MoveUpRight } from "lucide-react"
import { placeholders, whatsappLink } from "@/lib/content"
import SantanderMap from "./santander-map"
import { Counter, FillQuote, Mountains } from "./effects"

export function LandSection() {
  return <section className="land section-pad" id="tierra"><div className="wrap land__grid">
    <div className="land__copy"><span className="eyebrow eyebrow--green">Nuestra tierra · Santander</span><h2>Una tierra que<br/>huele a <em>cacao.</em></h2><p>En El Carmen de Chucurí, el cacao no solo crece: cuenta quiénes somos. Entre montañas, clima generoso y manos que conocen cada cosecha, nace un grano con el carácter de nuestra tierra.</p><p>Somos el segundo municipio productor de cacao de Santander. Junto a San Vicente de Chucurí, hacemos parte de los territorios cacaoteros más importantes de Colombia.</p><a className="text-link" href="#familias">Conoce a quienes lo cultivan <MoveUpRight size={17}/></a>
      <div className="land__quote"><span>“</span><p>Segundo mayor productor<br/>de cacao de Santander</p><small>EL CARMEN DE CHUCURÍ</small></div>
    </div>
    <div className="land__visual"><SantanderMap/><div className="land__seal"><span>CHUCURÍ</span><i>•</i><span>SANTANDER</span></div><div className="land__coords">El origen<br/>Chucurí</div></div>
  </div><Mountains/></section>
}

export function FamiliesSection() {
  return <section id="familias" className="families section-pad"><div className="wrap">
    <div className="families__head"><div><span className="eyebrow">Las familias · El origen de todo</span><h2>Miles de familias,<br/>una sola <em>tierra.</em></h2></div><p>Generación tras generación, cosecha tras cosecha. En esta región, miles de familias hacen del cacao su sustento y de su saber, un legado compartido.</p></div>
    <FillQuote text="Cada mazorca que sale de Chucurí pasó por las manos de una familia que la cuidó desde la semilla."/><div className="family-gallery"><figure className="family-gallery__main"><Image src="/fotos/campesino-sombrero.webp" alt="Un campesino con sombrero sostiene con su mano una mazorca de cacao amarilla que cuelga del árbol" fill sizes="(max-width: 700px) 80vw, 44vw"/><figcaption>Una vida entre cacaotales <span>01 — TRADICIÓN</span></figcaption></figure><figure className="family-gallery__side"><Image src="/fotos/bebe-cacaotal.webp" alt="Un bebé asoma entre las hojas húmedas de una planta de cacao" style={{ objectPosition: "50% 80%" }} fill sizes="(max-width: 700px) 75vw, 30vw"/><figcaption>Creciendo entre cacaotales <span>02 — FUTURO</span></figcaption></figure><div className="family-gallery__quote">“Detrás de cada grano,<br/>hay una familia.”<i>— ASOPROYARIGUIES</i></div></div>
    <div className="family-stats">{placeholders.map((item)=><div className="family-stat" key={item.label}><Counter value={item.value}/><span>{item.label}</span></div>)}</div>
    <div className="families__foot"><span>Una cosecha compartida, un futuro por cultivar.</span><a className="button button--outline" href={whatsappLink("Hola, quisiera conocer más sobre las familias productoras de cacao.")} target="_blank" rel="noreferrer">Conversemos <ArrowUpRight size={16}/></a></div>
  </div></section>
}
