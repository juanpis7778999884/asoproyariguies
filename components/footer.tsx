import Image from "next/image";
import { ArrowUp, ArrowUpRight, MapPin, MessageCircle } from "lucide-react";
import { GiantName } from "./effects";
import {
  ASSOCIATION_EMAIL,
  INSTAGRAM_URL,
  LOGO_SRC,
  navLinks,
  whatsappLink,
} from "@/lib/content";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <GiantName text="ASOPROYARIGUIES" />
        <div className="footer__top">
          <div className="footer__brand">
            <a href="#inicio" aria-label="Volver al inicio">
              <Image
                src={LOGO_SRC}
                alt="Logo de ASOPROYARIGUIES"
                width={64}
                height={64}
                unoptimized
              />
            </a>
            <p>
              Cultivamos cacao con la fuerza de nuestra tierra y el trabajo de
              nuestras familias.
            </p>
          </div>
          <div className="footer__links">
            <span>RECORRE EL ORIGEN</span>
            {navLinks.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </div>
          <div className="footer__contact">
            <span>ENCUÉNTRANOS</span>
            <p>
              <MapPin size={15}/>
              Calle 2 #1-35,<br/>
              El Carmen de Chucurí,<br/>
              Santander, Colombia
          </p>
            <a href={`mailto:${ASSOCIATION_EMAIL}`}>{ASSOCIATION_EMAIL}</a>
            <a
              href={whatsappLink(
                "Hola, quisiera comunicarme con ASOPROYARIGUIES.",
              )}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp <ArrowUpRight size={14} />
            </a>
            <div className="footer__social">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="16"
                  height="16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r=".6" fill="currentColor" />
                </svg>
              </a>
              <a
                href={whatsappLink(
                  "Hola, quisiera conocer más sobre su cacao.",
                )}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
              >
                <MessageCircle size={16} />
              </a>
            </div>
          </div>
        </div>
        <div className="footer__bottom">
          <span>Hecho con orgullo en El Carmen de Chucurí, Santander.</span>
          <span>© {new Date().getFullYear()} ASOPROYARIGUIES</span>
          <a className="footer__up" href="#inicio" aria-label="Volver arriba">
            <ArrowUp size={17} />
          </a>
        </div>
      </div>
    </footer>
  );
}

export function FloatingWhatsApp() {
  return (
    <a
      className="floating-wa"
      href={whatsappLink("Hola, quisiera conocer el cacao de ASOPROYARIGUIES.")}
      target="_blank"
      rel="noreferrer"
      aria-label="Escríbenos por WhatsApp"
    >
      <MessageCircle size={24} />
      <small>¿Hablamos?</small>
    </a>
  );
}
