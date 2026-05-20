'use client'

import { motion } from 'framer-motion'
import {
  TrendingUp,
  BarChart3,
  DollarSign,
  Briefcase,
  FileCheck,
  FlaskConical,
  ArrowRight,
  Download,
} from 'lucide-react'

const metrics = [
  {
    icon: DollarSign,
    label: 'Revenue',
    value: '$3.2B',
    detail: 'FY2024',
    color: '#00E5FF',
  },
  {
    icon: TrendingUp,
    label: 'Growth',
    value: '34%',
    detail: 'YoY',
    color: '#00FFD1',
  },
  {
    icon: BarChart3,
    label: 'EBITDA',
    value: '$890M',
    detail: '',
    color: '#0066FF',
  },
  {
    icon: Briefcase,
    label: 'Backlog',
    value: '$18.7B',
    detail: '',
    color: '#FFB800',
  },
  {
    icon: FileCheck,
    label: 'Patents',
    value: '2,400+',
    detail: '',
    color: '#00FF88',
  },
  {
    icon: FlaskConical,
    label: 'R&D Spend',
    value: '$420M',
    detail: '',
    color: '#22C55E',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
}

export default function Investors() {
  return (
    <section id="investors" className="relative py-20 md:py-28 overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0066FF05] to-transparent pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold holo-text mb-4">
            Investor Relations
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Building Long-Term Value Through Infrastructure Innovation
          </p>
        </motion.div>

        {/* Financial Metrics Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6 mb-16"
        >
          {metrics.map((metric) => {
            const Icon = metric.icon
            return (
              <motion.div
                key={metric.label}
                variants={itemVariants}
                className="glass rounded-2xl p-5 md:p-6 group hover:glow-cyan transition-all duration-500 cursor-default text-center"
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center mx-auto mb-4 transition-transform duration-300 group-hover:scale-110"
                  style={{
                    background: `${metric.color}15`,
                    border: `1px solid ${metric.color}25`,
                  }}
                >
                  <Icon
                    size={20}
                    style={{ color: metric.color }}
                    strokeWidth={1.5}
                  />
                </div>
                <p className="text-xs text-muted-foreground mb-1 uppercase tracking-wider">
                  {metric.label}
                </p>
                <p
                  className="text-2xl md:text-3xl font-bold"
                  style={{ color: metric.color }}
                >
                  {metric.value}
                </p>
                {metric.detail && (
                  <p className="text-xs text-muted-foreground mt-1 font-mono">
                    {metric.detail}
                  </p>
                )}
              </motion.div>
            )
          })}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="glass rounded-2xl p-6 md:p-10 glow-cyan"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8">
            <div className="text-center md:text-left">
              <h3 className="text-xl md:text-2xl font-bold holo-text mb-2">
                Access Our Full Investment Portfolio
              </h3>
              <p className="text-sm md:text-base text-muted-foreground max-w-lg">
                Get comprehensive financial data, project pipelines, and strategic
                insights from our investor relations team.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
              <button className="group inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-300 bg-gradient-to-r from-[#00E5FF] to-[#0066FF] text-artis-dark hover:shadow-[0_0_30px_rgba(0,229,255,0.3)] active:scale-[0.98]">
                Request Investor Kit
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </button>
              <button className="group inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-300 glass hover:bg-white/10 text-foreground active:scale-[0.98]">
                <Download size={16} />
                Download Annual Report
              </button>
            </div>
          </div>
        </motion.div>

        {/* Disclaimer */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="text-xs text-muted-foreground/50 text-center mt-8 max-w-2xl mx-auto leading-relaxed"
        >
          Financial data presented is for informational purposes only and does not
          constitute investment advice. All figures are based on FY2024 audited
          results. Past performance does not guarantee future results.
        </motion.p>
      </div>
    </section>
  )
}
