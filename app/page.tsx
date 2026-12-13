import SiteNav from "@/components/site-nav"
import Hero from "@/components/hero"
import { FamiliesSection, LandSection } from "@/components/land-family"
import Journey from "@/components/journey"
import Products from "@/components/products"
import { ContactSection, GallerySection } from "@/components/contact-gallery"
import Footer, { FloatingWhatsApp } from "@/components/footer"
import Reveal from "@/components/reveal"

export default function Home() {
  return <><SiteNav/><main><Reveal><Hero/></Reveal><Reveal><LandSection/></Reveal><Reveal><FamiliesSection/></Reveal><Reveal><Journey/></Reveal><Reveal><Products/></Reveal><Reveal><ContactSection/></Reveal><Reveal><GallerySection/></Reveal></main><Footer/><FloatingWhatsApp/></>
}
