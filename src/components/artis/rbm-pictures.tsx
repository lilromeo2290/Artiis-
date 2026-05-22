"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Building2, ArrowLeft, X, ChevronLeft, ChevronRight, ZoomIn, FolderOpen, Folder } from "lucide-react"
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
          {/* Close */}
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
      </div>
    </motion.div>
  )
}

/* ─── Folder Card ─── */

function FolderCard({
  imageCount,
  isOpen,
  onToggle,
  previewImages,
}: {
  imageCount: number
  isOpen: boolean
  onToggle: () => void
  previewImages: GalleryImage[]
}) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      variants={headerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      whileHover={{
        scale: 1.01,
        transition: { duration: 0.3, ease: "easeOut" },
      }}
      className="group cursor-pointer select-none"
      style={{
        background: "rgba(255, 255, 255, 0.03)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        border: `1px solid ${hovered || isOpen ? `${ACCENT}44` : "rgba(255, 255, 255, 0.06)"}`,
        boxShadow: hovered || isOpen ? `0 0 40px ${ACCENT}15, 0 8px 32px rgba(0,0,0,0.4)` : "none",
        borderRadius: "1rem",
        transition: "border-color 0.3s ease, box-shadow 0.3s ease",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onToggle}
    >
      {/* Top accent line */}
      <div
        className="h-[2px] w-full rounded-t-2xl"
        style={{
          background: `linear-gradient(90deg, transparent, ${ACCENT}, transparent)`,
        }}
      />

      <div className="p-6 sm:p-8 md:p-10">
        {/* Folder header */}
        <div className="flex items-center gap-5">
          {/* Folder icon */}
          <div
            className="flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-2xl shrink-0 transition-all duration-300"
            style={{
              background: `${ACCENT}12`,
              border: `1px solid ${ACCENT}30`,
              boxShadow: isOpen ? `0 0 25px ${ACCENT}25` : "none",
            }}
          >
            {isOpen ? (
              <FolderOpen className="w-8 h-8 sm:w-10 sm:h-10" style={{ color: ACCENT }} />
            ) : (
              <Folder className="w-8 h-8 sm:w-10 sm:h-10" style={{ color: ACCENT }} />
            )}
          </div>

          {/* Folder info */}
          <div className="flex-1 min-w-0">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight holo-text">
              RBM Building System — Pictures
            </h2>
            <p className="mt-1 text-sm sm:text-base text-white/40">
              Ultra-Fast Modular Construction Visual Showcase
            </p>
            <div className="mt-2 flex items-center gap-3">
              <span
                className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full"
                style={{
                  background: `${ACCENT}15`,
                  color: ACCENT,
                  border: `1px solid ${ACCENT}25`,
                }}
              >
                <Building2 className="w-3 h-3" />
                {imageCount} image{imageCount !== 1 ? "s" : ""}
              </span>
              <span className="text-xs text-white/30 uppercase tracking-wider">
                {isOpen ? "Click to close" : "Click to open"}
              </span>
            </div>
          </div>

          {/* Expand/collapse indicator */}
          <motion.div
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ duration: 0.3, ease: [0.25, 0.4, 0.25, 1] }}
            className="shrink-0 hidden sm:flex items-center justify-center w-10 h-10 rounded-full"
            style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <ChevronRight className="w-5 h-5 text-white/40 rotate-90" />
          </motion.div>
        </div>

        {/* Preview thumbnails (shown when folder is closed) */}
        {!isOpen && previewImages.length > 0 && (
          <div className="mt-6 flex items-center gap-2 overflow-hidden">
            {previewImages.slice(0, 5).map((img, i) => (
              <div
                key={img.filename}
                className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-lg overflow-hidden shrink-0"
                style={{
                  border: "1px solid rgba(255,255,255,0.08)",
                  opacity: 1 - i * 0.12,
                }}
              >
                <NextImage
                  src={img.path}
                  alt={img.filename}
                  fill
                  className="object-cover"
                  sizes="80px"
                />
              </div>
            ))}
            {imageCount > 5 && (
              <div
                className="flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-lg shrink-0 text-xs font-medium"
                style={{
                  background: `${ACCENT}10`,
                  border: `1px solid ${ACCENT}20`,
                  color: ACCENT,
                }}
              >
                +{imageCount - 5}
              </div>
            )}
          </div>
        )}
      </div>
    </motion.div>
  )
}

/* ─── Main Section ─── */

export function RbmPictures() {
  const [images, setImages] = useState<GalleryImage[]>([])
  const [loading, setLoading] = useState(true)
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const [folderOpen, setFolderOpen] = useState(false)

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

        {/* Loading state */}
        {loading && (
          <div className="flex items-center justify-center py-20">
            <div
              className="w-8 h-8 border-2 border-t-transparent rounded-full animate-spin"
              style={{ borderColor: `${ACCENT} transparent transparent transparent` }}
            />
          </div>
        )}

        {/* Folder card */}
        {!loading && (
          <FolderCard
            imageCount={images.length}
            isOpen={folderOpen}
            onToggle={() => setFolderOpen(!folderOpen)}
            previewImages={images}
          />
        )}

        {/* Gallery grid (shown when folder is open) */}
        <AnimatePresence>
          {folderOpen && !loading && images.length > 0 && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.5, ease: [0.25, 0.4, 0.25, 1] }}
              className="overflow-hidden"
            >
              <div className="pt-8 columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4">
                {images.map((item, index) => (
                  <PictureCard
                    key={item.filename}
                    item={item}
                    index={index}
                    onClick={() => setLightboxIndex(index)}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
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
