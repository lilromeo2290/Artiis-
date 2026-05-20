import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

async function main() {
  // Seed products
  const products = [
    {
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
      order: 1,
    },
    {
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
      order: 2,
    },
    {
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
      order: 3,
    },
    {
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
      order: 4,
    },
    {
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
      order: 5,
    },
    {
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
      order: 6,
    },
    {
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
      order: 7,
    },
  ]

  for (const product of products) {
    await prisma.product.upsert({
      where: { slug: product.slug },
      update: product,
      create: product,
    })
  }

  // Seed offices
  const offices = [
    {
      city: "Singapore",
      country: "Singapore",
      role: "Global HQ",
      address: "1 Raffles Place, Tower 2, #44-02",
      timezone: "UTC+8",
      lat: 1.2838,
      lng: 103.8591,
      order: 1,
    },
    {
      city: "Dubai",
      country: "UAE",
      role: "Middle East Hub",
      address: "DIFC, Gate Village, Building 10",
      timezone: "UTC+4",
      lat: 25.2048,
      lng: 55.2708,
      order: 2,
    },
    {
      city: "London",
      country: "UK",
      role: "European HQ",
      address: "30 St Mary Axe, Level 28",
      timezone: "UTC+0",
      lat: 51.5074,
      lng: -0.1278,
      order: 3,
    },
    {
      city: "New York",
      country: "USA",
      role: "Americas Hub",
      address: "1 World Trade Center, Floor 67",
      timezone: "UTC-5",
      lat: 40.7128,
      lng: -74.006,
      order: 4,
    },
  ]

  for (const office of offices) {
    await prisma.office.create({ data: office })
  }

  // Seed investor metrics
  const metrics = [
    { label: "Revenue", value: "$3.2B", unit: "FY2024", year: 2024, order: 1 },
    { label: "Growth", value: "34%", unit: "YoY", year: 2024, order: 2 },
    { label: "EBITDA", value: "$890M", unit: null, year: 2024, order: 3 },
    { label: "Backlog", value: "$18.7B", unit: null, year: 2024, order: 4 },
    { label: "Patents", value: "2,400+", unit: null, year: 2024, order: 5 },
    { label: "R&D Spend", value: "$420M", unit: null, year: 2024, order: 6 },
  ]

  for (const metric of metrics) {
    await prisma.investorMetric.create({ data: metric })
  }

  // Seed partners
  const partners = [
    { name: "GovTech Singapore", category: "government", order: 1 },
    { name: "Dubai Municipality", category: "government", order: 2 },
    { name: "Transport for London", category: "government", order: 3 },
    { name: "NYC Transit", category: "government", order: 4 },
    { name: "Tokyo Metro", category: "government", order: 5 },
    { name: "Siemens", category: "technology", order: 6 },
    { name: "Huawei", category: "technology", order: 7 },
    { name: "Ericsson", category: "technology", order: 8 },
    { name: "Oracle", category: "enterprise", order: 9 },
    { name: "Microsoft", category: "enterprise", order: 10 },
    { name: "AWS", category: "enterprise", order: 11 },
    { name: "SAP", category: "enterprise", order: 12 },
  ]

  for (const partner of partners) {
    await prisma.partner.create({ data: partner })
  }

  // Seed deployment stats
  const stats = [
    { label: "Countries", value: "47", icon: "Globe", order: 1 },
    { label: "Cities", value: "120+", icon: "MapPin", order: 2 },
    { label: "Investment", value: "$12B+", icon: "DollarSign", order: 3 },
    { label: "Daily Users", value: "2M+", icon: "Users", order: 4 },
  ]

  for (const stat of stats) {
    await prisma.deploymentStat.create({ data: stat })
  }

  console.log("✅ Database seeded successfully")
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
