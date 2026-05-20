"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Building2, Upload, ArrowLeft, X, CheckCircle, AlertCircle, ImagePlus, Trash2, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react"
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
  onDelete,
  onClick,
}: {
  item: GalleryImage
  index: number
  onDelete: (filename: string) => void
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

        {/* Delete button */}
        <button
          onClick={(e) => {
            e.stopPropagation()
            onDelete(item.filename)
          }}
          className="absolute top-2 right-2 z-20 flex items-center justify-center w-8 h-8 rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-200 hover:scale-110"
          style={{
            background: "rgba(239, 68, 68, 0.8)",
            backdropFilter: "blur(10px)",
            border: "1px solid rgba(239, 68, 68, 0.5)",
          }}
          title="Delete image"
        >
          <Trash2 className="w-3.5 h-3.5 text-white" />
        </button>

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

/* ─── Upload Modal ─── */

function UploadModal({ isOpen, onClose, onUploadComplete }: { isOpen: boolean; onClose: () => void; onUploadComplete: () => void }) {
  const [files, setFiles] = useState<File[]>([])
  const [uploading, setUploading] = useState(false)
  const [progress, setProgress] = useState<Record<string, "pending" | "uploading" | "done" | "error">>({})
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files)
      setFiles((prev) => [...prev, ...newFiles])
      setProgress((prev) => {
        const updated = { ...prev }
        newFiles.forEach((f) => {
          updated[f.name] = "pending"
        })
        return updated
      })
    }
  }

  const removeFile = (index: number) => {
    const fileName = files[index].name
    setFiles((prev) => prev.filter((_, i) => i !== index))
    setProgress((prev) => {
      const updated = { ...prev }
      delete updated[fileName]
      return updated
    })
  }

  const uploadAll = async () => {
    setUploading(true)
    for (const file of files) {
      if (progress[file.name] === "done") continue

      setProgress((prev) => ({ ...prev, [file.name]: "uploading" }))

      try {
        const formData = new FormData()
        formData.append("file", file)
        formData.append("folder", FOLDER)

        const res = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        })

        if (res.ok) {
          setProgress((prev) => ({ ...prev, [file.name]: "done" }))
        } else {
          setProgress((prev) => ({ ...prev, [file.name]: "error" }))
        }
      } catch {
        setProgress((prev) => ({ ...prev, [file.name]: "error" }))
      }
    }
    setUploading(false)
    onUploadComplete()
  }

  const doneCount = Object.values(progress).filter((s) => s === "done").length
  const allDone = files.length > 0 && doneCount === files.length

  const handleClose = () => {
    if (!uploading) {
      setFiles([])
      setProgress({})
      onClose()
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          style={{ background: "rgba(0,0,0,0.7)", backdropFilter: "blur(8px)" }}
          onClick={handleClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ duration: 0.3, ease: [0.25, 0.4, 0.25, 1] }}
            className="relative w-full max-w-xl rounded-2xl overflow-hidden"
            style={{
              background: "rgba(15, 15, 25, 0.98)",
              border: `1px solid ${ACCENT}30`,
              boxShadow: `0 0 60px ${ACCENT}10, 0 25px 50px rgba(0,0,0,0.5)`,
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-5 border-b border-white/[0.06]">
              <div className="flex items-center gap-3">
                <div
                  className="flex items-center justify-center w-9 h-9 rounded-lg"
                  style={{
                    background: `${ACCENT}15`,
                    border: `1px solid ${ACCENT}25`,
                  }}
                >
                  <ImagePlus className="w-4.5 h-4.5" style={{ color: ACCENT }} />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">Upload Pictures</h3>
                  <p className="text-xs text-white/40 mt-0.5">RBM Building System Gallery</p>
                </div>
              </div>
              <button
                onClick={handleClose}
                className="flex items-center justify-center w-8 h-8 rounded-lg transition-colors hover:bg-white/[0.06]"
                disabled={uploading}
              >
                <X className="w-4 h-4 text-white/60" />
              </button>
            </div>

            {/* Drop zone */}
            <div className="p-5">
              <div
                className="relative flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed p-8 transition-all duration-300 cursor-pointer"
                style={{
                  borderColor: `${ACCENT}30`,
                  background: `${ACCENT}05`,
                }}
                onClick={() => fileInputRef.current?.click()}
              >
                <div
                  className="flex items-center justify-center w-14 h-14 rounded-xl"
                  style={{
                    background: `${ACCENT}10`,
                    border: `1px solid ${ACCENT}20`,
                  }}
                >
                  <Upload className="w-6 h-6" style={{ color: ACCENT }} />
                </div>
                <div className="text-center">
                  <p className="text-sm font-medium text-white/80">Click to select images</p>
                  <p className="text-xs text-white/40 mt-1">JPG, PNG, GIF, WebP — No limit</p>
                </div>
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleFileSelect}
                  className="hidden"
                />
              </div>
            </div>

            {/* File list */}
            {files.length > 0 && (
              <div className="px-5 pb-3">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-medium text-white/50 uppercase tracking-wider">
                    {files.length} file{files.length > 1 ? "s" : ""} selected
                  </span>
                  {!uploading && (
                    <button
                      onClick={() => {
                        setFiles([])
                        setProgress({})
                      }}
                      className="text-xs text-red-400/70 hover:text-red-400 transition-colors"
                    >
                      Clear all
                    </button>
                  )}
                </div>
                <div className="max-h-48 overflow-y-auto flex flex-col gap-2 pr-1 custom-scrollbar">
                  {files.map((file, i) => (
                    <div
                      key={`${file.name}-${i}`}
                      className="flex items-center gap-3 rounded-lg px-3 py-2"
                      style={{
                        background: "rgba(255,255,255,0.03)",
                        border: "1px solid rgba(255,255,255,0.06)",
                      }}
                    >
                      {progress[file.name] === "done" ? (
                        <CheckCircle className="w-4 h-4 text-green-400 shrink-0" />
                      ) : progress[file.name] === "error" ? (
                        <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
                      ) : progress[file.name] === "uploading" ? (
                        <div className="w-4 h-4 border-2 border-t-transparent rounded-full animate-spin shrink-0" style={{ borderColor: `${ACCENT} transparent transparent transparent` }} />
                      ) : (
                        <div className="w-4 h-4 rounded shrink-0" style={{ background: "rgba(255,255,255,0.1)" }} />
                      )}

                      <span className="text-xs text-white/70 truncate flex-1">{file.name}</span>
                      <span className="text-[10px] text-white/30 shrink-0">
                        {(file.size / 1024).toFixed(0)} KB
                      </span>

                      {!uploading && progress[file.name] !== "done" && (
                        <button
                          onClick={() => removeFile(i)}
                          className="flex items-center justify-center w-5 h-5 rounded transition-colors hover:bg-white/[0.06]"
                        >
                          <X className="w-3 h-3 text-white/40" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Footer */}
            <div className="p-5 border-t border-white/[0.06] flex items-center justify-between">
              <span className="text-xs text-white/30">
                {doneCount > 0 ? `${doneCount}/${files.length} uploaded` : ""}
              </span>
              <div className="flex items-center gap-3">
                <button
                  onClick={handleClose}
                  className="px-4 py-2 rounded-lg text-xs font-medium text-white/60 transition-colors hover:bg-white/[0.04]"
                  disabled={uploading}
                >
                  {allDone ? "Close" : "Cancel"}
                </button>
                {files.length > 0 && !allDone && (
                  <button
                    onClick={uploadAll}
                    disabled={uploading}
                    className="px-5 py-2 rounded-lg text-xs font-semibold transition-all duration-300 disabled:opacity-50"
                    style={{
                      background: uploading ? `${ACCENT}30` : ACCENT,
                      color: uploading ? "rgba(255,255,255,0.5)" : "#0A0A0F",
                      boxShadow: uploading ? "none" : `0 0 20px ${ACCENT}40`,
                    }}
                  >
                    {uploading ? "Uploading..." : `Upload ${files.length} File${files.length > 1 ? "s" : ""}`}
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/* ─── Main Section ─── */

export function RbmPictures() {
  const [images, setImages] = useState<GalleryImage[]>([])
  const [uploadOpen, setUploadOpen] = useState(false)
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

  const handleDelete = async (filename: string) => {
    try {
      const res = await fetch(`/api/images/delete?folder=${FOLDER}&filename=${encodeURIComponent(filename)}`, {
        method: "DELETE",
      })
      if (res.ok) {
        setImages((prev) => prev.filter((img) => img.filename !== filename))
      }
    } catch {
      // silently fail
    }
  }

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
            <p className="text-white/30 text-xs mt-1">Click the upload button to add images</p>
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
                onDelete={handleDelete}
                onClick={() => setLightboxIndex(index)}
              />
            ))}
          </div>
        )}

        {/* Upload button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-8 flex justify-center"
        >
          <button
            onClick={() => setUploadOpen(true)}
            className="group relative inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold tracking-wide transition-all duration-300 cursor-pointer"
            style={{
              background: "rgba(255, 107, 53, 0.08)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              border: "1px solid rgba(255, 107, 53, 0.2)",
              color: ACCENT,
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLElement
              el.style.background = "rgba(255, 107, 53, 0.15)"
              el.style.borderColor = `${ACCENT}55`
              el.style.boxShadow = `0 0 24px ${ACCENT}20`
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLElement
              el.style.background = "rgba(255, 107, 53, 0.08)"
              el.style.borderColor = "rgba(255, 107, 53, 0.2)"
              el.style.boxShadow = "none"
            }}
          >
            <Upload className="w-4 h-4" />
            Upload Pictures
          </button>
        </motion.div>
      </div>

      {/* Upload Modal */}
      <UploadModal
        isOpen={uploadOpen}
        onClose={() => setUploadOpen(false)}
        onUploadComplete={fetchImages}
      />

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
