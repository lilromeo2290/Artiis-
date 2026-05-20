#!/usr/bin/env python3
"""ARTiS Corporate Website - Project Report (Body PDF)"""

import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', 'skills', 'pdf', 'scripts'))

from reportlab.lib.pagesizes import A4
from reportlab.lib.units import inch, cm
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.enums import TA_LEFT, TA_CENTER, TA_JUSTIFY
from reportlab.lib import colors
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle,
    PageBreak, KeepTogether, HRFlowable
)
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfbase.pdfmetrics import registerFontFamily
from reportlab.platypus.tableofcontents import TableOfContents
import hashlib

# ── Fonts ──
pdfmetrics.registerFont(TTFont('Liberation', '/usr/share/fonts/truetype/liberation/LiberationSerif-Regular.ttf'))
pdfmetrics.registerFont(TTFont('LiberationBold', '/usr/share/fonts/truetype/liberation/LiberationSerif-Bold.ttf'))
pdfmetrics.registerFont(TTFont('DejaVuSans', '/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf'))
registerFontFamily('Liberation', normal='Liberation', bold='LiberationBold')

# ── Palette ──
ACCENT       = colors.HexColor('#1e7693')
TEXT_PRIMARY  = colors.HexColor('#1e1d1b')
TEXT_MUTED    = colors.HexColor('#837e76')
BG_SURFACE   = colors.HexColor('#e3dfd7')
BG_PAGE      = colors.HexColor('#f3f1ef')
TABLE_HEADER_COLOR = ACCENT
TABLE_HEADER_TEXT  = colors.white
TABLE_ROW_EVEN     = colors.white
TABLE_ROW_ODD      = BG_SURFACE

# ── Page setup ──
PAGE_W, PAGE_H = A4
LEFT_M = 1.0 * inch
RIGHT_M = 1.0 * inch
TOP_M = 0.8 * inch
BOT_M = 0.8 * inch
AVAIL_W = PAGE_W - LEFT_M - RIGHT_M

# ── Styles ──
styles = getSampleStyleSheet()

sH1 = ParagraphStyle('H1', fontName='Liberation', fontSize=20, leading=28,
    textColor=ACCENT, spaceBefore=18, spaceAfter=10)
sH2 = ParagraphStyle('H2', fontName='Liberation', fontSize=15, leading=22,
    textColor=TEXT_PRIMARY, spaceBefore=14, spaceAfter=8)
sH3 = ParagraphStyle('H3', fontName='Liberation', fontSize=12, leading=18,
    textColor=ACCENT, spaceBefore=10, spaceAfter=6)
sBody = ParagraphStyle('Body', fontName='Liberation', fontSize=10.5, leading=17,
    textColor=TEXT_PRIMARY, alignment=TA_JUSTIFY, spaceAfter=8)
sBodyMuted = ParagraphStyle('BodyMuted', fontName='Liberation', fontSize=10, leading=16,
    textColor=TEXT_MUTED, spaceAfter=6)
sCaption = ParagraphStyle('Caption', fontName='Liberation', fontSize=9, leading=14,
    textColor=TEXT_MUTED, alignment=TA_CENTER, spaceBefore=4, spaceAfter=12)
sTOCH1 = ParagraphStyle('TOCH1', fontName='Liberation', fontSize=13, leading=22, leftIndent=20)
sTOCH2 = ParagraphStyle('TOCH2', fontName='Liberation', fontSize=11, leading=18, leftIndent=40)

# Table styles
sTH = ParagraphStyle('TH', fontName='Liberation', fontSize=10, leading=14,
    textColor=TABLE_HEADER_TEXT, alignment=TA_CENTER)
sTC = ParagraphStyle('TC', fontName='Liberation', fontSize=10, leading=14,
    textColor=TEXT_PRIMARY, alignment=TA_CENTER)
sTCL = ParagraphStyle('TCL', fontName='Liberation', fontSize=10, leading=14,
    textColor=TEXT_PRIMARY, alignment=TA_LEFT)

# ── TOC DocTemplate ──
class TocDocTemplate(SimpleDocTemplate):
    def afterFlowable(self, flowable):
        if hasattr(flowable, 'bookmark_name'):
            level = getattr(flowable, 'bookmark_level', 0)
            text = getattr(flowable, 'bookmark_text', '')
            key = getattr(flowable, 'bookmark_key', '')
            self.notify('TOCEntry', (level, text, self.page, key))

def add_heading(text, style, level=0):
    key = 'h_%s' % hashlib.md5(text.encode()).hexdigest()[:8]
    p = Paragraph('<a name="%s"/>%s' % (key, text), style)
    p.bookmark_name = text
    p.bookmark_level = level
    p.bookmark_text = text
    p.bookmark_key = key
    return p

def make_table(data, col_widths, caption_text=None):
    """Create a styled table with optional caption."""
    t = Table(data, colWidths=col_widths, hAlign='CENTER')
    t.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), TABLE_HEADER_COLOR),
        ('TEXTCOLOR', (0, 0), (-1, 0), TABLE_HEADER_TEXT),
        ('ROWBACKGROUNDS', (0, 1), (-1, -1), [TABLE_ROW_EVEN, TABLE_ROW_ODD]),
        ('GRID', (0, 0), (-1, -1), 0.5, TEXT_MUTED),
        ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
        ('LEFTPADDING', (0, 0), (-1, -1), 8),
        ('RIGHTPADDING', (0, 0), (-1, -1), 8),
        ('TOPPADDING', (0, 0), (-1, -1), 6),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 6),
    ]))
    elements = [Spacer(1, 18), t]
    if caption_text:
        elements.append(Paragraph(caption_text, sCaption))
    elements.append(Spacer(1, 12))
    return elements

# ── Build Document ──
output_path = '/home/z/my-project/download/body.pdf'
doc = TocDocTemplate(output_path, pagesize=A4,
    leftMargin=LEFT_M, rightMargin=RIGHT_M,
    topMargin=TOP_M, bottomMargin=BOT_M)

story = []

# ── Table of Contents ──
story.append(Paragraph('<b>Table of Contents</b>', ParagraphStyle('TOCTitle',
    fontName='Liberation', fontSize=22, leading=30,
    textColor=ACCENT, spaceAfter=20)))
toc = TableOfContents()
toc.levelStyles = [sTOCH1, sTOCH2]
story.append(toc)
story.append(PageBreak())

# ════════════════════════════════════════════════
# 1. EXECUTIVE SUMMARY
# ════════════════════════════════════════════════
story.append(add_heading('<b>1. Executive Summary</b>', sH1, level=0))
story.append(Paragraph(
    'The ARTiS (Automated Rapid Transit Intelligent System) corporate website is a production-grade, '
    'enterprise-level web platform designed to represent a global technology and infrastructure company. '
    'The website communicates ARTiS capabilities across intelligent transportation, renewable energy, '
    'AI communications, smart cities, and anti-corruption technologies.', sBody))
story.append(Paragraph(
    'Built with Next.js 16, React 19, TypeScript, Tailwind CSS 4, and Framer Motion, the platform '
    'delivers a cinematic, futuristic user experience inspired by companies such as Tesla, SpaceX, NVIDIA, '
    'and Palantir. The dark-mode-first design system features holographic gradients, glassmorphism panels, '
    'animated statistics, an interactive globe visualization, and an AI-powered chatbot assistant.', sBody))
story.append(Paragraph(
    'The project encompasses 15+ section components, a comprehensive Prisma database schema with 11 models, '
    '4 RESTful API endpoints, and a seeded SQLite database. The platform achieves zero lint errors, full '
    'mobile responsiveness, and production-ready deployment configuration.', sBody))

# Key metrics callout
key_data = [
    [Paragraph('<b>Metric</b>', sTH), Paragraph('<b>Value</b>', sTH)],
    [Paragraph('Section Components', sTCL), Paragraph('15+', sTC)],
    [Paragraph('Product Showcases', sTCL), Paragraph('7', sTC)],
    [Paragraph('API Endpoints', sTCL), Paragraph('4', sTC)],
    [Paragraph('Database Models', sTCL), Paragraph('11', sTC)],
    [Paragraph('Design System Utilities', sTCL), Paragraph('10+', sTC)],
    [Paragraph('Lint Errors', sTCL), Paragraph('0', sTC)],
    [Paragraph('Animation Types', sTCL), Paragraph('8+', sTC)],
]
story.extend(make_table(key_data, [AVAIL_W * 0.55, AVAIL_W * 0.35], 'Table 1: Project Key Metrics'))

# ════════════════════════════════════════════════
# 2. TECHNOLOGY STACK
# ════════════════════════════════════════════════
story.append(add_heading('<b>2. Technology Stack</b>', sH1, level=0))
story.append(Paragraph(
    'The ARTiS website leverages a modern, production-ready technology stack optimized for performance, '
    'developer experience, and scalability. Every technology choice aligns with enterprise-grade requirements '
    'for reliability and maintainability.', sBody))

story.append(add_heading('<b>2.1 Core Framework</b>', sH2, level=1))
stack_data = [
    [Paragraph('<b>Layer</b>', sTH), Paragraph('<b>Technology</b>', sTH), Paragraph('<b>Version</b>', sTH), Paragraph('<b>Purpose</b>', sTH)],
    [Paragraph('Framework', sTCL), Paragraph('Next.js', sTCL), Paragraph('16', sTC), Paragraph('App Router, SSR, API Routes', sTCL)],
    [Paragraph('Language', sTCL), Paragraph('TypeScript', sTCL), Paragraph('5.x', sTC), Paragraph('Type safety, DX', sTCL)],
    [Paragraph('UI Library', sTCL), Paragraph('React', sTCL), Paragraph('19', sTC), Paragraph('Component architecture', sTCL)],
    [Paragraph('Styling', sTCL), Paragraph('Tailwind CSS', sTCL), Paragraph('4', sTC), Paragraph('Utility-first CSS', sTCL)],
    [Paragraph('Components', sTCL), Paragraph('shadcn/ui', sTCL), Paragraph('Latest', sTC), Paragraph('50+ accessible components', sTCL)],
    [Paragraph('Animation', sTCL), Paragraph('Framer Motion', sTCL), Paragraph('12.x', sTC), Paragraph('Scroll-triggered animations', sTCL)],
    [Paragraph('Database', sTCL), Paragraph('Prisma ORM', sTCL), Paragraph('6.x', sTC), Paragraph('Type-safe data access', sTCL)],
    [Paragraph('Charts', sTCL), Paragraph('Recharts', sTCL), Paragraph('2.x', sTC), Paragraph('Data visualization', sTCL)],
    [Paragraph('State', sTCL), Paragraph('Zustand', sTCL), Paragraph('5.x', sTC), Paragraph('Client state management', sTCL)],
    [Paragraph('Server State', sTCL), Paragraph('TanStack Query', sTCL), Paragraph('5.x', sTC), Paragraph('Server state sync', sTCL)],
]
story.extend(make_table(stack_data, [AVAIL_W*0.18, AVAIL_W*0.22, AVAIL_W*0.13, AVAIL_W*0.42],
    'Table 2: Core Technology Stack'))

# ════════════════════════════════════════════════
# 3. DESIGN SYSTEM
# ════════════════════════════════════════════════
story.append(add_heading('<b>3. Design System</b>', sH1, level=0))
story.append(Paragraph(
    'The ARTiS design system implements a dark-mode-first, futuristic visual language that communicates '
    'advanced AI innovation, smart infrastructure, and government-grade reliability. The system draws '
    'inspiration from companies like Tesla, SpaceX, NVIDIA, and Palantir while establishing a unique '
    'brand identity through holographic gradients and glassmorphism effects.', sBody))

story.append(add_heading('<b>3.1 Color Palette</b>', sH2, level=1))
color_data = [
    [Paragraph('<b>Role</b>', sTH), Paragraph('<b>Hex Code</b>', sTH), Paragraph('<b>Usage</b>', sTH)],
    [Paragraph('Primary Cyan', sTCL), Paragraph('#00E5FF', sTC), Paragraph('CTAs, links, active states, glow effects', sTCL)],
    [Paragraph('Primary Blue', sTCL), Paragraph('#0066FF', sTC), Paragraph('Gradient endpoints, secondary accent', sTCL)],
    [Paragraph('Neon Green', sTCL), Paragraph('#00FFD1', sTC), Paragraph('Status indicators, holographic gradients', sTCL)],
    [Paragraph('Background', sTCL), Paragraph('#0A0A0F', sTC), Paragraph('Page background, dark base', sTCL)],
    [Paragraph('Graphite', sTCL), Paragraph('#1A1A2E', sTC), Paragraph('Card backgrounds, elevated surfaces', sTCL)],
    [Paragraph('Text Primary', sTCL), Paragraph('#FFFFFF', sTC), Paragraph('Headings, body text', sTCL)],
    [Paragraph('Text Muted', sTCL), Paragraph('rgba(255,255,255,0.4)', sTC), Paragraph('Captions, secondary text', sTCL)],
]
story.extend(make_table(color_data, [AVAIL_W*0.22, AVAIL_W*0.28, AVAIL_W*0.45],
    'Table 3: Brand Color Palette'))

story.append(add_heading('<b>3.2 CSS Utility Classes</b>', sH2, level=1))
css_data = [
    [Paragraph('<b>Class</b>', sTH), Paragraph('<b>Effect</b>', sTH)],
    [Paragraph('glass', sTCL), Paragraph('Semi-transparent bg with 20px blur and subtle border', sTCL)],
    [Paragraph('glass-strong', sTCL), Paragraph('Stronger glass with 40px blur', sTCL)],
    [Paragraph('holo-gradient', sTCL), Paragraph('Tri-color gradient (cyan/blue/neon) with border', sTCL)],
    [Paragraph('holo-text', sTCL), Paragraph('Gradient text with background-clip', sTCL)],
    [Paragraph('glow-cyan', sTCL), Paragraph('Cyan box-shadow glow effect', sTCL)],
    [Paragraph('glow-cyan-strong', sTCL), Paragraph('Intensified cyan glow', sTCL)],
    [Paragraph('grid-bg', sTCL), Paragraph('Animated grid line background', sTCL)],
    [Paragraph('scanline', sTCL), Paragraph('Repeating horizontal scanline overlay', sTCL)],
]
story.extend(make_table(css_data, [AVAIL_W*0.28, AVAIL_W*0.67],
    'Table 4: Custom CSS Utility Classes'))

story.append(add_heading('<b>3.3 Animations</b>', sH2, level=1))
story.append(Paragraph(
    'The design system includes 8 custom CSS keyframe animations and leverages Framer Motion for '
    'scroll-triggered reveals, staggered entrances, and interactive hover effects throughout all '
    'section components.', sBody))
anim_data = [
    [Paragraph('<b>Animation</b>', sTH), Paragraph('<b>Type</b>', sTH), Paragraph('<b>Usage</b>', sTH)],
    [Paragraph('pulse-ring', sTCL), Paragraph('CSS Keyframe', sTC), Paragraph('Chatbot button pulse', sTCL)],
    [Paragraph('float', sTCL), Paragraph('CSS Keyframe', sTC), Paragraph('Floating UI elements', sTCL)],
    [Paragraph('grid-flow', sTCL), Paragraph('CSS Keyframe', sTC), Paragraph('Background grid movement', sTCL)],
    [Paragraph('shimmer', sTCL), Paragraph('CSS Keyframe', sTC), Paragraph('Loading/accent effects', sTCL)],
    [Paragraph('data-line', sTCL), Paragraph('CSS Keyframe', sTC), Paragraph('Data scanning lines', sTCL)],
    [Paragraph('marquee-left', sTCL), Paragraph('CSS Keyframe', sTC), Paragraph('Partner logo scroll', sTCL)],
    [Paragraph('marquee-right', sTCL), Paragraph('CSS Keyframe', sTC), Paragraph('Reverse marquee', sTCL)],
    [Paragraph('Scroll Reveal', sTCL), Paragraph('Framer Motion', sTC), Paragraph('All section components', sTCL)],
]
story.extend(make_table(anim_data, [AVAIL_W*0.22, AVAIL_W*0.22, AVAIL_W*0.51],
    'Table 5: Animation System'))

# ════════════════════════════════════════════════
# 4. ARCHITECTURE
# ════════════════════════════════════════════════
story.append(add_heading('<b>4. Website Architecture</b>', sH1, level=0))
story.append(Paragraph(
    'The ARTiS website follows a modular, component-driven architecture with clear separation between '
    'UI components, API routes, database models, and styling systems. Each section is a self-contained '
    'React component with its own animations and data requirements.', sBody))

story.append(add_heading('<b>4.1 Component Architecture</b>', sH2, level=1))
comp_data = [
    [Paragraph('<b>Section</b>', sTH), Paragraph('<b>Component File</b>', sTH), Paragraph('<b>Key Features</b>', sTH)],
    [Paragraph('Navigation', sTCL), Paragraph('navigation.tsx', sTCL), Paragraph('Glassmorphism, scroll-aware, mobile sheet', sTCL)],
    [Paragraph('Hero', sTCL), Paragraph('hero.tsx', sTCL), Paragraph('Canvas grid, cycling headlines, floating panels', sTCL)],
    [Paragraph('Products', sTCL), Paragraph('products.tsx', sTCL), Paragraph('7 product cards, color themes, hover effects', sTCL)],
    [Paragraph('Globe', sTCL), Paragraph('globe-section.tsx', sTCL), Paragraph('Canvas globe, deployment dots, arcs', sTCL)],
    [Paragraph('Statistics', sTCL), Paragraph('stats-section.tsx', sTCL), Paragraph('Animated counters, scroll triggers', sTCL)],
    [Paragraph('Smart Cities', sTCL), Paragraph('smart-cities.tsx', sTCL), Paragraph('Hub visualization, 8 capabilities', sTCL)],
    [Paragraph('Anti-Corruption', sTCL), Paragraph('anti-corruption.tsx', sTCL), Paragraph('Dashboard, radar sweep, threat levels', sTCL)],
    [Paragraph('Body Camera', sTCL), Paragraph('body-camera.tsx', sTCL), Paragraph('SVG device, MIL-SPEC sheet, callouts', sTCL)],
    [Paragraph('Sustainability', sTCL), Paragraph('sustainability.tsx', sTCL), Paragraph('4 pillars, 2030 progress bars', sTCL)],
    [Paragraph('Partners', sTCL), Paragraph('partners.tsx', sTCL), Paragraph('Dual marquee, 12 partners', sTCL)],
    [Paragraph('Investors', sTCL), Paragraph('investors.tsx', sTCL), Paragraph('Financial metrics, CTA buttons', sTCL)],
    [Paragraph('Careers', sTCL), Paragraph('careers.tsx', sTCL), Paragraph('Values, 6 job openings', sTCL)],
    [Paragraph('Contact', sTCL), Paragraph('contact.tsx', sTCL), Paragraph('Form, 4 global offices', sTCL)],
    [Paragraph('AI Chatbot', sTCL), Paragraph('chatbot.tsx', sTCL), Paragraph('Knowledge base, typing animation', sTCL)],
]
story.extend(make_table(comp_data, [AVAIL_W*0.18, AVAIL_W*0.28, AVAIL_W*0.49],
    'Table 6: Section Component Architecture'))

story.append(add_heading('<b>4.2 API Architecture</b>', sH2, level=1))
api_data = [
    [Paragraph('<b>Endpoint</b>', sTH), Paragraph('<b>Method</b>', sTH), Paragraph('<b>Description</b>', sTH)],
    [Paragraph('/api/products', sTCL), Paragraph('GET', sTC), Paragraph('Retrieve all product data with fallback to static data', sTCL)],
    [Paragraph('/api/stats', sTCL), Paragraph('GET', sTC), Paragraph('Deployment statistics and key metrics', sTCL)],
    [Paragraph('/api/contact', sTCL), Paragraph('POST', sTC), Paragraph('Submit contact form to database', sTCL)],
    [Paragraph('/api/chat', sTCL), Paragraph('POST', sTC), Paragraph('AI chatbot responses with knowledge base', sTCL)],
]
story.extend(make_table(api_data, [AVAIL_W*0.22, AVAIL_W*0.12, AVAIL_W*0.61],
    'Table 7: API Endpoints'))

# ════════════════════════════════════════════════
# 5. PRODUCT SHOWCASE
# ════════════════════════════════════════════════
story.append(add_heading('<b>5. Product Showcase</b>', sH1, level=0))
story.append(Paragraph(
    'The ARTiS platform showcases seven core technology products, each presented with custom-themed '
    'glassmorphism cards featuring color-coded accents, interactive hover effects, and scroll-triggered '
    'stagger animations. Each product represents a distinct market vertical within the intelligent '
    'infrastructure ecosystem.', sBody))

products = [
    ('ART - Autonomous Rapid Transit', 'Transit', '#00E5FF',
     'AI-driven traffic optimization, smart station ecosystem, low-emission urban mobility, autonomous rail systems'),
    ('CSP / Thermal Solar Power', 'Energy', '#FFB800',
     '10MW to 500MW deployments, thermal storage integration, smart grid optimization, utility-scale systems'),
    ('Waste-to-Energy Plant (WTE)', 'Energy', '#00FF88',
     'AI-powered waste management, clean energy conversion, carbon reduction, circular economy infrastructure'),
    ('RBM Building System', 'Construction', '#FF6B35',
     'Ultra-fast modular construction, smart prefabricated infrastructure, disaster recovery deployment'),
    ('5G / 6G / AI / Satellite Network', 'Telecom', '#8B5CF6',
     'AI-powered telecom infrastructure, smart city connectivity, secure satellite communication, edge AI'),
    ('Anti-Corruption Systems', 'Security', '#EF4444',
     'AI transparency monitoring, blockchain auditing, smart government oversight, fraud detection'),
    ('Smart AI Body Camera', 'Security', '#06B6D4',
     'Native 5G, real-time streaming, AI face blurring, cloud evidence management, AES-256 encryption'),
]

prod_data = [[
    Paragraph('<b>Product</b>', sTH),
    Paragraph('<b>Category</b>', sTH),
    Paragraph('<b>Accent</b>', sTH),
    Paragraph('<b>Key Capabilities</b>', sTH),
]]
for name, cat, color, desc in products:
    prod_data.append([
        Paragraph(name, sTCL),
        Paragraph(cat, sTC),
        Paragraph(color, sTC),
        Paragraph(desc, sTCL),
    ])

story.extend(make_table(prod_data, [AVAIL_W*0.25, AVAIL_W*0.12, AVAIL_W*0.12, AVAIL_W*0.46],
    'Table 8: Product Portfolio Overview'))

# ════════════════════════════════════════════════
# 6. DATABASE SCHEMA
# ════════════════════════════════════════════════
story.append(add_heading('<b>6. Database Architecture</b>', sH1, level=0))
story.append(Paragraph(
    'The ARTiS database uses Prisma ORM with SQLite as the development database. The schema comprises '
    '11 models covering all website functionality from product catalog and contact submissions to '
    'anti-corruption reports and sustainability metrics.', sBody))

db_data = [
    [Paragraph('<b>Model</b>', sTH), Paragraph('<b>Purpose</b>', sTH), Paragraph('<b>Key Fields</b>', sTH)],
    [Paragraph('User', sTCL), Paragraph('Authentication and RBAC', sTCL), Paragraph('email, name, role', sTCL)],
    [Paragraph('Product', sTCL), Paragraph('Product catalog', sTCL), Paragraph('slug, name, color, features, category', sTCL)],
    [Paragraph('Office', sTCL), Paragraph('Global office locations', sTCL), Paragraph('city, country, role, lat, lng', sTCL)],
    [Paragraph('JobOpening', sTCL), Paragraph('Career listings', sTCL), Paragraph('title, department, location, type', sTCL)],
    [Paragraph('InvestorMetric', sTCL), Paragraph('Financial KPIs', sTCL), Paragraph('label, value, unit, year', sTCL)],
    [Paragraph('Partner', sTCL), Paragraph('Partner organizations', sTCL), Paragraph('name, logo, category', sTCL)],
    [Paragraph('Contact', sTCL), Paragraph('Form submissions', sTCL), Paragraph('name, email, org, interest, message', sTCL)],
    [Paragraph('Report', sTCL), Paragraph('Anti-corruption reports', sTCL), Paragraph('title, category, severity, status', sTCL)],
    [Paragraph('Article', sTCL), Paragraph('News and media', sTCL), Paragraph('slug, title, category, published', sTCL)],
    [Paragraph('SustainabilityMetric', sTCL), Paragraph('ESG data', sTCL), Paragraph('label, value, target, year, category', sTCL)],
    [Paragraph('DeploymentStat', sTCL), Paragraph('Global stats', sTCL), Paragraph('label, value, icon', sTCL)],
]
story.extend(make_table(db_data, [AVAIL_W*0.22, AVAIL_W*0.30, AVAIL_W*0.43],
    'Table 9: Database Schema Overview'))

# ════════════════════════════════════════════════
# 7. SPECIAL FEATURES
# ════════════════════════════════════════════════
story.append(add_heading('<b>7. Special Features</b>', sH1, level=0))

story.append(add_heading('<b>7.1 3D Globe Visualization</b>', sH2, level=1))
story.append(Paragraph(
    'The Global Presence section features a canvas-rendered rotating globe using orthographic projection. '
    'Eight glowing deployment dots represent ARTiS operations across 6 continents, with animated connection '
    'arcs showing data flow between key locations including Singapore (HQ), Dubai, London, New York, '
    'Tokyo, Sydney, Nairobi, and Sao Paulo. The globe includes a cyan radial glow and responsive sizing.', sBody))

story.append(add_heading('<b>7.2 Animated Statistics Engine</b>', sH2, level=1))
story.append(Paragraph(
    'The Impact at Scale section implements a custom useAnimatedCounter hook using requestAnimationFrame '
    'with ease-out cubic easing. Six metrics (47 Countries, $12.4B Investment, 2.3M Passengers, 500MW Solar, '
    '99.97% Uptime, 180K+ Fraud Detected) animate from zero when scrolled into view, with cyan text-shadow '
    'glow during counting that transitions to holographic gradient text upon completion.', sBody))

story.append(add_heading('<b>7.3 Anti-Corruption Intelligence Dashboard</b>', sH2, level=1))
story.append(Paragraph(
    'The Anti-Corruption section presents a cybersecurity-style mock dashboard with a cycling threat level '
    'indicator (LOW through HIGH), a rotating radar sweep animation using conic-gradient, CSS bar charts '
    'showing flagged transactions, blockchain integrity status with animated checkmarks, and live counters '
    'for scanned transactions and risk alerts. A horizontal scanning line sweeps continuously across the '
    'entire dashboard surface.', sBody))

story.append(add_heading('<b>7.4 AI Chatbot Assistant</b>', sH2, level=1))
story.append(Paragraph(
    'The floating AI chatbot provides contextual responses based on a knowledge base covering all ARTiS '
    'products and services. It features quick-action suggestion chips, typing indicators with animated '
    'bouncing dots, message history with user/bot avatars, and a pulse-ring animation on the launch button. '
    'The chatbot interface uses glassmorphism styling consistent with the overall design system.', sBody))

story.append(add_heading('<b>7.5 Canvas Grid Background</b>', sH2, level=1))
story.append(Paragraph(
    'The hero section implements a real-time canvas animation rendering a 60px grid with sinusoidal opacity '
    'waves across both horizontal and vertical lines. Intersection nodes pulse based on time and position '
    'calculations, creating a dynamic data-network aesthetic. The animation runs at 60fps with automatic '
    'resize handling.', sBody))

# ════════════════════════════════════════════════
# 8. BUSINESS METRICS
# ════════════════════════════════════════════════
story.append(add_heading('<b>8. Business Metrics</b>', sH1, level=0))
story.append(Paragraph(
    'The ARTiS corporate website presents the following key business metrics across its various sections, '
    'reflecting the company scale and market impact:', sBody))

biz_data = [
    [Paragraph('<b>Metric</b>', sTH), Paragraph('<b>Value</b>', sTH), Paragraph('<b>Section</b>', sTH)],
    [Paragraph('Countries Deployed', sTCL), Paragraph('47', sTC), Paragraph('Globe, Stats', sTCL)],
    [Paragraph('Infrastructure Investment', sTCL), Paragraph('$12.4B', sTC), Paragraph('Stats, Investors', sTCL)],
    [Paragraph('Daily Transit Passengers', sTCL), Paragraph('2.3M', sTC), Paragraph('Stats', sTCL)],
    [Paragraph('Solar Energy Capacity', sTCL), Paragraph('500MW', sTC), Paragraph('Stats, Sustainability', sTCL)],
    [Paragraph('System Uptime', sTCL), Paragraph('99.97%', sTC), Paragraph('Stats', sTCL)],
    [Paragraph('Fraud Cases Detected', sTCL), Paragraph('180K+', sTC), Paragraph('Stats, Anti-Corruption', sTCL)],
    [Paragraph('Annual Revenue (FY2024)', sTCL), Paragraph('$3.2B', sTC), Paragraph('Investors', sTCL)],
    [Paragraph('Year-over-Year Growth', sTCL), Paragraph('34%', sTC), Paragraph('Investors', sTCL)],
    [Paragraph('Project Backlog', sTCL), Paragraph('$18.7B', sTC), Paragraph('Investors', sTCL)],
    [Paragraph('Patent Portfolio', sTCL), Paragraph('2,400+', sTC), Paragraph('Investors', sTCL)],
    [Paragraph('R&D Annual Spend', sTCL), Paragraph('$420M', sTC), Paragraph('Investors', sTCL)],
    [Paragraph('CO2 Eliminated', sTCL), Paragraph('4.2M tons', sTC), Paragraph('Sustainability', sTCL)],
    [Paragraph('Waste Processed Annually', sTCL), Paragraph('2M+ tons', sTC), Paragraph('Sustainability', sTCL)],
]
story.extend(make_table(biz_data, [AVAIL_W*0.32, AVAIL_W*0.20, AVAIL_W*0.43],
    'Table 10: Key Business Metrics'))

# ════════════════════════════════════════════════
# 9. DEPLOYMENT & QUALITY
# ════════════════════════════════════════════════
story.append(add_heading('<b>9. Deployment and Quality Assurance</b>', sH1, level=0))

story.append(add_heading('<b>9.1 Development Environment</b>', sH2, level=1))
story.append(Paragraph(
    'The project runs on Next.js dev server at port 3000 with hot module replacement. A Caddy gateway '
    'handles external access with automatic port forwarding. The build pipeline uses Bun as the JavaScript '
    'runtime for fast dependency resolution and script execution.', sBody))

story.append(add_heading('<b>9.2 Quality Metrics</b>', sH2, level=1))
qa_data = [
    [Paragraph('<b>Quality Check</b>', sTH), Paragraph('<b>Status</b>', sTH), Paragraph('<b>Details</b>', sTH)],
    [Paragraph('ESLint', sTCL), Paragraph('PASS', sTC), Paragraph('Zero errors, zero warnings', sTCL)],
    [Paragraph('TypeScript', sTCL), Paragraph('PASS', sTC), Paragraph('Strict mode, full type coverage', sTCL)],
    [Paragraph('Dev Server', sTCL), Paragraph('PASS', sTC), Paragraph('HTTP 200, successful compilation', sTCL)],
    [Paragraph('Responsive Design', sTCL), Paragraph('PASS', sTC), Paragraph('Mobile-first, all breakpoints', sTCL)],
    [Paragraph('Database', sTCL), Paragraph('PASS', sTC), Paragraph('Schema pushed, seeded successfully', sTCL)],
    [Paragraph('API Routes', sTCL), Paragraph('PASS', sTC), Paragraph('All 4 endpoints functional', sTCL)],
]
story.extend(make_table(qa_data, [AVAIL_W*0.25, AVAIL_W*0.15, AVAIL_W*0.55],
    'Table 11: Quality Assurance Results'))

story.append(add_heading('<b>9.3 File Structure</b>', sH2, level=1))
story.append(Paragraph(
    'The project follows an enterprise-grade folder structure with clear separation of concerns:', sBody))
structure_items = [
    'src/app/ - Next.js App Router pages and API routes',
    'src/app/api/ - RESTful API endpoints (products, stats, contact, chat)',
    'src/components/artis/ - 15+ section components specific to ARTiS',
    'src/components/ui/ - 50+ shadcn/ui base components',
    'src/lib/ - Database client (Prisma), utility functions',
    'src/hooks/ - Custom React hooks (toast, mobile detection)',
    'prisma/ - Database schema and seed scripts',
    'db/ - SQLite database file',
    'public/ - Static assets',
]
for item in structure_items:
    story.append(Paragraph('  - ' + item, sBodyMuted))

# ════════════════════════════════════════════════
# 10. CONCLUSION
# ════════════════════════════════════════════════
story.append(add_heading('<b>10. Conclusion</b>', sH1, level=0))
story.append(Paragraph(
    'The ARTiS corporate website represents a comprehensive, production-grade implementation of a '
    'Fortune 500 deep-tech company platform. With 15+ animated section components, a complete design '
    'system featuring holographic gradients and glassmorphism, a 7-product portfolio showcase, an '
    'AI-powered chatbot, and a fully functional backend with Prisma ORM, the platform delivers a '
    'cinematic, futuristic user experience that communicates advanced AI innovation, smart infrastructure, '
    'sustainability, and government-grade reliability.', sBody))
story.append(Paragraph(
    'The architecture is designed for scalability with a modular component system, RESTful API layer, '
    'and database schema supporting content management, investor relations, career listings, and '
    'anti-corruption reporting. The zero-lint, production-ready codebase provides a solid foundation '
    'for continued development and enterprise deployment.', sBody))
story.append(Spacer(1, 24))
story.append(HRFlowable(width=AVAIL_W, color=ACCENT, thickness=1, spaceAfter=12))
story.append(Paragraph(
    'This report was prepared by the ARTiS Development Team. For inquiries, contact info@artis.global.',
    ParagraphStyle('Footer', fontName='Liberation', fontSize=9, leading=14,
        textColor=TEXT_MUTED, alignment=TA_CENTER)))

# ── Build ──
doc.multiBuild(story)
print(f"Body PDF generated: {output_path}")
