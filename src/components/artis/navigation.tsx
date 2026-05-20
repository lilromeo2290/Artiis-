"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetClose,
} from "@/components/ui/sheet"

const navLinks = [
  { label: "Technologies", href: "#technologies" },
  { label: "Products", href: "#products" },
  { label: "Solutions", href: "#solutions" },
  { label: "Sustainability", href: "#sustainability" },
  { label: "Investors", href: "#investors" },
  { label: "Careers", href: "#careers" },
  { label: "Contact", href: "#contact" },
]

export function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <>
      <motion.header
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
          <a href="/" className="group relative flex items-center gap-2">
            <motion.span
              className="holo-text text-xl font-bold tracking-widest sm:text-2xl"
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
            <span className="absolute -inset-2 rounded-lg opacity-0 transition-opacity group-hover:opacity-100 glow-cyan" />
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="relative px-3 py-2 text-sm font-medium text-white/70 transition-colors hover:text-[#00E5FF]"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop CTA + Mobile Menu */}
          <div className="flex items-center gap-3">
            <Button
              className="hidden rounded-full border border-[#00E5FF]/30 bg-[#00E5FF]/10 text-sm font-medium text-[#00E5FF] transition-all hover:bg-[#00E5FF]/20 hover:shadow-[0_0_25px_rgba(0,229,255,0.3)] sm:inline-flex"
              size="sm"
            >
              Partner With ARTiS
            </Button>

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
          className="border-l border-white/[0.06] bg-[#0A0A0F]/95 backdrop-blur-xl"
        >
          <SheetHeader>
            <SheetTitle className="holo-text text-lg font-bold tracking-widest">
              ARTiS
            </SheetTitle>
          </SheetHeader>
          <div className="flex flex-col gap-1 px-4">
            {navLinks.map((link, i) => (
              <SheetClose asChild key={link.label}>
                <a
                  href={link.href}
                  className="rounded-lg px-4 py-3 text-sm font-medium text-white/70 transition-colors hover:bg-white/[0.04] hover:text-[#00E5FF]"
                  style={{ animationDelay: `${i * 50}ms` }}
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </a>
              </SheetClose>
            ))}
          </div>
          <div className="mt-6 px-4">
            <Button
              className="w-full rounded-full border border-[#00E5FF]/30 bg-[#00E5FF]/10 font-medium text-[#00E5FF] transition-all hover:bg-[#00E5FF]/20 hover:shadow-[0_0_25px_rgba(0,229,255,0.3)]"
              onClick={() => setMobileOpen(false)}
            >
              Partner With ARTiS
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    </>
  )
}
