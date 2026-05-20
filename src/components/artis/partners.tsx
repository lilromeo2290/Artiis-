'use client'

import { motion } from 'framer-motion'

const partnersRow1 = [
  'GovTech Singapore',
  'Dubai Municipality',
  'Transport for London',
  'NYC Transit',
  'Tokyo Metro',
  'Siemens',
  'Huawei',
  'Ericsson',
]

const partnersRow2 = [
  'Oracle',
  'Microsoft',
  'AWS',
  'SAP',
  'GovTech Singapore',
  'Dubai Municipality',
  'Transport for London',
  'NYC Transit',
]

export default function Partners() {
  return (
    <section id="partners" className="relative py-20 md:py-28 overflow-hidden">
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
            Global Partnerships
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Trusted by Governments and Enterprises Worldwide
          </p>
        </motion.div>

        {/* Marquee Container */}
        <div className="relative">
          {/* Fade edges */}
          <div className="absolute left-0 top-0 bottom-0 w-24 md:w-40 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-24 md:w-40 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

          {/* Row 1 - scrolls left */}
          <div className="mb-4 overflow-hidden">
            <div className="flex animate-marquee-left">
              {[...partnersRow1, ...partnersRow1, ...partnersRow1, ...partnersRow1].map(
                (partner, index) => (
                  <div
                    key={`r1-${index}`}
                    className="flex-shrink-0 mx-2 md:mx-3"
                  >
                    <div className="glass rounded-xl px-5 md:px-7 py-3 md:py-4 text-sm md:text-base font-medium text-foreground/80 whitespace-nowrap hover:text-artis-cyan hover:border-artis-cyan/20 transition-all duration-300 cursor-default">
                      {partner}
                    </div>
                  </div>
                )
              )}
            </div>
          </div>

          {/* Row 2 - scrolls right */}
          <div className="overflow-hidden">
            <div className="flex animate-marquee-right">
              {[...partnersRow2, ...partnersRow2, ...partnersRow2, ...partnersRow2].map(
                (partner, index) => (
                  <div
                    key={`r2-${index}`}
                    className="flex-shrink-0 mx-2 md:mx-3"
                  >
                    <div className="glass rounded-xl px-5 md:px-7 py-3 md:py-4 text-sm md:text-base font-medium text-foreground/80 whitespace-nowrap hover:text-artis-cyan hover:border-artis-cyan/20 transition-all duration-300 cursor-default">
                      {partner}
                    </div>
                  </div>
                )
              )}
            </div>
          </div>
        </div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { value: '40+', label: 'Countries' },
            { value: '120+', label: 'Partners' },
            { value: '$18.7B', label: 'Joint Projects' },
            { value: '15', label: 'Governments' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="glass rounded-xl p-4 md:p-5 text-center"
            >
              <p className="text-2xl md:text-3xl font-bold holo-text">
                {stat.value}
              </p>
              <p className="text-xs md:text-sm text-muted-foreground mt-1">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
