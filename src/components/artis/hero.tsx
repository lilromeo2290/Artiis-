"use client"

import { useEffect, useRef, useState, useCallback, useSyncExternalStore } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronDown, Play, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const headlines = [
  "Building the Intelligent Infrastructure of the Future",
  "Autonomous Transit · Renewable Energy · AI Networks",
  "Anti-Corruption Technologies for Smart Nations",
]

const HEADLINE_INTERVAL = 4500

/* ─── animated grid canvas background ─── */
function GridCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let animId: number
    let time = 0

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener("resize", resize)

    const SPACING = 60

    const draw = () => {
      time += 0.003
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      const cols = Math.ceil(canvas.width / SPACING) + 1
      const rows = Math.ceil(canvas.height / SPACING) + 1

      // vertical lines
      for (let i = 0; i < cols; i++) {
        const x = i * SPACING
        const wave = Math.sin(time + i * 0.3) * 0.5 + 0.5
        ctx.strokeStyle = `rgba(0, 229, 255, ${0.025 + wave * 0.025})`
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, canvas.height)
        ctx.stroke()
      }

      // horizontal lines
      for (let j = 0; j < rows; j++) {
        const y = j * SPACING
        const wave = Math.sin(time + j * 0.3) * 0.5 + 0.5
        ctx.strokeStyle = `rgba(0, 229, 255, ${0.025 + wave * 0.025})`
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(canvas.width, y)
        ctx.stroke()
      }

      // intersection nodes that pulse
      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const x = i * SPACING
          const y = j * SPACING
          const pulse = Math.sin(time * 2 + i * 0.5 + j * 0.5) * 0.5 + 0.5
          if (pulse > 0.7) {
            ctx.beginPath()
            ctx.arc(x, y, 1.5 * pulse, 0, Math.PI * 2)
            ctx.fillStyle = `rgba(0, 229, 255, ${pulse * 0.4})`
            ctx.fill()
          }
        }
      }

      animId = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener("resize", resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 z-0"
      aria-hidden="true"
    />
  )
}

/* ─── floating holographic panels ─── */
function FloatingPanels() {
  return (
    <>
      {/* Top-right panel */}
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.4, delay: 1.2, ease: "easeOut" }}
        className="pointer-events-none absolute right-8 top-28 hidden holo-gradient glass rounded-lg p-4 xl:block"
        style={{ width: 220 }}
      >
        <div className="mb-2 text-[10px] font-medium uppercase tracking-widest text-[#00E5FF]/60">
          Network Status
        </div>
        <div className="space-y-2">
          <div className="h-1 w-full overflow-hidden rounded-full bg-white/5">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-[#00E5FF] to-[#00FFD1]"
              initial={{ width: "0%" }}
              animate={{ width: "87%" }}
              transition={{ duration: 2, delay: 1.8, ease: "easeOut" }}
            />
          </div>
          <div className="flex justify-between text-[10px] text-white/40">
            <span>Uptime</span>
            <span className="text-[#00E5FF]">99.97%</span>
          </div>
        </div>
        <div className="mt-3 space-y-1.5">
          {["5G Active", "6G R&D", "Sat-Link"].map((item, i) => (
            <div key={item} className="flex items-center gap-2 text-[10px] text-white/50">
              <span className="inline-block size-1.5 rounded-full bg-[#00E5FF]" style={{ opacity: 1 - i * 0.25 }} />
              {item}
            </div>
          ))}
        </div>
      </motion.div>

      {/* Bottom-left panel */}
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.4, delay: 1.6, ease: "easeOut" }}
        className="pointer-events-none absolute bottom-36 left-8 hidden holo-gradient glass rounded-lg p-4 xl:block"
        style={{ width: 240 }}
      >
        <div className="mb-2 text-[10px] font-medium uppercase tracking-widest text-[#00E5FF]/60">
          Energy Output
        </div>
        <div className="flex items-end gap-1 h-10">
          {[40, 65, 50, 80, 70, 90, 55, 75, 85, 60, 95, 70].map((h, i) => (
            <motion.div
              key={i}
              className="flex-1 rounded-sm bg-gradient-to-t from-[#00E5FF]/60 to-[#00FFD1]/30"
              initial={{ height: 0 }}
              animate={{ height: `${h}%` }}
              transition={{ duration: 0.8, delay: 2 + i * 0.06, ease: "easeOut" }}
            />
          ))}
        </div>
        <div className="mt-2 flex justify-between text-[10px] text-white/40">
          <span>Solar + W2E</span>
          <span className="text-[#00FFD1]">2.4 GW</span>
        </div>
      </motion.div>

      {/* Mid-right data panel */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 2, ease: "easeOut" }}
        className="pointer-events-none absolute right-8 bottom-48 hidden holo-gradient glass rounded-lg p-4 xl:block"
        style={{ width: 200 }}
      >
        <div className="mb-2 text-[10px] font-medium uppercase tracking-widest text-[#00E5FF]/60">
          Anti-Corruption AI
        </div>
        <div className="text-2xl font-bold text-white/90">
          12,847
        </div>
        <div className="text-[10px] text-white/40">Anomalies detected</div>
        <div className="mt-2 flex items-center gap-1 text-[10px] text-[#00FFD1]">
          <span className="inline-block size-1.5 rounded-full bg-[#00FFD1] animate-pulse" />
          Live monitoring
        </div>
      </motion.div>
    </>
  )
}

/* ─── headline with AnimatePresence ─── */
function AnimatedHeadline() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % headlines.length)
    }, HEADLINE_INTERVAL)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="relative flex h-[5.5rem] items-center justify-center overflow-hidden sm:h-[7rem] md:h-[8.5rem]">
      <AnimatePresence mode="wait">
        <motion.h1
          key={index}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -30 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 flex items-center justify-center px-4 text-center text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl"
        >
          {headlines[index]}
        </motion.h1>
      </AnimatePresence>
    </div>
  )
}

/* ─── stagger container variants ─── */
const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15, delayChildren: 0.3 },
  },
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
}

/* ─── main hero ─── */
/* subscribe to nothing; return cleanup; snapshot = true after first client render */
const emptySubscribe = () => () => {}

export function Hero() {
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false)

  const scrollToNext = useCallback(() => {
    window.scrollTo({ top: window.innerHeight, behavior: "smooth" })
  }, [])

  return (
    <section id="home" className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#0A0A0F]">
      {/* Grid canvas background */}
      <GridCanvas />

      {/* Radial gradient overlays */}
      <div className="pointer-events-none absolute inset-0 z-[1]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,229,255,0.06)_0%,transparent_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(0,102,255,0.04)_0%,transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(0,255,209,0.03)_0%,transparent_50%)]" />
      </div>

      {/* Floating holographic panels */}
      <FloatingPanels />

      {/* Main content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={mounted ? "visible" : "hidden"}
        className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-4 text-center sm:px-6"
      >
        {/* Tagline badge */}
        <motion.div variants={fadeUp} className="mb-6 sm:mb-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#00E5FF]/20 bg-[#00E5FF]/5 px-4 py-1.5 text-xs font-medium tracking-wide text-[#00E5FF] sm:text-sm">
            <span className="inline-block size-1.5 rounded-full bg-[#00E5FF] animate-pulse" />
            Intelligent Infrastructure Pioneer
          </span>
        </motion.div>

        {/* Animated headline */}
        <motion.div variants={fadeUp}>
          <AnimatedHeadline />
        </motion.div>

        {/* Subtitle */}
        <motion.p
          variants={fadeUp}
          className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-white/50 sm:mt-8 sm:text-base md:text-lg"
        >
          ARTiS delivers government-grade intelligent infrastructure spanning
          autonomous rail, solar energy, waste-to-energy, 5G/6G satellite
          networks, and AI-powered anti-corruption systems.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={fadeUp}
          className="mt-8 flex flex-col items-center gap-3 sm:mt-10 sm:flex-row sm:gap-4"
        >
          <Button
            className="group rounded-full bg-[#00E5FF] px-6 py-5 text-sm font-semibold text-[#0A0A0F] shadow-[0_0_20px_rgba(0,229,255,0.25)] transition-all hover:bg-[#00E5FF]/90 hover:shadow-[0_0_40px_rgba(0,229,255,0.4)] sm:px-8 sm:text-base"
            size="lg"
          >
            Explore Technologies
            <ArrowRight className="ml-1 size-4 transition-transform group-hover:translate-x-0.5" />
          </Button>

          <Button
            variant="outline"
            className="rounded-full border-white/10 bg-transparent px-6 py-5 text-sm font-medium text-white/80 transition-all hover:border-[#00E5FF]/30 hover:bg-[#00E5FF]/5 hover:text-[#00E5FF] sm:px-8 sm:text-base"
            size="lg"
          >
            Partner With ARTiS
          </Button>

          <Button
            variant="ghost"
            className="group rounded-full px-6 py-5 text-sm font-medium text-white/60 transition-all hover:bg-white/5 hover:text-white sm:px-8 sm:text-base"
            size="lg"
          >
            <Play className="mr-1.5 size-4 fill-current transition-transform group-hover:scale-110" />
            Watch Vision Film
          </Button>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.button
        onClick={scrollToNext}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
        className="absolute bottom-8 z-10 flex flex-col items-center gap-2 text-white/30 transition-colors hover:text-[#00E5FF]"
        aria-label="Scroll down"
      >
        <span className="text-[10px] font-medium uppercase tracking-[0.2em]">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="size-5" />
        </motion.div>
      </motion.button>
    </section>
  )
}
