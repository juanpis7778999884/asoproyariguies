import Image from "next/image"
import { ArrowUp, ArrowUpRight, MapPin } from "lucide-react"
import { ASSOCIATION_EMAIL, LOGO_SRC, navLinks, whatsappLink } from "@/lib/content"

export default function Footer() {
  return <footer className="footer"><div className="wrap"><div className="footer__top"><div className="footer__brand"><a href="#inicio" aria-label="Volver al inicio"><Image src={LOGO_SRC} alt="Logo de ASOPROVARIGUIES" width={64} height={64} unoptimized/></a><p>Cultivamos cacao con la fuerza de nuestra tierra y el trabajo de nuestras familias.</p></div><div className="footer__links"><span>RECORRE EL ORIGEN</span>{navLinks.slice(0,5).map((link)=><a key={link.href} href={link.href}>{link.label}</a>)}</div><div className="footer__contact"><span>ENCUÉNTRANOS</span><p><MapPin size={15}/> El Carmen de Chucurí,<br/>Santander, Colombia</p><a href={`mailto:${ASSOCIATION_EMAIL}`}>{ASSOCIATION_EMAIL}</a><a href={whatsappLink("Hola, quisiera comunicarme con ASOPROVARIGUIES.")} target="_blank" rel="noreferrer">WhatsApp <ArrowUpRight size={14}/></a><div className="footer__social"><a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram"><span>IG</span></a><a href={whatsappLink("Hola, quisiera conocer más sobre su cacao.")} target="_blank" rel="noreferrer" aria-label="WhatsApp"><span>W</span></a></div></div></div><div className="footer__bottom"><span>Hecho con orgullo en El Carmen de Chucurí, Santander.</span><span>© {new Date().getFullYear()} ASOPROVARIGUIES</span><a className="footer__up" href="#inicio" aria-label="Volver arriba"><ArrowUp size={17}/></a></div></div></footer>
}

export function FloatingWhatsApp() {
  return <a className="floating-wa" href={whatsappLink("Hola, quisiera conocer el cacao de ASOPROVARIGUIES.")} target="_blank" rel="noreferrer" aria-label="Escríbenos por WhatsApp"><span>W</span><small>¿Hablamos?</small></a>
}
