'use client';

import { motion } from 'framer-motion';
import { Calendar, Globe, Users, Map, Quote } from 'lucide-react';

/* ------------------------------------------------------------------ */
/*  Animation variants                                                  */
/* ------------------------------------------------------------------ */
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.15 },
  },
};

/* ------------------------------------------------------------------ */
/*  Metric card data                                                    */
/* ------------------------------------------------------------------ */
interface MetricDef {
  label: string;
  value: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement> & { className?: string }>;
  accent: string;
}

const METRICS: MetricDef[] = [
  { label: 'Founded', value: '2018', icon: Calendar, accent: '#00E5FF' },
  { label: 'Global Offices', value: '12', icon: Globe, accent: '#0066FF' },
  { label: 'Employees', value: '3,500+', icon: Users, accent: '#00FFD1' },
  { label: 'Countries', value: '45+', icon: Map, accent: '#00E5FF' },
];

/* ------------------------------------------------------------------ */
/*  Metric card                                                         */
/* ------------------------------------------------------------------ */
function MetricCard({ metric, index }: { metric: MetricDef; index: number }) {
  const Icon = metric.icon;

  return (
    <motion.div
      className="glass glow-cyan rounded-xl p-5 md:p-6 relative overflow-hidden group"
      initial={{ opacity: 0, y: 20, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      {/* Top shimmer line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-artis-cyan/30 to-transparent" />

      {/* Icon with colored accent */}
      <div className="mb-3 flex items-center justify-center">
        <div
          className="flex items-center justify-center w-10 h-10 rounded-lg"
          style={{ backgroundColor: `${metric.accent}15` }}
        >
          <Icon className="w-5 h-5" style={{ color: metric.accent }} />
        </div>
      </div>

      {/* Big number */}
      <div className="text-3xl sm:text-4xl font-bold holo-text text-center mb-1">
        {metric.value}
      </div>

      {/* Label */}
      <div className="text-sm text-artis-silver/60 text-center">
        {metric.label}
      </div>

      {/* Hover glow overlay */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-xl"
        style={{
          background: `radial-gradient(circle at center, ${metric.accent}08 0%, transparent 70%)`,
        }}
      />
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  AboutUs section                                                     */
/* ------------------------------------------------------------------ */
export function AboutUs() {
  return (
    <section
      id="about-us"
      className="relative py-20 md:py-28 bg-[#0A0A0F] overflow-hidden"
    >
      {/* Grid background */}
      <div className="absolute inset-0 grid-bg animate-grid-flow pointer-events-none" />

      {/* Radial gradient overlays */}
      <div className="pointer-events-none absolute inset-0 z-[1]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(0,229,255,0.04)_0%,transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(0,102,255,0.03)_0%,transparent_50%)]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ── Section header ── */}
        <motion.div
          className="text-center mb-12 md:mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold holo-text mb-4">
            About ARTiS
          </h2>
          <p className="text-base sm:text-lg text-artis-silver/70 max-w-2xl mx-auto">
            Engineering Tomorrow&apos;s Intelligent Infrastructure
          </p>
        </motion.div>

        {/* ── Company brief ── */}
        <motion.p
          className="text-center text-sm sm:text-base text-white/50 max-w-3xl mx-auto mb-14 md:mb-20 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          ARTiS — Automated Rapid Transit Intelligent System — is a global deep-tech
          company pioneering the convergence of artificial intelligence, sustainable
          energy, and secure communications to build the infrastructure that nations
          need to thrive in the 21st century and beyond.
        </motion.p>

        {/* ── 2-column layout: story + metrics ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 lg:gap-16 mb-16 md:mb-20">
          {/* LEFT: Company story */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="space-y-5"
          >
            <p className="text-sm sm:text-base text-white/60 leading-relaxed">
              ARTiS was founded in 2018 with a singular conviction: the world&apos;s most
              critical infrastructure — transportation, energy, and communications —
              deserved to be intelligent, not just functional. From a small team of
              engineers and visionaries in Southeast Asia, we set out to prove that
              AI-driven systems could be transparent, secure, and deeply human-centric.
            </p>

            <p className="text-sm sm:text-base text-white/60 leading-relaxed">
              Our founding vision was rooted in a stark observation: billions of people
              rely on infrastructure that is aging, opaque, and vulnerable to corruption.
              We believed that technology — when designed with integrity — could rewrite
              that narrative. What began as an autonomous transit pilot in a single city
              has grown into a multi-domain platform trusted by governments across four
              continents.
            </p>

            <p className="text-sm sm:text-base text-white/60 leading-relaxed">
              Today, ARTiS operates at the intersection of AI-driven transportation,
              renewable energy generation, waste-to-energy conversion, 5G/6G and
              satellite communications, and anti-corruption intelligence. Our platforms
              don&apos;t just move people or power cities — they restore public trust in
              the systems that govern daily life.
            </p>

            {/* Accent quote block */}
            <motion.blockquote
              className="relative glass glow-cyan rounded-lg p-5 border-l-2 border-artis-cyan/40"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <Quote className="w-5 h-5 text-artis-cyan/40 mb-2" />
              <p className="text-sm sm:text-base text-white/70 italic leading-relaxed">
                &ldquo;We don&apos;t just build infrastructure — we build trust between
                governments and the people they serve. Technology without transparency
                is just another wall.&rdquo;
              </p>
              <footer className="mt-3 text-xs text-artis-cyan/60 font-medium tracking-wide uppercase">
                ARTiS Founding Manifesto, 2018
              </footer>
            </motion.blockquote>

            <p className="text-sm sm:text-base text-white/60 leading-relaxed">
              Our commitment to sustainability is non-negotiable. Every ARTiS project
              integrates renewable energy, circular economy principles, and carbon-negative
              operations. We believe the next generation of infrastructure must not only
              serve humanity — it must heal the planet.
            </p>
          </motion.div>

          {/* RIGHT: Metric cards 2x2 grid */}
          <motion.div
            className="grid grid-cols-2 gap-4 md:gap-5 content-start"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
          >
            {METRICS.map((metric, i) => (
              <MetricCard key={metric.label} metric={metric} index={i} />
            ))}
          </motion.div>
        </div>

        {/* ── Gradient divider ── */}
        <motion.div
          className="relative h-px mb-16 md:mb-20"
          initial={{ opacity: 0, scaleX: 0.5 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-artis-cyan/30 to-transparent" />
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-artis-cyan/50 shadow-[0_0_10px_rgba(0,229,255,0.4)]" />
        </motion.div>

        {/* ── Vision & Mission ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {/* Vision card */}
          <motion.div
            className="glass glow-cyan rounded-xl p-6 md:p-8 relative overflow-hidden group"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            {/* Top shimmer */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-artis-cyan/40 to-transparent" />

            {/* Corner glow */}
            <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-artis-cyan/5 blur-3xl pointer-events-none group-hover:bg-artis-cyan/10 transition-colors duration-700" />

            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 mb-4">
                <div className="w-1.5 h-1.5 rounded-full bg-artis-cyan animate-pulse" />
                <span className="text-xs font-semibold tracking-[0.2em] uppercase text-artis-cyan/80">
                  Vision
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white/90 mb-3">
                Our Vision
              </h3>
              <p className="text-sm sm:text-base text-white/60 leading-relaxed">
                To be the world&apos;s most trusted intelligent infrastructure company,
                connecting nations through technology that is transparent, sustainable,
                and transformative.
              </p>
            </div>
          </motion.div>

          {/* Mission card */}
          <motion.div
            className="glass glow-cyan rounded-xl p-6 md:p-8 relative overflow-hidden group"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
          >
            {/* Top shimmer */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-artis-neon/40 to-transparent" />

            {/* Corner glow */}
            <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-artis-neon/5 blur-3xl pointer-events-none group-hover:bg-artis-neon/10 transition-colors duration-700" />

            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 mb-4">
                <div className="w-1.5 h-1.5 rounded-full bg-artis-neon animate-pulse" />
                <span className="text-xs font-semibold tracking-[0.2em] uppercase text-artis-neon/80">
                  Mission
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white/90 mb-3">
                Our Mission
              </h3>
              <p className="text-sm sm:text-base text-white/60 leading-relaxed">
                We engineer AI-driven transportation, renewable energy, secure
                communications, and anti-corruption platforms that empower governments
                and citizens alike — building smart nations from the ground up.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
