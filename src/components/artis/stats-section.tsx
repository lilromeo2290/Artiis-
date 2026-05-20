'use client';

import { motion } from 'framer-motion';
import { Globe, DollarSign, Users, Zap, ShieldCheck, Search } from 'lucide-react';
import { useEffect, useRef, useState, useCallback } from 'react';

/* ------------------------------------------------------------------ */
/*  Stat definitions                                                    */
/* ------------------------------------------------------------------ */
interface StatDef {
  label: string;
  target: number;
  prefix: string;
  suffix: string;
  decimals: number;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement> & { className?: string }>;
}

const STATS: StatDef[] = [
  { label: 'Countries Deployed',       target: 47,      prefix: '',  suffix: '',       decimals: 0, icon: Globe },
  { label: 'Infrastructure Investment', target: 12.4,    prefix: '$', suffix: 'B',      decimals: 1, icon: DollarSign },
  { label: 'Daily Transit Passengers',  target: 2.3,    prefix: '',  suffix: 'M',      decimals: 1, icon: Users },
  { label: 'Solar Energy Capacity',     target: 500,    prefix: '',  suffix: 'MW',     decimals: 0, icon: Zap },
  { label: 'System Uptime',             target: 99.97,  prefix: '',  suffix: '%',      decimals: 2, icon: ShieldCheck },
  { label: 'Fraud Cases Detected',      target: 180,    prefix: '',  suffix: 'K+',     decimals: 0, icon: Search },
];

/* ------------------------------------------------------------------ */
/*  Animated counter hook                                               */
/* ------------------------------------------------------------------ */
function useAnimatedCounter(target: number, duration = 2000) {
  const [value, setValue] = useState(0);
  const [counting, setCounting] = useState(false);
  const startedRef = useRef(false);
  const rafRef = useRef<number>(0);

  const start = useCallback(() => {
    if (startedRef.current) return;
    startedRef.current = true;
    setCounting(true);

    const startTime = performance.now();
    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(eased * target);
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setValue(target);
        setCounting(false);
      }
    };
    rafRef.current = requestAnimationFrame(tick);
  }, [target, duration]);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return { value, counting, start };
}

/* ------------------------------------------------------------------ */
/*  Single stat card                                                    */
/* ------------------------------------------------------------------ */
function StatCard({ stat, index }: { stat: StatDef; index: number }) {
  const { value, counting, start } = useAnimatedCounter(stat.target, 2200);
  const ref = useRef<HTMLDivElement>(null);

  // Intersection observer to trigger counting
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          start();
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [start]);

  const formatted =
    stat.decimals > 0 ? value.toFixed(stat.decimals) : Math.round(value).toString();

  const Icon = stat.icon;

  return (
    <motion.div
      ref={ref}
      className={`glass rounded-xl p-4 md:p-5 lg:p-6 text-center relative overflow-hidden transition-shadow duration-500 ${
        counting ? 'glow-cyan-strong' : 'glow-cyan'
      }`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
    >
      {/* Top shimmer line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-artis-cyan/40 to-transparent" />

      <Icon className="w-5 h-5 mx-auto mb-3 text-artis-cyan/60" />

      <div
        className={`text-2xl sm:text-3xl lg:text-4xl font-bold mb-1 transition-all duration-300 ${
          counting ? 'holo-text' : 'holo-text'
        }`}
        style={
          counting
            ? { textShadow: '0 0 18px rgba(0,229,255,0.5), 0 0 40px rgba(0,229,255,0.2)' }
            : {}
        }
      >
        {stat.prefix}
        {formatted}
        {stat.suffix}
      </div>

      <div className="text-xs sm:text-sm text-artis-silver/60">{stat.label}</div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Section                                                             */
/* ------------------------------------------------------------------ */
export default function StatsSection() {
  return (
    <section id="stats" className="relative py-20 md:py-28 overflow-hidden">
      {/* Grid background */}
      <div className="absolute inset-0 grid-bg animate-grid-flow pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-12 md:mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold holo-text mb-4">
            Impact at Scale
          </h2>
          <p className="text-base sm:text-lg text-artis-silver/70 max-w-xl mx-auto">
            Real-time metrics from our global infrastructure network
          </p>
        </motion.div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
          {STATS.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
