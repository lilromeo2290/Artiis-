"use client"

import { motion } from "framer-motion"
import {
  Building,
  Train,
  Sun,
  Wifi,
  Shield,
  Zap,
  BarChart3,
  Users,
} from "lucide-react"

const capabilities = [
  {
    icon: Train,
    title: "Autonomous Transit",
    desc: "AI-powered rail systems with real-time traffic optimization",
    color: "#00E5FF",
  },
  {
    icon: Sun,
    title: "Clean Energy Grid",
    desc: "Integrated solar, WTE, and smart grid management",
    color: "#FFB800",
  },
  {
    icon: Wifi,
    title: "5G/6G Coverage",
    desc: "City-wide connectivity with edge AI processing",
    color: "#8B5CF6",
  },
  {
    icon: Shield,
    title: "Anti-Corruption",
    desc: "Transparent governance with blockchain auditing",
    color: "#EF4444",
  },
  {
    icon: Building,
    title: "Modular Construction",
    desc: "Rapid-deployment smart buildings and infrastructure",
    color: "#FF6B35",
  },
  {
    icon: Zap,
    title: "Smart Utilities",
    desc: "IoT-managed water, power, and waste systems",
    color: "#00FF88",
  },
  {
    icon: BarChart3,
    title: "Data Analytics",
    desc: "Real-time city operations dashboard and insights",
    color: "#06B6D4",
  },
  {
    icon: Users,
    title: "Citizen Services",
    desc: "Digital-first government services and engagement",
    color: "#F59E0B",
  },
]

export function SmartCities() {
  return (
    <section
      id="solutions"
      className="relative overflow-hidden py-24 sm:py-32"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0F] via-[#0A0A1A] to-[#0A0A0F]" />
      <div className="absolute inset-0 grid-bg opacity-50" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2 className="holo-text text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Smart City Infrastructure
          </h2>
          <p className="mt-4 text-base text-white/50 sm:text-lg">
            End-to-end intelligent city solutions integrating transit, energy,
            connectivity, and governance into a unified digital ecosystem.
          </p>
        </motion.div>

        {/* Central visualization */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative mx-auto mt-16 flex items-center justify-center"
        >
          {/* Central hub */}
          <div className="relative flex size-48 items-center justify-center sm:size-64">
            {/* Outer rings */}
            <div className="absolute inset-0 rounded-full border border-[#00E5FF]/10" />
            <div className="absolute inset-4 rounded-full border border-[#00E5FF]/15" />
            <div className="absolute inset-8 rounded-full border border-[#00E5FF]/20 animate-pulse" />

            {/* Core */}
            <div className="relative flex size-24 items-center justify-center rounded-full bg-gradient-to-br from-[#00E5FF]/20 to-[#0066FF]/20 glow-cyan sm:size-32">
              <Zap className="size-10 text-[#00E5FF] sm:size-12" />
            </div>
          </div>
        </motion.div>

        {/* Capabilities grid */}
        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {capabilities.map((cap, i) => (
            <motion.div
              key={cap.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group glass rounded-xl p-5 transition-all hover:bg-white/[0.04]"
            >
              <div
                className="mb-3 flex size-10 items-center justify-center rounded-lg"
                style={{ backgroundColor: `${cap.color}15` }}
              >
                <cap.icon className="size-5" style={{ color: cap.color }} />
              </div>
              <h3 className="text-sm font-semibold text-white/90">
                {cap.title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-white/40">
                {cap.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
