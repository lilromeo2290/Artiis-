"use client"

import { motion } from "framer-motion"
import { ArrowLeft, Recycle, Zap, Flame, Leaf, BarChart3, Factory, Droplets } from "lucide-react"
import { usePageStore } from "@/store/page-store"

const ACCENT = "#00FF88"

const features = [
  {
    icon: Recycle,
    title: "AI-Powered Waste Processing",
    description: "Intelligent sorting and processing systems that maximize energy recovery from municipal and industrial waste streams.",
  },
  {
    icon: Zap,
    title: "Clean Energy Conversion",
    description: "Advanced thermal and biochemical conversion technologies transforming waste into electricity and heat with minimal emissions.",
  },
  {
    icon: Leaf,
    title: "Carbon Reduction",
    description: "Diverting waste from landfills eliminates methane emissions while displacing fossil-fuel power generation — a double climate win.",
  },
  {
    icon: BarChart3,
    title: "Circular Economy",
    description: "Bottom ash recycled into construction materials, metals recovered for reuse, and residues processed into safe aggregates — zero waste to landfill.",
  },
  {
    icon: Factory,
    title: "Industrial & Municipal Scale",
    description: "Plants designed to process hundreds of tonnes per day, serving entire cities and industrial zones with reliable baseload power.",
  },
  {
    icon: Droplets,
    title: "Integrated Waste & Energy Solution",
    description: "Tackling Ghana's waste crisis and energy deficit in one bold, integrated solution — clean cities powered by clean energy.",
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.4, 0.25, 1],
    },
  },
}

export function WtePage() {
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

        {/* WTE description */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.25, 0.4, 0.25, 1] }}
          className="mb-12"
        >
          <div className="flex items-center gap-4 mb-4">
            <div
              className="flex items-center justify-center w-14 h-14 rounded-xl shrink-0"
              style={{
                background: `${ACCENT}15`,
                border: `1px solid ${ACCENT}30`,
              }}
            >
              <Recycle className="w-7 h-7" style={{ color: ACCENT }} />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight holo-text">
                Waste-to-Energy Plant
              </h1>
              <p className="text-sm sm:text-base text-white/40 mt-1">
                Waste-to-Energy Plants
              </p>
            </div>
          </div>
          <p className="text-base sm:text-lg leading-relaxed text-white/60 max-w-3xl">
            What others discard, we convert into power. Our Waste-to-Energy facilities transform municipal and industrial waste into electricity and heat — tackling Ghana&apos;s waste crisis and its energy deficit in one bold, integrated solution.
          </p>
        </motion.div>

        {/* Features grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6"
        >
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={feature.title}
                variants={cardVariants}
                whileHover={{
                  y: -6,
                  scale: 1.02,
                  transition: { duration: 0.3, ease: "easeOut" },
                }}
                className="group relative flex flex-col overflow-hidden rounded-xl"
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
                <div className="flex flex-col gap-4 p-6">
                  {/* Icon */}
                  <div className="relative flex items-center justify-center w-12 h-12 rounded-lg self-start">
                    <div
                      className="absolute inset-0 rounded-lg opacity-20 group-hover:opacity-40 transition-opacity duration-300"
                      style={{ background: ACCENT, filter: "blur(12px)" }}
                    />
                    <div
                      className="relative flex items-center justify-center w-12 h-12 rounded-lg"
                      style={{
                        background: `${ACCENT}15`,
                        border: `1px solid ${ACCENT}30`,
                      }}
                    >
                      <Icon className="w-5 h-5" style={{ color: ACCENT }} />
                    </div>
                  </div>
                  {/* Text */}
                  <div>
                    <h3 className="text-base font-bold text-white leading-tight">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-white/50 mt-2 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </div>
  )
}
