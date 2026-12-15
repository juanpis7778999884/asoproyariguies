"use client"

import { motion as fm } from "framer-motion"
import { Send as SendIcon } from "lucide-react"
import { ASSOCIATION_EMAIL as EMAIL, LOGO_SRC as LOGO } from "@/lib/content"
import Image from "next/image"
import { FormEvent, useEffect, useRef, useState } from "react"
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, X } from "lucide-react"
import { ASSOCIATION_EMAIL, MIRADOR_PHOTO, whatsappLink } from "@/lib/content"

const galleryItems = [
  { src: "/fotos/paisaje-neblina.webp", alt: "Cacaotales entre colinas verdes y neblina, con un río y casas campesinas al fondo", label: "Entre neblina y cacaotales", shape: "gallery-item--wide" },
  { src: "/fotos/paisaje-rio.webp", alt: "Cultivo de cacao al amanecer con una finca y un río entre la vegetación", label: "Una finca junto al río", shape: "" },
  { src: "/fotos/paisaje-atardecer.webp", alt: "Atardecer sobre las lomas de cacao, con un camino de tierra y casas de campo", label: "Atardecer en la finca", shape: "" },
  { src: "/fotos/mazorca-amarilla.webp", alt: "Una mano sostiene una mazorca de cacao amarilla y madura mientras unas tijeras de podar cortan su tallo", label: "Una mazorca lista para la cosecha", shape: "" },
  ...(MIRADOR_PHOTO ? [{ src: MIRADOR_PHOTO, alt: "Vista de El Carmen de Chucurí y sus montañas desde un mirador", label: "El Carmen de Chucurí desde el mirador", shape: "" }] : []),
]

const QUESTIONS = ["¿Dónde queda El Carmen de Chucurí?", "¿Cómo se cultiva el cacao?", "¿Quiénes son las familias productoras?", "Quiero dejar una sugerencia"]

export function ContactSection() {
  const [msgs, setMsgs] = useState<{ from: "bot" | "me"; text: string }[]>([
    { from: "bot", text: "¡Hola! Somos ASOPROYARIGUIES, productores de cacao de El Carmen de Chucurí, Santander." },
    { from: "bot", text: "¿Qué te gustaría saber? Escribe tu pregunta o sugerencia, o toca una de estas:" },
  ])
  const [text, setText] = useState("")
  const [typing, setTyping] = useState(false)
  const [hint, setHint] = useState(false)
  const [link, setLink] = useState<string | null>(null)
  const body = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLTextAreaElement>(null)
  useEffect(() => { body.current?.scrollTo({ top: body.current.scrollHeight, behavior: "smooth" }) }, [msgs, typing])
  function send(e?: FormEvent) {
    e?.preventDefault()
    const t = text.trim()
    if (!t) { setHint(true); return }
    setHint(false)
    const url = whatsappLink(`Hola, ASOPROYARIGUIES. ${t}`)
    window.open(url, "_blank", "noopener,noreferrer")
    setLink(url)
    setMsgs((m) => [...m, { from: "me", text: t }])
    setText("")
    setTyping(true)
    setTimeout(() => {
      setTyping(false)
      setMsgs((m) => [...m, { from: "bot", text: "¡Gracias por escribirnos! Se abrió WhatsApp con tu mensaje: solo falta que lo envíes y te respondemos." }])
    }, 1100)
  }
  return <section id="contacto" className="contact2">
    <Image className="contact2__bg" src="/fotos/paisaje-neblina.webp" alt="" fill sizes="100vw" />
    <div className="contact2__veil" />
    <div className="wrap contact2__grid">
      <div className="contact2__copy">
        <span className="eyebrow">Escríbenos</span>
        <h2>¿Te quedó una<br /><em>pregunta?</em></h2>
        <p>Cuéntanos qué quieres saber del cacao de El Carmen de Chucurí, déjanos una sugerencia o simplemente un saludo.</p>
        <ul className="contact2__cards">
          <li><a href={whatsappLink("Hola, ASOPROYARIGUIES.")} target="_blank" rel="noopener noreferrer"><b>WhatsApp</b><span>Escríbenos directo</span></a></li>
          <li><a href={`mailto:${EMAIL}`}><b>Correo</b><span>{EMAIL}</span></a></li>
          <li><div><b>Ubicación</b><span>El Carmen de Chucurí, Santander</span></div></li>
        </ul>
      </div>
      <div className="chat" role="region" aria-label="Chat con ASOPROYARIGUIES">
        <div className="chat__head"><Image src={LOGO} alt="" width={44} height={44} unoptimized /><div><strong>ASOPROYARIGUIES</strong><small>Cacao de El Carmen de Chucurí</small></div></div>
        <div className="chat__body" ref={body} aria-live="polite">
          {msgs.map((m, i) => <fm.div key={i} className={`bubble bubble--${m.from}`} initial={{ opacity: 0, y: 10, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.3 }}>{m.text}</fm.div>)}
          {typing && <div className="bubble bubble--bot typing" aria-label="Escribiendo"><i /><i /><i /></div>}
          {link && !typing && <a className="chat__fallback" href={link} target="_blank" rel="noopener noreferrer">¿No se abrió WhatsApp? Toca aquí</a>}
        </div>
        <div className="chat__chips">{QUESTIONS.map((q) => <button type="button" key={q} onClick={() => { setText(q); setHint(false); input.current?.focus() }}>{q}</button>)}</div>
        <form className="chat__form" onSubmit={send}>
          <textarea ref={input} rows={2} value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send() } }} placeholder="Escribe tu pregunta o sugerencia…" aria-label="Tu mensaje" />
          <button type="submit" aria-label="Enviar por WhatsApp"><SendIcon size={20} /></button>
        </form>
        {hint && <p className="chat__hint">Escribe tu mensaje para poder enviarlo.</p>}
      </div>
    </div>
  </section>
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
    <div className="gallery-grid">{galleryItems.map((item,index)=><button className={`gallery-item ${item.shape}`} key={`${item.label}-${index}`} onClick={()=>setActive(index)} aria-label={`Abrir imagen: ${item.label}`}><Image src={item.src} alt={item.alt} fill sizes="(max-width: 700px) 90vw, 45vw"/><span>{item.label} <ArrowUpRight size={15}/></span></button>)}{!MIRADOR_PHOTO && <div className="gallery-item" style={{ cursor: "default", display: "grid", placeItems: "center", padding: 24, textAlign: "center", color: "var(--cream-50)", border: "2px dashed var(--honey-300)" }}><p style={{ margin: 0, fontSize: 14 }}>Aquí irá la foto de El Carmen de Chucurí<br/>vista desde el mirador</p></div>}</div>
  </div>{active !== null && <div className="lightbox" role="dialog" aria-modal="true" aria-label="Galería de imágenes" onTouchStart={(e)=>{touchX.current=e.touches[0].clientX}} onTouchEnd={(e)=>{if(touchX.current===null)return;const dx=e.changedTouches[0].clientX-touchX.current;touchX.current=null;if(Math.abs(dx)>50)move(dx<0?1:-1)}} onClick={close} onKeyDown={(e)=>{if(e.key==="Escape")close();if(e.key==="ArrowRight")move(1);if(e.key==="ArrowLeft")move(-1)}} tabIndex={-1}><button className="lightbox__close" aria-label="Cerrar galería" onClick={close}><X/></button><button className="lightbox__arrow lightbox__arrow--left" aria-label="Imagen anterior" onClick={(e)=>{e.stopPropagation();move(-1)}}><ArrowLeft/></button><div className="lightbox__image" onClick={(e)=>e.stopPropagation()}><Image src={galleryItems[active].src} alt={galleryItems[active].alt} fill sizes="90vw"/><span>{galleryItems[active].label}</span></div><button className="lightbox__arrow lightbox__arrow--right" aria-label="Imagen siguiente" onClick={(e)=>{e.stopPropagation();move(1)}}><ArrowRight/></button></div>}</section>
}
