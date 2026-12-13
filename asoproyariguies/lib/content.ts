export const WHATSAPP_NUMBER = "57XXXXXXXXXX"
export const ASSOCIATION_EMAIL = "correo@asoprovariguies.org"
export const LOGO_SRC = "/logo-asoprovariguies.jpg"
export const INSTAGRAM_URL = "https://www.instagram.com/" // REEMPLAZAR CON EL INSTAGRAM REAL

export const navLinks = [
  { label: "Inicio", href: "#inicio" },
  { label: "Nuestra tierra", href: "#tierra" },
  { label: "Las familias", href: "#familias" },
  { label: "El viaje", href: "#viaje" },
  { label: "Nuestro cacao", href: "#cacao" },
  { label: "Comprar", href: "#comprar" },
  { label: "Galería", href: "#galeria" },
]

export const products = [
  { name: "Cacao seco", detail: "Granos secados al sol de Santander, listos para transformar.", image: "/cacao-cosecha.png", tags: ["Origen Chucurí", "Disponible por volumen"] },
  { name: "Cacao fermentado", detail: "Un proceso paciente que despierta aromas y matices propios.", image: "/cacao-cosecha.png", tags: ["Trazabilidad", "Origen Chucurí"] },
  { name: "Cacao seleccionado premium", detail: "Una selección cuidada, grano a grano, desde nuestras montañas.", image: "/cacao-montana.png", tags: ["Selección cuidadosa", "Disponible por volumen"] },
]

export const processStages = [
  { title: "Cosecha", copy: "Con machete y paciencia, las familias cortan la mazorca madura del árbol.", icon: "01", image: "/cacao-cosecha.png" },
  { title: "Fermentación", copy: "Las semillas reposan en cajones durante días. Aquí nace el aroma y el sabor.", icon: "02", image: "/cacao-cosecha.png" },
  { title: "Secado", copy: "El sol de Santander seca el grano lentamente, cuidado a mano.", icon: "03", image: "/cacao-montana.png" },
  { title: "Selección", copy: "Cada grano se revisa para entregar solo calidad.", icon: "04", image: "/cacao-cosecha.png" },
  { title: "Empaque", copy: "Listo para viajar de nuestras montañas a tu mesa.", icon: "05", image: "/cacao-montana.png" },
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
