'use client'

import { motion } from "framer-motion"
import {
  Train,
  Sun,
  Recycle,
  Building2,
  Satellite,
  Shield,
  Camera,
  Trash2,
  Sprout,
  type LucideIcon,
} from "lucide-react"

import { usePageStore } from "@/store/page-store"

interface Product {
  name: string
  subtitle: string
  icon: LucideIcon
  color: string
  features: string[]
  description: string
  href: string
  showDetails?: boolean
  page?: string
}

const products: Product[] = [
  {
    name: "ART",
    subtitle: "Autonomous Train Transit",
    icon: Train,
    color: "#00E5FF",
    href: "#art-pictures",
    features: [
      "AI-driven traffic optimization",
      "Smart station ecosystem",
      "Low-emission urban mobility",
      "Autonomous rail systems",
    ],
    description:
      "The future of mass mobility is here. Our Autonomous Rapid Train (ART) system delivers intelligent, driverless rail transit engineered for Ghana's growing urban corridors — cutting commute times, reducing road congestion, and connecting communities that have waited too long.",
    showDetails: false,
    page: "art",
  },
  {
    name: "5G / 6G / AI / Satellite",
    subtitle: "Mobile & Satellite Network",
    icon: Satellite,
    color: "#8B5CF6",
    href: "#product-5g-6g-ai-satellite",
    features: [
      "AI-powered telecom",
      "Smart city connectivity",
      "Secure satellite comms",
      "Edge AI systems",
    ],
    description:
      "Connectivity is opportunity. ARTiS deploys advanced mobile and satellite network infrastructure to bridge Ghana's digital divide — bringing high-speed communication to urban centers and remote regions alike, powering commerce, education, and healthcare at scale.",
    showDetails: false,
    page: "5g-6g-ai-satellite",
  },
  {
    name: "RBM Building System",
    subtitle: "Commercial & Residential Construction",
    icon: Building2,
    color: "#FF6B35",
    href: "#rbm-pictures",
    features: [
      "Ultra-fast modular construction",
      "Smart prefabrication",
      "Disaster recovery",
      "Scalable housing",
    ],
    description:
      "We design and build spaces where life happens — from smart commercial complexes and retail hubs to quality residential housing. ARTiS construction projects are built to international standards, creating not just structures, but sustainable communities.",
    showDetails: false,
    page: "rbm",
  },
  {
    name: "CSP Solar Power / Thermal Solar Power",
    subtitle: "From 10 Megawatt to 500 Megawatt",
    icon: Sun,
    color: "#FFB800",
    href: "#product-csp",
    features: [
      "10MW to 500MW deployments",
      "Thermal storage integration",
      "Smart grid optimization",
      "Utility-scale systems",
    ],
    description:
      "CSP Solar Power / Thermal Solar Power from 10 Megawatt to 500 Megawatt with advanced thermal storage and smart grid integration.",
    showDetails: false,
    page: "csp",
  },
  {
    name: "Waste-to-Energy Plant",
    subtitle: "W-T-E",
    icon: Recycle,
    color: "#00FF88",
    href: "#product-wte",
    features: [
      "AI-powered waste processing",
      "Clean energy conversion",
      "Carbon reduction",
      "Circular economy",
    ],
    description:
      "AI-optimized Waste-to-Energy Plant (W-T-E) infrastructure converting urban waste into clean power and resources.",
    showDetails: false,
    page: "wte",
  },
  {
    name: "Stop Corruption",
    subtitle: "Intelligence Platform",
    icon: Shield,
    color: "#EF4444",
    href: "#anti-corruption",
    features: [
      "AI transparency monitoring",
      "Blockchain auditing",
      "Smart government oversight",
      "Fraud detection",
    ],
    description:
      "Stop Corruption — AI-driven anti-corruption platform with blockchain integrity verification and real-time fraud detection.",
    showDetails: false,
  },
  {
    name: "Waste Management",
    subtitle: "Trash / Garbage Removal for Cities, Towns, Industrial & Residential",
    icon: Trash2,
    color: "#22C55E",
    href: "#product-waste-management",
    features: [
      "City-wide trash collection",
      "Industrial waste removal",
      "Residential garbage services",
      "Smart route optimization",
    ],
    description:
      "Waste Management — trash and garbage removal for cities, towns, industrial and residential areas with AI-optimized collection routes.",
    showDetails: false,
    page: "waste-management",
  },
  {
    name: "Agriculture",
    subtitle: "Smart Farming Solutions",
    icon: Sprout,
    color: "#84CC16",
    href: "#product-agriculture",
    features: [
      "AI crop monitoring",
      "Precision irrigation",
      "Smart supply chain",
      "Sustainable yield optimization",
    ],
    description:
      "AI-powered smart agriculture solutions for precision farming, crop monitoring, and sustainable yield optimization.",
    showDetails: false,
    page: "agriculture",
  },
  {
    name: "Stop Corruption Body Cam",
    subtitle: "5G & AI Integration",
    icon: Camera,
    color: "#06B6D4",
    href: "#body-camera",
    features: [
      "Native 5G connectivity",
      "Real-time AI streaming",
      "Corruption evidence capture",
      "Cloud evidence management",
    ],
    description:
      "Stop Corruption Body Cam with 5G & AI Integration for real-time evidence capture, secure streaming, and blockchain-verified chain of custody.",
    showDetails: false,
    page: "body-camera",
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.4, 0.25, 1],
    },
  },
}

function ProductCard({ product, index }: { product: Product; index: number }) {
  const Icon = product.icon
  const color = product.color
  const setActivePage = usePageStore((s) => s.setActivePage)

  const handleClick = (e: React.MouseEvent) => {
    if (product.page) {
      e.preventDefault()
      setActivePage(product.page as Parameters<typeof setActivePage>[0])
    }
  }

  return (
    <a href={product.href} onClick={handleClick} className="block">
    <motion.div
      variants={cardVariants}
      whileHover={{
        y: -8,
        scale: 1.02,
        transition: { duration: 0.3, ease: "easeOut" },
      }}
      className="group relative flex flex-col overflow-hidden rounded-xl cursor-pointer"
      style={{
        background: "rgba(255, 255, 255, 0.03)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        border: `1px solid rgba(255, 255, 255, 0.06)`,
        transition: "border-color 0.3s ease, box-shadow 0.3s ease",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLElement
        el.style.borderColor = `${color}44`
        el.style.boxShadow = `0 0 30px ${color}15, 0 8px 32px rgba(0,0,0,0.4)`
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLElement
        el.style.borderColor = "rgba(255, 255, 255, 0.06)"
        el.style.boxShadow = "none"
      }}
    >
      {/* Colored top accent line */}
      <div
        className="h-[2px] w-full"
        style={{
          background: `linear-gradient(90deg, transparent, ${color}, transparent)`,
        }}
      />

      <div className="flex flex-col gap-4 p-6">
        {/* Icon with glow */}
        <div className="relative flex items-center justify-center w-12 h-12 rounded-lg self-start">
          <div
            className="absolute inset-0 rounded-lg opacity-20 group-hover:opacity-40 transition-opacity duration-300"
            style={{
              background: color,
              filter: "blur(12px)",
            }}
          />
          <div
            className="relative flex items-center justify-center w-12 h-12 rounded-lg"
            style={{
              background: `${color}15`,
              border: `1px solid ${color}30`,
            }}
          >
            <Icon
              className="w-5 h-5"
              style={{ color }}
            />
          </div>
        </div>

        {/* Product name */}
        <div>
          <h3 className="text-lg font-bold text-white leading-tight">
            {product.name}
          </h3>
          <p className="text-sm text-white/50 mt-0.5">{product.subtitle}</p>
        </div>

        {/* Description & features (only when showDetails is true) */}
        {product.showDetails !== false && (
          <>
            <p className="text-sm text-white/60 leading-relaxed">
              {product.description}
            </p>

            <ul className="flex flex-col gap-2">
              {product.features.map((feature, i) => (
                <li key={i} className="flex items-center gap-2.5 text-sm">
                  <span
                    className="w-1.5 h-1.5 rounded-full shrink-0"
                    style={{ background: color, boxShadow: `0 0 6px ${color}60` }}
                  />
                  <span className="text-white/70">{feature}</span>
                </li>
              ))}
            </ul>
          </>
        )}

        {/* Read More */}
        <div className="mt-4 pt-3 border-t border-white/[0.06]">
          <span
            className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase transition-colors group-hover:opacity-100 opacity-60"
            style={{ color }}
          >
            Read More
            <svg className="w-3 h-3 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </span>
        </div>
      </div>
    </motion.div>
    </a>
  )
}

export function ProductsSection() {
  return (
    <section id="products" className="relative w-full py-20 md:py-28 lg:py-32">
      {/* Background grid */}
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.25, 0.4, 0.25, 1] }}
          className="flex flex-col items-center text-center mb-16 md:mb-20"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight holo-text">
            What We Do
          </h2>
        </motion.div>

        {/* Products grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 md:gap-6"
        >
          {products.map((product, index) => (
            <div key={product.name} id={`product-${product.name.toLowerCase().replace(/[\s\/]+/g, '-').replace(/[^a-z0-9-]/g, '')}`}>
              <ProductCard product={product} index={index} />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
