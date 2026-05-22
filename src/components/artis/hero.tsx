"use client"

import { useEffect, useRef, useState, useCallback, useSyncExternalStore } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronDown, Play, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { HeroSlider } from "@/components/artis/hero-slider"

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
      {/* Image slider background */}
      <HeroSlider />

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
