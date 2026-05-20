"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Train, Zap, Building2, Shield, LayoutGrid } from "lucide-react"

/* ─── Data ─── */

interface GalleryItem {
  id: number
  title: string
  category: "Transport" | "Energy" | "Infrastructure" | "Security"
  aspect: "tall" | "wide" | "square"
  color: string
  description: string
}

const galleryItems: GalleryItem[] = [
  { id: 1, title: "ART System — Singapore Line", category: "Transport", aspect: "tall", color: "#00E5FF", description: "Autonomous Rapid Transit deployment across Singapore's smart corridor" },
  { id: 2, title: "CSP Solar Field — Sahara", category: "Energy", aspect: "wide", color: "#FFB800", description: "200MW concentrated solar power installation" },
  { id: 3, title: "RBM Modular Housing — Dubai", category: "Infrastructure", aspect: "square", color: "#FF6B35", description: "3,000-unit rapid-build smart housing complex" },
  { id: 4, title: "5G Tower Network — Seoul", category: "Infrastructure", aspect: "tall", color: "#8B5CF6", description: "AI-powered 6G-ready telecommunications backbone" },
  { id: 5, title: "Anti-Corruption Center — Nairobi", category: "Security", aspect: "square", color: "#EF4444", description: "Real-time government transparency monitoring hub" },
  { id: 6, title: "WTE Plant — Tokyo", category: "Energy", aspect: "wide", color: "#00FF88", description: "Zero-emission waste-to-energy conversion facility" },
  { id: 7, title: "ART Station — London", category: "Transport", aspect: "square", color: "#00E5FF", description: "Smart station with AI passenger flow optimization" },
  { id: 8, title: "Body Camera Deployment — NYC", category: "Security", aspect: "tall", color: "#06B6D4", description: "5G-enabled law enforcement body camera rollout" },
  { id: 9, title: "CSP Mirror Array — Mojave", category: "Energy", aspect: "wide", color: "#FFB800", description: "500MW utility-scale solar thermal installation" },
  { id: 10, title: "Smart City Hub — Singapore", category: "Infrastructure", aspect: "square", color: "#8B5CF6", description: "Integrated urban intelligence command center" },
  { id: 11, title: "ART Night Operations — Shanghai", category: "Transport", aspect: "tall", color: "#00E5FF", description: "24/7 autonomous transit with LiDAR navigation" },
  { id: 12, title: "Blockchain Audit Lab — Geneva", category: "Security", aspect: "square", color: "#EF4444", description: "Fraud detection and blockchain integrity verification center" },
]

type Category = "All" | GalleryItem["category"]

const categories: { label: Category; icon: typeof Train }[] = [
  { label: "All", icon: LayoutGrid },
  { label: "Transport", icon: Train },
  { label: "Energy", icon: Zap },
  { label: "Infrastructure", icon: Building2 },
  { label: "Security", icon: Shield },
]

/* ─── Aspect ratio mapping ─── */

const aspectMap: Record<GalleryItem["aspect"], string> = {
  tall: "aspect-[3/4]",
  wide: "aspect-[4/3]",
  square: "aspect-square",
}

/* ─── Animation variants ─── */

const headerVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.25, 0.4, 0.25, 1] },
  },
}

const itemVariants = {
  hidden: { opacity: 0, scale: 0.9, y: 20 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 0.4, 0.25, 1] },
  },
  exit: {
    opacity: 0,
    scale: 0.9,
    y: 20,
    transition: { duration: 0.3, ease: [0.25, 0.4, 0.25, 1] },
  },
}

/* ─── Gallery Card ─── */

function GalleryCard({ item }: { item: GalleryItem }) {
  return (
    <motion.div
      layout
      variants={itemVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      whileHover={{
        scale: 1.03,
        transition: { duration: 0.3, ease: "easeOut" },
      }}
      className="group relative break-inside-avoid mb-4 overflow-hidden rounded-xl cursor-pointer"
      style={{
        background: "rgba(255, 255, 255, 0.03)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        border: "1px solid rgba(255, 255, 255, 0.06)",
        transition: "border-color 0.3s ease, box-shadow 0.3s ease",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLElement
        el.style.borderColor = `${item.color}44`
        el.style.boxShadow = `0 0 30px ${item.color}15, 0 8px 32px rgba(0,0,0,0.4)`
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLElement
        el.style.borderColor = "rgba(255, 255, 255, 0.06)"
        el.style.boxShadow = "none"
      }}
    >
      {/* Colored top accent line */}
      <div
        className="h-[2px] w-full"
        style={{
          background: `linear-gradient(90deg, transparent, ${item.color}, transparent)`,
        }}
      />

      {/* Visual area */}
      <div className={`relative ${aspectMap[item.aspect]} overflow-hidden`}>
        {/* Gradient background placeholder */}
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(135deg, ${item.color}15, ${item.color}05)`,
          }}
        />

        {/* Grid pattern overlay */}
        <div className="absolute inset-0 grid-bg opacity-60" />

        {/* Decorative geometric shapes */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className="absolute w-24 h-24 rounded-full opacity-10 group-hover:opacity-20 transition-opacity duration-500"
            style={{
              background: `radial-gradient(circle, ${item.color}40, transparent 70%)`,
            }}
          />
          <div
            className="absolute w-40 h-40 rounded-full opacity-5 group-hover:opacity-10 transition-opacity duration-500"
            style={{
              background: `radial-gradient(circle, ${item.color}30, transparent 70%)`,
            }}
          />
          {/* Center icon */}
          <div
            className="relative flex items-center justify-center w-14 h-14 rounded-xl opacity-30 group-hover:opacity-50 transition-all duration-500 group-hover:scale-110"
            style={{
              background: `${item.color}15`,
              border: `1px solid ${item.color}25`,
            }}
          >
            <div
              className="w-6 h-6 rounded"
              style={{
                background: item.color,
                opacity: 0.6,
              }}
            />
          </div>
        </div>

        {/* Bottom gradient overlay for text */}
        <div
          className="absolute inset-x-0 bottom-0 h-2/3 pointer-events-none"
          style={{
            background: `linear-gradient(to top, #0A0A0F, transparent)`,
          }}
        />

        {/* Text overlay */}
        <div className="absolute inset-x-0 bottom-0 p-4 z-10">
          <h3 className="text-sm font-bold text-white leading-snug mb-1">
            {item.title}
          </h3>
          <p className="text-xs text-white/50 leading-relaxed line-clamp-2">
            {item.description}
          </p>
        </div>

        {/* Category badge */}
        <div
          className="absolute top-3 right-3 z-10 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-medium tracking-wide"
          style={{
            background: "rgba(255, 255, 255, 0.06)",
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
            border: "1px solid rgba(255, 255, 255, 0.08)",
            color: item.color,
          }}
        >
          <span
            className="inline-block size-1.5 rounded-full"
            style={{ background: item.color, boxShadow: `0 0 6px ${item.color}60` }}
          />
          {item.category}
        </div>
      </div>
    </motion.div>
  )
}

/* ─── Main Gallery Section ─── */

export function Gallery() {
  const [activeFilter, setActiveFilter] = useState<Category>("All")

  const filteredItems =
    activeFilter === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeFilter)

  return (
    <section id="gallery" className="relative w-full py-20 md:py-28 lg:py-32 bg-[#0A0A0F]">
      {/* Background grid */}
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          variants={headerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col items-center text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight holo-text">
            Gallery
          </h2>
          <p className="mt-4 text-base sm:text-lg text-white/50 max-w-2xl">
            Visualizing the Future of Intelligent Infrastructure
          </p>
        </motion.div>

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-wrap items-center justify-center gap-2 mb-10 md:mb-14"
        >
          {categories.map(({ label, icon: Icon }) => {
            const isActive = activeFilter === label
            return (
              <button
                key={label}
                onClick={() => setActiveFilter(label)}
                className="relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all duration-300"
                style={{
                  background: isActive ? "rgba(0, 229, 255, 0.1)" : "rgba(255, 255, 255, 0.03)",
                  backdropFilter: "blur(20px)",
                  WebkitBackdropFilter: "blur(20px)",
                  border: `1px solid ${isActive ? "rgba(0, 229, 255, 0.25)" : "rgba(255, 255, 255, 0.06)"}`,
                  color: isActive ? "#00E5FF" : "rgba(255, 255, 255, 0.5)",
                  boxShadow: isActive ? "0 0 20px rgba(0, 229, 255, 0.1)" : "none",
                }}
              >
                <Icon className="size-3.5" />
                {label}
              </button>
            )
          })}
        </motion.div>

        {/* Masonry gallery grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <GalleryCard key={item.id} item={item} />
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
