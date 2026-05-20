"use client"

import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { MessageCircle, X, Send, Bot, User, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
}

const quickActions = [
  "What is ART autonomous transit?",
  "Tell me about anti-corruption systems",
  "Solar power solutions",
  "Body camera features",
]

const botResponses: Record<string, string> = {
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
}

function getResponse(message: string): string {
  const lower = message.toLowerCase()
  if (lower.includes("art") || lower.includes("transit") || lower.includes("rail") || lower.includes("train"))
    return botResponses.transit
  if (lower.includes("solar") || lower.includes("csp") || lower.includes("thermal"))
    return botResponses.solar
  if (lower.includes("anti-corruption") || lower.includes("corruption") || lower.includes("fraud") || lower.includes("blockchain"))
    return botResponses["anti-corruption"]
  if (lower.includes("camera") || lower.includes("body") || lower.includes("law enforcement") || lower.includes("5g"))
    return botResponses.camera
  if (lower.includes("energy") || lower.includes("waste") || lower.includes("renewable"))
    return botResponses.energy
  if (lower.includes("network") || lower.includes("satellite") || lower.includes("6g") || lower.includes("telecom"))
    return botResponses.network
  if (lower.includes("building") || lower.includes("rbm") || lower.includes("modular") || lower.includes("construction"))
    return botResponses.building
  return botResponses.default
}

export function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content:
        "Welcome to ARTiS. I'm your AI assistant for intelligent infrastructure solutions. How can I help you today?",
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  const handleSend = (text?: string) => {
    const messageText = text || input.trim()
    if (!messageText) return

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: messageText,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMsg])
    setInput("")
    setIsTyping(true)

    // Simulate AI response delay
    setTimeout(() => {
      const response = getResponse(messageText)
      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: response,
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, botMsg])
      setIsTyping(false)
    }, 800 + Math.random() * 700)
  }

  return (
    <>
      {/* Chat toggle button */}
      <motion.div
        className="fixed bottom-6 right-6 z-50"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 3, type: "spring", stiffness: 200 }}
      >
        <AnimatePresence>
          {!isOpen && (
            <motion.button
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              onClick={() => setIsOpen(true)}
              className="group relative flex size-14 items-center justify-center rounded-full bg-[#00E5FF] shadow-[0_0_30px_rgba(0,229,255,0.3)] transition-all hover:shadow-[0_0_50px_rgba(0,229,255,0.5)]"
              aria-label="Open AI assistant"
            >
              <MessageCircle className="size-6 text-[#0A0A0F]" />
              {/* Pulse ring */}
              <span className="absolute inset-0 rounded-full animate-pulse-ring border-2 border-[#00E5FF]/40" />
            </motion.button>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Chat panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-6 right-6 z-50 flex h-[520px] w-[380px] max-w-[calc(100vw-48px)] flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0A0A0F]/95 shadow-[0_0_60px_rgba(0,229,255,0.1)] backdrop-blur-xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-3">
              <div className="flex items-center gap-2.5">
                <div className="flex size-8 items-center justify-center rounded-lg bg-[#00E5FF]/10">
                  <Sparkles className="size-4 text-[#00E5FF]" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">
                    ARTiS AI
                  </div>
                  <div className="flex items-center gap-1 text-[10px] text-[#00FFD1]">
                    <span className="size-1.5 rounded-full bg-[#00FFD1] animate-pulse" />
                    Online
                  </div>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="flex size-8 items-center justify-center rounded-lg text-white/40 transition-colors hover:bg-white/5 hover:text-white"
                aria-label="Close chat"
              >
                <X className="size-4" />
              </button>
            </div>

            {/* Messages */}
            <div
              ref={scrollRef}
              className="flex-1 space-y-4 overflow-y-auto p-4"
              style={{ scrollbarWidth: "thin" }}
            >
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className={`flex gap-2.5 ${
                    msg.role === "user" ? "flex-row-reverse" : ""
                  }`}
                >
                  <div
                    className={`flex size-7 shrink-0 items-center justify-center rounded-lg ${
                      msg.role === "assistant"
                        ? "bg-[#00E5FF]/10 text-[#00E5FF]"
                        : "bg-white/10 text-white/60"
                    }`}
                  >
                    {msg.role === "assistant" ? (
                      <Bot className="size-3.5" />
                    ) : (
                      <User className="size-3.5" />
                    )}
                  </div>
                  <div
                    className={`max-w-[80%] rounded-xl px-3.5 py-2.5 text-[13px] leading-relaxed ${
                      msg.role === "assistant"
                        ? "bg-white/[0.04] text-white/80"
                        : "bg-[#00E5FF]/10 text-white/90"
                    }`}
                  >
                    {msg.content}
                  </div>
                </motion.div>
              ))}
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex gap-2.5"
                >
                  <div className="flex size-7 items-center justify-center rounded-lg bg-[#00E5FF]/10 text-[#00E5FF]">
                    <Bot className="size-3.5" />
                  </div>
                  <div className="flex items-center gap-1 rounded-xl bg-white/[0.04] px-4 py-3">
                    <span
                      className="size-1.5 animate-bounce rounded-full bg-[#00E5FF]/60"
                      style={{ animationDelay: "0ms" }}
                    />
                    <span
                      className="size-1.5 animate-bounce rounded-full bg-[#00E5FF]/60"
                      style={{ animationDelay: "150ms" }}
                    />
                    <span
                      className="size-1.5 animate-bounce rounded-full bg-[#00E5FF]/60"
                      style={{ animationDelay: "300ms" }}
                    />
                  </div>
                </motion.div>
              )}
            </div>

            {/* Quick actions */}
            {messages.length <= 1 && (
              <div className="flex flex-wrap gap-1.5 px-4 pb-2">
                {quickActions.map((action) => (
                  <button
                    key={action}
                    onClick={() => handleSend(action)}
                    className="rounded-full border border-white/[0.06] bg-white/[0.02] px-3 py-1.5 text-[11px] text-white/50 transition-all hover:border-[#00E5FF]/20 hover:bg-[#00E5FF]/5 hover:text-[#00E5FF]"
                  >
                    {action}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <div className="border-t border-white/[0.06] p-3">
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  handleSend()
                }}
                className="flex items-center gap-2"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about ARTiS solutions..."
                  className="flex-1 rounded-lg bg-white/[0.04] px-3.5 py-2.5 text-sm text-white/90 placeholder:text-white/25 focus:outline-none focus:ring-1 focus:ring-[#00E5FF]/30"
                />
                <Button
                  type="submit"
                  size="icon"
                  disabled={!input.trim() || isTyping}
                  className="size-9 shrink-0 rounded-lg bg-[#00E5FF] text-[#0A0A0F] hover:bg-[#00E5FF]/80 disabled:opacity-30"
                >
                  <Send className="size-4" />
                </Button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
