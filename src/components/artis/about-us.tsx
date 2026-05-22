'use client';

import { motion } from 'framer-motion';
import { Calendar, Globe, Users, Map, Quote, Heart, Shield, Lightbulb, Target, Rocket } from 'lucide-react';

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
            Ghana&apos;s Engine of Tomorrow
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
          ARTiS — Automated Rapid Transit Intelligent System — is a multi-sector
          infrastructure and technology conglomerate engineered to transform Ghana
          and the African continent. We do not merely build infrastructure. We build destiny.
        </motion.p>

        {/* ── Metric cards ── */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5 mb-16 md:mb-20"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
        >
          {METRICS.map((metric, i) => (
            <MetricCard key={metric.label} metric={metric} index={i} />
          ))}
        </motion.div>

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

        {/* ════════════════════════════════════════════════════════════════ */}
        {/*  OUR COMMITMENT                                                    */}
        {/* ════════════════════════════════════════════════════════════════ */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="mb-16 md:mb-20"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="flex items-center justify-center w-10 h-10 rounded-lg" style={{ backgroundColor: '#00E5FF15', border: '1px solid #00E5FF30' }}>
              <Heart className="w-5 h-5" style={{ color: '#00E5FF' }} />
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold holo-text">Our Commitment</h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Left: Two Million Reasons */}
            <div className="space-y-5">
              <h4 className="text-xl sm:text-2xl font-bold text-white/90">
                Two Million Reasons
              </h4>
              <p className="text-sm sm:text-base text-white/60 leading-relaxed">
                Every project ARTiS undertakes is designed with one overriding purpose beyond profit: the economic empowerment of Ghana&apos;s people. Across our eight divisions, we are committed to creating two million new jobs — skilled positions, technical roles, entrepreneurial opportunities — for Ghanaians at every level of education and experience.
              </p>
              <p className="text-sm sm:text-base text-white/60 leading-relaxed">
                This is not a corporate promise made to collect applause. It is an engineering objective based on how we plan, finance, and execute every single project. From the train technician to the solar plant operator, from the robotic farming supervisor to the waste management entrepreneur — we are building an economy, not just infrastructure.
              </p>
            </div>

            {/* Right: Quote */}
            <div className="flex items-center">
              <motion.blockquote
                className="relative glass glow-cyan rounded-lg p-6 md:p-8 border-l-2 border-artis-cyan/40 w-full"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <Quote className="w-6 h-6 text-artis-cyan/40 mb-3" />
                <p className="text-sm sm:text-base text-white/70 italic leading-relaxed">
                  &ldquo;Ghana has everything it needs to become a world-class nation. What it needs now is the system to unlock it. That is what ARTiS was built to provide.&rdquo;
                </p>
              </motion.blockquote>
            </div>
          </div>
        </motion.div>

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

        {/* ════════════════════════════════════════════════════════════════ */}
        {/*  OUR MISSION                                                       */}
        {/* ════════════════════════════════════════════════════════════════ */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="mb-16 md:mb-20"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="flex items-center justify-center w-10 h-10 rounded-lg" style={{ backgroundColor: '#00FFD115', border: '1px solid #00FFD130' }}>
              <Rocket className="w-5 h-5" style={{ color: '#00FFD1' }} />
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold holo-text">Our Mission</h3>
          </div>

          <div className="max-w-4xl space-y-5">
            <h4 className="text-xl sm:text-2xl font-bold text-white/90">
              Engineering a Nation&apos;s Transformation
            </h4>
            <p className="text-sm sm:text-base text-white/60 leading-relaxed">
              At ARTiS, we believe that true development is not a single act — it is a system. A system of clean energy, smart mobility, honest governance, sustainable agriculture, and dignified waste management working in concert.
            </p>
            <p className="text-sm sm:text-base text-white/60 leading-relaxed">
              We are Ghanaian-driven, globally informed, and relentlessly committed to delivering world-class solutions that uplift communities, create lasting employment, and forge a prosperous future for every citizen. Our work spans the urban and the rural, the industrial and the residential, the present and the next generation.
            </p>
          </div>
        </motion.div>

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

        {/* ════════════════════════════════════════════════════════════════ */}
        {/*  OUR VALUES                                                        */}
        {/* ════════════════════════════════════════════════════════════════ */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="mb-16 md:mb-20"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="flex items-center justify-center w-10 h-10 rounded-lg" style={{ backgroundColor: '#EF444415', border: '1px solid #EF444430' }}>
              <Shield className="w-5 h-5" style={{ color: '#EF4444' }} />
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold holo-text">Our Values</h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Left: Built on Integrity */}
            <div className="space-y-5">
              <h4 className="text-xl sm:text-2xl font-bold text-white/90">
                Built on Integrity
              </h4>
              <p className="text-sm sm:text-base text-white/60 leading-relaxed">
                At ARTiS, we do not see accountability as a constraint — we see it as a competitive advantage. We hold ourselves to the highest standards of transparency, ethics, and governance. We bring that same standard to the systems and institutions we serve.
              </p>
              <p className="text-sm sm:text-base text-white/60 leading-relaxed">
                Our anti-corruption systems are not a side project. They are a statement about the kind of Ghana we are working to build — one where public trust is earned, not assumed, and where every citizen can have confidence that systems work in their favour.
              </p>
            </div>

            {/* Right: Innovation. Accountability. Nation-Building. */}
            <div className="space-y-5">
              <h4 className="text-xl sm:text-2xl font-bold text-white/90">
                Innovation. Accountability. Nation-Building.
              </h4>
              <p className="text-sm sm:text-base text-white/60 leading-relaxed">
                ARTiS bring together the brightest engineering minds, bold investors, and passionate nation-builders under one unified mission: to make Ghana a model of African excellence — prosperous, sustainable, just, and unstoppable.
              </p>
              <p className="text-sm sm:text-base text-white/60 leading-relaxed">
                We are not waiting for the future to arrive. We are building one rail line, one solar plant, one clean street, one honest institution at a time.
              </p>
            </div>
          </div>
        </motion.div>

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

        {/* ════════════════════════════════════════════════════════════════ */}
        {/*  CLOSING TAGLINE                                                   */}
        {/* ════════════════════════════════════════════════════════════════ */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-1.5 h-1.5 rounded-full bg-artis-cyan animate-pulse" />
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-artis-cyan/80">
              Our Promise
            </span>
          </div>
          <p className="text-lg sm:text-xl md:text-2xl font-bold text-white/80 leading-relaxed max-w-3xl mx-auto">
            ARTiS. Automated. Rapid. Intelligent.
          </p>
          <p className="text-base sm:text-lg md:text-xl font-semibold holo-text mt-2">
            Ghana&apos;s Engine of Tomorrow.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
