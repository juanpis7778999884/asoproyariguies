import Image from "next/image"
import { ArrowDownRight, ArrowRight } from "lucide-react"
import { processStages } from "@/lib/content"

export default function Journey() {
  return <section id="viaje" className="journey section-pad"><div className="wrap">
    <div className="journey__head"><div><span className="eyebrow eyebrow--green">De la mazorca a tu mano</span><h2>El viaje<br/>del <em>cacao.</em></h2></div><p>Una transformación que no se apresura. Cada paso suma el cuidado de las familias y el carácter de nuestras montañas.</p></div>
    <div className="journey__line"><span/><span/><span/><span/><span/></div>
    <div className="journey__steps">{processStages.map((stage,index)=><article className="journey-card" key={stage.title}><div className="journey-card__number">{stage.icon}</div><div className="journey-card__image"><Image src={stage.image} alt={`${stage.title}: proceso del cacao en Santander`} fill sizes="(max-width: 700px) 80vw, 24vw"/><span className="journey-card__step">PASO {stage.icon}</span></div><h3>{stage.title}</h3><p>{stage.copy}</p><ArrowDownRight className="journey-card__arrow" size={22}/></article>)}</div>
    <div className="journey__end"><span>El origen se siente en cada grano.</span><ArrowRight size={20}/></div>
  </div></section>
}
