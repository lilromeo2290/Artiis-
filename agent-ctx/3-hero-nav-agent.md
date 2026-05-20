# Task 3 — Hero Section & Navigation

## Agent: hero-nav-agent
## Status: ✅ Completed

### Files Created / Modified

| File | Action |
|------|--------|
| `src/components/artis/navigation.tsx` | Created |
| `src/components/artis/hero.tsx` | Created |
| `src/app/page.tsx` | Updated to compose Navigation + Hero |

### Navigation (`navigation.tsx`) — Feature Summary

- **Glassmorphism sticky header**: `fixed top-0`, transitions from transparent to `bg-[#0A0A0F]/90 backdrop-blur-xl` on scroll (via `scrollY > 20` check)
- **ARTiS logo**: `holo-text` class with framer-motion `textShadow` glow animation that pulses cyan
- **7 desktop nav links**: Technologies, Products, Solutions, Sustainability, Investors, Careers, Contact — white/70 → cyan on hover
- **"Partner With ARTiS" CTA**: Rounded pill, cyan border/glow, hidden on small screens
- **Mobile hamburger**: `Menu` icon from lucide-react, opens a `Sheet` (right-side slide-out) with all links and the CTA button
- **Mount animation**: `motion.header` fades in from top (`y: -80 → 0`, `opacity: 0 → 1`) with cubic-bezier easing

### Hero (`hero.tsx`) — Feature Summary

- **Full viewport height** section with `min-h-screen`, dark background `#0A0A0F`
- **Canvas animated grid**: Custom `<GridCanvas>` draws 60px grid lines with sinusoidal opacity waves and pulsing intersection nodes at ~60fps
- **Radial gradient overlays**: Three layered radial gradients (cyan center, blue top-right, neon bottom-left) for depth
- **3 cycling headlines** via `AnimatePresence`:
  1. "Building the Intelligent Infrastructure of the Future"
  2. "Autonomous Transit · Renewable Energy · AI Networks"
  3. "Anti-Corruption Technologies for Smart Nations"
  - Auto-cycles every 4.5s, fade+slide up transition
- **Tagline badge**: "Intelligent Infrastructure Pioneer" with pulsing dot
- **Subtitle paragraph**: Full description text
- **3 CTA buttons**:
  1. "Explore Technologies" — solid cyan, glow shadow, ArrowRight icon
  2. "Partner With ARTiS" — outline/ghost style
  3. "Watch Vision Film" — ghost with Play icon
- **3 floating holographic panels** (xl+ breakpoint only):
  - Top-right: Network Status (uptime bar, 5G/6G indicators)
  - Bottom-left: Energy Output (animated bar chart)
  - Bottom-right: Anti-Corruption AI (anomaly count, live monitoring)
- **Staggered mount animations**: `containerVariants` + `fadeUp` variants with 0.15s stagger
- **Scroll indicator**: ChevronDown bouncing, "SCROLL" label, clickable to smooth-scroll down
- **SSR-safe mounted detection**: Uses `useSyncExternalStore` to avoid setState-in-effect lint error

### CSS Classes Used (from `globals.css`)

- `holo-text` — gradient text on logo
- `glass` — glassmorphism on floating panels
- `holo-gradient` — holographic border on floating panels
- `glow-cyan` — on logo hover area

### Lint & Build

- `bun run lint` — ✅ No errors
- Dev server compiles cleanly — ✅ GET / 200 confirmed
