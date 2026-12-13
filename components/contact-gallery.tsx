"use client"

import Image from "next/image"
import { FormEvent, useEffect, useRef, useState } from "react"
import { SackSent } from "./effects"
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, X } from "lucide-react"
import { ASSOCIATION_EMAIL, whatsappLink } from "@/lib/content"

const galleryItems = [
  { src: "/fotos/paisaje-neblina.webp", alt: "Cacaotales entre colinas verdes y neblina, con un río y casas campesinas al fondo", label: "Entre neblina y cacaotales", shape: "gallery-item--wide" },
  { src: "/fotos/paisaje-rio.webp", alt: "Cultivo de cacao al amanecer con una finca y un río entre la vegetación", label: "Una finca junto al río", shape: "" },
  { src: "/fotos/paisaje-atardecer.webp", alt: "Atardecer sobre las lomas de cacao, con un camino de tierra y casas de campo", label: "Atardecer en la finca", shape: "" },
]

export function ContactSection() {
  const [error, setError] = useState("")
  const [sent, setSent] = useState(false)
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get("name") ?? "").trim()
    const phone = String(data.get("phone") ?? "").trim()
    if (!name || !phone) { setError("Cuéntanos tu nombre y un número de contacto para continuar."); return }
    const message = [`Hola, soy ${name}.`, data.get("company") ? `Empresa: ${data.get("company")}` : "", `Teléfono: ${phone}`, `Volumen de interés: ${data.get("volume")}`, data.get("message") ? `Mensaje: ${data.get("message")}` : ""].filter(Boolean).join("\n")
    setError("")
    window.open(whatsappLink(message), "_blank", "noopener,noreferrer")
    setSent(true); setTimeout(() => setSent(false), 3200)
  }
  return <section id="comprar" className="contact section-pad"><div className="wrap contact__grid"><div className="contact__copy"><span className="eyebrow">Compra con nosotros · Directo al origen</span><h2>Compra directo<br/>a quienes lo <em>cultivan.</em></h2><p>Conectamos a compradores con las familias cacaoteras de El Carmen de Chucurí. Hablemos de lo que necesitas.</p><ul className="contact__benefits"><li><Check/>Trato cercano y directo con productores</li><li><Check/>Origen y trazabilidad desde la finca</li><li><Check/>Cacao cultivado con cuidado y conocimiento</li></ul><div className="contact__process"><span>01 <i>Cuéntanos qué necesitas</i></span><span>02 <i>Te enviamos cotización y muestra</i></span><span>03 <i>Coordinamos la entrega</i></span></div><a className="text-link text-link--light" href={`mailto:${ASSOCIATION_EMAIL}`}>O escríbenos por correo <ArrowUpRight size={16}/></a></div>
    <form className="contact-form" onSubmit={submit} noValidate><div className="contact-form__top"><div><span>CONVERSEMOS</span><h3>Cuéntanos tu idea.</h3></div><span className="contact-form__mark">01 <i>/ 01</i></span></div><label>Nombre<input name="name" autoComplete="name" placeholder="Tu nombre" required/></label><label>Empresa <small>OPCIONAL</small><input name="company" autoComplete="organization" placeholder="Nombre de tu empresa"/></label><div className="contact-form__pair"><label>Teléfono / WhatsApp<input name="phone" type="tel" autoComplete="tel" placeholder="+57 300 000 0000" required/></label><label>Volumen de interés<select name="volume" defaultValue=""><option value="" disabled>Selecciona</option><option>Menos de 100 kg</option><option>100 a 500 kg</option><option>500 kg a 1 tonelada</option><option>Más de 1 tonelada</option></select></label></div><label>Mensaje <small>OPCIONAL</small><textarea name="message" rows={3} placeholder="Cuéntanos qué tienes en mente"/></label>{error && <p className="form-error" role="alert">{error}</p>}<button className="button button--gold contact-form__submit" type="submit">Enviar por WhatsApp <ArrowUpRight size={17}/></button><p className="contact-form__note">Se abrirá WhatsApp para que puedas revisar tu mensaje antes de enviarlo.</p><a className="contact-form__email" href={`mailto:${ASSOCIATION_EMAIL}?subject=${encodeURIComponent("Consulta sobre cacao de origen")}`}>Prefiero escribir por correo</a><SackSent show={sent}/></form>
  </div></section>
}

export function GallerySection() {
  const [active, setActive] = useState<number | null>(null)
  const touchX = useRef<number | null>(null)
  const close = () => setActive(null)
  const move = (delta: number) => setActive((index) => index === null ? null : (index + delta + galleryItems.length) % galleryItems.length)
  useEffect(() => {
    if (active === null) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close()
      if (event.key === "ArrowRight") move(1)
      if (event.key === "ArrowLeft") move(-1)
    }
    window.addEventListener("keydown", onKeyDown)
    document.body.style.overflow = "hidden"
    return () => { window.removeEventListener("keydown", onKeyDown); document.body.style.overflow = "" }
  }, [active])
  return <section id="galeria" className="gallery section-pad"><div className="wrap"><div className="gallery__heading"><div><span className="eyebrow eyebrow--green">Galería · Una mirada de cerca</span><h2>Mirada de<br/>nuestra <em>tierra.</em></h2></div><p>La memoria de un lugar vive en sus paisajes, en sus frutos y en las manos que los cuidan.</p></div>
    <div className="gallery-grid">{galleryItems.map((item,index)=><button className={`gallery-item ${item.shape}`} key={`${item.label}-${index}`} onClick={()=>setActive(index)} aria-label={`Abrir imagen: ${item.label}`}><Image src={item.src} alt={item.alt} fill sizes="(max-width: 700px) 90vw, 45vw"/><span>{item.label} <ArrowUpRight size={15}/></span></button>)}</div>
  </div>{active !== null && <div className="lightbox" role="dialog" aria-modal="true" aria-label="Galería de imágenes" onTouchStart={(e)=>{touchX.current=e.touches[0].clientX}} onTouchEnd={(e)=>{if(touchX.current===null)return;const dx=e.changedTouches[0].clientX-touchX.current;touchX.current=null;if(Math.abs(dx)>50)move(dx<0?1:-1)}} onClick={close} onKeyDown={(e)=>{if(e.key==="Escape")close();if(e.key==="ArrowRight")move(1);if(e.key==="ArrowLeft")move(-1)}} tabIndex={-1}><button className="lightbox__close" aria-label="Cerrar galería" onClick={close}><X/></button><button className="lightbox__arrow lightbox__arrow--left" aria-label="Imagen anterior" onClick={(e)=>{e.stopPropagation();move(-1)}}><ArrowLeft/></button><div className="lightbox__image" onClick={(e)=>e.stopPropagation()}><Image src={galleryItems[active].src} alt={galleryItems[active].alt} fill sizes="90vw"/><span>{galleryItems[active].label}</span></div><button className="lightbox__arrow lightbox__arrow--right" aria-label="Imagen siguiente" onClick={(e)=>{e.stopPropagation();move(1)}}><ArrowRight/></button></div>}</section>
}
