
export const WHATSAPP_NUMBER = "573125006433"
export const ASSOCIATION_EMAIL = "asoproyariguies@gmail.com"
export const LOGO_SRC = "/logo-asoproyariguies.jpg"
export const INSTAGRAM_URL = "https://www.instagram.com/asoproyariguies?evlk=cHZmb2hldHE1enBi" // REEMPLAZAR CON EL INSTAGRAM REAL

// Foto del mirador de El Carmen de Chucurí (se muestra en la Galería).
// Para activarla: sube la imagen a public/fotos/ y pon aquí su ruta, por ejemplo "/fotos/mirador-el-carmen.webp".
// Mientras sea null, la Galería muestra un espacio reservado.
export const MIRADOR_PHOTO: string | null = "/fotos/mirador.jpeg"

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
    copy: "Entre los cacaotales, las familias recorren cada árbol y cosechan a mano las mazorcas maduras, una por una.",
    icon: "01",
    image: "/fotos/cosecha-campesino.webp",
    alt: "Un campesino con gorra azul revisa las mazorcas maduras de cacao entre las ramas del árbol durante la cosecha",
  },
  {
    title: "Fermentación",
    copy: "Las semillas, aún envueltas en su pulpa, reposan en cajones durante días y se remueven mientras se controla su temperatura. Aquí nace el aroma y el sabor.",
    icon: "02",
    image: "/fotos/fermentacion-granos.webp",
    alt: "Una persona con guante mide con un termómetro la temperatura de los granos de cacao que fermentan en un cajón, mientras una pala de madera remueve la masa",
  },
  {
    title: "Secado",
    copy: "El sol de Santander seca el grano lentamente. Se extiende en capas y se remueve con rastrillo para que seque parejo, cuidado a mano.",
    icon: "03",
    image: "/fotos/secado.jpeg",
    alt: "Granos de cacao extendidos al sol sobre una malla azul, con un rastrillo de madera usado para removerlos mientras se secan",
  },
  {
    title: "Selección premium",
    copy: "Revisamos la humedad y escogemos los granos con criterios de calidad. En esta muestra, el medidor registra 6,7 %: un valor dentro del rango de 6 a 7 % recomendado para un secado controlado. La clasificación Premium/Especial de la NTC 1252:2021 contempla un máximo de 7 % de humedad, además de requisitos de fermentación, tamaño y defectos del grano.",
    icon: "04",
    images: [
      "/fotos/seleccion-humedad.jpeg",
      "/fotos/seleccion.jpeg",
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
  { label: "Familias cacaoteras (aprox.)", value: 3500 },
  { label: "Hectáreas de cacao (más de)", value: 15000 },
  { label: "Toneladas de cacao al año (aprox.)", value: 7500 },
  { label: "Año de fundación de ASOPROYARIGUIES", value: 2021 },
]

export function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}
