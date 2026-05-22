"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Building2, X, ChevronLeft, ChevronRight, ZoomIn, FolderOpen, Folder, Video, Play, Pause, Volume2, VolumeX, Maximize } from "lucide-react"
import NextImage from "next/image"

/* ─── Data ─── */

interface GalleryImage {
  filename: string
  path: string
}

interface GalleryVideo {
  filename: string
  path: string
}

/* ─── Accent color ─── */

const ACCENT = "#FF6B35"
const PICTURES_FOLDER = "rbm/pictures"
const VIDEOS_FOLDER = "rbm/videos"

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

/* ─── Picture Lightbox ─── */

function PictureLightbox({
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

  const touchStartX = useRef(0)
  const handleTouchStart = (e: React.TouchEvent) => { touchStartX.current = e.touches[0].clientX }
  const handleTouchEnd = (e: React.TouchEvent) => {
    const diff = touchStartX.current - e.changedTouches[0].clientX
    if (Math.abs(diff) > 50) { diff > 0 ? goNext() : goPrev() }
  }

  const slideVariants = {
    enter: (dir: number) => ({ x: dir > 0 ? 300 : -300, opacity: 0, scale: 0.95 }),
    center: { x: 0, opacity: 1, scale: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -300 : 300, opacity: 0, scale: 0.95 }),
  }

  const currentImage = images[currentIndex]

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 z-[200] flex items-center justify-center"
        style={{ background: "rgba(0,0,0,0.95)", backdropFilter: "blur(20px)" }}
        onClick={onClose}
      >
        <div className="absolute top-0 left-0 right-0 z-30 flex items-center justify-between px-4 sm:px-6 py-4">
          <div className="flex items-center gap-4 shrink-0">
            <span className="text-xs font-medium text-white/50 tabular-nums">{currentIndex + 1} / {images.length}</span>
            <button onClick={onClose} className="flex items-center justify-center w-9 h-9 rounded-lg transition-all hover:bg-white/[0.08]">
              <X className="w-5 h-5 text-white/70" />
            </button>
          </div>
        </div>
        <div className="relative w-full h-full flex items-center justify-center pt-14 pb-14 px-14 sm:px-20" onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd} onClick={(e) => e.stopPropagation()}>
          {images.length > 1 && (
            <button onClick={(e) => { e.stopPropagation(); goPrev() }} className="absolute left-2 sm:left-4 z-30 flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full transition-all hover:scale-110" style={{ background: "rgba(255,255,255,0.08)", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,0.1)" }}>
              <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 text-white/80" />
            </button>
          )}
          <div className="relative w-full h-full flex items-center justify-center">
            <AnimatePresence custom={direction} mode="wait">
              <motion.div key={currentIndex} custom={direction} variants={slideVariants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.35, ease: [0.25, 0.4, 0.25, 1] }} className="relative w-full h-full flex items-center justify-center">
                <NextImage src={currentImage.path} alt={currentImage.filename} width={1200} height={800} className="max-w-full max-h-full object-contain rounded-lg select-none" style={{ boxShadow: `0 0 60px ${ACCENT}10, 0 20px 80px rgba(0,0,0,0.6)` }} priority />
              </motion.div>
            </AnimatePresence>
          </div>
          {images.length > 1 && (
            <button onClick={(e) => { e.stopPropagation(); goNext() }} className="absolute right-2 sm:right-4 z-30 flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full transition-all hover:scale-110" style={{ background: "rgba(255,255,255,0.08)", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,0.1)" }}>
              <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 text-white/80" />
            </button>
          )}
        </div>
        <div className="absolute bottom-0 left-0 right-0 z-30 py-3 px-4" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.8), transparent)" }} onClick={(e) => e.stopPropagation()}>
          <div className="flex items-center justify-center gap-2 overflow-x-auto max-w-3xl mx-auto py-1 custom-scrollbar">
            {images.map((img, i) => (
              <button key={img.filename} onClick={() => { setDirection(i > currentIndex ? 1 : -1); setCurrentIndex(i) }} className="relative shrink-0 w-12 h-12 sm:w-14 sm:h-14 rounded-lg overflow-hidden transition-all duration-200" style={{ border: i === currentIndex ? `2px solid ${ACCENT}` : "2px solid transparent", boxShadow: i === currentIndex ? `0 0 12px ${ACCENT}40` : "none", opacity: i === currentIndex ? 1 : 0.5 }}>
                <NextImage src={img.path} alt={img.filename} fill className="object-cover" sizes="56px" />
              </button>
            ))}
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}

/* ─── Video Player Modal ─── */

function VideoPlayerModal({
  videos,
  initialIndex,
  onClose,
}: {
  videos: GalleryVideo[]
  initialIndex: number
  onClose: () => void
}) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex)
  const [isPlaying, setIsPlaying] = useState(true)
  const [isMuted, setIsMuted] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
      if (e.key === "ArrowRight") { setCurrentIndex((prev) => (prev + 1) % videos.length); setIsPlaying(true) }
      if (e.key === "ArrowLeft") { setCurrentIndex((prev) => (prev - 1 + videos.length) % videos.length); setIsPlaying(true) }
      if (e.key === " ") { e.preventDefault(); setIsPlaying((prev) => !prev) }
    }
    window.addEventListener("keydown", handleKey)
    document.body.style.overflow = "hidden"
    return () => { window.removeEventListener("keydown", handleKey); document.body.style.overflow = "" }
  }, [onClose, videos.length])

  useEffect(() => {
    if (videoRef.current) { isPlaying ? videoRef.current.play().catch(() => {}) : videoRef.current.pause() }
  }, [currentIndex, isPlaying])

  const togglePlay = useCallback(() => setIsPlaying((prev) => !prev), [])
  const toggleMute = useCallback(() => { setIsMuted((prev) => !prev); if (videoRef.current) videoRef.current.muted = !videoRef.current.muted }, [])
  const toggleFullscreen = useCallback(() => { if (videoRef.current?.requestFullscreen) videoRef.current.requestFullscreen() }, [])
  const goNext = useCallback(() => { setCurrentIndex((prev) => (prev + 1) % videos.length); setIsPlaying(true) }, [videos.length])
  const goPrev = useCallback(() => { setCurrentIndex((prev) => (prev - 1 + videos.length) % videos.length); setIsPlaying(true) }, [videos.length])

  const currentVideo = videos[currentIndex]
  const displayName = currentVideo.filename.replace(/\.[^/.]+$/, "").replace(/[-_]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())

  return (
    <AnimatePresence>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[200] flex items-center justify-center" style={{ background: "rgba(0,0,0,0.95)", backdropFilter: "blur(20px)" }} onClick={onClose}>
        <div className="absolute top-0 left-0 right-0 z-30 flex items-center justify-between px-4 sm:px-6 py-4">
          <div className="flex items-center gap-4 shrink-0">
            <span className="text-xs font-medium text-white/50 tabular-nums">{currentIndex + 1} / {videos.length}</span>
            <button onClick={onClose} className="flex items-center justify-center w-9 h-9 rounded-lg transition-all hover:bg-white/[0.08]"><X className="w-5 h-5 text-white/70" /></button>
          </div>
          <div className="text-sm font-medium text-white/60 truncate max-w-[50%]">{displayName}</div>
        </div>
        <div className="relative w-full h-full flex items-center justify-center pt-14 pb-20 px-4 sm:px-10" onClick={(e) => e.stopPropagation()}>
          {videos.length > 1 && (
            <button onClick={(e) => { e.stopPropagation(); goPrev() }} className="absolute left-2 sm:left-4 z-30 flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full transition-all hover:scale-110" style={{ background: "rgba(255,255,255,0.08)", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,0.1)" }}>
              <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white/80" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
            </button>
          )}
          <div className="relative w-full max-w-5xl aspect-video rounded-xl overflow-hidden" style={{ boxShadow: `0 0 60px ${ACCENT}10, 0 20px 80px rgba(0,0,0,0.6)` }}>
            <video ref={videoRef} src={currentVideo.path} className="w-full h-full object-contain bg-black" controls={false} autoPlay muted={isMuted} playsInline onClick={togglePlay} />
            <AnimatePresence>
              {!isPlaying && (
                <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} className="absolute inset-0 flex items-center justify-center bg-black/30 cursor-pointer" onClick={togglePlay}>
                  <div className="flex items-center justify-center w-20 h-20 rounded-full" style={{ background: `${ACCENT}25`, backdropFilter: "blur(10px)", border: `2px solid ${ACCENT}50` }}>
                    <Play className="w-8 h-8 text-white ml-1" fill="white" />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            <div className="absolute bottom-0 left-0 right-0 z-20 px-4 py-3 flex items-center gap-3" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.8), transparent)" }} onClick={(e) => e.stopPropagation()}>
              <button onClick={togglePlay} className="text-white/80 hover:text-white transition-colors">{isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}</button>
              <button onClick={toggleMute} className="text-white/80 hover:text-white transition-colors">{isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}</button>
              <div className="flex-1" />
              <button onClick={toggleFullscreen} className="text-white/80 hover:text-white transition-colors"><Maximize className="w-5 h-5" /></button>
            </div>
          </div>
          {videos.length > 1 && (
            <button onClick={(e) => { e.stopPropagation(); goNext() }} className="absolute right-2 sm:right-4 z-30 flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full transition-all hover:scale-110" style={{ background: "rgba(255,255,255,0.08)", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,0.1)" }}>
              <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white/80" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            </button>
          )}
        </div>
        <div className="absolute bottom-0 left-0 right-0 z-30 py-3 px-4" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.8), transparent)" }} onClick={(e) => e.stopPropagation()}>
          <div className="flex items-center justify-center gap-2 overflow-x-auto max-w-3xl mx-auto py-1 custom-scrollbar">
            {videos.map((vid, i) => (
              <button key={vid.filename} onClick={() => { setCurrentIndex(i); setIsPlaying(true) }} className="relative shrink-0 w-16 h-10 sm:w-20 sm:h-12 rounded-lg overflow-hidden transition-all duration-200 flex items-center justify-center" style={{ border: i === currentIndex ? `2px solid ${ACCENT}` : "2px solid transparent", boxShadow: i === currentIndex ? `0 0 12px ${ACCENT}40` : "none", opacity: i === currentIndex ? 1 : 0.5, background: "rgba(255,255,255,0.05)" }}>
                <Video className="w-4 h-4" style={{ color: i === currentIndex ? ACCENT : "rgba(255,255,255,0.4)" }} />
                <span className="absolute bottom-0.5 right-1 text-[8px] text-white/50 tabular-nums">{i + 1}</span>
              </button>
            ))}
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}

/* ─── Picture Card ─── */

function PictureCard({ item, index, onClick }: { item: GalleryImage; index: number; onClick: () => void }) {
  const [hovered, setHovered] = useState(false)
  return (
    <motion.div custom={index} variants={cardVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-60px" }} whileHover={{ scale: 1.03, transition: { duration: 0.3, ease: "easeOut" } }} className="group relative break-inside-avoid mb-4 overflow-hidden rounded-xl cursor-pointer" style={{ background: "rgba(255, 255, 255, 0.03)", backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)", border: `1px solid ${hovered ? `${ACCENT}44` : "rgba(255, 255, 255, 0.06)"}`, boxShadow: hovered ? `0 0 30px ${ACCENT}15, 0 8px 32px rgba(0,0,0,0.4)` : "none", transition: "border-color 0.3s ease, box-shadow 0.3s ease" }} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} onClick={onClick}>
      <div className="h-[2px] w-full" style={{ background: `linear-gradient(90deg, transparent, ${ACCENT}, transparent)` }} />
      <div className="relative aspect-[4/3] overflow-hidden">
        <NextImage src={item.path} alt={item.filename} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
        <div className="absolute inset-0 flex items-center justify-center z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          <div className="flex items-center justify-center w-12 h-12 rounded-full" style={{ background: "rgba(0,0,0,0.5)", backdropFilter: "blur(10px)", border: `1px solid ${ACCENT}40` }}>
            <ZoomIn className="w-5 h-5" style={{ color: ACCENT }} />
          </div>
        </div>
      </div>
    </motion.div>
  )
}

/* ─── Video Card ─── */

function VideoCard({ item, index, onClick }: { item: GalleryVideo; index: number; onClick: () => void }) {
  const [hovered, setHovered] = useState(false)
  const displayName = item.filename.replace(/\.[^/.]+$/, "").replace(/[-_]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())
  return (
    <motion.div custom={index} variants={cardVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-60px" }} whileHover={{ scale: 1.03, transition: { duration: 0.3, ease: "easeOut" } }} className="group relative break-inside-avoid mb-4 overflow-hidden rounded-xl cursor-pointer" style={{ background: "rgba(255, 255, 255, 0.03)", backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)", border: `1px solid ${hovered ? `${ACCENT}44` : "rgba(255, 255, 255, 0.06)"}`, boxShadow: hovered ? `0 0 30px ${ACCENT}15, 0 8px 32px rgba(0,0,0,0.4)` : "none", transition: "border-color 0.3s ease, box-shadow 0.3s ease" }} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} onClick={onClick}>
      <div className="h-[2px] w-full" style={{ background: `linear-gradient(90deg, transparent, ${ACCENT}, transparent)` }} />
      <div className="relative aspect-video overflow-hidden bg-black/40">
        <video src={item.path} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" muted preload="metadata" />
        <div className="absolute inset-0 flex items-center justify-center z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          <div className="flex items-center justify-center w-14 h-14 rounded-full" style={{ background: "rgba(0,0,0,0.5)", backdropFilter: "blur(10px)", border: `1px solid ${ACCENT}40` }}>
            <Play className="w-6 h-6 ml-0.5" style={{ color: ACCENT }} fill={ACCENT} />
          </div>
        </div>
        <div className="absolute top-3 left-3 z-10">
          <span className="inline-flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-full" style={{ background: `${ACCENT}25`, color: ACCENT, border: `1px solid ${ACCENT}30` }}>
            <Video className="w-2.5 h-2.5" /> VIDEO
          </span>
        </div>
      </div>
      <div className="px-4 py-3">
        <p className="text-xs text-white/50 truncate">{displayName}</p>
      </div>
    </motion.div>
  )
}

/* ─── Folder Card (generic for Pictures or Videos) ─── */

function FolderCard({
  title,
  subtitle,
  icon: Icon,
  count,
  countLabel,
  isOpen,
  onToggle,
  accentColor,
  previewItems,
  renderPreview,
  previewCount = 4,
}: {
  title: string
  subtitle: string
  icon: React.ElementType
  count: number
  countLabel: string
  isOpen: boolean
  onToggle: () => void
  accentColor: string
  previewItems: { filename: string }[]
  renderPreview: (item: { filename: string }, index: number) => React.ReactNode
  previewCount?: number
}) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      variants={headerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      whileHover={{ scale: 1.01, transition: { duration: 0.3, ease: "easeOut" } }}
      className="group cursor-pointer select-none"
      style={{
        background: "rgba(255, 255, 255, 0.03)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        border: `1px solid ${hovered || isOpen ? `${accentColor}44` : "rgba(255, 255, 255, 0.06)"}`,
        boxShadow: hovered || isOpen ? `0 0 40px ${accentColor}15, 0 8px 32px rgba(0,0,0,0.4)` : "none",
        borderRadius: "1rem",
        transition: "border-color 0.3s ease, box-shadow 0.3s ease",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onToggle}
    >
      <div className="h-[2px] w-full rounded-t-2xl" style={{ background: `linear-gradient(90deg, transparent, ${accentColor}, transparent)` }} />
      <div className="p-5 sm:p-6 md:p-8">
        {/* Folder header */}
        <div className="flex items-center gap-4">
          <div className="flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 rounded-2xl shrink-0 transition-all duration-300" style={{ background: `${accentColor}12`, border: `1px solid ${accentColor}30`, boxShadow: isOpen ? `0 0 25px ${accentColor}25` : "none" }}>
            {isOpen ? <FolderOpen className="w-6 h-6 sm:w-8 sm:h-8" style={{ color: accentColor }} /> : <Folder className="w-6 h-6 sm:w-8 sm:h-8" style={{ color: accentColor }} />}
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="text-lg sm:text-xl md:text-2xl font-bold tracking-tight holo-text">
              {title}
            </h2>
            <p className="mt-0.5 text-xs sm:text-sm text-white/40">{subtitle}</p>
            <div className="mt-1.5 flex items-center gap-2">
              <span className="inline-flex items-center gap-1 text-[10px] sm:text-xs font-medium px-2 py-0.5 rounded-full" style={{ background: `${accentColor}15`, color: accentColor, border: `1px solid ${accentColor}25` }}>
                <Icon className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                {count} {countLabel}{count !== 1 ? "s" : ""}
              </span>
              <span className="text-[10px] text-white/30 uppercase tracking-wider hidden sm:inline">
                {isOpen ? "Click to close" : "Click to open"}
              </span>
            </div>
          </div>
          <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.3, ease: [0.25, 0.4, 0.25, 1] }} className="shrink-0 hidden sm:flex items-center justify-center w-8 h-8 rounded-full" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
            <svg className="w-4 h-4 text-white/40" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
          </motion.div>
        </div>
        {/* Preview thumbnails */}
        {!isOpen && previewItems.length > 0 && (
          <div className="mt-4 flex items-center gap-2 overflow-hidden">
            {previewItems.slice(0, previewCount).map((item, i) => renderPreview(item, i))}
            {count > previewCount && (
              <div className="flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 rounded-lg shrink-0 text-xs font-medium" style={{ background: `${accentColor}10`, border: `1px solid ${accentColor}20`, color: accentColor }}>
                +{count - previewCount}
              </div>
            )}
          </div>
        )}
      </div>
    </motion.div>
  )
}

/* ─── Main Section ─── */

export function RbmSection({ compact = false }: { compact?: boolean } = {}) {
  const [images, setImages] = useState<GalleryImage[]>([])
  const [videos, setVideos] = useState<GalleryVideo[]>([])
  const [loading, setLoading] = useState(true)
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const [playerIndex, setPlayerIndex] = useState<number | null>(null)
  const [picturesOpen, setPicturesOpen] = useState(false)
  const [videosOpen, setVideosOpen] = useState(false)

  const fetchData = useCallback(async () => {
    try {
      const [imgRes, vidRes] = await Promise.all([
        fetch(`/api/images?folder=${PICTURES_FOLDER}`),
        fetch(`/api/videos?folder=${VIDEOS_FOLDER}`),
      ])
      if (imgRes.ok) { const data = await imgRes.json(); setImages(data.images || []) }
      if (vidRes.ok) { const data = await vidRes.json(); setVideos(data.videos || []) }
    } catch {
      // silently fail
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { fetchData() }, [fetchData])

  return (
    <section id="rbm-pictures" className={`relative w-full bg-[#0A0A0F] ${compact ? "py-4 md:py-8" : "py-20 md:py-28 lg:py-32"}`}>
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Loading state */}
        {loading && (
          <div className="flex items-center justify-center py-20">
            <div className="w-8 h-8 border-2 border-t-transparent rounded-full animate-spin" style={{ borderColor: `${ACCENT} transparent transparent transparent` }} />
          </div>
        )}

        {/* Side-by-side folder cards */}
        {!loading && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
            {/* Pictures Folder */}
            <FolderCard
              title="RBM Building System — Pictures"
              subtitle="Ultra-Fast Modular Construction Visual Showcase"
              icon={Building2}
              count={images.length}
              countLabel="image"
              isOpen={picturesOpen}
              onToggle={() => setPicturesOpen(!picturesOpen)}
              accentColor={ACCENT}
              previewItems={images}
              previewCount={2}
              renderPreview={(item, i) => (
                <div key={item.filename} className="relative w-24 h-16 sm:w-36 sm:h-24 md:w-44 md:h-28 rounded-lg overflow-hidden shrink-0" style={{ border: "1px solid rgba(255,255,255,0.08)", opacity: 1 - i * 0.1 }}>
                  <NextImage src={(item as GalleryImage).path} alt={item.filename} fill className="object-cover" sizes="200px" />
                </div>
              )}
            />

            {/* Videos Folder */}
            <div id="rbm-videos">
              <FolderCard
                title="RBM Building System — Videos"
                subtitle="Ultra-Fast Modular Construction Video Showcase"
                icon={Video}
                count={videos.length}
                countLabel="video"
                isOpen={videosOpen}
                onToggle={() => setVideosOpen(!videosOpen)}
                accentColor="#FF8C00"
                previewItems={videos}
                renderPreview={(item, i) => (
                  <div key={item.filename} className="relative w-12 h-8 sm:w-16 sm:h-10 rounded-lg overflow-hidden shrink-0 flex items-center justify-center" style={{ border: "1px solid rgba(255,255,255,0.08)", opacity: 1 - i * 0.15, background: "rgba(255,255,255,0.03)" }}>
                    <Video className="w-4 h-4" style={{ color: "#FF8C00", opacity: 0.6 }} />
                    <span className="absolute bottom-0.5 right-1 text-[8px] text-white/40 tabular-nums">{i + 1}</span>
                  </div>
                )}
              />
            </div>
          </div>
        )}

        {/* Pictures gallery (shown when pictures folder is open) */}
        <AnimatePresence>
          {picturesOpen && !loading && images.length > 0 && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.5, ease: [0.25, 0.4, 0.25, 1] }} className="overflow-hidden">
              <div className="pt-8 columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4">
                {images.map((item, index) => (
                  <PictureCard key={item.filename} item={item} index={index} onClick={() => setLightboxIndex(index)} />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Videos gallery (shown when videos folder is open) */}
        <AnimatePresence>
          {videosOpen && !loading && videos.length > 0 && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.5, ease: [0.25, 0.4, 0.25, 1] }} className="overflow-hidden">
              <div className="pt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {videos.map((item, index) => (
                  <VideoCard key={item.filename} item={item} index={index} onClick={() => setPlayerIndex(index)} />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Picture Lightbox */}
      {lightboxIndex !== null && images.length > 0 && (
        <PictureLightbox images={images} initialIndex={lightboxIndex} onClose={() => setLightboxIndex(null)} />
      )}

      {/* Video Player Modal */}
      {playerIndex !== null && videos.length > 0 && (
        <VideoPlayerModal videos={videos} initialIndex={playerIndex} onClose={() => setPlayerIndex(null)} />
      )}
    </section>
  )
}
