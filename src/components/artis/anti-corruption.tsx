'use client'

import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  Shield,
  Eye,
  Lock,
  Activity,
  AlertTriangle,
  FileCheck,
  ChevronRight,
  Radar,
  CheckCircle2,
  Wifi,
  Cpu,
} from 'lucide-react'

/* ───────────────────────── helpers ───────────────────────── */

function AnimatedCounter({ target, duration = 2000 }: { target: number; duration?: number }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (!inView) return
    let start = 0
    const step = target / (duration / 16)
    const id = setInterval(() => {
      start += step
      if (start >= target) {
        setCount(target)
        clearInterval(id)
      } else {
        setCount(Math.floor(start))
      }
    }, 16)
    return () => clearInterval(id)
  }, [inView, target, duration])

  return <span ref={ref}>{count.toLocaleString()}</span>
}

/* ───────────────────────── data ──────────────────────────── */

const features = [
  {
    icon: Shield,
    title: 'AI Fraud Detection',
    desc: 'Real-time pattern recognition across government transactions',
  },
  {
    icon: Lock,
    title: 'Blockchain Integrity',
    desc: 'Immutable audit trails with cryptographic verification',
  },
  {
    icon: Eye,
    title: 'Smart Surveillance',
    desc: 'AI-powered monitoring of procurement and financial flows',
  },
  {
    icon: Activity,
    title: 'Predictive Analytics',
    desc: 'Machine learning models that identify corruption risks before they materialize',
  },
  {
    icon: FileCheck,
    title: 'Secure Reporting',
    desc: 'Encrypted whistleblower platform with anonymous tip submission',
  },
  {
    icon: AlertTriangle,
    title: 'Government Transparency',
    desc: 'Real-time public dashboards for budget and spending oversight',
  },
]

const barData = [
  { label: 'Jan', value: 23 },
  { label: 'Feb', value: 41 },
  { label: 'Mar', value: 18 },
  { label: 'Apr', value: 56 },
  { label: 'May', value: 34 },
  { label: 'Jun', value: 72 },
]

const blockchainItems = [
  'Ledger sync: verified',
  'Hash integrity: confirmed',
  'Consensus: 100% nodes',
  'Audit trail: sealed',
]

/* ───────────────────────── sub-components ────────────────── */

function FeatureCard({
  feature,
  index,
}: {
  feature: (typeof features)[number]
  index: number
}) {
  const Icon = feature.icon
  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group flex items-start gap-4 rounded-xl p-4 transition-colors hover:bg-white/[0.03]"
    >
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#00E5FF]/20 bg-[#00E5FF]/10 text-[#00E5FF] transition-all group-hover:border-[#00E5FF]/40 group-hover:shadow-[0_0_16px_rgba(0,229,255,0.2)]">
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <h4 className="text-sm font-semibold text-white">{feature.title}</h4>
        <p className="mt-1 text-xs leading-relaxed text-white/50">{feature.desc}</p>
      </div>
    </motion.div>
  )
}

/* ── Threat Level Indicator ── */
function ThreatLevel() {
  const [level, setLevel] = useState(2)

  useEffect(() => {
    const id = setInterval(() => {
      setLevel((prev) => (prev >= 4 ? 1 : prev + 1))
    }, 3000)
    return () => clearInterval(id)
  }, [])

  const colors = ['#22c55e', '#eab308', '#f97316', '#ef4444']
  const labels = ['LOW', 'GUARDED', 'ELEVATED', 'HIGH']

  return (
    <div className="glass-strong rounded-xl p-4 scanline">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-[10px] font-mono uppercase tracking-widest text-white/40">
          Threat Level
        </span>
        <span className="flex items-center gap-1 text-[10px] font-mono text-white/30">
          <Wifi className="h-3 w-3 animate-pulse" /> LIVE
        </span>
      </div>
      <div className="flex gap-2">
        {[0, 1, 2, 3].map((i) => (
          <motion.div
            key={i}
            className="h-3 flex-1 rounded-full"
            animate={{
              backgroundColor: i <= level ? colors[level] : 'rgba(255,255,255,0.06)',
              boxShadow:
                i <= level
                  ? `0 0 12px ${colors[level]}44, 0 0 4px ${colors[level]}66`
                  : 'none',
            }}
            transition={{ duration: 0.6 }}
          />
        ))}
      </div>
      <motion.p
        key={level}
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-2 text-xs font-mono font-bold"
        style={{ color: colors[level] }}
      >
        {labels[level]}
      </motion.p>
    </div>
  )
}

/* ── Flagged Transactions Bar Chart ── */
function FlaggedChart() {
  const max = Math.max(...barData.map((d) => d.value))
  return (
    <div className="glass-strong rounded-xl p-4 scanline">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-[10px] font-mono uppercase tracking-widest text-white/40">
          Transactions Flagged
        </span>
        <span className="text-[10px] font-mono text-[#00E5FF]/60">2024</span>
      </div>
      <div className="flex items-end gap-2">
        {barData.map((d, i) => (
          <div key={d.label} className="flex flex-1 flex-col items-center gap-1">
            <motion.div
              initial={{ height: 0 }}
              whileInView={{ height: `${(d.value / max) * 80}px` }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="w-full rounded-t-sm"
              style={{
                background: `linear-gradient(to top, #0066FF, #00E5FF)`,
                opacity: 0.7 + (d.value / max) * 0.3,
                boxShadow: '0 0 8px rgba(0,229,255,0.15)',
              }}
            />
            <span className="text-[9px] font-mono text-white/30">{d.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ── Blockchain Integrity Panel ── */
function BlockchainPanel() {
  return (
    <div className="glass-strong rounded-xl p-4 scanline">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-[10px] font-mono uppercase tracking-widest text-white/40">
          Blockchain Integrity
        </span>
        <Cpu className="h-3 w-3 text-[#00E5FF]/40" />
      </div>
      <ul className="space-y-2">
        {blockchainItems.map((item, i) => (
          <motion.li
            key={item}
            initial={{ opacity: 0, x: 10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.12 }}
            className="flex items-center gap-2"
          >
            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
            <span className="text-[11px] font-mono text-white/60">{item}</span>
          </motion.li>
        ))}
      </ul>
    </div>
  )
}

/* ── Scanning Radar ── */
function RadarSweep() {
  return (
    <div className="glass-strong rounded-xl p-4 flex flex-col items-center scanline">
      <span className="mb-3 text-[10px] font-mono uppercase tracking-widest text-white/40">
        Active Scan
      </span>
      <div className="relative h-28 w-28">
        {/* concentric rings */}
        {[0.33, 0.66, 1].map((s, i) => (
          <div
            key={i}
            className="absolute inset-0 m-auto rounded-full border border-[#00E5FF]/10"
            style={{ width: `${s * 100}%`, height: `${s * 100}%` }}
          />
        ))}
        {/* cross-hairs */}
        <div className="absolute inset-0 m-auto h-px w-full bg-[#00E5FF]/10" />
        <div className="absolute inset-0 m-auto h-full w-px bg-[#00E5FF]/10" />
        {/* sweep */}
        <motion.div
          className="absolute inset-0"
          style={{ originX: '50%', originY: '50%' }}
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
        >
          <div
            className="absolute left-1/2 top-1/2 h-1/2 w-1/2 -translate-x-1/2 origin-bottom"
            style={{
              background: 'conic-gradient(from 0deg, transparent 0%, rgba(0,229,255,0.25) 100%)',
              borderRadius: '50% 50% 0 0',
            }}
          />
        </motion.div>
        {/* centre dot */}
        <div className="absolute inset-0 m-auto h-2 w-2 rounded-full bg-[#00E5FF] shadow-[0_0_10px_rgba(0,229,255,0.6)]" />
      </div>
      <motion.p
        className="mt-2 text-[10px] font-mono text-[#00E5FF]/70"
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        SCANNING...
      </motion.p>
    </div>
  )
}

/* ── Live Counters ── */
function LiveCounters() {
  return (
    <div className="glass-strong rounded-xl p-4 scanline">
      <div className="mb-3 flex items-center gap-2">
        <Radar className="h-3.5 w-3.5 text-[#00E5FF]/60" />
        <span className="text-[10px] font-mono uppercase tracking-widest text-white/40">
          Live Intelligence
        </span>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {[
          { label: 'Scanned Txns', value: 1284930 },
          { label: 'Risk Alerts', value: 847 },
          { label: 'Nodes Active', value: 2456 },
          { label: 'Cases Opened', value: 123 },
        ].map((item) => (
          <div key={item.label}>
            <p className="text-lg font-bold tabular-nums text-[#00E5FF]">
              <AnimatedCounter target={item.value} duration={2200} />
            </p>
            <p className="text-[9px] font-mono uppercase text-white/30">{item.label}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ───────────────────────── main component ────────────────── */

export default function AntiCorruption() {
  const sectionRef = useRef<HTMLElement>(null)

  return (
    <section
      id="anti-corruption"
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-[#0A0A0F] py-20 md:py-28"
    >
      {/* background grid */}
      <div className="pointer-events-none absolute inset-0 grid-bg animate-grid-flow opacity-60" />

      {/* subtle radial glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 h-[600px] w-[900px] opacity-20"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(0,102,255,0.3) 0%, rgba(0,229,255,0.1) 40%, transparent 70%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14 text-center"
        >
          <h2 className="holo-text text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl">
            Anti-Corruption Intelligence Platform
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/40 sm:text-base">
            Government-Grade Transparency &amp; Fraud Detection Systems
          </p>
          <div className="mx-auto mt-6 h-px w-40 bg-gradient-to-r from-transparent via-[#00E5FF]/40 to-transparent" />
        </motion.div>

        {/* ── Two-column layout ── */}
        <div className="flex flex-col gap-12 lg:flex-row lg:gap-8">
          {/* LEFT — Features */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex-1"
          >
            <div className="mb-6 flex items-center gap-2">
              <Shield className="h-5 w-5 text-[#00E5FF]" />
              <span className="text-xs font-mono uppercase tracking-widest text-[#00E5FF]/70">
                Core Capabilities
              </span>
            </div>

            <div className="space-y-1">
              {features.map((f, i) => (
                <FeatureCard key={f.title} feature={f} index={i} />
              ))}
            </div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="mt-8 flex items-center gap-3"
            >
              <button className="group inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#0066FF] to-[#00E5FF] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_20px_rgba(0,229,255,0.25)] transition-shadow hover:shadow-[0_0_30px_rgba(0,229,255,0.4)]">
                Access Platform
                <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>
              <button className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-5 py-2.5 text-sm font-medium text-white/60 transition-colors hover:border-[#00E5FF]/30 hover:text-white">
                Request Demo
              </button>
            </motion.div>
          </motion.div>

          {/* RIGHT — Dashboard Mockup */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex-1"
          >
            {/* outer frame */}
            <div className="rounded-2xl border border-white/[0.06] bg-[#0d0d18] p-3 shadow-[0_0_60px_rgba(0,229,255,0.06)]">
              {/* top bar */}
              <div className="mb-3 flex items-center justify-between rounded-lg bg-white/[0.03] px-4 py-2">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-red-500/70" />
                  <span className="h-2 w-2 rounded-full bg-yellow-500/70" />
                  <span className="h-2 w-2 rounded-full bg-green-500/70" />
                </div>
                <span className="text-[10px] font-mono text-white/25">
                  ARTiS INTELLIGENCE CONSOLE v4.2
                </span>
                <div className="flex items-center gap-1">
                  <motion.div
                    className="h-1.5 w-1.5 rounded-full bg-[#00E5FF]"
                    animate={{ opacity: [1, 0.3, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  />
                  <span className="text-[9px] font-mono text-[#00E5FF]/50">ONLINE</span>
                </div>
              </div>

              {/* dashboard grid */}
              <div className="grid gap-3 sm:grid-cols-2">
                <ThreatLevel />
                <RadarSweep />
                <FlaggedChart />
                <BlockchainPanel />
              </div>

              {/* full-width counters */}
              <div className="mt-3">
                <LiveCounters />
              </div>

              {/* scanning line overlay */}
              <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
                <motion.div
                  className="absolute left-0 right-0 h-px"
                  style={{
                    background:
                      'linear-gradient(90deg, transparent, rgba(0,229,255,0.4), transparent)',
                  }}
                  animate={{ top: ['0%', '100%'] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
