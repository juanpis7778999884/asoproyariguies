import Image from "next/image"
import { ArrowUpRight, Check, HeartHandshake, Leaf, Scale, Sparkles } from "lucide-react"
import { products, whatsappLink } from "@/lib/content"
import { Tilt } from "./effects"

export default function Products() {
  return <section id="cacao" className="products section-pad"><div className="wrap"><div className="section-heading"><span className="eyebrow eyebrow--green">Nuestro cacao · De origen</span><h2>Calidad que se siente<br/>desde el primer <em>grano.</em></h2><p>Un cacao nacido en territorio santandereano, acompañado en cada etapa y cultivado con orgullo por las familias de Chucurí.</p></div>
    <div className="product-grid">{products.map((product,index)=><Tilt className="product-card" key={product.name}><div className="product-card__image"><Image src={product.image} alt={`${product.name}, cacao de origen de El Carmen de Chucurí`} fill sizes="(max-width: 700px) 85vw, 30vw"/><span className="product-card__index">0{index+1} / 03</span></div><div className="product-card__body"><h3>{product.name}</h3><p>{product.detail}</p><div className="product-card__tags">{product.tags.map((tag)=><span key={tag}><Check size={12}/>{tag}</span>)}</div><a className="product-card__link" href={whatsappLink(`Hola, quisiera recibir una cotización de ${product.name} de ASOPROYARIGUIES.`)} target="_blank" rel="noreferrer">Cotizar este producto <ArrowUpRight size={16}/></a></div></Tilt>)}</div>
    <div className="values-row"><span><i><Leaf/></i>Trazabilidad</span><span><i><Scale/></i>Precio justo</span><span><i><Sparkles/></i>Calidad constante</span><span><i><HeartHandshake/></i>Apoyo a las familias</span></div>
  </div></section>
}
