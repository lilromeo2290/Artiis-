"use client"

import { motion } from "framer-motion"
import { Send, MapPin, Phone, Mail, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

const offices = [
  {
    city: "Singapore",
    role: "Global HQ",
    address: "1 Raffles Place, Tower 2, #44-02",
    timezone: "UTC+8",
  },
  {
    city: "Dubai",
    role: "Middle East Hub",
    address: "DIFC, Gate Village, Building 10",
    timezone: "UTC+4",
  },
  {
    city: "London",
    role: "European HQ",
    address: "30 St Mary Axe, Level 28",
    timezone: "UTC+0",
  },
  {
    city: "New York",
    role: "Americas Hub",
    address: "1 World Trade Center, Floor 67",
    timezone: "UTC-5",
  },
]

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden py-24 sm:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0F] via-[#0A0A1A] to-[#0A0A0F]" />
      <div className="absolute inset-0 grid-bg opacity-30" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2 className="holo-text text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Get In Touch
          </h2>
          <p className="mt-4 text-base text-white/50 sm:text-lg">
            Ready to transform your nation&apos;s infrastructure? Let&apos;s
            start a conversation.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-12 lg:grid-cols-5">
          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass rounded-2xl p-6 sm:p-8 lg:col-span-3"
          >
            <h3 className="mb-6 text-lg font-semibold text-white/90">
              Send a Message
            </h3>
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-white/50">
                    Full Name
                  </label>
                  <Input
                    placeholder="Your name"
                    className="border-white/[0.06] bg-white/[0.03] text-white/90 placeholder:text-white/20 focus:border-[#00E5FF]/30 focus:ring-[#00E5FF]/20"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-white/50">
                    Organization
                  </label>
                  <Input
                    placeholder="Company or government agency"
                    className="border-white/[0.06] bg-white/[0.03] text-white/90 placeholder:text-white/20 focus:border-[#00E5FF]/30 focus:ring-[#00E5FF]/20"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-white/50">
                  Email
                </label>
                <Input
                  type="email"
                  placeholder="your@email.com"
                  className="border-white/[0.06] bg-white/[0.03] text-white/90 placeholder:text-white/20 focus:border-[#00E5FF]/30 focus:ring-[#00E5FF]/20"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-white/50">
                  Area of Interest
                </label>
                <Input
                  placeholder="e.g. Autonomous Transit, Solar Energy, Anti-Corruption"
                  className="border-white/[0.06] bg-white/[0.03] text-white/90 placeholder:text-white/20 focus:border-[#00E5FF]/30 focus:ring-[#00E5FF]/20"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-white/50">
                  Message
                </label>
                <Textarea
                  rows={4}
                  placeholder="Tell us about your project requirements..."
                  className="border-white/[0.06] bg-white/[0.03] text-white/90 placeholder:text-white/20 focus:border-[#00E5FF]/30 focus:ring-[#00E5FF]/20"
                />
              </div>
              <Button
                type="submit"
                className="w-full rounded-xl bg-[#00E5FF] py-5 font-semibold text-[#0A0A0F] shadow-[0_0_20px_rgba(0,229,255,0.2)] hover:bg-[#00E5FF]/90 hover:shadow-[0_0_40px_rgba(0,229,255,0.35)]"
              >
                <Send className="mr-2 size-4" />
                Send Message
              </Button>
            </form>
          </motion.div>

          {/* Office locations */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-4 lg:col-span-2"
          >
            <h3 className="mb-4 text-lg font-semibold text-white/90">
              Global Offices
            </h3>
            {offices.map((office, i) => (
              <motion.div
                key={office.city}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="glass rounded-xl p-5 transition-all hover:bg-white/[0.04]"
              >
                <div className="flex items-start gap-3">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#00E5FF]/10">
                    <MapPin className="size-4 text-[#00E5FF]" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-white/90">
                        {office.city}
                      </span>
                      <span className="rounded-full bg-[#00E5FF]/10 px-2 py-0.5 text-[10px] font-medium text-[#00E5FF]">
                        {office.role}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-white/40">{office.address}</p>
                    <p className="mt-0.5 text-[10px] text-white/25">
                      {office.timezone}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Quick contact */}
            <div className="mt-6 space-y-3">
              <a
                href="tel:+6561001234"
                className="flex items-center gap-3 rounded-xl glass p-4 text-sm text-white/60 transition-all hover:bg-white/[0.04] hover:text-[#00E5FF]"
              >
                <Phone className="size-4 text-[#00E5FF]/60" />
                +65 6100 ARTiS
              </a>
              <a
                href="mailto:info@artis.global"
                className="flex items-center gap-3 rounded-xl glass p-4 text-sm text-white/60 transition-all hover:bg-white/[0.04] hover:text-[#00E5FF]"
              >
                <Mail className="size-4 text-[#00E5FF]/60" />
                info@artis.global
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
