"use client"

import { motion } from "framer-motion"
import {
  Crown,
  Cpu,
  Leaf,
  TrendingUp,
  Shield,
  Globe,
  ArrowRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"

const teamMembers = [
  {
    name: "Dr. Elena Vasquez",
    role: "Chief Executive Officer",
    dept: "Executive",
    color: "#00E5FF",
    bio: "Former MIT AI Lab director. 20+ years in autonomous systems and smart infrastructure.",
    icon: Crown,
  },
  {
    name: "James Chen",
    role: "Chief Technology Officer",
    dept: "Engineering",
    color: "#0066FF",
    bio: "Ex-NVIDIA principal architect. Pioneer in edge AI and 5G/6G systems integration.",
    icon: Cpu,
  },
  {
    name: "Dr. Amara Osei",
    role: "Chief Sustainability Officer",
    dept: "Sustainability",
    color: "#00FF88",
    bio: "UN Climate Advisor. Leading ARTiS's net-zero 2030 initiative across all deployments.",
    icon: Leaf,
  },
  {
    name: "Raj Patel",
    role: "Chief Financial Officer",
    dept: "Finance",
    color: "#FFB800",
    bio: "Former Goldman Sachs MD. Oversaw $50B+ in infrastructure investment globally.",
    icon: TrendingUp,
  },
  {
    name: "Sarah Kim",
    role: "VP of Defense & Security",
    dept: "Security",
    color: "#EF4444",
    bio: "Ex-NSA cybersecurity director. Architect of ARTiS Anti-Corruption platform.",
    icon: Shield,
  },
  {
    name: "Michael Torres",
    role: "VP of Global Operations",
    dept: "Operations",
    color: "#8B5CF6",
    bio: "Built operations in 45+ countries. Former Siemens Smart Infrastructure lead.",
    icon: Globe,
  },
]

function getInitials(name: string): string {
  return name
    .split(" ")
    .filter((part) => !part.endsWith("."))
    .map((part) => part[0])
    .join("")
    .toUpperCase()
    .slice(0, 2)
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
}

export function OurTeam() {
  return (
    <section id="our-team" className="relative overflow-hidden py-24 sm:py-32">
      {/* Background */}
      <div className="absolute inset-0 bg-[#0A0A0F]" />
      <div className="absolute inset-0 grid-bg opacity-30" />

      {/* Radial accent */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(0,229,255,0.04)_0%,transparent_60%)]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2 className="holo-text text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Our Team
          </h2>
          <p className="mt-4 text-lg font-medium text-white/70 sm:text-xl">
            Visionaries Building the Future of Intelligent Infrastructure
          </p>
          <p className="mt-4 text-sm leading-relaxed text-white/40 sm:text-base">
            ARTiS is led by world-class executives and engineers drawn from the
            highest levels of government, defense, technology, and finance —
            united by a mission to build infrastructure that serves everyone.
          </p>
        </motion.div>

        {/* Team grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {teamMembers.map((member) => (
            <motion.div
              key={member.name}
              variants={cardVariants}
              className="group glass rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1"
              style={
                {
                  "--member-color": member.color,
                } as React.CSSProperties
              }
              whileHover={{
                boxShadow: `0 0 24px ${member.color}20, 0 0 48px ${member.color}08`,
              }}
            >
              {/* Glow border on hover */}
              <div
                className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  border: `1px solid ${member.color}30`,
                }}
              />

              <div className="relative">
                {/* Avatar */}
                <div className="flex items-start gap-4">
                  <div
                    className="flex size-20 flex-shrink-0 items-center justify-center rounded-full border"
                    style={{
                      background: `linear-gradient(135deg, ${member.color}20, ${member.color}05)`,
                      borderColor: `${member.color}20`,
                    }}
                  >
                    <span
                      className="text-lg font-bold"
                      style={{ color: member.color }}
                    >
                      {getInitials(member.name)}
                    </span>
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="text-base font-bold text-white/90 sm:text-lg">
                      {member.name}
                    </h3>
                    <p
                      className="mt-0.5 text-sm font-medium"
                      style={{ color: member.color }}
                    >
                      {member.role}
                    </p>
                  </div>
                </div>

                {/* Department badge */}
                <div className="mt-4">
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium"
                    style={{
                      background: `${member.color}10`,
                      color: `${member.color}CC`,
                      border: `1px solid ${member.color}18`,
                    }}
                  >
                    <member.icon className="size-3" />
                    {member.dept}
                  </span>
                </div>

                {/* Bio */}
                <p className="mt-4 text-sm leading-relaxed text-white/50">
                  {member.bio}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 flex flex-col items-center justify-center gap-4 text-center sm:flex-row sm:gap-6"
        >
          <p className="text-sm text-white/40 sm:text-base">
            We&apos;re always looking for exceptional talent.
          </p>
          <Button
            asChild
            className="rounded-full border-[#00E5FF]/20 bg-[#00E5FF]/10 px-6 text-sm font-medium text-[#00E5FF] transition-all hover:bg-[#00E5FF]/20 hover:text-[#00E5FF] hover:shadow-[0_0_20px_rgba(0,229,255,0.15)]"
            variant="outline"
          >
            <a href="#careers">
              View Open Positions
              <ArrowRight className="ml-1.5 size-4 transition-transform group-hover:translate-x-0.5" />
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
