"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Building2, ArrowLeft, X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react"
import NextImage from "next/image"

/* ─── Data ─── */

interface GalleryImage {
  filename: string
  path: string
}

/* ─── Accent color ─── */

const ACCENT = "#FF6B35"
const FOLDER = "rbm/pictures"

/* ─── Animation variants ─── */

const headerVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.25, 0.4, 0.25, 1] },
  },
}

const cardVariants = {
  hidden: { opacity: 0, scale: 0.9, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.5,
      delay: i * 0.06,
      ease: [0.25, 0.4, 0.25, 1],
    },
  }),
}

/* ─── Lightbox / Slideshow ─── */

function Lightbox({
  images,
  initialIndex,
  onClose,
}: {
  images: GalleryImage[]
  initialIndex: number
  onClose: () => void
}) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex)
  const [direction, setDirection] = useState(0)

  const goNext = useCallback(() => {
    setDirection(1)
    setCurrentIndex((prev) => (prev + 1) % images.length)
  }, [images.length])

  const goPrev = useCallback(() => {
    setDirection(-1)
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length)
  }, [images.length])

  // Keyboard navigation
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
      if (e.key === "ArrowRight" || e.key === "Right") goNext()
      if (e.key === "ArrowLeft" || e.key === "Left") goPrev()
    }
    window.addEventListener("keydown", handleKey)
    document.body.style.overflow = "hidden"
    return () => {
      window.removeEventListener("keydown", handleKey)
      document.body.style.overflow = ""
    }
  }, [onClose, goNext, goPrev])

  // Touch/swipe support
  const touchStartX = useRef(0)
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX
  }
  const handleTouchEnd = (e: React.TouchEvent) => {
    const diff = touchStartX.current - e.changedTouches[0].clientX
    if (Math.abs(diff) > 50) {
      if (diff > 0) goNext()
      else goPrev()
    }
  }

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 300 : -300,
      opacity: 0,
      scale: 0.95,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -300 : 300,
      opacity: 0,
      scale: 0.95,
    }),
  }

  const currentImage = images[currentIndex]

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[200] flex items-center justify-center"
        style={{ background: "rgba(0,0,0,0.95)", backdropFilter: "blur(20px)" }}
        onClick={onClose}
      >
        {/* Top bar */}
        <div className="absolute top-0 left-0 right-0 z-30 flex items-center justify-between px-4 sm:px-6 py-4">
          {/* Title */}
          <div className="flex items-center gap-3 min-w-0">
            <div
              className="flex items-center justify-center w-8 h-8 rounded-lg shrink-0"
              style={{ background: `${ACCENT}15`, border: `1px solid ${ACCENT}25` }}
            >
              <Building2 className="w-4 h-4" style={{ color: ACCENT }} />
            </div>
            <span className="text-sm font-medium text-white/80 truncate">
              {currentImage.filename.replace(/\.[^.]+$/, "").replace(/[-_]/g, " ")}
            </span>
          </div>

          {/* Counter + Close */}
          <div className="flex items-center gap-4 shrink-0">
            <span className="text-xs font-medium text-white/50 tabular-nums">
              {currentIndex + 1} / {images.length}
            </span>
            <button
              onClick={onClose}
              className="flex items-center justify-center w-9 h-9 rounded-lg transition-all hover:bg-white/[0.08]"
            >
              <X className="w-5 h-5 text-white/70" />
            </button>
          </div>
        </div>

        {/* Main image area */}
        <div
          className="relative w-full h-full flex items-center justify-center pt-14 pb-14 px-14 sm:px-20"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Previous arrow */}
          {images.length > 1 && (
            <button
              onClick={(e) => {
                e.stopPropagation()
                goPrev()
              }}
              className="absolute left-2 sm:left-4 z-30 flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full transition-all hover:scale-110"
              style={{
                background: "rgba(255,255,255,0.08)",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 text-white/80" />
            </button>
          )}

          {/* Image with slide animation */}
          <div className="relative w-full h-full flex items-center justify-center">
            <AnimatePresence custom={direction} mode="wait">
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.35, ease: [0.25, 0.4, 0.25, 1] }}
                className="relative w-full h-full flex items-center justify-center"
              >
                <NextImage
                  src={currentImage.path}
                  alt={currentImage.filename}
                  width={1200}
                  height={800}
                  className="max-w-full max-h-full object-contain rounded-lg select-none"
                  style={{
                    boxShadow: `0 0 60px ${ACCENT}10, 0 20px 80px rgba(0,0,0,0.6)`,
                  }}
                  priority
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Next arrow */}
          {images.length > 1 && (
            <button
              onClick={(e) => {
                e.stopPropagation()
                goNext()
              }}
              className="absolute right-2 sm:right-4 z-30 flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full transition-all hover:scale-110"
              style={{
                background: "rgba(255,255,255,0.08)",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 text-white/80" />
            </button>
          )}
        </div>

        {/* Bottom thumbnail strip */}
        <div
          className="absolute bottom-0 left-0 right-0 z-30 py-3 px-4"
          style={{ background: "linear-gradient(to top, rgba(0,0,0,0.8), transparent)" }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-center gap-2 overflow-x-auto max-w-3xl mx-auto py-1 custom-scrollbar">
            {images.map((img, i) => (
              <button
                key={img.filename}
                onClick={() => {
                  setDirection(i > currentIndex ? 1 : -1)
                  setCurrentIndex(i)
                }}
                className="relative shrink-0 w-12 h-12 sm:w-14 sm:h-14 rounded-lg overflow-hidden transition-all duration-200"
                style={{
                  border: i === currentIndex ? `2px solid ${ACCENT}` : "2px solid transparent",
                  boxShadow: i === currentIndex ? `0 0 12px ${ACCENT}40` : "none",
                  opacity: i === currentIndex ? 1 : 0.5,
                }}
              >
                <NextImage
                  src={img.path}
                  alt={img.filename}
                  fill
                  className="object-cover"
                  sizes="56px"
                />
              </button>
            ))}
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}

/* ─── Picture Card ─── */

function PictureCard({
  item,
  index,
  onClick,
}: {
  item: GalleryImage
  index: number
  onClick: () => void
}) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      custom={index}
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      whileHover={{
        scale: 1.03,
        transition: { duration: 0.3, ease: "easeOut" },
      }}
      className="group relative break-inside-avoid mb-4 overflow-hidden rounded-xl cursor-pointer"
      style={{
        background: "rgba(255, 255, 255, 0.03)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        border: `1px solid ${hovered ? `${ACCENT}44` : "rgba(255, 255, 255, 0.06)"}`,
        boxShadow: hovered ? `0 0 30px ${ACCENT}15, 0 8px 32px rgba(0,0,0,0.4)` : "none",
        transition: "border-color 0.3s ease, box-shadow 0.3s ease",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onClick}
    >
      {/* Top accent line */}
      <div
        className="h-[2px] w-full"
        style={{
          background: `linear-gradient(90deg, transparent, ${ACCENT}, transparent)`,
        }}
      />

      {/* Visual area */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <NextImage
          src={item.path}
          alt={item.filename}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        {/* Dark overlay */}
        <div
          className="absolute inset-x-0 bottom-0 h-2/3 pointer-events-none z-[1]"
          style={{
            background: "linear-gradient(to top, #0A0A0F, transparent)",
          }}
        />

        {/* Zoom icon on hover */}
        <div className="absolute inset-0 flex items-center justify-center z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          <div
            className="flex items-center justify-center w-12 h-12 rounded-full"
            style={{
              background: "rgba(0,0,0,0.5)",
              backdropFilter: "blur(10px)",
              border: `1px solid ${ACCENT}40`,
            }}
          >
            <ZoomIn className="w-5 h-5" style={{ color: ACCENT }} />
          </div>
        </div>

        {/* Title overlay */}
        <div className="absolute inset-x-0 bottom-0 p-4 z-10">
          <h3 className="text-sm font-bold text-white leading-snug truncate">
            {item.filename.replace(/\.[^.]+$/, "").replace(/[-_]/g, " ")}
          </h3>
        </div>
      </div>
    </motion.div>
  )
}

/* ─── Main Section ─── */

export function RbmPictures() {
  const [images, setImages] = useState<GalleryImage[]>([])
  const [loading, setLoading] = useState(true)
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const fetchImages = useCallback(async () => {
    try {
      const res = await fetch(`/api/images?folder=${FOLDER}`)
      if (res.ok) {
        const data = await res.json()
        setImages(data.images || [])
      }
    } catch {
      // silently fail
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchImages()
  }, [fetchImages])

  return (
    <section id="rbm-pictures" className="relative w-full py-20 md:py-28 lg:py-32 bg-[#0A0A0F]">
      {/* Background grid */}
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Back link */}
        <motion.a
          href="#products"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, ease: [0.25, 0.4, 0.25, 1] }}
          className="inline-flex items-center gap-1.5 text-sm font-medium mb-8 transition-colors hover:opacity-100 opacity-70"
          style={{ color: ACCENT }}
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Products
        </motion.a>

        {/* Section header */}
        <motion.div
          variants={headerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col items-center text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight holo-text">
            RBM Building System — Pictures
          </h2>
          <p className="mt-4 text-base sm:text-lg text-white/50 max-w-2xl">
            Ultra-Fast Modular Construction Visual Showcase
          </p>
        </motion.div>

        {/* Image count */}
        <div className="flex items-center justify-between mb-6">
          <span className="text-xs text-white/40 uppercase tracking-wider">
            {images.length} image{images.length !== 1 ? "s" : ""}
          </span>
        </div>

        {/* Loading state */}
        {loading && (
          <div className="flex items-center justify-center py-20">
            <div
              className="w-8 h-8 border-2 border-t-transparent rounded-full animate-spin"
              style={{ borderColor: `${ACCENT} transparent transparent transparent` }}
            />
          </div>
        )}

        {/* Empty state */}
        {!loading && images.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div
              className="flex items-center justify-center w-16 h-16 rounded-2xl mb-4"
              style={{
                background: `${ACCENT}10`,
                border: `1px solid ${ACCENT}20`,
              }}
            >
              <Building2 className="w-8 h-8" style={{ color: ACCENT, opacity: 0.5 }} />
            </div>
            <p className="text-white/50 text-sm">No pictures yet</p>
          </div>
        )}

        {/* Masonry gallery grid */}
        {!loading && images.length > 0 && (
          <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4">
            {images.map((item, index) => (
              <PictureCard
                key={item.filename}
                item={item}
                index={index}
                onClick={() => setLightboxIndex(index)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Lightbox / Slideshow */}
      {lightboxIndex !== null && images.length > 0 && (
        <Lightbox
          images={images}
          initialIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </section>
  )
}
