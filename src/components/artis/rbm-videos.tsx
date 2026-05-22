"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Building2, ArrowLeft, X, Play, Pause, Volume2, VolumeX, Maximize, FolderOpen, Folder, Video } from "lucide-react"
import NextImage from "next/image"

/* ─── Data ─── */

interface GalleryVideo {
  filename: string
  path: string
}

/* ─── Accent color ─── */

const ACCENT = "#FF6B35"
const FOLDER = "rbm/videos"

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

  // Keyboard navigation
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
      if (e.key === "ArrowRight") {
        setCurrentIndex((prev) => (prev + 1) % videos.length)
        setIsPlaying(true)
      }
      if (e.key === "ArrowLeft") {
        setCurrentIndex((prev) => (prev - 1 + videos.length) % videos.length)
        setIsPlaying(true)
      }
      if (e.key === " ") {
        e.preventDefault()
        setIsPlaying((prev) => !prev)
      }
    }
    window.addEventListener("keydown", handleKey)
    document.body.style.overflow = "hidden"
    return () => {
      window.removeEventListener("keydown", handleKey)
      document.body.style.overflow = ""
    }
  }, [onClose, videos.length])

  // Auto-play when index changes
  useEffect(() => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.play().catch(() => {})
      } else {
        videoRef.current.pause()
      }
    }
  }, [currentIndex, isPlaying])

  const togglePlay = useCallback(() => {
    setIsPlaying((prev) => !prev)
  }, [])

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => !prev)
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted
    }
  }, [])

  const toggleFullscreen = useCallback(() => {
    if (videoRef.current) {
      if (videoRef.current.requestFullscreen) {
        videoRef.current.requestFullscreen()
      }
    }
  }, [])

  const goNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % videos.length)
    setIsPlaying(true)
  }, [videos.length])

  const goPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + videos.length) % videos.length)
    setIsPlaying(true)
  }, [videos.length])

  const currentVideo = videos[currentIndex]

  // Extract a clean display name from filename
  const displayName = currentVideo.filename
    .replace(/\.[^/.]+$/, "")
    .replace(/[-_]/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase())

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
          <div className="flex items-center gap-4 shrink-0">
            <span className="text-xs font-medium text-white/50 tabular-nums">
              {currentIndex + 1} / {videos.length}
            </span>
            <button
              onClick={onClose}
              className="flex items-center justify-center w-9 h-9 rounded-lg transition-all hover:bg-white/[0.08]"
            >
              <X className="w-5 h-5 text-white/70" />
            </button>
          </div>
          <div className="text-sm font-medium text-white/60 truncate max-w-[50%]">
            {displayName}
          </div>
        </div>

        {/* Main video area */}
        <div
          className="relative w-full h-full flex items-center justify-center pt-14 pb-20 px-4 sm:px-10"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Previous arrow */}
          {videos.length > 1 && (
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
              <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white/80" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
            </button>
          )}

          {/* Video element */}
          <div className="relative w-full max-w-5xl aspect-video rounded-xl overflow-hidden" style={{ boxShadow: `0 0 60px ${ACCENT}10, 0 20px 80px rgba(0,0,0,0.6)` }}>
            <video
              ref={videoRef}
              src={currentVideo.path}
              className="w-full h-full object-contain bg-black"
              controls={false}
              autoPlay
              muted={isMuted}
              playsInline
              onClick={togglePlay}
            />

            {/* Play/Pause overlay */}
            <AnimatePresence>
              {!isPlaying && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="absolute inset-0 flex items-center justify-center bg-black/30 cursor-pointer"
                  onClick={togglePlay}
                >
                  <div
                    className="flex items-center justify-center w-20 h-20 rounded-full"
                    style={{
                      background: `${ACCENT}25`,
                      backdropFilter: "blur(10px)",
                      border: `2px solid ${ACCENT}50`,
                    }}
                  >
                    <Play className="w-8 h-8 text-white ml-1" fill="white" />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Video controls bar */}
            <div
              className="absolute bottom-0 left-0 right-0 z-20 px-4 py-3 flex items-center gap-3"
              style={{ background: "linear-gradient(to top, rgba(0,0,0,0.8), transparent)" }}
              onClick={(e) => e.stopPropagation()}
            >
              <button onClick={togglePlay} className="text-white/80 hover:text-white transition-colors">
                {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
              </button>
              <button onClick={toggleMute} className="text-white/80 hover:text-white transition-colors">
                {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
              </button>
              <div className="flex-1" />
              <button onClick={toggleFullscreen} className="text-white/80 hover:text-white transition-colors">
                <Maximize className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Next arrow */}
          {videos.length > 1 && (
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
              <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white/80" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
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
            {videos.map((vid, i) => (
              <button
                key={vid.filename}
                onClick={() => {
                  setCurrentIndex(i)
                  setIsPlaying(true)
                }}
                className="relative shrink-0 w-16 h-10 sm:w-20 sm:h-12 rounded-lg overflow-hidden transition-all duration-200 flex items-center justify-center"
                style={{
                  border: i === currentIndex ? `2px solid ${ACCENT}` : "2px solid transparent",
                  boxShadow: i === currentIndex ? `0 0 12px ${ACCENT}40` : "none",
                  opacity: i === currentIndex ? 1 : 0.5,
                  background: "rgba(255,255,255,0.05)",
                }}
              >
                <Video className="w-4 h-4" style={{ color: i === currentIndex ? ACCENT : "rgba(255,255,255,0.4)" }} />
                <span className="absolute bottom-0.5 right-1 text-[8px] text-white/50 tabular-nums">
                  {i + 1}
                </span>
              </button>
            ))}
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}

/* ─── Video Card ─── */

function VideoCard({
  item,
  index,
  onClick,
}: {
  item: GalleryVideo
  index: number
  onClick: () => void
}) {
  const [hovered, setHovered] = useState(false)

  // Extract a clean display name from filename
  const displayName = item.filename
    .replace(/\.[^/.]+$/, "")
    .replace(/[-_]/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase())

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

      {/* Video preview area */}
      <div className="relative aspect-video overflow-hidden bg-black/40">
        <video
          src={item.path}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          muted
          preload="metadata"
        />

        {/* Play icon overlay on hover */}
        <div className="absolute inset-0 flex items-center justify-center z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          <div
            className="flex items-center justify-center w-14 h-14 rounded-full"
            style={{
              background: "rgba(0,0,0,0.5)",
              backdropFilter: "blur(10px)",
              border: `1px solid ${ACCENT}40`,
            }}
          >
            <Play className="w-6 h-6 ml-0.5" style={{ color: ACCENT }} fill={ACCENT} />
          </div>
        </div>

        {/* Video type badge */}
        <div className="absolute top-3 left-3 z-10">
          <span
            className="inline-flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-full"
            style={{
              background: `${ACCENT}25`,
              color: ACCENT,
              border: `1px solid ${ACCENT}30`,
            }}
          >
            <Video className="w-2.5 h-2.5" />
            VIDEO
          </span>
        </div>
      </div>

      {/* Video name */}
      <div className="px-4 py-3">
        <p className="text-xs text-white/50 truncate">{displayName}</p>
      </div>
    </motion.div>
  )
}

/* ─── Folder Card ─── */

function FolderCard({
  videoCount,
  isOpen,
  onToggle,
  previewVideos,
}: {
  videoCount: number
  isOpen: boolean
  onToggle: () => void
  previewVideos: GalleryVideo[]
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
              RBM Building System — Videos
            </h2>
            <p className="mt-1 text-sm sm:text-base text-white/40">
              Ultra-Fast Modular Construction Video Showcase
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
                <Video className="w-3 h-3" />
                {videoCount} video{videoCount !== 1 ? "s" : ""}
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
            <svg className="w-5 h-5 text-white/40" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
          </motion.div>
        </div>

        {/* Preview thumbnails (shown when folder is closed) */}
        {!isOpen && previewVideos.length > 0 && (
          <div className="mt-6 flex items-center gap-2 overflow-hidden">
            {previewVideos.slice(0, 5).map((vid, i) => (
              <div
                key={vid.filename}
                className="relative w-20 h-12 sm:w-24 sm:h-14 rounded-lg overflow-hidden shrink-0 flex items-center justify-center"
                style={{
                  border: "1px solid rgba(255,255,255,0.08)",
                  opacity: 1 - i * 0.12,
                  background: "rgba(255,255,255,0.03)",
                }}
              >
                <Video className="w-5 h-5" style={{ color: ACCENT, opacity: 0.6 }} />
                <span className="absolute bottom-0.5 right-1 text-[8px] text-white/40 tabular-nums">
                  {i + 1}
                </span>
              </div>
            ))}
            {videoCount > 5 && (
              <div
                className="flex items-center justify-center w-20 h-12 sm:w-24 sm:h-14 rounded-lg shrink-0 text-xs font-medium"
                style={{
                  background: `${ACCENT}10`,
                  border: `1px solid ${ACCENT}20`,
                  color: ACCENT,
                }}
              >
                +{videoCount - 5}
              </div>
            )}
          </div>
        )}
      </div>
    </motion.div>
  )
}

/* ─── Main Section ─── */

export function RbmVideos() {
  const [videos, setVideos] = useState<GalleryVideo[]>([])
  const [loading, setLoading] = useState(true)
  const [playerIndex, setPlayerIndex] = useState<number | null>(null)
  const [folderOpen, setFolderOpen] = useState(false)

  const fetchVideos = useCallback(async () => {
    try {
      const res = await fetch(`/api/videos?folder=${FOLDER}`)
      if (res.ok) {
        const data = await res.json()
        setVideos(data.videos || [])
      }
    } catch {
      // silently fail
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchVideos()
  }, [fetchVideos])

  return (
    <section id="rbm-videos" className="relative w-full py-20 md:py-28 lg:py-32 bg-[#0A0A0F]">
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
            videoCount={videos.length}
            isOpen={folderOpen}
            onToggle={() => setFolderOpen(!folderOpen)}
            previewVideos={videos}
          />
        )}

        {/* Gallery grid (shown when folder is open) */}
        <AnimatePresence>
          {folderOpen && !loading && videos.length > 0 && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.5, ease: [0.25, 0.4, 0.25, 1] }}
              className="overflow-hidden"
            >
              <div className="pt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {videos.map((item, index) => (
                  <VideoCard
                    key={item.filename}
                    item={item}
                    index={index}
                    onClick={() => setPlayerIndex(index)}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Video Player Modal */}
      {playerIndex !== null && videos.length > 0 && (
        <VideoPlayerModal
          videos={videos}
          initialIndex={playerIndex}
          onClose={() => setPlayerIndex(null)}
        />
      )}
    </section>
  )
}
