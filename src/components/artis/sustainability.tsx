'use client'

import { motion } from 'framer-motion'
import { Sun, Recycle, Leaf, Train } from 'lucide-react'

const pillars = [
  {
    icon: Sun,
    title: 'Solar Energy',
    stat: '500MW+',
    description: 'deployed capacity, zero-emission power generation',
    color: '#FFB800',
  },
  {
    icon: Recycle,
    title: 'Waste-to-Energy',
    stat: '2M+ tons',
    description: 'Converting waste annually into clean power',
    color: '#00FF88',
  },
  {
    icon: Leaf,
    title: 'Carbon Reduction',
    stat: '4.2M tons',
    description: 'CO₂ eliminated through smart infrastructure',
    color: '#22C55E',
  },
  {
    icon: Train,
    title: 'Green Transit',
    stat: '50K+',
    description: 'daily car journeys replaced by ART autonomous rail',
    color: '#00E5FF',
  },
]

const impactGoals = [
  { label: 'Renewable Capacity', current: 72, target: 100, unit: '%' },
  { label: 'Carbon Neutrality', current: 58, target: 100, unit: '%' },
  { label: 'Waste Diversion', current: 85, target: 100, unit: '%' },
  { label: 'Green Transit Adoption', current: 64, target: 100, unit: '%' },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
}

export default function Sustainability() {
  return (
    <section id="sustainability" className="relative py-20 md:py-28 overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#00FF8805] to-transparent pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold holo-text mb-4">
            Sustainable Future
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Powering Tomorrow&apos;s World with Clean Energy
          </p>
        </motion.div>

        {/* Pillars Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20"
        >
          {pillars.map((pillar) => {
            const Icon = pillar.icon
            return (
              <motion.div
                key={pillar.title}
                variants={itemVariants}
                className="glass rounded-2xl p-6 group hover:glow-cyan transition-all duration-500 cursor-default"
              >
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110"
                  style={{
                    background: `${pillar.color}15`,
                    border: `1px solid ${pillar.color}30`,
                  }}
                >
                  <Icon
                    size={28}
                    style={{ color: pillar.color }}
                    strokeWidth={1.5}
                  />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {pillar.title}
                </h3>
                <p
                  className="text-2xl md:text-3xl font-bold mb-2"
                  style={{ color: pillar.color }}
                >
                  {pillar.stat}
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {pillar.description}
                </p>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Impact Bar - 2030 Goals */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="glass rounded-2xl p-6 md:p-8 glow-cyan"
        >
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-xl md:text-2xl font-bold holo-text">
                2030 Sustainability Goals
              </h3>
              <p className="text-sm text-muted-foreground mt-1">
                Progress toward our net-zero commitments
              </p>
            </div>
            <span className="text-xs font-mono text-artis-cyan bg-artis-cyan/10 px-3 py-1.5 rounded-full border border-artis-cyan/20">
              ON TRACK
            </span>
          </div>

          <div className="space-y-6">
            {impactGoals.map((goal, index) => (
              <motion.div
                key={goal.label}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-foreground">
                    {goal.label}
                  </span>
                  <span className="text-sm font-mono text-artis-cyan">
                    {goal.current}
                    {goal.unit}
                  </span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-white/5 overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    style={{
                      background: `linear-gradient(90deg, #00E5FF, #00FFD1)`,
                    }}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${goal.current}%` }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 1.2,
                      delay: 0.3 + index * 0.15,
                      ease: 'easeOut',
                    }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
