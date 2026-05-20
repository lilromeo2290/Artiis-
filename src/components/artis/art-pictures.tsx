"use client"

import { motion } from "framer-motion"
import { Train, Upload, ArrowLeft } from "lucide-react"
import NextImage from "next/image"

/* ─── Data ─── */

interface ArtPicture {
  id: number
  title: string
  aspect: "tall" | "wide" | "square"
  src?: string
}

const artPictures: ArtPicture[] = [
  { id: 1, title: "ART Station Platform", aspect: "tall", src: "/art/pictures/art-1.jpeg" },
  { id: 2, title: "Autonomous Train Interior", aspect: "wide", src: "/art/pictures/art-2.jpeg" },
  { id: 3, title: "Smart Control Dashboard", aspect: "square", src: "/art/pictures/art-3.jpeg" },
  { id: 4, title: "ART Rail Corridor", aspect: "tall", src: "/art/pictures/art-4.jpeg" },
  { id: 5, title: "Passenger Boarding Zone", aspect: "wide", src: "/art/pictures/art-5.jpeg" },
  { id: 6, title: "AI Navigation System", aspect: "square", src: "/art/pictures/art-6.jpeg" },
  { id: 7, title: "Night Operations View", aspect: "tall", src: "/art/pictures/art-7.jpeg" },
  { id: 8, title: "ART Maintenance Bay", aspect: "wide", src: "/art/pictures/art-8.jpeg" },
  { id: 9, title: "Smart Infrastructure Hub", aspect: "square", src: "/art/pictures/art-9.jpeg" },
  { id: 10, title: "ART Command Center", aspect: "wide", src: "/art/pictures/art-10.jpeg" },
]

/* ─── Accent color ─── */

const ACCENT = "#00E5FF"

/* ─── Aspect ratio mapping ─── */

const aspectMap: Record<ArtPicture["aspect"], string> = {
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

const cardVariants = {
  hidden: { opacity: 0, scale: 0.9, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.5,
      delay: i * 0.08,
      ease: [0.25, 0.4, 0.25, 1],
    },
  }),
}

/* ─── Picture Card ─── */

function PictureCard({ item, index }: { item: ArtPicture; index: number }) {
  const opacityBase = 0.06 + (item.id * 0.015)

  return (
    <motion.div
      custom={index}
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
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
        el.style.borderColor = `${ACCENT}44`
        el.style.boxShadow = `0 0 30px ${ACCENT}15, 0 8px 32px rgba(0,0,0,0.4)`
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLElement
        el.style.borderColor = "rgba(255, 255, 255, 0.06)"
        el.style.boxShadow = "none"
      }}
    >
      {/* Top accent line */}
      <div
        className="h-[2px] w-full"
        style={{
          background: `linear-gradient(90deg, transparent, ${ACCENT}, transparent)`,
        }}
      />

      {/* Visual area */}
      <div className={`relative ${aspectMap[item.aspect]} overflow-hidden`}>
        {item.src ? (
          <>
            {/* Real image */}
            <NextImage
              src={item.src}
              alt={item.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
            {/* Dark overlay for text readability */}
            <div
              className="absolute inset-x-0 bottom-0 h-2/3 pointer-events-none z-[1]"
              style={{
                background: "linear-gradient(to top, #0A0A0F, transparent)",
              }}
            />
          </>
        ) : (
          <>
            {/* Gradient background placeholder */}
            <div
              className="absolute inset-0"
              style={{
                background: `linear-gradient(135deg, ${ACCENT}${Math.round((opacityBase + 0.04) * 255).toString(16).padStart(2, "0")}, ${ACCENT}${Math.round(opacityBase * 255).toString(16).padStart(2, "0")})`,
              }}
            />

            {/* Grid pattern overlay */}
            <div className="absolute inset-0 grid-bg opacity-60" />

            {/* Decorative glow circles */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div
                className="absolute w-24 h-24 rounded-full opacity-10 group-hover:opacity-20 transition-opacity duration-500"
                style={{
                  background: `radial-gradient(circle, ${ACCENT}40, transparent 70%)`,
                }}
              />
              <div
                className="absolute w-40 h-40 rounded-full opacity-5 group-hover:opacity-10 transition-opacity duration-500"
                style={{
                  background: `radial-gradient(circle, ${ACCENT}30, transparent 70%)`,
                }}
              />

              {/* Center train icon with glow */}
              <div
                className="relative flex items-center justify-center w-14 h-14 rounded-xl opacity-30 group-hover:opacity-60 transition-all duration-500 group-hover:scale-110"
                style={{
                  background: `${ACCENT}15`,
                  border: `1px solid ${ACCENT}25`,
                  boxShadow: `0 0 20px ${ACCENT}10`,
                }}
              >
                <Train
                  className="w-6 h-6"
                  style={{ color: ACCENT }}
                />
              </div>
            </div>

            {/* Bottom gradient overlay for text */}
            <div
              className="absolute inset-x-0 bottom-0 h-2/3 pointer-events-none"
              style={{
                background: "linear-gradient(to top, #0A0A0F, transparent)",
              }}
            />
          </>
        )}

        {/* Title overlay */}
        <div className="absolute inset-x-0 bottom-0 p-4 z-10">
          <h3 className="text-sm font-bold text-white leading-snug">
            {item.title}
          </h3>
        </div>
      </div>
    </motion.div>
  )
}

/* ─── Main Section ─── */

export function ArtPictures() {
  return (
    <section id="art-pictures" className="relative w-full py-20 md:py-28 lg:py-32 bg-[#0A0A0F]">
      {/* Background grid */}
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Back link */}
        <motion.a
          href="#products"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, ease: [0.25, 0.4, 0.25, 1] }}
          className="inline-flex items-center gap-1.5 text-sm font-medium mb-8 transition-colors hover:opacity-100 opacity-70"
          style={{ color: ACCENT }}
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Products
        </motion.a>

        {/* Section header */}
        <motion.div
          variants={headerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col items-center text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight holo-text">
            ART — Pictures
          </h2>
          <p className="mt-4 text-base sm:text-lg text-white/50 max-w-2xl">
            Autonomous Rapid Transit Visual Showcase
          </p>
        </motion.div>

        {/* Masonry gallery grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4">
          {artPictures.map((item, index) => (
            <PictureCard key={item.id} item={item} index={index} />
          ))}
        </div>



        {/* Upload button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-6 flex justify-center"
        >
          <button
            className="group relative inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold tracking-wide transition-all duration-300 cursor-pointer"
            style={{
              background: "rgba(0, 229, 255, 0.08)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              border: "1px solid rgba(0, 229, 255, 0.2)",
              color: ACCENT,
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLElement
              el.style.background = "rgba(0, 229, 255, 0.15)"
              el.style.borderColor = `${ACCENT}55`
              el.style.boxShadow = `0 0 24px ${ACCENT}20`
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLElement
              el.style.background = "rgba(0, 229, 255, 0.08)"
              el.style.borderColor = "rgba(0, 229, 255, 0.2)"
              el.style.boxShadow = "none"
            }}
          >
            <Upload className="w-4 h-4" />
            Upload Pictures
          </button>
        </motion.div>
      </div>
    </section>
  )
}
