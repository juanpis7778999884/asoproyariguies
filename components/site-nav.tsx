"use client"

import Image from "next/image"
import { useEffect, useState } from "react"
import { ArrowUpRight, Menu, X } from "lucide-react"
import { LOGO_SRC, navLinks, whatsappLink } from "@/lib/content"

export function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <a className="brand-mark" href="#inicio" aria-label="ASOPROYARIGUIES, volver al inicio">
      <Image src={LOGO_SRC} alt="Logo de ASOPROYARIGUIES" width={compact ? 43 : 48} height={48} unoptimized className="brand-mark__image" />
      <span className="brand-mark__name">ASOPRO<span>YARIGUIES</span><small>Cacao de origen · Santander</small></span>
    </a>
  )
}

export default function SiteNav() {
  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 70)
      const range = document.documentElement.scrollHeight - window.innerHeight
      setProgress(range > 0 ? (window.scrollY / range) * 100 : 0)
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener("scroll", onScroll)
  }, [])
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => { document.body.style.overflow = "" }
  }, [open])
  const close = () => setOpen(false)
  return (
    <header className={`site-nav ${scrolled ? "site-nav--scrolled" : ""}`}>
      <div className="nav-inner">
        <BrandMark />
        <nav className="desktop-nav" aria-label="Navegación principal">
          {navLinks.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
          <a className="nav-quote" href={whatsappLink("Hola, quisiera conocer su cacao y recibir una cotización.")} target="_blank" rel="noreferrer">Escríbenos <ArrowUpRight size={14} /></a>
        </nav>
        <button className="menu-toggle" type="button" aria-label={open ? "Cerrar menú" : "Abrir menú"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
      <div className="scroll-progress" aria-hidden="true" style={{ width: `${progress}%` }} />
      <div className={`mobile-menu ${open ? "mobile-menu--open" : ""}`} aria-hidden={!open}>
        <div className="mobile-menu__top"><BrandMark compact /><button className="menu-toggle" type="button" aria-label="Cerrar menú" onClick={close}><X /></button></div>
        <nav aria-label="Navegación móvil">{navLinks.map((link, index) => <a key={link.href} href={link.href} style={{ "--item-index": index } as React.CSSProperties} onClick={close}>{link.label}<span>↗</span></a>)}</nav>
        <a className="button button--gold mobile-menu__cta" href={whatsappLink("Hola, quisiera conocer su cacao y recibir una cotización.")} target="_blank" rel="noreferrer" onClick={close}>Hablemos por WhatsApp <ArrowUpRight size={17} /></a>
        <p className="mobile-menu__location">El Carmen de Chucurí · Santander</p>
      </div>
    </header>
  )
}
