"use client"

import { motion } from "framer-motion"
import {
  Rocket,
  Globe,
  Brain,
  Lightbulb,
  ArrowRight,
  MapPin,
  Briefcase,
} from "lucide-react"
import { Button } from "@/components/ui/button"

const openings = [
  { title: "Senior AI Engineer", location: "Singapore", team: "AI & ML" },
  { title: "Rail Systems Architect", location: "Dubai", team: "Transit" },
  { title: "Solar Plant Director", location: "Remote", team: "Energy" },
  { title: "Blockchain Security Lead", location: "London", team: "Anti-Corruption" },
  { title: "5G Network Engineer", location: "Tokyo", team: "Telecom" },
  { title: "Embedded Systems Engineer", location: "Singapore", team: "Body Camera" },
]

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

        {/* Open positions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-16"
        >
          <h3 className="mb-8 text-center text-lg font-semibold text-white/80">
            Open Positions
          </h3>
          <div className="space-y-3">
            {openings.map((job, i) => (
              <motion.div
                key={job.title}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="group flex items-center justify-between glass rounded-xl px-5 py-4 transition-all hover:bg-white/[0.04] hover:border-[#00E5FF]/20 cursor-pointer"
              >
                <div className="flex items-center gap-4">
                  <div className="flex size-9 items-center justify-center rounded-lg bg-[#00E5FF]/5">
                    <Briefcase className="size-4 text-[#00E5FF]/60" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-white/80 group-hover:text-white transition-colors">
                      {job.title}
                    </div>
                    <div className="flex items-center gap-3 mt-0.5 text-xs text-white/30">
                      <span className="flex items-center gap-1">
                        <MapPin className="size-3" />
                        {job.location}
                      </span>
                      <span>{job.team}</span>
                    </div>
                  </div>
                </div>
                <ArrowRight className="size-4 text-white/20 transition-all group-hover:text-[#00E5FF] group-hover:translate-x-1" />
              </motion.div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Button
              variant="outline"
              className="rounded-full border-[#00E5FF]/20 text-[#00E5FF]/80 hover:bg-[#00E5FF]/10 hover:text-[#00E5FF]"
            >
              View All Positions
              <ArrowRight className="ml-1 size-4" />
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
