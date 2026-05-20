"use client"

import { motion } from "framer-motion"
import {
  Rocket,
  Globe,
  Brain,
  Lightbulb,
} from "lucide-react"

const values = [
  {
    icon: Rocket,
    title: "Innovation First",
    desc: "Push the boundaries of what's possible in intelligent infrastructure",
  },
  {
    icon: Globe,
    title: "Global Impact",
    desc: "Your work directly impacts millions of citizens across 47 countries",
  },
  {
    icon: Brain,
    title: "AI-Native Culture",
    desc: "AI is not a tool here — it's the foundation of everything we build",
  },
  {
    icon: Lightbulb,
    title: "Research Freedom",
    desc: "Dedicated R&D time and $420M annual research budget to explore ideas",
  },
]

export function Careers() {
  return (
    <section id="careers" className="relative overflow-hidden py-24 sm:py-32">
      <div className="absolute inset-0 bg-[#0A0A0F]" />
      <div className="absolute inset-0 grid-bg opacity-30" />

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
            Build the Future With Us
          </h2>
          <p className="mt-4 text-base text-white/50 sm:text-lg">
            Join the team that's redefining intelligent infrastructure for
            nations worldwide.
          </p>
        </motion.div>

        {/* Values */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((val, i) => (
            <motion.div
              key={val.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass rounded-xl p-6 text-center"
            >
              <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-xl bg-[#00E5FF]/10">
                <val.icon className="size-6 text-[#00E5FF]" />
              </div>
              <h3 className="text-sm font-semibold text-white/90">
                {val.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-white/40">
                {val.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
