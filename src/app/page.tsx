"use client"

import { usePageStore } from "@/store/page-store"
import { Navigation } from "@/components/artis/navigation"
import { Hero } from "@/components/artis/hero"
import { ProductsSection } from "@/components/artis/products"
import { ArtPage } from "@/components/artis/art-page"
import { FiveGPage } from "@/components/artis/5g-page"
import { RbmPage } from "@/components/artis/rbm-page"
import { CspPage } from "@/components/artis/csp-page"
import { WtePage } from "@/components/artis/wte-page"
import { AgriculturePage } from "@/components/artis/agriculture-page"
import { WasteManagementPage } from "@/components/artis/waste-management-page"
import { BodyCamPage } from "@/components/artis/body-cam-page"
import { ArtSection } from "@/components/artis/art-section"
import { RbmSection } from "@/components/artis/rbm-section"
import { AboutUs } from "@/components/artis/about-us"
import { OurTeam } from "@/components/artis/our-team"
import BodyCamera from "@/components/artis/body-camera"
import Sustainability from "@/components/artis/sustainability"
import { Contact } from "@/components/artis/contact"
import { Footer } from "@/components/artis/footer"
import { AIChatbot } from "@/components/artis/chatbot"

export default function Home() {
  const activePage = usePageStore((s) => s.activePage)

  return (
    <main className="min-h-screen bg-[#0A0A0F] flex flex-col">
      <Navigation />
      {activePage === "art" ? (
        <ArtPage />
      ) : activePage === "5g-6g-ai-satellite" ? (
        <FiveGPage />
      ) : activePage === "rbm" ? (
        <RbmPage />
      ) : activePage === "csp" ? (
        <CspPage />
      ) : activePage === "wte" ? (
        <WtePage />
      ) : activePage === "agriculture" ? (
        <AgriculturePage />
      ) : activePage === "waste-management" ? (
        <WasteManagementPage />
      ) : activePage === "body-camera" ? (
        <BodyCamPage />
      ) : (
        <>
          <Hero />
          <ProductsSection />
          <ArtSection />
          <RbmSection />
          <AboutUs />
          <OurTeam />
          <BodyCamera />
          <Sustainability />
          <Contact />
        </>
      )}
      <Footer />
      <AIChatbot />
    </main>
  )
}
