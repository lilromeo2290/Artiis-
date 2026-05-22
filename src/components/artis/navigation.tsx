"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Menu,
  ChevronDown,
  Train,
  Sun,
  Recycle,
  Building2,
  Satellite,
  Shield,
  Camera,
  Trash2,
  Sprout,
  Info,
  Users,
  ChevronRight,
} from "lucide-react"
import NextImage from "next/image"
import { usePageStore } from "@/store/page-store"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetClose,
} from "@/components/ui/sheet"

/* ------------------------------------------------------------------ */
/*  Menu Data                                                          */
/* ------------------------------------------------------------------ */

interface SubItem {
  label: string
  href?: string
  page?: string
  icon: React.ElementType
  description: string
  color: string
}

interface MenuItem {
  label: string
  href?: string
  subItems?: SubItem[]
}

const menuItems: MenuItem[] = [
  {
    label: "HOME",
    href: "#home",
  },
  {
    label: "WHAT WE DO",
    subItems: [
      {
        label: "ART — Autonomous Train Transit",
        page: "art",
        icon: Train,
        description: "The future of mass mobility is here",
        color: "#00E5FF",
      },
      {
        label: "5G / 6G / AI / Satellite Network",
        page: "5g-6g-ai-satellite",
        icon: Satellite,
        description: "Mobile & Satellite Network",
        color: "#8B5CF6",
      },
      {
        label: "RBM Building System",
        page: "rbm",
        icon: Building2,
        description: "Commercial & Residential Construction",
        color: "#FF6B35",
      },
      {
        label: "CSP Solar Power / Thermal Solar Power",
        page: "csp",
        icon: Sun,
        description: "From 10 Megawatt to 500 Megawatt",
        color: "#FFB800",
      },
      {
        label: "Waste-to-Energy Plant (W-T-E)",
        page: "wte",
        icon: Recycle,
        description: "AI-optimized waste-to-energy infrastructure",
        color: "#00FF88",
      },
      {
        label: "Stop Corruption",
        href: "#anti-corruption",
        icon: Shield,
        description: "Blockchain auditing & fraud detection",
        color: "#EF4444",
      },
      {
        label: "Waste Management",
        page: "waste-management",
        icon: Trash2,
        description: "Trash / Garbage Removal for Cities & Towns",
        color: "#22C55E",
      },
      {
        label: "Agriculture",
        page: "agriculture",
        icon: Sprout,
        description: "Smart farming & precision agriculture",
        color: "#84CC16",
      },
      {
        label: "Stop Corruption Body Cam",
        page: "body-camera",
        icon: Camera,
        description: "Body Cam with 5G & AI Integration",
        color: "#06B6D4",
      },
    ],
  },
  {
    label: "PAGES",
    subItems: [
      {
        label: "About Us",
        href: "#about-us",
        icon: Info,
        description: "Our story, vision & mission",
        color: "#00E5FF",
      },
      {
        label: "Our Team",
        href: "#our-team",
        icon: Users,
        description: "Meet the leadership behind ARTiS",
        color: "#8B5CF6",
      },
    ],
  },
  {
    label: "CONTACT US",
    href: "#contact",
  },
]

/* ------------------------------------------------------------------ */
/*  Desktop Dropdown Menu                                              */
/* ------------------------------------------------------------------ */

function DesktopDropdown({
  items,
  isOpen,
}: {
  items: SubItem[]
  isOpen: boolean
}) {
  const setActivePage = usePageStore((s) => s.setActivePage)

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 8, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 8, scale: 0.98 }}
          transition={{ duration: 0.2, ease: [0.25, 0.4, 0.25, 1] }}
          className="absolute left-1/2 top-full -translate-x-1/2 pt-3"
        >
          <div
            className="relative w-[340px] rounded-xl overflow-hidden"
            style={{
              background: "rgba(10, 10, 20, 0.95)",
              backdropFilter: "blur(40px)",
              WebkitBackdropFilter: "blur(40px)",
              border: "1px solid rgba(255, 255, 255, 0.08)",
              boxShadow:
                "0 0 40px rgba(0, 229, 255, 0.08), 0 20px 60px rgba(0, 0, 0, 0.6)",
            }}
          >
            {/* Top accent line */}
            <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#00E5FF]/60 to-transparent" />

            <div className="p-2">
              {items.map((item, i) => {
                const Icon = item.icon
                return (
                  <a
                    key={item.label}
                    href={item.href || "#"}
                    onClick={(e) => {
                      if (item.page) {
                        e.preventDefault()
                        setActivePage(item.page as Parameters<typeof setActivePage>[0])
                      }
                    }}
                    className="group flex items-start gap-3 rounded-lg px-3 py-2.5 transition-all duration-200 hover:bg-white/[0.04]"
                  >
                    {/* Icon */}
                    <div
                      className="flex items-center justify-center w-9 h-9 rounded-lg shrink-0 mt-0.5 transition-all duration-200"
                      style={{
                        background: `${item.color}12`,
                        border: `1px solid ${item.color}25`,
                      }}
                    >
                      <Icon
                        className="w-4 h-4 transition-colors duration-200"
                        style={{ color: item.color }}
                      />
                    </div>
                    {/* Text */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-sm font-medium text-white/90 group-hover:text-white transition-colors">
                          {item.label}
                        </span>
                        <ChevronRight className="w-3 h-3 text-white/0 group-hover:text-[#00E5FF] transition-all duration-200 -translate-x-1 group-hover:translate-x-0" />
                      </div>
                      <p className="text-xs text-white/40 group-hover:text-white/60 transition-colors mt-0.5">
                        {item.description}
                      </p>
                    </div>
                  </a>
                )
              })}
            </div>

            {/* Bottom accent line */}
            <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#00E5FF]/20 to-transparent" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/* ------------------------------------------------------------------ */
/*  Navigation Component                                               */
/* ------------------------------------------------------------------ */

export function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  const navRef = useRef<HTMLElement>(null)
  const setActivePage = usePageStore((s) => s.setActivePage)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const handleDropdownEnter = useCallback((label: string) => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current)
      dropdownTimeoutRef.current = null
    }
    setOpenDropdown(label)
  }, [])

  const handleDropdownLeave = useCallback(() => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setOpenDropdown(null)
    }, 150)
  }, [])

  const handleNavClick = useCallback(
    (item: MenuItem) => {
      if (item.href) {
        setOpenDropdown(null)
      }
    },
    []
  )

  const handlePageNav = useCallback(
    (page: string) => {
      setActivePage(page as Parameters<typeof setActivePage>[0])
      setOpenDropdown(null)
    },
    [setActivePage]
  )

  return (
    <>
      <motion.header
        ref={navRef}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#0A0A0F]/90 backdrop-blur-xl border-b border-white/[0.06] shadow-[0_4px_30px_rgba(0,229,255,0.05)]"
            : "bg-transparent"
        }`}
      >
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <a href="#home" onClick={(e) => { e.preventDefault(); usePageStore.getState().goHome() }} className="group relative flex items-center gap-2.5">
            <div className="relative h-9 w-9 sm:h-10 sm:w-10 rounded-lg overflow-hidden border border-white/[0.08] bg-white/[0.03] transition-all duration-300 group-hover:border-[#00E5FF]/30 group-hover:shadow-[0_0_20px_rgba(0,229,255,0.2)]">
              <NextImage
                src="/artis-logo.jpeg"
                alt="ARTiS"
                fill
                className="object-cover"
                priority
              />
            </div>
            <div className="flex flex-col">
              <motion.span
                className="holo-text text-lg font-bold tracking-widest sm:text-xl leading-none"
                animate={{
                  textShadow: [
                    "0 0 10px rgba(0,229,255,0)",
                    "0 0 20px rgba(0,229,255,0.4)",
                    "0 0 10px rgba(0,229,255,0)",
                  ],
                }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                ARTiS
              </motion.span>
              <span className="text-[9px] sm:text-[10px] font-medium tracking-wider text-white/35 leading-tight mt-0.5">
                Automated Rapid Transit Intelligent System
              </span>
            </div>
            <span className="absolute -inset-2 rounded-lg opacity-0 transition-opacity group-hover:opacity-100 glow-cyan" />
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden items-center lg:flex">
            {menuItems.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() =>
                  item.subItems && handleDropdownEnter(item.label)
                }
                onMouseLeave={handleDropdownLeave}
              >
                {item.href ? (
                  /* Simple link (HOME, CONTACT US) */
                  <a
                    href={item.href}
                    onClick={(e) => {
                      if (item.href === "#home") {
                        e.preventDefault()
                        usePageStore.getState().goHome()
                      }
                      handleNavClick(item)
                    }}
                    className="relative flex items-center gap-1 px-4 py-2 text-[13px] font-semibold tracking-wider text-white/70 transition-colors hover:text-[#00E5FF]"
                  >
                    {item.label}
                  </a>
                ) : (
                  /* Dropdown trigger (PRODUCTS, PAGES) */
                  <button
                    className={`relative flex items-center gap-1 px-4 py-2 text-[13px] font-semibold tracking-wider transition-colors ${
                      openDropdown === item.label
                        ? "text-[#00E5FF]"
                        : "text-white/70 hover:text-[#00E5FF]"
                    }`}
                    onClick={() =>
                      setOpenDropdown(
                        openDropdown === item.label ? null : item.label
                      )
                    }
                  >
                    {item.label}
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        openDropdown === item.label ? "rotate-180" : ""
                      }`}
                    />
                    {/* Active indicator */}
                    {openDropdown === item.label && (
                      <motion.div
                        layoutId="nav-indicator"
                        className="absolute -bottom-0.5 left-4 right-4 h-[2px] bg-[#00E5FF] rounded-full"
                        style={{
                          boxShadow: "0 0 8px rgba(0, 229, 255, 0.5)",
                        }}
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 30,
                        }}
                      />
                    )}
                  </button>
                )}

                {/* Dropdown */}
                {item.subItems && (
                  <DesktopDropdown
                    items={item.subItems}
                    isOpen={openDropdown === item.label}
                  />
                )}
              </div>
            ))}
          </div>

          {/* Mobile Menu */}
          <div className="flex items-center gap-3">
            {/* Mobile Hamburger */}
            <Button
              variant="ghost"
              size="icon"
              className="text-white/80 hover:text-[#00E5FF] lg:hidden"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
            >
              <Menu className="size-5" />
            </Button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile Sheet */}
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent
          side="right"
          className="border-l border-white/[0.06] bg-[#0A0A0F]/95 backdrop-blur-xl w-[300px] sm:w-[340px]"
        >
          <SheetHeader>
            <SheetTitle>
              <div className="flex items-center gap-2.5">
                <div className="relative h-8 w-8 rounded-lg overflow-hidden border border-white/[0.08] bg-white/[0.03]">
                  <NextImage
                    src="/artis-logo.jpeg"
                    alt="ARTiS"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col">
                  <span className="holo-text text-base font-bold tracking-widest leading-none">
                    ARTiS
                  </span>
                  <span className="text-[8px] font-medium tracking-wider text-white/35 leading-tight mt-0.5">
                    Automated Rapid Transit Intelligent System
                  </span>
                </div>
              </div>
            </SheetTitle>
          </SheetHeader>

          <div className="flex flex-col gap-1 px-2 mt-4 max-h-[calc(100vh-140px)] overflow-y-auto">
            {menuItems.map((item, i) => (
              <MobileMenuItem
                key={item.label}
                item={item}
                onClose={() => setMobileOpen(false)}
                delay={i * 50}
              />
            ))}
          </div>
        </SheetContent>
      </Sheet>
    </>
  )
}

/* ------------------------------------------------------------------ */
/*  Mobile Menu Item (with accordion)                                  */
/* ------------------------------------------------------------------ */

function MobileMenuItem({
  item,
  onClose,
  delay,
}: {
  item: MenuItem
  onClose: () => void
  delay: number
}) {
  const [expanded, setExpanded] = useState(false)
  const setActivePage = usePageStore((s) => s.setActivePage)

  if (item.href) {
    return (
      <SheetClose asChild>
        <a
          href={item.href}
          className="rounded-lg px-4 py-3 text-sm font-semibold tracking-wider text-white/70 transition-colors hover:bg-white/[0.04] hover:text-[#00E5FF]"
          style={{ animationDelay: `${delay}ms` }}
          onClick={(e) => {
            if (item.href === "#home") {
              e.preventDefault()
              usePageStore.getState().goHome()
            }
            onClose()
          }}
        >
          {item.label}
        </a>
      </SheetClose>
    )
  }

  return (
    <div>
      <button
        className="flex w-full items-center justify-between rounded-lg px-4 py-3 text-sm font-semibold tracking-wider text-white/70 transition-colors hover:bg-white/[0.04] hover:text-[#00E5FF]"
        onClick={() => setExpanded(!expanded)}
      >
        {item.label}
        <ChevronDown
          className={`w-4 h-4 transition-transform duration-200 ${
            expanded ? "rotate-180 text-[#00E5FF]" : ""
          }`}
        />
      </button>

      <AnimatePresence>
        {expanded && item.subItems && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.25, 0.4, 0.25, 1] }}
            className="overflow-hidden"
          >
            <div className="pl-3 pb-1 flex flex-col gap-0.5">
              {item.subItems.map((sub) => {
                const Icon = sub.icon
                return (
                  <SheetClose asChild key={sub.label}>
                    <a
                      href={sub.href || "#"}
                      className="flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-white/[0.04]"
                      onClick={(e) => {
                        if (sub.page) {
                          e.preventDefault()
                          setActivePage(sub.page as Parameters<typeof setActivePage>[0])
                        }
                        onClose()
                      }}
                    >
                      <div
                        className="flex items-center justify-center w-7 h-7 rounded-md shrink-0"
                        style={{
                          background: `${sub.color}15`,
                          border: `1px solid ${sub.color}25`,
                        }}
                      >
                        <Icon className="w-3.5 h-3.5" style={{ color: sub.color }} />
                      </div>
                      <div className="min-w-0">
                        <span className="text-xs font-medium text-white/80 block">
                          {sub.label}
                        </span>
                        <span className="text-[10px] text-white/40 block">
                          {sub.description}
                        </span>
                      </div>
                    </a>
                  </SheetClose>
                )
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
