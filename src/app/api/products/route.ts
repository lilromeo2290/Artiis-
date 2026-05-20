import { db } from "@/lib/db"
import { NextResponse } from "next/server"

export async function GET() {
  try {
    const products = await db.product.findMany({
      orderBy: { order: "asc" },
    })
    return NextResponse.json(products)
  } catch {
    // Return static data if database is empty
    return NextResponse.json([
      {
        id: "1",
        slug: "art",
        name: "ART - Autonomous Rapid Transit",
        tagline: "Smart Autonomous Rail Transportation",
        description:
          "Next-generation autonomous rail transportation with AI-powered optimization for smart urban mobility.",
        icon: "Train",
        color: "#00E5FF",
        features: JSON.stringify([
          "AI-driven traffic optimization",
          "Smart station ecosystem",
          "Low-emission urban mobility",
          "Autonomous rail systems",
        ]),
        category: "transit",
        status: "active",
      },
      {
        id: "2",
        slug: "csp-solar",
        name: "CSP / Thermal Solar Power",
        tagline: "Utility-Scale Solar Thermal Systems",
        description:
          "Utility-scale concentrated solar power systems with advanced thermal storage and smart grid integration.",
        icon: "Sun",
        color: "#FFB800",
        features: JSON.stringify([
          "10MW to 500MW deployments",
          "Thermal storage integration",
          "Smart grid optimization",
          "Utility-scale systems",
        ]),
        category: "energy",
        status: "active",
      },
      {
        id: "3",
        slug: "wte",
        name: "Waste-to-Energy Plant",
        tagline: "AI-Powered Waste Management",
        description:
          "AI-optimized waste-to-energy infrastructure converting urban waste into clean power and resources.",
        icon: "Recycle",
        color: "#00FF88",
        features: JSON.stringify([
          "AI-powered waste management",
          "Clean energy conversion",
          "Carbon reduction",
          "Circular economy",
        ]),
        category: "energy",
        status: "active",
      },
      {
        id: "4",
        slug: "rbm",
        name: "RBM Building System",
        tagline: "Ultra-Fast Modular Construction",
        description:
          "Revolutionary modular building system for rapid deployment of smart infrastructure and housing.",
        icon: "Building2",
        color: "#FF6B35",
        features: JSON.stringify([
          "Ultra-fast modular construction",
          "Smart prefabrication",
          "Disaster recovery",
          "Scalable housing",
        ]),
        category: "construction",
        status: "active",
      },
      {
        id: "5",
        slug: "5g-6g-network",
        name: "5G / 6G / AI / Satellite Network",
        tagline: "Defense-Grade Telecom Infrastructure",
        description:
          "Defense-grade telecommunications infrastructure with AI-powered edge computing and satellite integration.",
        icon: "Satellite",
        color: "#8B5CF6",
        features: JSON.stringify([
          "AI-powered telecom",
          "Smart city connectivity",
          "Secure satellite comms",
          "Edge AI systems",
        ]),
        category: "telecom",
        status: "active",
      },
      {
        id: "6",
        slug: "anti-corruption",
        name: "Anti-Corruption Systems",
        tagline: "AI Transparency & Fraud Detection",
        description:
          "AI-driven anti-corruption platform with blockchain integrity verification and real-time fraud detection.",
        icon: "Shield",
        color: "#EF4444",
        features: JSON.stringify([
          "AI transparency monitoring",
          "Blockchain auditing",
          "Smart government oversight",
          "Fraud detection",
        ]),
        category: "security",
        status: "active",
      },
      {
        id: "7",
        slug: "body-camera",
        name: "Smart AI Body Camera",
        tagline: "Law-Enforcement Grade AI Camera",
        description:
          "Law-enforcement grade AI body camera with 5G streaming, edge AI processing, and secure cloud evidence management.",
        icon: "Camera",
        color: "#06B6D4",
        features: JSON.stringify([
          "Native 5G connectivity",
          "Real-time streaming",
          "AI face blurring",
          "Cloud evidence management",
        ]),
        category: "security",
        status: "active",
      },
    ])
  }
}
