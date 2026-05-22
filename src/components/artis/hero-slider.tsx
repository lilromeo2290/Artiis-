"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import NextImage from "next/image"
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react"

const slides = [
  { src: "/slider/slide-1.jpeg", alt: "ARTiS Infrastructure Project 1" },
  { src: "/slider/slide-2.jpeg", alt: "ARTiS Infrastructure Project 2" },
  { src: "/slider/slide-3.jpeg", alt: "ARTiS Infrastructure Project 3" },
  { src: "/slider/slide-4.jpeg", alt: "ARTiS Infrastructure Project 4" },
  { src: "/slider/slide-5.jpeg", alt: "ARTiS Infrastructure Project 5" },
  { src: "/slider/slide-6.jpeg", alt: "ARTiS Infrastructure Project 6" },
  { src: "/slider/slide-7.jpeg", alt: "ARTiS Infrastructure Project 7" },
]

const AUTO_PLAY_INTERVAL = 5000

export function HeroSlider() {
  const [current, setCurrent] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)
  const [direction, setDirection] = useState(1) // 1 = forward, -1 = backward
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  const goTo = useCallback(
    (index: number, dir?: number) => {
      setDirection(dir ?? (index > current ? 1 : -1))
      setCurrent(index)
    },
    [current]
  )

  const goNext = useCallback(() => {
    setDirection(1)
    setCurrent((prev) => (prev + 1) % slides.length)
  }, [])

  const goPrev = useCallback(() => {
    setDirection(-1)
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length)
  }, [])

  // Auto-play
  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(goNext, AUTO_PLAY_INTERVAL)
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [isPlaying, goNext])

  // Pause on hover / resume on leave
  const pause = useCallback(() => setIsPlaying(false), [])
  const resume = useCallback(() => setIsPlaying(true), [])

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? "100%" : "-100%",
      opacity: 0.6,
      scale: 1.05,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: { duration: 0.8, ease: [0.25, 0.4, 0.25, 1] },
    },
    exit: (dir: number) => ({
      x: dir > 0 ? "-100%" : "100%",
      opacity: 0,
      scale: 0.95,
      transition: { duration: 0.8, ease: [0.25, 0.4, 0.25, 1] },
    }),
  }

  return (
    <div
      className="absolute inset-0 z-0 overflow-hidden"
      onMouseEnter={pause}
      onMouseLeave={resume}
    >
      {/* Slide images */}
      <AnimatePresence initial={false} custom={direction} mode="popLayout">
        <motion.div
          key={current}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          className="absolute inset-0"
        >
          <NextImage
            src={slides[current].src}
            alt={slides[current].alt}
            fill
            className="object-cover"
            priority={current === 0}
            sizes="100vw"
          />
        </motion.div>
      </AnimatePresence>

      {/* Subtle overlay for text readability */}
      <div className="absolute inset-0 bg-[#0A0A0F]/20 z-[1]" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0F]/70 via-transparent to-transparent z-[1]" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0F]/25 via-transparent to-[#0A0A0F]/25 z-[1]" />

      {/* Previous / Next arrows */}
      <button
        onClick={goPrev}
        className="absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 z-[3] flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-white/[0.08] bg-white/[0.04] backdrop-blur-md text-white/60 transition-all hover:border-[#00E5FF]/30 hover:bg-[#00E5FF]/10 hover:text-[#00E5FF] hover:shadow-[0_0_20px_rgba(0,229,255,0.15)]"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
      </button>
      <button
        onClick={goNext}
        className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 z-[3] flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-white/[0.08] bg-white/[0.04] backdrop-blur-md text-white/60 transition-all hover:border-[#00E5FF]/30 hover:bg-[#00E5FF]/10 hover:text-[#00E5FF] hover:shadow-[0_0_20px_rgba(0,229,255,0.15)]"
        aria-label="Next slide"
      >
        <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
      </button>

      {/* Bottom controls: dots + play/pause */}
      <div className="absolute bottom-8 sm:bottom-10 left-1/2 -translate-x-1/2 z-[3] flex items-center gap-3">
        {/* Dot indicators */}
        <div className="flex items-center gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className="group relative flex items-center justify-center"
              aria-label={`Go to slide ${i + 1}`}
            >
              {i === current ? (
                <motion.div
                  layoutId="slider-dot"
                  className="w-8 h-2 rounded-full bg-[#00E5FF]"
                  style={{
                    boxShadow: "0 0 10px rgba(0, 229, 255, 0.5)",
                  }}
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              ) : (
                <div className="w-2 h-2 rounded-full bg-white/30 transition-all group-hover:bg-white/60" />
              )}
            </button>
          ))}
        </div>

        {/* Play/Pause toggle */}
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className="flex items-center justify-center w-8 h-8 rounded-full border border-white/[0.08] bg-white/[0.04] text-white/40 transition-all hover:text-[#00E5FF] hover:border-[#00E5FF]/20"
          aria-label={isPlaying ? "Pause slideshow" : "Play slideshow"}
        >
          {isPlaying ? (
            <Pause className="w-3 h-3" />
          ) : (
            <Play className="w-3 h-3 fill-current" />
          )}
        </button>
      </div>

      {/* Slide counter */}
      <div className="absolute top-6 right-6 z-[3] hidden sm:flex items-center gap-1.5 text-xs font-medium text-white/30">
        <span className="text-[#00E5FF] tabular-nums">{String(current + 1).padStart(2, "0")}</span>
        <span>/</span>
        <span className="tabular-nums">{String(slides.length).padStart(2, "0")}</span>
      </div>
    </div>
  )
}
