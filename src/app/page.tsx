"use client"

import { Navigation } from "@/components/artis/navigation"
import { Hero } from "@/components/artis/hero"
import { ProductsSection } from "@/components/artis/products"
import { ArtPictures } from "@/components/artis/art-pictures"
import { RbmPictures } from "@/components/artis/rbm-pictures"
import { AboutUs } from "@/components/artis/about-us"
import { OurTeam } from "@/components/artis/our-team"
import { Gallery } from "@/components/artis/gallery"
import { SmartCities } from "@/components/artis/smart-cities"
import AntiCorruption from "@/components/artis/anti-corruption"
import BodyCamera from "@/components/artis/body-camera"
import GlobeSection from "@/components/artis/globe-section"
import StatsSection from "@/components/artis/stats-section"
import Sustainability from "@/components/artis/sustainability"
import Partners from "@/components/artis/partners"
import Investors from "@/components/artis/investors"
import { Careers } from "@/components/artis/careers"
import { Contact } from "@/components/artis/contact"
import { Footer } from "@/components/artis/footer"
import { AIChatbot } from "@/components/artis/chatbot"

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0A0A0F]">
      <Navigation />
      <Hero />
      <ProductsSection />
      <ArtPictures />
      <RbmPictures />
      <AboutUs />
      <OurTeam />
      <Gallery />
      <GlobeSection />
      <StatsSection />
      <SmartCities />
      <AntiCorruption />
      <BodyCamera />
      <Sustainability />
      <Partners />
      <Investors />
      <Careers />
      <Contact />
      <Footer />
      <AIChatbot />
    </main>
  )
}
