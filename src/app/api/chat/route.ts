import { NextResponse } from "next/server"

const knowledgeBase: Record<string, string> = {
  default:
    "Thank you for your interest in ARTiS. Our intelligent infrastructure solutions span autonomous transit, renewable energy, AI networks, and anti-corruption technologies. How can I help you explore our capabilities?",
  transit:
    "ART (Autonomous Rapid Transit) is our flagship smart rail transportation system. It features AI-driven traffic optimization, smart station ecosystems, and low-emission urban mobility. Deployed across 47 countries, ART moves 2.3M+ passengers daily with 99.97% system uptime.",
  solar:
    "Our CSP/Thermal Solar Power systems offer utility-scale concentrated solar power from 10MW to 500MW deployments. With advanced thermal storage integration and smart grid optimization, we deliver zero-emission power generation with 500MW+ installed capacity globally.",
  "anti-corruption":
    "ARTiS Anti-Corruption Systems provide government-grade transparency and fraud detection. Our platform uses AI transparency monitoring, blockchain auditing, smart government oversight, and predictive corruption analytics. Over 180,000 fraud cases detected to date.",
  camera:
    "The ARTiS Smart AI Body Camera features native 5G connectivity, real-time HD streaming, AI face/license plate blurring, push-to-talk communication, and cloud evidence management with AES-256 encryption. It's law-enforcement grade with IP68 and MIL-STD-810H ratings.",
  energy:
    "Our energy solutions include CSP Solar Power (500MW+ capacity) and Waste-to-Energy plants converting 2M+ tons of waste annually into clean power. Combined, our systems have eliminated 4.2M tons of CO₂.",
  network:
    "ARTiS 5G/6G/AI/Satellite Network provides defense-grade telecommunications infrastructure with AI-powered edge computing, smart city connectivity, and secure satellite communication systems. Our networks serve 120+ cities worldwide.",
  building:
    "The RBM Building System enables ultra-fast modular construction with smart prefabricated infrastructure. Designed for disaster recovery deployment and scalable smart housing, RBM can deploy complete structures 60% faster than traditional construction.",
  smart_city:
    "ARTiS Smart City solutions integrate all our technologies into a unified digital ecosystem. From autonomous transit and clean energy to 5G connectivity and anti-corruption monitoring, we provide end-to-end intelligent city infrastructure.",
  investors:
    "ARTiS is a privately held company with $3.2B in annual revenue (FY2024), 34% YoY growth, and $18.7B project backlog. We have 2,400+ patents and invest $420M annually in R&D. Contact our investor relations team for more details.",
  careers:
    "ARTiS is hiring across AI/ML, rail systems, solar energy, blockchain security, 5G networking, and embedded systems. We offer competitive compensation, global mobility, and the chance to work on infrastructure that impacts millions. Visit our careers section for open positions.",
}

function getResponse(message: string): string {
  const lower = message.toLowerCase()
  if (
    lower.includes("art") ||
    lower.includes("transit") ||
    lower.includes("rail")
  )
    return knowledgeBase.transit
  if (lower.includes("solar") || lower.includes("csp") || lower.includes("thermal"))
    return knowledgeBase.solar
  if (
    lower.includes("anti-corruption") ||
    lower.includes("corruption") ||
    lower.includes("fraud") ||
    lower.includes("blockchain")
  )
    return knowledgeBase["anti-corruption"]
  if (
    lower.includes("camera") ||
    lower.includes("body") ||
    lower.includes("law enforcement")
  )
    return knowledgeBase.camera
  if (lower.includes("energy") || lower.includes("waste") || lower.includes("renewable"))
    return knowledgeBase.energy
  if (
    lower.includes("network") ||
    lower.includes("satellite") ||
    lower.includes("6g") ||
    lower.includes("telecom")
  )
    return knowledgeBase.network
  if (
    lower.includes("building") ||
    lower.includes("rbm") ||
    lower.includes("modular") ||
    lower.includes("construction")
  )
    return knowledgeBase.building
  if (lower.includes("smart city") || lower.includes("city"))
    return knowledgeBase.smart_city
  if (
    lower.includes("investor") ||
    lower.includes("revenue") ||
    lower.includes("financial")
  )
    return knowledgeBase.investors
  if (lower.includes("career") || lower.includes("job") || lower.includes("hiring"))
    return knowledgeBase.careers
  return knowledgeBase.default
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { message } = body

    if (!message) {
      return NextResponse.json(
        { error: "Message is required" },
        { status: 400 }
      )
    }

    const response = getResponse(message)

    // Simulate slight processing delay
    await new Promise((resolve) => setTimeout(resolve, 300))

    return NextResponse.json({
      response,
      timestamp: new Date().toISOString(),
    })
  } catch {
    return NextResponse.json(
      { error: "Failed to process message" },
      { status: 500 }
    )
  }
}
