
export const WHATSAPP_NUMBER = "57XXXXXXXXXX"
export const ASSOCIATION_EMAIL = "correo@asoprovariguies.org"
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
  {
    name: "Cacao seco",
    detail: "Granos secados al sol de Santander, listos para transformar.",
    image: "/cacao-cosecha.png",
    tags: ["Origen Chucurí", "Disponible por volumen"],
  },
  {
    name: "Cacao fermentado",
    detail: "Un proceso paciente que despierta aromas y matices propios.",
    image: "/cacao-cosecha.png",
    tags: ["Trazabilidad", "Origen Chucurí"],
  },
  {
    name: "Cacao seleccionado premium",
    detail:
      "Granos escogidos con control de humedad y criterios de calidad para conservar sus mejores características.",
    image: "/cacao-montana.png",
    tags: ["Control de humedad", "Selección cuidadosa"],
  },
]

export const processStages: {
  title: string
  copy: string
  icon: string
  image?: string
  images?: string[]
  alt?: string
}[] = [
  {
    title: "Cosecha",
    copy: "Con tijera de podar y paciencia, las familias cortan la mazorca madura del árbol.",
    icon: "01",
    image: "/fotos/cosecha.webp",
    alt: "Un campesino sonriente corta una mazorca de cacao madura con tijeras de podar",
  },
  {
    title: "Fermentación",
    copy: "Las semillas reposan en cajones durante días. Aquí nace el aroma y el sabor.",
    icon: "02",
    image: "/fotos/fermentacion.webp",
    alt: "Granos de cacao con su pulpa blanca fermentando en cajones de madera cubiertos con hojas",
  },
  {
    title: "Secado",
    copy: "El sol de Santander seca el grano lentamente, cuidado a mano.",
    icon: "03",
    image: "/fotos/secado.webp",
    alt: "Un hombre remueve con un rastrillo los granos de cacao que se secan al sol sobre camas de madera",
  },
  {
    title: "Selección premium",
    copy: "Revisamos la humedad y escogemos los granos con criterios de calidad. En esta muestra, el medidor registra 6,7 %: un valor dentro del rango de 6 a 7 % recomendado para un secado controlado. La clasificación Premium/Especial de la NTC 1252:2021 contempla un máximo de 7 % de humedad, además de requisitos de fermentación, tamaño y defectos del grano.",
    icon: "04",
    images: [
      "/fotos/seleccion-humedad.jpeg",
      "/fotos/seleccion-cacao.jpeg",
    ],
    alt: "Control de humedad del cacao con medidor digital y granos de cacao seleccionados en saco de fique",
  },
  {
    title: "Empaque y destino comercial",
    copy: "Una vez finalizado el proceso de selección y control de calidad, nuestro cacao es empacado cuidadosamente en bultos para su comercialización y distribución. Estos bultos tienen como destino una empresa multinacional, representando el esfuerzo de nuestras familias productoras y el compromiso de ASOPROYARIGÜES con la producción de cacao de calidad premium.",
    icon: "05",
    image: "/fotos/final.jpeg",
    alt: "Bultos de cacao seleccionado y empacado, preparados para su despacho hacia una empresa multinacional.",
  },
]

export const placeholders = [
  { label: "Familias productoras", value: null as number | null },
  { label: "Hectáreas cultivadas", value: null as number | null },
  { label: "Toneladas al año", value: null as number | null },
  { label: "Años de tradición", value: null as number | null },
]

export function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}
