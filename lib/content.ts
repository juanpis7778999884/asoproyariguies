export const WHATSAPP_NUMBER = "57XXXXXXXXXX"
export const ASSOCIATION_EMAIL = "correo@asoproyariguies.org"
export const LOGO_SRC = "/logo-asoproyariguies.jpg"
export const INSTAGRAM_URL = "https://www.instagram.com/" // REEMPLAZAR CON EL INSTAGRAM REAL

export const navLinks = [
  { label: "Inicio", href: "#inicio" },
  { label: "Nuestra tierra", href: "#tierra" },
  { label: "Las familias", href: "#familias" },
  { label: "El viaje", href: "#viaje" },
  { label: "Contacto", href: "#contacto" },
  { label: "Galería", href: "#galeria" },
]

export const products = [
  { name: "Cacao seco", detail: "Granos secados al sol de Santander, listos para transformar.", image: "/cacao-cosecha.png", tags: ["Origen Chucurí", "Disponible por volumen"] },
  { name: "Cacao fermentado", detail: "Un proceso paciente que despierta aromas y matices propios.", image: "/cacao-cosecha.png", tags: ["Trazabilidad", "Origen Chucurí"] },
  { name: "Cacao seleccionado premium", detail: "Una selección cuidada, grano a grano, desde nuestras montañas.", image: "/cacao-montana.png", tags: ["Selección cuidadosa", "Disponible por volumen"] },
]

export const processStages = [
  { title: "Cosecha", copy: "Con tijera de podar y paciencia, las familias cortan la mazorca madura del árbol.", icon: "01", image: "/fotos/cosecha.webp", alt: "Un campesino sonriente corta una mazorca de cacao madura con tijeras de podar" },
  { title: "Fermentación", copy: "Las semillas reposan en cajones durante días. Aquí nace el aroma y el sabor.", icon: "02", image: "/fotos/fermentacion.webp", alt: "Granos de cacao con su pulpa blanca fermentando en cajones de madera cubiertos con hojas" },
  { title: "Secado", copy: "El sol de Santander seca el grano lentamente, cuidado a mano.", icon: "03", image: "/fotos/secado.webp", alt: "Un hombre remueve con un rastrillo los granos de cacao que se secan al sol sobre camas de madera" },
  { title: "Selección", copy: "Cacao premium: escogido a mano y secado a máximo 7 % de humedad (norma NTC 1252).", icon: "04", image: "/fotos/premium-cacao.webp", alt: "Costal de fique lleno de granos de cacao secos", inset: { image: "/fotos/premium-humedad.webp", alt: "Medidor de humedad con granos de cacao marcando 6,7 %", label: "Humedad medida: 6,7 %" } },
  { title: "Empaque", copy: "Listo para viajar de nuestras montañas a tu mesa.", icon: "05", image: "/fotos/empaque.webp", alt: "Bolsa de cacao de origen en papel kraft sobre una mesa de madera, con costales de yute y granos de cacao" },
]

export const placeholders = [
  { label: "Familias productoras", value: null as number | null }, // REEMPLAZAR CON DATOS REALES
  { label: "Hectáreas cultivadas", value: null as number | null }, // REEMPLAZAR CON DATOS REALES
  { label: "Toneladas al año", value: null as number | null }, // REEMPLAZAR CON DATOS REALES
  { label: "Años de tradición", value: null as number | null }, // REEMPLAZAR CON DATOS REALES
]

export function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}
