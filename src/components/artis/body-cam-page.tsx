"use client"

import { motion } from "framer-motion"
import { ArrowLeft, Camera, Shield, Radio, Eye, Lock, FileCheck, Scale } from "lucide-react"
import { usePageStore } from "@/store/page-store"

const ACCENT = "#06B6D4"

const features = [
  {
    icon: Camera,
    title: "5G Body-Mounted Camera",
    description: "Ruggedized body cameras with native 5G connectivity — capturing every encounter in HD with real-time streaming to secure cloud storage.",
  },
  {
    icon: Radio,
    title: "Real-Time AI Streaming",
    description: "On-device AI analyzes footage in real time, flagging policy violations, use-of-force events, and suspicious behavior as they happen.",
  },
  {
    icon: Lock,
    title: "Blockchain-Verified Evidence",
    description: "Every frame is cryptographically hashed and recorded on an immutable blockchain ledger — ensuring tamper-proof chain of custody from capture to courtroom.",
  },
  {
    icon: Eye,
    title: "Corruption Evidence Capture",
    description: "Continuous recording with no officer ability to delete or edit — creating an unbreakable record that exposes misconduct and protects the innocent.",
  },
  {
    icon: FileCheck,
    title: "Cloud Evidence Management",
    description: "Centralized, encrypted cloud platform for evidence storage, retrieval, and audit — accessible only to authorized investigators and judiciary.",
  },
  {
    icon: Scale,
    title: "Systemic Reform Through Technology",
    description: "Eliminating police corruption and institutional misconduct — delivering transparency, justice, and public trust through technology and systemic reform.",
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

export function BodyCamPage() {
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

        {/* Body Cam description */}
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
              <Camera className="w-7 h-7" style={{ color: ACCENT }} />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight holo-text">
                Stop Corruption Body Cam
              </h1>
              <p className="text-sm sm:text-base text-white/40 mt-1">
                Anti-Corruption Integrity Systems
              </p>
            </div>
          </div>
          <p className="text-base sm:text-lg leading-relaxed text-white/60 max-w-3xl">
            Development cannot thrive where corruption festers. ARTiS is pioneering intelligent accountability systems designed to eliminate police corruption and institutional misconduct — delivering transparency, justice, and public trust through technology and systemic reform.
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
