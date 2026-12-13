import SiteNav from "@/components/site-nav"
import Hero from "@/components/hero"
import { FamiliesSection, LandSection } from "@/components/land-family"
import Journey from "@/components/journey"
import { ContactSection, GallerySection } from "@/components/contact-gallery"
import Footer, { FloatingWhatsApp } from "@/components/footer"
import Reveal from "@/components/reveal"
import { CursorGlow, CursorRing, Divider, Marquee, SectionDots, SkyTint, Splash } from "@/components/effects"

export default function Home() {
  return <><Splash/><SkyTint/><CursorGlow/><CursorRing/><SectionDots/><SiteNav/><main>
    <Hero/>
    <Divider from="#1A0E08" to="#F6EBDD"/><Reveal><LandSection/></Reveal>
    <Divider from="#F6EBDD" to="#2B1810"/><Reveal><FamiliesSection/></Reveal>
    <Divider from="#2B1810" to="#f2e7d5"/><Journey/><Marquee/>
    <Divider from="#f2e7d5" to="#1A0E08"/><Reveal><ContactSection/></Reveal>
    <Divider from="#1A0E08" to="#F6EBDD"/><Reveal><GallerySection/></Reveal>
  </main><Divider from="#F6EBDD" to="#1A0E08"/><Footer/><FloatingWhatsApp/></>
}
