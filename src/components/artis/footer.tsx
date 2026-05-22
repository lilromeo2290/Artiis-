"use client"

import { motion } from "framer-motion"
import {
  Globe,
  Mail,
  Phone,
  MapPin,
  Printer,
  Linkedin,
  Twitter,
  Youtube,
  ArrowUpRight,
  Clock,
} from "lucide-react"
import { Separator } from "@/components/ui/separator"
import NextImage from "next/image"

const footerLinks = {
  "What We Do": [
    "ART — Autonomous Train Transit",
    "5G / 6G / AI / Satellite Network",
    "RBM Building System",
    "CSP Solar Power / Thermal Solar Power",
    "Waste-to-Energy Plant (W-T-E)",
    "Stop Corruption",
    "Waste Management",
    "Agriculture",
    "Stop Corruption Body Cam",
  ],
  Company: [
    "About ARTiS",
    "Leadership",
    "Careers",
    "News & Media",
    "Research & Innovation",
    "Sustainability",
  ],
  Investors: [
    "Financial Reports",
    "Annual Report",
    "ESG Performance",
    "Stock Information",
    "Investor Events",
    "SEC Filings",
  ],
}

const socialLinks = [
  { icon: Linkedin, label: "LinkedIn" },
  { icon: Twitter, label: "Twitter" },
  { icon: Youtube, label: "YouTube" },
  { icon: Globe, label: "Blog" },
]

export function Footer() {
  return (
    <footer className="relative mt-auto border-t border-white/[0.06] bg-[#06060A]">
      {/* Top glow line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00E5FF]/40 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {/* Main footer grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid gap-12 md:grid-cols-2 lg:grid-cols-12"
        >
          {/* Brand column */}
          <div className="lg:col-span-3">
            <div className="flex items-center gap-2.5">
              <div className="relative h-10 w-10 rounded-lg overflow-hidden border border-white/[0.08] bg-white/[0.03]">
                <NextImage
                  src="/artis-logo.jpeg"
                  alt="ARTiS"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col">
                <span className="holo-text text-xl font-bold tracking-widest leading-none">
                  ARTiS
                </span>
                <span className="text-[9px] font-medium tracking-wider text-white/35 leading-tight mt-0.5">
                  Automated Rapid Transit Intelligent System
                </span>
              </div>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/40">
              Automated Rapid Transit Intelligent System. Building the
              intelligent infrastructure of the future for smart nations
              worldwide.
            </p>
            <div className="mt-6 flex gap-3">
              {socialLinks.map((social) => (
                <button
                  key={social.label}
                  className="flex size-9 items-center justify-center rounded-lg border border-white/[0.06] bg-white/[0.02] text-white/40 transition-all hover:border-[#00E5FF]/20 hover:bg-[#00E5FF]/5 hover:text-[#00E5FF]"
                  aria-label={social.label}
                >
                  <social.icon className="size-4" />
                </button>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category} className="lg:col-span-2">
              <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-[#00E5FF]/70">
                {category}
              </h3>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="group flex items-center gap-1 text-sm text-white/35 transition-colors hover:text-white/80"
                    >
                      {link}
                      <ArrowUpRight className="size-3 opacity-0 transition-all group-hover:opacity-60" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Get In Touch column — right next to Investors */}
          <div className="lg:col-span-3">
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-[#00E5FF]/70">
              Get In Touch
            </h3>
            <div className="flex flex-col gap-4">
              {/* Address */}
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-[#00E5FF]/50" />
                <div>
                  <div className="text-sm text-white/60">14 Tottenham Road, N1 4EP</div>
                  <div className="text-xs text-white/30">London, United Kingdom</div>
                </div>
              </div>

              {/* Call Free */}
              <div className="flex items-start gap-2.5">
                <Phone className="mt-0.5 size-4 shrink-0 text-[#00E5FF]/50" />
                <div>
                  <div className="text-xs text-white/30">Call Free</div>
                  <div className="text-sm text-white/60">+1 212-226-3126</div>
                </div>
              </div>

              {/* Fax */}
              <div className="flex items-start gap-2.5">
                <Printer className="mt-0.5 size-4 shrink-0 text-[#00E5FF]/50" />
                <div>
                  <div className="text-xs text-white/30">Fax</div>
                  <div className="text-sm text-white/60">+1 212-376-5575</div>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-2.5">
                <Mail className="mt-0.5 size-4 shrink-0 text-[#00E5FF]/50" />
                <div>
                  <div className="text-sm text-white/60">info@transcargo.com</div>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-2.5">
                <Clock className="mt-0.5 size-4 shrink-0 text-[#00E5FF]/50" />
                <div>
                  <div className="text-sm text-white/60">Mon — Sat: 9AM — 6PM</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center gap-4 border-t border-white/[0.04] pt-8 md:flex-row md:justify-between">
          <p className="text-xs text-white/25">
            © {new Date().getFullYear()} ARTiS Global Pte. Ltd. All rights
            reserved.
          </p>
          <div className="flex gap-6 text-xs text-white/25">
            <a href="#" className="hover:text-white/50">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white/50">
              Terms of Service
            </a>
            <a href="#" className="hover:text-white/50">
              Cookie Policy
            </a>
            <a href="#" className="hover:text-white/50">
              Compliance
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
