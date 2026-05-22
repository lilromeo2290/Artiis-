"use client"

import { motion } from "framer-motion"
import { ArrowLeft, Train } from "lucide-react"
import { usePageStore } from "@/store/page-store"
import { ArtSection } from "@/components/artis/art-section"

const ACCENT = "#00E5FF"

export function ArtPage() {
  const setActivePage = usePageStore((s) => s.setActivePage)

  return (
    <div className="pt-24 pb-20 bg-[#0A0A0F] min-h-screen">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Back link */}
        <motion.a
          href="#products"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: [0.25, 0.4, 0.25, 1] }}
          className="inline-flex items-center gap-1.5 text-sm font-medium mb-8 transition-colors hover:opacity-100 opacity-70"
          style={{ color: ACCENT }}
          onClick={(e) => {
            e.preventDefault()
            setActivePage("home")
          }}
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to What We Do
        </motion.a>

        {/* ART description */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.25, 0.4, 0.25, 1] }}
          className="mb-10"
        >
          <div className="flex items-center gap-4 mb-4">
            <div
              className="flex items-center justify-center w-14 h-14 rounded-xl shrink-0"
              style={{
                background: `${ACCENT}15`,
                border: `1px solid ${ACCENT}30`,
              }}
            >
              <Train className="w-7 h-7" style={{ color: ACCENT }} />
            </div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight holo-text">
              ART — Autonomous Rapid Transit
            </h1>
          </div>
          <p className="text-base sm:text-lg leading-relaxed text-white/60 max-w-3xl">
            The future of mass mobility is here. Our Autonomous Rapid Train (ART) system delivers intelligent, driverless rail transit engineered for Ghana&apos;s growing urban corridors — cutting commute times, reducing road congestion, and connecting communities that have waited too long.
          </p>
        </motion.div>
      </div>

      {/* Folder cards section */}
      <ArtSection compact />
    </div>
  )
}
