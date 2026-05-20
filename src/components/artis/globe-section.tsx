'use client';

import { motion } from 'framer-motion';
import { Globe, MapPin } from 'lucide-react';
import { useEffect, useRef } from 'react';

/* ------------------------------------------------------------------ */
/*  Deployment cities with approximate lat/lng positions               */
/*  mapped onto the 2D projection of the globe                         */
/* ------------------------------------------------------------------ */
const DEPLOYMENTS = [
  { name: 'Singapore (HQ)', lat: 1.35, lng: 103.82, hq: true },
  { name: 'Dubai',          lat: 25.2, lng: 55.27,  hq: false },
  { name: 'London',         lat: 51.51, lng: -0.13,  hq: false },
  { name: 'New York',       lat: 40.71, lng: -74.01, hq: false },
  { name: 'São Paulo',      lat: -23.55, lng: -46.63, hq: false },
  { name: 'Nairobi',        lat: -1.29, lng: 36.82,  hq: false },
  { name: 'Tokyo',          lat: 35.68, lng: 139.69, hq: false },
  { name: 'Sydney',         lat: -33.87, lng: 151.21, hq: false },
];

/* Connection pairs (indices) */
const CONNECTIONS = [
  [0, 1], // Singapore → Dubai
  [1, 2], // Dubai → London
  [2, 3], // London → New York
  [3, 4], // New York → São Paulo
  [0, 6], // Singapore → Tokyo
  [6, 7], // Tokyo → Sydney
  [1, 5], // Dubai → Nairobi
];

/* ---------- deployment stat cards ---------- */
const STATS = [
  { label: 'Countries', value: '47', icon: Globe },
  { label: 'Cities', value: '120+', icon: MapPin },
  { label: 'Infrastructure Investment', value: '$12B+', icon: Globe },
  { label: 'Daily Users', value: '2M+', icon: MapPin },
];

/* ------------------------------------------------------------------ */
/*  Canvas Globe – draws rotating lat/lng grid + dots + arcs           */
/* ------------------------------------------------------------------ */
function GlobeCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rotationRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1;
    let animId: number;

    const size = canvas.clientWidth;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    const cx = size / 2;
    const cy = size / 2;
    const R = size / 2 - 20;

    /* Convert lat/lng to 2D globe point with rotation */
    function project(lat: number, lng: number, rot: number) {
      const phi = (90 - lat) * (Math.PI / 180);
      const theta = (lng + rot) * (Math.PI / 180);
      const x = R * Math.sin(phi) * Math.cos(theta);
      const y = R * Math.cos(phi);
      const z = R * Math.sin(phi) * Math.sin(theta);
      // Only show if facing us (z > 0 means behind, but for a wireframe we show both with alpha)
      const alpha = z > 0 ? 0.08 : 0.25;
      return { x: cx + x, y: cy - y, z, alpha };
    }

    function draw() {
      ctx.clearRect(0, 0, size, size);
      const rot = rotationRef.current;

      /* --- Outer glow --- */
      const glowGrad = ctx.createRadialGradient(cx, cy, R * 0.6, cx, cy, R * 1.15);
      glowGrad.addColorStop(0, 'rgba(0,229,255,0)');
      glowGrad.addColorStop(0.85, 'rgba(0,229,255,0.04)');
      glowGrad.addColorStop(1, 'rgba(0,229,255,0.12)');
      ctx.fillStyle = glowGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.15, 0, Math.PI * 2);
      ctx.fill();

      /* --- Globe circle outline --- */
      ctx.strokeStyle = 'rgba(0,229,255,0.3)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.stroke();

      /* --- Latitude lines --- */
      for (let lat = -60; lat <= 60; lat += 30) {
        ctx.beginPath();
        let first = true;
        for (let lng = -180; lng <= 180; lng += 3) {
          const p = project(lat, lng, rot);
          // clip to circle
          const dx = p.x - cx;
          const dy = p.y - cy;
          if (dx * dx + dy * dy > R * R) { first = true; continue; }
          if (first) { ctx.moveTo(p.x, p.y); first = false; }
          else ctx.lineTo(p.x, p.y);
        }
        ctx.strokeStyle = `rgba(0,229,255,0.12)`;
        ctx.lineWidth = 0.6;
        ctx.stroke();
      }

      /* --- Longitude lines --- */
      for (let lng = -180; lng < 180; lng += 30) {
        ctx.beginPath();
        let first = true;
        for (let lat = -90; lat <= 90; lat += 3) {
          const p = project(lat, lng, rot);
          const dx = p.x - cx;
          const dy = p.y - cy;
          if (dx * dx + dy * dy > R * R) { first = true; continue; }
          if (first) { ctx.moveTo(p.x, p.y); first = false; }
          else ctx.lineTo(p.x, p.y);
        }
        ctx.strokeStyle = `rgba(0,229,255,0.10)`;
        ctx.lineWidth = 0.6;
        ctx.stroke();
      }

      /* --- Connection arcs --- */
      CONNECTIONS.forEach(([a, b]) => {
        const pA = project(DEPLOYMENTS[a].lat, DEPLOYMENTS[a].lng, rot);
        const pB = project(DEPLOYMENTS[b].lat, DEPLOYMENTS[b].lng, rot);
        const dxA = pA.x - cx;
        const dyA = pA.y - cy;
        const dxB = pB.x - cx;
        const dyB = pB.y - cy;
        // skip if either off the visible side
        if (dxA * dxA + dyA * dyA > R * R) return;
        if (dxB * dxB + dyB * dyB > R * R) return;

        const midX = (pA.x + pB.x) / 2;
        const midY = (pA.y + pB.y) / 2;
        // lift the arc slightly
        const dist = Math.hypot(pA.x - pB.x, pA.y - pB.y);
        const lift = dist * 0.25;
        const ctrlX = midX;
        const ctrlY = midY - lift;

        ctx.beginPath();
        ctx.moveTo(pA.x, pA.y);
        ctx.quadraticCurveTo(ctrlX, ctrlY, pB.x, pB.y);
        ctx.strokeStyle = 'rgba(0,229,255,0.2)';
        ctx.lineWidth = 0.8;
        ctx.stroke();

        // animated dot along the arc
        const t = ((Date.now() % 3000) / 3000);
        const tt = t;
        const dotX = (1 - tt) * (1 - tt) * pA.x + 2 * (1 - tt) * tt * ctrlX + tt * tt * pB.x;
        const dotY = (1 - tt) * (1 - tt) * pA.y + 2 * (1 - tt) * tt * ctrlY + tt * tt * pB.y;
        ctx.fillStyle = 'rgba(0,229,255,0.7)';
        ctx.beginPath();
        ctx.arc(dotX, dotY, 1.5, 0, Math.PI * 2);
        ctx.fill();
      });

      /* --- Deployment dots --- */
      DEPLOYMENTS.forEach((dep) => {
        const p = project(dep.lat, dep.lng, rot);
        const dx = p.x - cx;
        const dy = p.y - cy;
        if (dx * dx + dy * dy > R * R) return;

        // Outer pulse ring
        const pulseScale = 1 + 0.4 * Math.sin(Date.now() / 800 + dep.lat);
        ctx.beginPath();
        ctx.arc(p.x, p.y, (dep.hq ? 8 : 5) * pulseScale, 0, Math.PI * 2);
        ctx.fillStyle = dep.hq ? 'rgba(0,229,255,0.12)' : 'rgba(0,229,255,0.08)';
        ctx.fill();

        // Core dot
        ctx.beginPath();
        ctx.arc(p.x, p.y, dep.hq ? 4 : 2.5, 0, Math.PI * 2);
        const dotGrad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, dep.hq ? 4 : 2.5);
        dotGrad.addColorStop(0, dep.hq ? 'rgba(0,255,209,1)' : 'rgba(0,229,255,0.9)');
        dotGrad.addColorStop(1, dep.hq ? 'rgba(0,229,255,0.5)' : 'rgba(0,229,255,0.3)');
        ctx.fillStyle = dotGrad;
        ctx.fill();

        // Label for HQ
        if (dep.hq) {
          ctx.font = '10px ui-monospace, monospace';
          ctx.fillStyle = 'rgba(0,229,255,0.8)';
          ctx.fillText('HQ', p.x + 7, p.y + 3);
        }
      });

      rotationRef.current += 0.15;
      animId = requestAnimationFrame(draw);
    }

    animId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="w-full aspect-square max-w-[480px] sm:max-w-[560px] md:max-w-[600px] lg:max-w-[640px]"
      style={{ imageRendering: 'auto' }}
    />
  );
}

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */
export default function GlobeSection() {
  return (
    <section id="globe" className="relative py-20 md:py-28 overflow-hidden">
      {/* Subtle grid bg */}
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-12 md:mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold holo-text mb-4">
            Global Presence
          </h2>
          <p className="text-base sm:text-lg text-artis-silver/70 max-w-xl mx-auto">
            Deploying Intelligent Infrastructure Across 6 Continents
          </p>
        </motion.div>

        {/* Globe */}
        <motion.div
          className="flex justify-center mb-16 md:mb-20"
          initial={{ opacity: 0, scale: 0.85 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
        >
          <div className="glow-cyan rounded-full p-2">
            <GlobeCanvas />
          </div>
        </motion.div>

        {/* Deployment stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {STATS.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                className="glass rounded-xl p-4 md:p-6 text-center glow-cyan"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <Icon className="w-5 h-5 mx-auto mb-2 text-artis-cyan/70" />
                <div className="text-2xl md:text-3xl font-bold holo-text mb-1">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-artis-silver/60">
                  {stat.label}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
