'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import {
  Wifi,
  Cpu,
  MapPin,
  Eye,
  Cloud,
  Radio,
  Mic,
  AlertCircle,
  Shield,
  Battery,
  HardDrive,
  Lock,
  type LucideIcon,
} from 'lucide-react'

/* ──────────────────────────── Data ──────────────────────────── */

interface Feature {
  icon: LucideIcon
  label: string
  description: string
  angle: number // degrees – where the callout radiates from the device
}

const FEATURES: Feature[] = [
  { icon: Wifi,  label: 'Native 5G Connectivity',  description: 'Real-time HD video streaming with zero latency',  angle: -60 },
  { icon: Cpu,   label: 'AI Edge Processing',      description: 'On-device AI for face/license plate blurring',  angle: -30 },
  { icon: MapPin,label: 'GPS Tracking',            description: 'Precision location with geofencing capabilities', angle: 0   },
  { icon: Eye,   label: 'Night Vision',            description: 'Infrared and low-light enhanced recording',     angle: 30  },
  { icon: Cloud, label: 'Cloud Evidence Sync',      description: 'AES-256 encrypted automatic upload',            angle: 60  },
  { icon: Radio, label: 'Real-time Dispatch',       description: 'Push-to-Talk with live location sharing',       angle: 120 },
  { icon: Mic,   label: 'Voice Commands',           description: 'Hands-free operation with AI speech recognition',angle: 150 },
  { icon: AlertCircle, label: 'Incident Auto-Tag',  description: 'AI automatic incident detection and tagging',   angle: 180 },
]

interface SpecRow {
  icon: LucideIcon
  label: string
  value: string
}

const SPECS: SpecRow[] = [
  { icon: Eye,      label: 'Video',       value: '4K @ 60fps / 1080p @ 120fps' },
  { icon: HardDrive,label: 'Storage',     value: '256GB encrypted + cloud'      },
  { icon: Battery,  label: 'Battery',     value: '18-hour continuous operation'  },
  { icon: Lock,     label: 'Encryption',  value: 'AES-256 at rest, TLS 1.3 in transit' },
  { icon: Wifi,     label: 'Connectivity',value: '5G NR, Wi-Fi 6E, Bluetooth 5.3' },
  { icon: Shield,   label: 'Rating',      value: 'IP68 / MIL-STD-810H'          },
  { icon: Cpu,      label: 'AI',          value: 'On-device NPU, 15 TOPS'        },
]

/* ──────────────────────── Sub-components ──────────────────────── */

function FeatureCallout({
  feature,
  index,
  inView,
}: {
  feature: Feature
  index: number
  inView: boolean
}) {
  const Icon = feature.icon

  // Calculate callout endpoint based on angle
  const radius = 190
  const rad = (feature.angle * Math.PI) / 180
  const ex = Math.cos(rad) * radius
  const ey = Math.sin(rad) * radius

  // Small dot at device edge
  const dotRadius = 75
  const dx = Math.cos(rad) * dotRadius
  const dy = Math.sin(rad) * dotRadius

  // Label position (further out)
  const labelRadius = 240
  const lx = Math.cos(rad) * labelRadius
  const ly = Math.sin(rad) * labelRadius

  const isLeft = ex < 0

  return (
    <motion.g
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 0.6, delay: index * 0.12 }}
    >
      {/* Connector line from device edge to callout */}
      <line
        x1={dx}
        y1={dy}
        x2={ex}
        y2={ey}
        stroke="#00E5FF"
        strokeWidth={1}
        strokeDasharray="4 3"
        opacity={0.5}
      />
      {/* Dot on device edge */}
      <circle cx={dx} cy={dy} r={3} fill="#00E5FF" opacity={0.8} />

      {/* Callout circle endpoint */}
      <circle
        cx={ex}
        cy={ey}
        r={6}
        fill="rgba(0,229,255,0.15)"
        stroke="#00E5FF"
        strokeWidth={1}
      />
      <circle cx={ex} cy={ey} r={2.5} fill="#00E5FF" />

      {/* Label group */}
      <foreignObject
        x={isLeft ? lx - 170 : lx - 10}
        y={ly - 28}
        width={180}
        height={60}
      >
        <div className="flex items-start gap-2 text-left">
          <div className="mt-0.5 flex-shrink-0 rounded-md bg-[#00E5FF]/10 p-1.5">
            <Icon className="h-3.5 w-3.5 text-[#00E5FF]" />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-semibold text-[#00E5FF] leading-tight">
              {feature.label}
            </p>
            <p className="text-[9px] text-white/50 leading-snug mt-0.5">
              {feature.description}
            </p>
          </div>
        </div>
      </foreignObject>
    </motion.g>
  )
}

function BodyCameraDevice() {
  return (
    <motion.g
      initial={{ scale: 0.85, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
    >
      {/* Device body glow */}
      <defs>
        <filter id="deviceGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="8" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
        <radialGradient id="lensGradient" cx="50%" cy="40%" r="50%">
          <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.3" />
          <stop offset="70%" stopColor="#0A1A2F" />
          <stop offset="100%" stopColor="#0D0D1A" />
        </radialGradient>
        <linearGradient id="bodyGradient" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1E2A3A" />
          <stop offset="50%" stopColor="#141C28" />
          <stop offset="100%" stopColor="#0E141E" />
        </linearGradient>
      </defs>

      {/* Glow halo behind device */}
      <ellipse cx="0" cy="0" rx="70" ry="50" fill="#00E5FF" opacity={0.06}>
        <animate
          attributeName="opacity"
          values="0.04;0.1;0.04"
          dur="3s"
          repeatCount="indefinite"
        />
      </ellipse>

      {/* Main body – rectangular device */}
      <rect
        x="-55"
        y="-70"
        width="110"
        height="140"
        rx="8"
        ry="8"
        fill="url(#bodyGradient)"
        stroke="#00E5FF"
        strokeWidth={0.8}
        strokeOpacity={0.3}
      />

      {/* Top bezel strip */}
      <rect
        x="-48"
        y="-64"
        width="96"
        height="16"
        rx="3"
        fill="#0D1520"
        stroke="#00E5FF"
        strokeWidth={0.4}
        strokeOpacity={0.2}
      />

      {/* Lens housing – outer ring */}
      <circle
        cx="0"
        cy="-10"
        r="28"
        fill="#0A1018"
        stroke="#00E5FF"
        strokeWidth={0.6}
        strokeOpacity={0.4}
      />

      {/* Lens housing – inner ring */}
      <circle
        cx="0"
        cy="-10"
        r="22"
        fill="url(#lensGradient)"
        stroke="#00E5FF"
        strokeWidth={0.4}
        strokeOpacity={0.2}
      />

      {/* Lens reflection */}
      <circle cx="-6" cy="-16" r="4" fill="white" opacity={0.08} />

      {/* Lens center dot */}
      <circle cx="0" cy="-10" r="3" fill="#00E5FF" opacity={0.6}>
        <animate
          attributeName="opacity"
          values="0.3;0.8;0.3"
          dur="2s"
          repeatCount="indefinite"
        />
      </circle>

      {/* Recording indicator */}
      <circle cx="35" cy="-56" r="3" fill="#FF3B3B">
        <animate
          attributeName="opacity"
          values="1;0.3;1"
          dur="1.5s"
          repeatCount="indefinite"
        />
      </circle>

      {/* Button 1 – record */}
      <rect
        x="-45"
        y="30"
        width="22"
        height="10"
        rx="2"
        fill="#1A2535"
        stroke="#00E5FF"
        strokeWidth={0.4}
        strokeOpacity={0.3}
      />

      {/* Button 2 – mode */}
      <rect
        x="-18"
        y="30"
        width="22"
        height="10"
        rx="2"
        fill="#1A2535"
        stroke="#00E5FF"
        strokeWidth={0.4}
        strokeOpacity={0.3}
      />

      {/* Button 3 – PTT */}
      <rect
        x="9"
        y="30"
        width="22"
        height="10"
        rx="2"
        fill="#1A2535"
        stroke="#00E5FF"
        strokeWidth={0.4}
        strokeOpacity={0.3}
      />

      {/* Status display strip */}
      <rect
        x="-42"
        y="50"
        width="84"
        height="14"
        rx="2"
        fill="#0A1018"
        stroke="#00E5FF"
        strokeWidth={0.3}
        strokeOpacity={0.2}
      />
      {/* Simulated text on display */}
      <text
        x="0"
        y="60"
        textAnchor="middle"
        fill="#00E5FF"
        fontSize="6"
        fontFamily="monospace"
        opacity={0.7}
      >
        REC 4K 60fps ● 5G
      </text>

      {/* ARTiS branding */}
      <text
        x="0"
        y="-42"
        textAnchor="middle"
        fill="#00E5FF"
        fontSize="5.5"
        fontFamily="monospace"
        fontWeight="bold"
        letterSpacing="2"
        opacity={0.5}
      >
        ARTiS
      </text>

      {/* Clip mount at top */}
      <rect
        x="-20"
        y="-80"
        width="40"
        height="12"
        rx="2"
        fill="#1A2535"
        stroke="#00E5FF"
        strokeWidth={0.3}
        strokeOpacity={0.2}
      />
      <rect
        x="-15"
        y="-88"
        width="30"
        height="10"
        rx="2"
        fill="#141C28"
        stroke="#00E5FF"
        strokeWidth={0.3}
        strokeOpacity={0.15}
      />
    </motion.g>
  )
}

function SpecPanel({ spec, index, inView }: { spec: SpecRow; index: number; inView: boolean }) {
  const Icon = spec.icon
  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
      transition={{ duration: 0.5, delay: 0.6 + index * 0.08 }}
      className="flex items-center gap-3 py-2.5 px-3 rounded-lg glass group hover:bg-white/[0.05] transition-colors"
    >
      <div className="flex-shrink-0 w-8 h-8 rounded-md bg-[#00E5FF]/10 flex items-center justify-center group-hover:bg-[#00E5FF]/20 transition-colors">
        <Icon className="h-4 w-4 text-[#00E5FF]" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-[10px] uppercase tracking-widest text-white/40 font-medium">
          {spec.label}
        </p>
        <p className="text-xs text-white/80 font-mono truncate">{spec.value}</p>
      </div>
    </motion.div>
  )
}

function FeatureCard({
  feature,
  index,
  inView,
}: {
  feature: Feature
  index: number
  inView: boolean
}) {
  const Icon = feature.icon
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="flex items-start gap-3 p-3 rounded-lg glass hover:bg-white/[0.05] transition-colors group"
    >
      <div className="flex-shrink-0 w-9 h-9 rounded-lg bg-[#00E5FF]/10 flex items-center justify-center group-hover:bg-[#00E5FF]/20 transition-colors">
        <Icon className="h-4 w-4 text-[#00E5FF]" />
      </div>
      <div className="min-w-0">
        <p className="text-sm font-semibold text-white/90 group-hover:text-[#00E5FF] transition-colors">
          {feature.label}
        </p>
        <p className="text-xs text-white/50 mt-0.5 leading-relaxed">
          {feature.description}
        </p>
      </div>
    </motion.div>
  )
}

/* ──────────────────────── Main Component ──────────────────────── */

export default function BodyCamera() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const inView = useInView(sectionRef, { once: true, margin: '-80px' })

  return (
    <section
      id="body-camera"
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-[#0A0A0F] grid-bg"
    >
      {/* Top accent line */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[#00E5FF]/40 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-32">
        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12 lg:mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass text-[10px] uppercase tracking-[0.2em] text-[#00E5FF] mb-6"
          >
            <Shield className="h-3 w-3" />
            Law Enforcement Grade
          </motion.div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold holo-text leading-tight">
            ARTiS Smart AI Body Camera
          </h2>

          <p className="mt-4 text-base sm:text-lg text-white/50 max-w-xl mx-auto">
            Next-Generation Law Enforcement Technology
          </p>
        </motion.div>

        {/* ── Main Content Grid ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left – Device Visualization */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative flex items-center justify-center"
          >
            {/* Ambient background glow */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-[400px] h-[400px] rounded-full bg-[#00E5FF]/[0.04] blur-[100px]" />
            </div>

            {/* SVG with device and callouts */}
            <svg
              viewBox="-320 -220 640 440"
              className="w-full max-w-[640px] h-auto"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Subtle center crosshair */}
              <line x1="-320" y1="0" x2="320" y2="0" stroke="#00E5FF" strokeWidth={0.3} strokeOpacity={0.06} />
              <line x1="0" y1="-220" x2="0" y2="220" stroke="#00E5FF" strokeWidth={0.3} strokeOpacity={0.06} />

              {/* Device */}
              <BodyCameraDevice />

              {/* Feature callouts */}
              {FEATURES.map((f, i) => (
                <FeatureCallout key={f.label} feature={f} index={i} inView={inView} />
              ))}
            </svg>
          </motion.div>

          {/* Right – Features & Specs */}
          <div className="space-y-8">
            {/* Feature grid */}
            <div>
              <motion.h3
                initial={{ opacity: 0, x: 20 }}
                animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="text-xs uppercase tracking-[0.2em] text-[#00E5FF]/70 mb-4 font-semibold flex items-center gap-2"
              >
                <Cpu className="h-3.5 w-3.5" />
                Core Capabilities
              </motion.h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {FEATURES.map((f, i) => (
                  <FeatureCard key={f.label} feature={f} index={i} inView={inView} />
                ))}
              </div>
            </div>

            {/* Tech Specs Panel */}
            <div>
              <motion.h3
                initial={{ opacity: 0, x: 20 }}
                animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="text-xs uppercase tracking-[0.2em] text-[#00E5FF]/70 mb-4 font-semibold flex items-center gap-2"
              >
                <Shield className="h-3.5 w-3.5" />
                Technical Specifications
              </motion.h3>

              <motion.div
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 0.6, delay: 0.55 }}
                className="rounded-xl p-4 glass glow-cyan"
              >
                {/* Military spec header */}
                <div className="flex items-center justify-between mb-3 pb-3 border-b border-white/[0.06]">
                  <span className="text-[10px] uppercase tracking-[0.15em] text-white/30 font-mono">
                    MIL-SPEC DATA SHEET
                  </span>
                  <span className="text-[10px] uppercase tracking-widest text-[#00E5FF]/50 font-mono">
                    REV 4.2
                  </span>
                </div>

                <div className="space-y-1">
                  {SPECS.map((s, i) => (
                    <SpecPanel key={s.label} spec={s} index={i} inView={inView} />
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* ── Bottom Accent ── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="mt-16 flex items-center justify-center gap-6 text-[10px] uppercase tracking-[0.15em] text-white/20"
        >
          <span className="flex items-center gap-1.5">
            <Shield className="h-3 w-3 text-[#00E5FF]/40" />
            IP68
          </span>
          <span className="w-1 h-1 rounded-full bg-white/10" />
          <span className="flex items-center gap-1.5">
            <Lock className="h-3 w-3 text-[#00E5FF]/40" />
            AES-256
          </span>
          <span className="w-1 h-1 rounded-full bg-white/10" />
          <span className="flex items-center gap-1.5">
            <Cpu className="h-3 w-3 text-[#00E5FF]/40" />
            15 TOPS NPU
          </span>
          <span className="w-1 h-1 rounded-full bg-white/10" />
          <span className="flex items-center gap-1.5">
            <Wifi className="h-3 w-3 text-[#00E5FF]/40" />
            5G NR
          </span>
        </motion.div>
      </div>

      {/* Bottom accent line */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[#00E5FF]/40 to-transparent" />
    </section>
  )
}
