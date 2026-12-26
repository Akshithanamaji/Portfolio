'use client'

import { useState, useEffect, useCallback, useRef, type ReactNode, type SVGProps } from 'react'
import {
  Mail, Code2, Award, Phone, GraduationCap, Send, Sparkles,
  Briefcase, Globe, BookOpen, Trophy, Medal, Cloud, Wrench,
  ExternalLink, Zap, Terminal, ChevronDown, ChevronUp, Menu,
  Star, Cpu, Database, Rocket, Eye, ArrowRight, Home,
} from 'lucide-react'

/* ─── Particles ─── */
const BG_PARTICLES = [
  { x: 5,  y: 18, s: 1.5, c: '#818cf8', o: 0.55 }, { x: 18, y: 8,  s: 1,   c: '#c084fc', o: 0.30 },
  { x: 32, y: 62, s: 2,   c: '#7c3aed', o: 0.45 }, { x: 45, y: 28, s: 1,   c: '#818cf8', o: 0.35 },
  { x: 58, y: 78, s: 1.5, c: '#c084fc', o: 0.40 }, { x: 72, y: 15, s: 1,   c: '#7c3aed', o: 0.30 },
  { x: 85, y: 55, s: 2,   c: '#818cf8', o: 0.50 }, { x: 92, y: 88, s: 1,   c: '#c084fc', o: 0.30 },
  { x: 12, y: 72, s: 1,   c: '#7c3aed', o: 0.45 }, { x: 28, y: 38, s: 1.5, c: '#818cf8', o: 0.35 },
  { x: 65, y: 48, s: 1,   c: '#c084fc', o: 0.40 }, { x: 78, y: 32, s: 2,   c: '#7c3aed', o: 0.30 },
  { x: 42, y: 88, s: 1,   c: '#818cf8', o: 0.50 }, { x: 55, y: 12, s: 1.5, c: '#c084fc', o: 0.35 },
  { x: 88, y: 70, s: 1,   c: '#7c3aed', o: 0.45 }, { x: 15, y: 92, s: 2,   c: '#818cf8', o: 0.30 },
  { x: 38, y: 5,  s: 1,   c: '#c084fc', o: 0.40 }, { x: 62, y: 95, s: 1.5, c: '#7c3aed', o: 0.35 },
  { x: 75, y: 22, s: 1,   c: '#818cf8', o: 0.50 }, { x: 95, y: 42, s: 2,   c: '#c084fc', o: 0.30 },
]

/* ─── Flower petal data — 8 sections ─── */
const PETALS = [
  { idx: 0, label: 'About Me',     num: '01', color: '#e879f9', glow: 'rgba(232,121,249,0.5)',
    desc: 'The story behind the code',
    bullets: ['Background & personal journey', 'Passion for AI & accessibility', 'What drives me forward'] },
  { idx: 1, label: 'Education',    num: '02', color: '#facc15', glow: 'rgba(250,204,21,0.5)',
    desc: 'Academic foundation in AI & ML',
    bullets: ['B.Tech CSE-AIML @ KG Reddy', 'CGPA: 7.98 · Batch 2023–2027', 'Core AI & ML coursework'] },
  { idx: 2, label: 'Leadership',   num: '03', color: '#4ade80', glow: 'rgba(74,222,128,0.5)',
    desc: 'Leading teams, inspiring minds',
    bullets: ['Head of Operations — AI Club', 'Workshops for 200+ students', 'IKARUS national tech fest'] },
  { idx: 3, label: 'Experience',   num: '04', color: '#38bdf8', glow: 'rgba(56,189,248,0.5)',
    desc: 'Real-world impact & growth',
    bullets: ['FlyRank AI · CSRBOX® · IntellioAI', '5+ internships & programs', 'Leadership & full-stack roles'] },
  { idx: 4, label: 'Projects',     num: '05', color: '#fb923c', glow: 'rgba(251,146,60,0.5)',
    desc: '6+ hands-on builds that matter',
    bullets: ['Vaani AI · Scene Weaver', 'Tribal Mart · CraveCorner', 'CodeZEN · ML algorithms'] },
  { idx: 5, label: 'Skills',       num: '06', color: '#a78bfa', glow: 'rgba(167,139,250,0.5)',
    desc: 'Tools I build the future with',
    bullets: ['Python · React · Next.js', 'Flask · MongoDB', 'Groq API · Streamlit · GitHub'] },
  { idx: 6, label: 'Certificates', num: '07', color: '#34d399', glow: 'rgba(52,211,153,0.5)',
    desc: 'Proof of skills & dedication',
    bullets: ['Anthropic · IBM · AWS · Walmart', 'AI Hackdays & hackathons', 'SAP · Wadhwani · Simplilearn'] },
  { idx: 7, label: 'Contact',      num: '08', color: '#f472b6', glow: 'rgba(244,114,182,0.5)',
    desc: "Let's build something together",
    bullets: ['Open to collaborations', 'Internship & project inquiries', 'akshithanamaji19@gmail.com'] },
]

/* ─── Left-oval context: why each section matters ─── */
const PETAL_CONTEXT = [
  { why: 'Every great collaboration starts with knowing the person behind the work',
    value: ['Understand my motivation & drive', 'See the human behind the projects', 'Gauge cultural & team fit'] },
  { why: 'Structured learning builds the foundation everything else stands on',
    value: ['AI/ML specialisation depth', 'Verified academic credentials', 'Coursework relevant to your domain'] },
  { why: 'Technical talent multiplied by leadership creates exponential impact',
    value: ['Proven team & event management', 'Bridges ideas and execution', 'Inspires peers and drives results'] },
  { why: 'Real environments demand real problem-solving — theory only goes so far',
    value: ['5+ professional stints across domains', 'Proven delivery inside real teams', 'Adaptable across AI, web & analytics'] },
  { why: 'Projects are where ideas become real, working things you can actually use',
    value: ['See full-stack & AI skills in action', 'Assess code quality & creativity', 'Live demos & GitHub repositories'] },
  { why: 'The right toolkit turns hard problems into approachable ones',
    value: ['Quick scan for tech compatibility', 'Breadth across AI, web & data', 'Continuously growing skill set'] },
  { why: 'Certifications prove learning is intentional, not accidental',
    value: ['Validated by Anthropic, IBM, AWS & more', 'Hackathons show competitive edge', 'Demonstrates continuous self-growth'] },
  { why: 'The best opportunities always start with a simple conversation',
    value: ['Open to internships & collaborations', 'Fast response via email or LinkedIn', "Let's build something impactful together"] },
]

const SECTIONS = [
  { id: 'about',        label: 'About Me',     num: '01' },
  { id: 'education',    label: 'Education',    num: '02' },
  { id: 'leadership',   label: 'Leadership',   num: '03' },
  { id: 'experience',   label: 'Experience',   num: '04' },
  { id: 'projects',     label: 'Projects',     num: '05' },
  { id: 'skills',       label: 'Skills',       num: '06' },
  { id: 'certificates', label: 'Certificates', num: '07' },
  { id: 'contact',      label: 'Contact',      num: '08' },
]

/* ─── Icons ─── */
const GithubIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
  </svg>
)
const LinkedinIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
  </svg>
)
const XIcon = () => (
  <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
  </svg>
)

/* ─── Logo — Custom AN Monogram ─── */
function Logo({ size = 32 }: { size?: number; uid?: string }) {
  return (
    <img
      src="/logo.png"
      alt="Akshitha Namaji Logo"
      width={size}
      height={size}
      draggable={false}
      style={{
        width: size,
        height: size,
        objectFit: 'contain',
        display: 'block',
        userSelect: 'none',
      }}
    />
  )
}

/* ─── Typewriter ─── */
const ROLES = ['AI/ML Engineer', 'Full-Stack Developer', 'Accessibility Advocate', 'Voice AI Builder', 'Problem Solver'] as const

function useTypewriter(strings: readonly string[], speed = 70, pause = 2000) {
  const [display, setDisplay] = useState('')
  const ref = useRef({ str: 0, pos: 0, del: false, next: 0 })

  useEffect(() => {
    ref.current = { str: 0, pos: 0, del: false, next: 0 }
    setDisplay('')
    let raf: number
    const tick = (now: number) => {
      const r = ref.current
      if (now >= r.next) {
        const cur = strings[r.str]
        if (!r.del) {
          if (r.pos < cur.length) {
            r.pos++
            setDisplay(cur.slice(0, r.pos))
            r.next = now + speed
          } else {
            r.del = true
            r.next = now + pause
          }
        } else {
          if (r.pos > 0) {
            r.pos--
            setDisplay(cur.slice(0, r.pos))
            r.next = now + speed / 2
          } else {
            r.str = (r.str + 1) % strings.length
            r.del = false
            r.next = now
          }
        }
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [strings, speed, pause])

  return display
}

/* ─── AnimatedCounter ─── */
function AnimatedCounter({ to, suffix = '', active }: { to: number; suffix?: string; active: boolean }) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!active) { setCount(0); return }
    const start = Date.now(); let raf: number
    const tick = () => {
      const p = Math.min((Date.now() - start) / 1400, 1)
      setCount(Math.floor((1 - Math.pow(1 - p, 3)) * to))
      if (p < 1) raf = requestAnimationFrame(tick); else setCount(to)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [active, to])
  return <>{count}{suffix}</>
}

/* ─── TiltCard ─── */
function TiltCard({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current; if (!el) return
    const { left, top, width, height } = el.getBoundingClientRect()
    const x = (e.clientX - left) / width - 0.5, y = (e.clientY - top) / height - 0.5
    el.style.transform = `perspective(700px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateZ(6px)`
  }
  const onLeave = () => { if (ref.current) ref.current.style.transform = 'perspective(700px) rotateY(0deg) rotateX(0deg) translateZ(0px)' }
  return <div ref={ref} onMouseMove={onMove} onMouseLeave={onLeave} className={className} style={{ transition: 'transform 0.18s ease', transformStyle: 'preserve-3d' }}>{children}</div>
}

/* ─── SkillBar ─── */
function SkillBar({ label, level, active }: { label: string; level: number; active: boolean }) {
  const [w, setW] = useState(0)
  useEffect(() => { if (active) { const t = setTimeout(() => setW(level), 150); return () => clearTimeout(t) } else setW(0) }, [active, level])
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-xs"><span className="text-slate-300 font-medium">{label}</span><span className="text-slate-500 font-mono">{level}%</span></div>
      <div className="h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
        <div className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-violet-500 transition-all duration-1000 ease-out" style={{ width: `${w}%` }} />
      </div>
    </div>
  )
}

/* ─── MouseGlow ─── */
function MouseGlow() {
  const [pos, setPos] = useState({ x: -999, y: -999 })
  useEffect(() => { const fn = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY }); window.addEventListener('mousemove', fn); return () => window.removeEventListener('mousemove', fn) }, [])
  return <div className="fixed inset-0 z-[1] pointer-events-none" style={{ background: `radial-gradient(380px circle at ${pos.x}px ${pos.y}px, rgba(129,140,248,0.055) 0%, transparent 65%)` }} />
}

/* ─── Page Loader ─── */
function PageLoader({ onComplete }: { onComplete: () => void }) {
  const [phase, setPhase] = useState<'in' | 'glow' | 'out'>('in')
  useEffect(() => {
    const t1 = setTimeout(() => setPhase('glow'), 400)
    const t2 = setTimeout(() => setPhase('out'), 1900)
    const t3 = setTimeout(onComplete, 2600)
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3) }
  }, [onComplete])
  return (
    <div className={`fixed inset-0 z-[200] bg-[#050505] flex flex-col items-center justify-center transition-all duration-700 pointer-events-none ${phase === 'out' ? 'opacity-0' : 'opacity-100'}`}>
      <div className={`absolute w-72 h-72 rounded-full transition-all duration-1000 ${phase === 'glow' ? 'opacity-100 scale-100' : 'opacity-0 scale-75'} bg-cyan-500/10 blur-3xl`} />
      <div className={`absolute w-48 h-48 rounded-full transition-all duration-1000 delay-200 ${phase === 'glow' ? 'opacity-100 scale-100' : 'opacity-0 scale-75'} bg-violet-500/10 blur-2xl`} />
      <div className={`relative z-10 transition-all duration-500 ${phase === 'in' ? 'opacity-0 scale-75' : 'opacity-100 scale-100'}`} style={phase === 'glow' ? { filter: 'drop-shadow(0 0 22px rgba(129,140,248,0.55))' } : {}}>
        <Logo size={110} uid="load" />
      </div>
      <div className={`mt-6 text-center z-10 transition-all duration-500 delay-150 ${phase === 'in' ? 'opacity-0 translate-y-3' : 'opacity-100 translate-y-0'}`}>
        <p className="text-sm font-bold tracking-[0.35em] text-slate-400 uppercase">Akshitha Namaji</p>
        <p className="text-[10px] text-slate-600 tracking-[0.2em] uppercase mt-1">AI · ML · Full Stack</p>
      </div>
      <div className={`mt-6 flex gap-1.5 z-10 transition-opacity duration-500 ${phase === 'in' ? 'opacity-0' : 'opacity-100'}`}>
        {[0, 1, 2].map(i => <span key={i} className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-bounce" style={{ animationDelay: `${i * 0.18}s`, animationDuration: '0.8s' }} />)}
      </div>
    </div>
  )
}

/* ══════════════════════════════════════
   FLOWER LANDING
══════════════════════════════════════ */
function FlowerLanding({ onSelect, role }: { onSelect: (idx: number) => void; role: string }) {
  const [bloomed,   setBloomed]  = useState(false)
  const [closing,   setClosing]  = useState(false)
  const [hovered,   setHovered]  = useState<number | null>(null)
  const [clickedPetal, setClickedPetal] = useState<typeof PETALS[number] | null>(null)
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null)
  const [baseScale,  setBaseScale] = useState(1)
  const [isWide,    setIsWide]   = useState(false)
  const [featured,  setFeatured] = useState(0)
  const [rotAngle,  setRotAngle] = useState(0)
  const rotStart = useRef(0)

  const SPIN_S = 50  // seconds per full rotation

  useEffect(() => {
    const calc = () => {
      const s = Math.min(window.innerWidth * 1.415, (window.innerHeight - 80) * 1.365) / 820
      // Small or short screens need a lower floor so the whole flower fits on-canvas.
      const minScale = window.innerWidth <= 640 || window.innerHeight <= 560 ? 0.42 : 0.8
      setBaseScale(Math.min(2.22, Math.max(minScale, s)))
    }
    calc()
    window.addEventListener('resize', calc)
    return () => window.removeEventListener('resize', calc)
  }, [])

  useEffect(() => {
    const check = () => {
      // Side panel: desktop always, landscape tablets, and short landscape phones.
      // Portrait phones/tablets get the same side panel on tap, with the flower making room.
      setIsWide(
        window.innerWidth > 1023 ||
        (window.innerWidth > window.innerHeight && (window.innerWidth >= 900 || window.innerHeight <= 560))
      )
      if (window.innerWidth > 1023) setSelectedIdx(null)
    }
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  useEffect(() => { const t = setTimeout(() => setBloomed(true), 300); return () => clearTimeout(t) }, [])

  useEffect(() => {
    if (selectedIdx === null) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setSelectedIdx(null) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [selectedIdx])

  /* RAF loop — tracks live rotation angle for label positioning */
  useEffect(() => {
    if (!bloomed || closing) return
    rotStart.current = performance.now()
    let raf: number
    const tick = (now: number) => {
      const a = ((now - rotStart.current) / 1000 / SPIN_S * 360) % 360
      setRotAngle(a)
      setFeatured(prev => {
        let best = prev, minD = Infinity
        for (let j = 0; j < 8; j++) {
          const d = Math.min((j * 45 + a) % 360, 360 - (j * 45 + a) % 360)
          if (d < minD) { minD = d; best = j }
        }
        return best
      })
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [bloomed, closing, SPIN_S])

  const startNavigation = (petal: typeof PETALS[number]) => {
    if (closing) return
    setSelectedIdx(null)
    setHovered(null)
    setClickedPetal(petal)
    setTimeout(() => {
      setClickedPetal(null)
      setClosing(true)
      setTimeout(() => onSelect(petal.idx), 500)
    }, 750)
  }

  const handlePetalClick = (petal: typeof PETALS[number]) => {
    // On phones/tablets the first tap previews the section card in a bottom sheet;
    // the Explore CTA (or a second tap on the same petal) opens the section.
    if (window.innerWidth <= 1023 && !closing) {
      if (selectedIdx === petal.idx) {
        startNavigation(petal)
      } else {
        setHovered(null)
        setSelectedIdx(petal.idx)
      }
      return
    }
    startNavigation(petal)
  }

  /* Petal & layout geometry
     While a section preview is open on a phone/tablet, the flower shifts left and
     scales just enough to leave room for the right-side glass panel (same as laptop). */
  const vw = typeof window === 'undefined' ? 1280 : window.innerWidth
  const sidePreview = selectedIdx !== null && !isWide
  const previewPanelW = vw <= 767 ? Math.min(234, vw * 0.55) : Math.min(300, vw * 0.42)
  const previewPanelGap = vw <= 767 ? 10 : 16
  const cxRatio = isWide ? 0.35 : sidePreview ? 0.29 : 0.5
  const CX = `${cxRatio * 100}%`
  const cxPx = vw * cxRatio
  const scale = sidePreview
    ? Math.min(
        baseScale,
        Math.max(0.24, cxPx / 260),
        Math.max(0.24, (vw - previewPanelGap - previewPanelW - 8 - cxPx) / 85)
      )
    : baseScale

  const PW = 120, PH = 260
  const CENTER_R = 85
  const STAMEN_R = CENTER_R + 24
  const LABEL_R  = PH + 48

  return (
    <div className="flower-root fixed inset-x-0 bottom-0 z-10 flex items-center overflow-hidden" style={{ top: 56 }}>

      {/* Decorative outer rings */}
      <div className="absolute" style={{
        left: `calc(${CX} - ${440 * scale}px)`,
        top: `calc(50% - ${440 * scale}px)`,
        width: 880 * scale, height: 880 * scale, borderRadius: '50%',
        border: '1px solid rgba(129,140,248,0.13)',
        animationName: 'spin',
        animationDuration: '38s',
        animationTimingFunction: 'linear',
        animationIterationCount: 'infinite',
        opacity: bloomed && !closing ? 0.55 : 0,
        transition: 'opacity 1s ease 0.8s',
      }} />
      <div className="absolute" style={{
        left: `calc(${CX} - ${495 * scale}px)`,
        top: `calc(50% - ${495 * scale}px)`,
        width: 990 * scale, height: 990 * scale, borderRadius: '50%',
        border: '1px dashed rgba(232,121,249,0.08)',
        animationName: 'spin',
        animationDuration: '60s',
        animationTimingFunction: 'linear',
        animationIterationCount: 'infinite',
        animationDirection: 'reverse',
        opacity: bloomed && !closing ? 0.45 : 0,
        transition: 'opacity 1s ease 1s',
      }} />

      {/* ══ ROTATING FLOWER WRAPPER — petals + stamen ══ */}
      <div style={{
        position: 'absolute',
        left: `calc(${CX} - ${480 * scale}px)`,
        top: `calc(50% - ${480 * scale}px)`,
        width: 960 * scale,
        height: 960 * scale,
        overflow: 'visible',
        zIndex: 5,
        animationName: bloomed ? 'spin' : 'none',
        animationDuration: `${SPIN_S}s`,
        animationTimingFunction: 'linear',
        animationIterationCount: 'infinite',
        animationPlayState: closing ? 'paused' : 'running',
      }}>
        {PETALS.map((p, i) => {
          const angleDeg = i * 45
          const angleRad = angleDeg * Math.PI / 180
          const lx = Math.sin(angleRad) * LABEL_R * scale
          const ly = -Math.cos(angleRad) * LABEL_R * scale
          const isHov    = hovered === i || selectedIdx === i
          const isFeat   = featured === i
          const petalScaleY = bloomed && !closing
            ? (isHov ? 1.42 : isFeat ? 1.10 : 1)
            : 0
          const closeDelay = (7 - i) * 0.04
          const openDelay  = i * 0.085

          return (
            <div key={p.idx}>
              {/* Petal SVG */}
              <div
                onClick={() => handlePetalClick(p)}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                style={{
                  position: 'absolute',
                  left:  `calc(50% - ${(PW / 2) * scale}px)`,
                  top:   `calc(50% - ${PH * scale}px)`,
                  width:  PW * scale,
                  height: PH * scale,
                  transformOrigin: '50% 100%',
                  transform: `rotate(${angleDeg}deg) scaleY(${petalScaleY})`,
                  transition: closing
                    ? `transform 0.40s cubic-bezier(0.4,0,0.6,1) ${closeDelay}s`
                    : `transform 0.65s cubic-bezier(0.34,1.56,0.64,1) ${openDelay}s`,
                  cursor: 'pointer',
                  zIndex: isHov ? 10 : isFeat ? 7 : 5,
                  filter: isHov
                    ? `drop-shadow(0 0 ${18 * scale}px ${p.color}) drop-shadow(0 0 ${8 * scale}px ${p.color})`
                    : isFeat ? `drop-shadow(0 0 ${8 * scale}px ${p.color})` : 'none',
                }}
              >
                <svg width="100%" height="100%" viewBox={`0 0 ${PW} ${PH}`} overflow="visible">
                  <defs>
                    <linearGradient id={`pg${i}`} x1="0.5" y1="0" x2="0.5" y2="1">
                      <stop offset="0%"  stopColor={p.color} stopOpacity={isHov ? 1.0 : isFeat ? 0.88 : 0.80} />
                      <stop offset="55%" stopColor={p.color} stopOpacity={isHov ? 0.60 : isFeat ? 0.42 : 0.34} />
                      <stop offset="100%" stopColor={p.color} stopOpacity={isHov ? 0.22 : isFeat ? 0.14 : 0.08} />
                    </linearGradient>
                    <filter id={`gf${i}`} x="-40%" y="-40%" width="180%" height="180%">
                      <feGaussianBlur stdDeviation="5" result="b" />
                      <feComposite in="SourceGraphic" in2="b" operator="over" />
                    </filter>
                  </defs>
                  <path
                    d={`M ${PW/2} ${PH-2} C ${PW*0.07} ${PH*0.82},${-PW*0.03} ${PH*0.44},${PW/2} 4 C ${PW*1.03} ${PH*0.44},${PW*0.93} ${PH*0.82},${PW/2} ${PH-2} Z`}
                    fill={`url(#pg${i})`}
                    stroke={p.color} strokeWidth={isHov ? 2.2 : isFeat ? 1.4 : 0.9} strokeOpacity={isHov ? 1 : isFeat ? 0.55 : 0.35}
                    style={{ transition: 'all 0.4s ease' }}
                  />
                  <line x1={PW/2} y1={PH-8} x2={PW/2} y2={8} stroke={p.color} strokeWidth="0.8" strokeOpacity={isFeat ? 0.45 : 0.26} />
                  <line x1={PW/2} y1={PH*0.58} x2={PW*0.22} y2={PH*0.36} stroke={p.color} strokeWidth="0.45" strokeOpacity={isFeat ? 0.28 : 0.16} />
                  <line x1={PW/2} y1={PH*0.58} x2={PW*0.78} y2={PH*0.36} stroke={p.color} strokeWidth="0.45" strokeOpacity={isFeat ? 0.28 : 0.16} />
                  {(isFeat || isHov) && <circle cx={PW/2} cy={7} r={7} fill={p.color} opacity={0.65} filter={`url(#gf${i})`} />}
                </svg>
              </div>

            </div>
          )
        })}

        {/* Stamen dots between petals */}
        {PETALS.map((p, i) => {
          const rad = (i * 45 + 22.5) * Math.PI / 180
          const x = Math.sin(rad) * STAMEN_R * scale
          const y = -Math.cos(rad) * STAMEN_R * scale
          const sz = 9 * scale
          return (
            <div key={`s${i}`} style={{
              position: 'absolute',
              left: `calc(50% + ${x}px - ${sz / 2}px)`,
              top:  `calc(50% + ${y}px - ${sz / 2}px)`,
              width: sz, height: sz,
              borderRadius: '50%',
              background: p.color,
              boxShadow: `0 0 ${11 * scale}px ${p.color}`,
              opacity: bloomed && !closing ? 0.68 : 0,
              transition: `opacity 0.3s ease ${closing ? 0 : 0.9 + i * 0.06}s`,
              zIndex: 6,
              pointerEvents: 'none',
            }} />
          )
        })}
      </div>

      {/* ══ LABEL OVERLAY — plain non-animated div, positions from rotAngle state ══
          No CSS animation = no stacking-context conflict → always renders above petals */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 9999, pointerEvents: 'none' }}>
        {PETALS.map((p, i) => {
          const rad    = (i * 45 + rotAngle) * Math.PI / 180
          const lx     = Math.sin(rad) * LABEL_R * scale
          const ly     = -Math.cos(rad) * LABEL_R * scale
          const isHov  = hovered === i
          const isFeat = featured === i
          return (
            <div
              key={`label-${i}`}
              onClick={() => handlePetalClick(p)}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              style={{
                position: 'absolute',
                left: `calc(${CX} + ${lx}px)`,
                top:  `calc(50% + ${ly}px)`,
                transform: 'translate(-50%, -50%)',
                textAlign: 'center',
                minWidth: Math.max(72, 88 * scale),
                cursor: 'pointer',
                pointerEvents: bloomed && !closing ? 'auto' : 'none',
                opacity: bloomed && !closing ? 1 : 0,
                transition: 'opacity 0.3s ease',
              }}
            >
            </div>
          )
        })}
      </div>

      {/* ══ RIGHT GLASSMORPHIC PANEL ══ */}
      {bloomed && !closing && (hovered !== null || clickedPetal !== null || selectedIdx !== null) && (() => {
        const p = clickedPetal ?? PETALS[selectedIdx ?? hovered!]
        const isTouchPreview = selectedIdx !== null && !clickedPetal
        return (
          <div
            key={`panel-right-${p.idx}`}
            className="flower-panel"
            style={{
              position: 'fixed',
              right: isWide ? 24 : 16,
              top: '50%',
              transform: 'translateY(-50%)',
              width: isWide ? 340 : 268,
              zIndex: 35,
              animationName: 'slide-in-right',
              animationDuration: '0.32s',
              animationTimingFunction: 'cubic-bezier(0.22,1,0.36,1)',
              animationFillMode: 'both',
              pointerEvents: 'auto',
            }}
          >
            <div style={{
              borderRadius: 20,
              background: `linear-gradient(225deg, ${p.color}0d 0%, rgba(5,5,5,0.92) 55%)`,
              border: `1px solid ${p.color}20`,
              borderLeft: `2px solid ${p.color}60`,
              backdropFilter: 'blur(24px)',
              boxShadow: `0 8px 40px rgba(0,0,0,0.55), -10px 0 36px -8px ${p.color}30`,
              overflow: 'hidden',
            }}>
              {/* Top accent bar */}
              <div style={{ height: 2, background: `linear-gradient(90deg, ${p.color}00, ${p.color}bb, ${p.color}00)` }} />

              <div style={{ padding: '18px 18px 20px' }}>
                {/* Number + divider line */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                  <span style={{
                    fontSize: 9, color: p.color, fontFamily: 'monospace',
                    letterSpacing: '0.28em', opacity: 0.8,
                  }}>{p.num}</span>
                  <div style={{ flex: 1, height: 1, background: `linear-gradient(90deg, ${p.color}40, transparent)` }} />
                  {isTouchPreview && (
                    <button
                      type="button"
                      className="flower-panel-close"
                      aria-label="Close section preview"
                      onClick={() => setSelectedIdx(null)}
                      style={{
                        display: 'none',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: 26,
                        height: 26,
                        borderRadius: '50%',
                        border: '1px solid rgba(255,255,255,0.16)',
                        background: 'rgba(255,255,255,0.06)',
                        color: '#e2e8f0',
                        fontSize: 14,
                        lineHeight: 1,
                        cursor: 'pointer',
                        flexShrink: 0,
                      }}
                    >
                      ×
                    </button>
                  )}
                </div>

                {/* Section title */}
                <div
                  className="flower-panel-title"
                  style={{
                  fontSize: 28, fontWeight: 900, color: '#ffffff',
                  lineHeight: 1.0, letterSpacing: '-0.01em',
                  textShadow: `0 0 30px ${p.color}80, 0 0 60px ${p.color}35`,
                  marginBottom: 10,
                }}>
                  {p.label}
                </div>

                {/* Description */}
                <p style={{
                  fontSize: 11.5, color: '#c084fc', lineHeight: 1.6,
                  fontStyle: 'italic', marginBottom: 16,
                }}>
                  {p.desc}
                </p>

                {/* Divider */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 14 }}>
                  <div style={{ width: 3, height: 3, borderRadius: '50%', background: p.color, boxShadow: `0 0 5px ${p.color}` }} />
                  <div style={{ flex: 1, height: 1, background: `linear-gradient(90deg, ${p.color}40, transparent)` }} />
                </div>

                {/* Bullets */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 9, marginBottom: 20 }}>
                  {p.bullets.map((b, bi) => (
                    <div key={bi} style={{ display: 'flex', alignItems: 'flex-start', gap: 9 }}>
                      <div style={{
                        width: 4, height: 4, borderRadius: '50%',
                        background: p.color, boxShadow: `0 0 6px ${p.color}`,
                        marginTop: 5, flexShrink: 0,
                      }} />
                      <span style={{ fontSize: 11, color: '#cbd5e1', lineHeight: 1.55 }}>{b}</span>
                    </div>
                  ))}
                </div>

                {/* CTA button — full width */}
                <button
                  className="flower-panel-cta"
                  onClick={() => handlePetalClick(p)}
                  style={{
                    width: '100%',
                    padding: '10px 0',
                    borderRadius: 12,
                    border: `1px solid ${p.color}50`,
                    background: `${p.color}18`,
                    color: p.color,
                    fontSize: 11,
                    fontWeight: 700,
                    cursor: 'pointer',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    transition: 'all 0.2s ease',
                  }}
                  onMouseEnter={e => {
                    const el = e.currentTarget as HTMLButtonElement
                    el.style.background = `${p.color}2e`
                    el.style.boxShadow = `0 0 22px ${p.color}40, inset 0 0 18px ${p.color}0e`
                    el.style.transform = 'translateY(-1px)'
                  }}
                  onMouseLeave={e => {
                    const el = e.currentTarget as HTMLButtonElement
                    el.style.background = `${p.color}18`
                    el.style.boxShadow = 'none'
                    el.style.transform = 'translateY(0)'
                  }}
                >
                  Explore {p.label} →
                </button>
              </div>

              {/* Bottom accent bar */}
              <div style={{ height: 1.5, background: `linear-gradient(90deg, ${p.color}00, ${p.color}50, ${p.color}00)` }} />
            </div>
          </div>
        )
      })()}

      {/* ══ CENTER CIRCLE — fixed, does not rotate ══ */}
      <div style={{
        position: 'absolute',
        left: CX, top: '50%',
        transform: 'translate(-50%, -50%)',
        width:  CENTER_R * 2 * scale,
        height: CENTER_R * 2 * scale,
        borderRadius: '50%',
        background: 'radial-gradient(circle at 38% 33%, rgba(129,140,248,0.28) 0%, rgba(5,5,5,0.97) 56%)',
        border: `${Math.max(1.5, 2.5 * scale)}px solid rgba(129,140,248,0.44)`,
        boxShadow: '0 0 60px rgba(129,140,248,0.22), inset 0 0 45px rgba(129,140,248,0.10)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        zIndex: 70,
        opacity: bloomed && !closing ? 1 : 0,
        transition: 'opacity 0.6s ease 0.2s',
      }}>
        <Logo size={Math.round(28 * scale)} uid="flower" />
        <div style={{ marginTop: 7 * scale, textAlign: 'center', padding: `0 ${8 * scale}px` }}>
          <div style={{ fontSize: Math.max(11, 14 * scale), fontWeight: 800, color: '#fff', lineHeight: 1.12 }}>Akshitha</div>
          <div style={{ fontSize: Math.max(11, 14 * scale), fontWeight: 800, color: '#fff', lineHeight: 1.12 }}>Namaji</div>
          <div style={{
            fontSize: Math.max(6, 8 * scale), color: '#818cf8', fontFamily: 'monospace',
            marginTop: 5 * scale, overflow: 'hidden', whiteSpace: 'nowrap',
            textOverflow: 'ellipsis',
            maxWidth: `${CENTER_R * 1.88 * scale}px`,
          }}>
            {role}
            <span style={{
              display: 'inline-block', width: '0.45em', background: '#818cf8',
              height: '0.7em', verticalAlign: 'middle', marginLeft: '1px',
              animationName: 'pulse-glow',
              animationDuration: '0.9s',
              animationTimingFunction: 'step-end',
              animationIterationCount: 'infinite',
            }} />
          </div>
        </div>
      </div>

      {/* Hint */}
      <div className="flower-hint" style={{
        position: 'fixed', bottom: 22, left: CX, transform: 'translateX(-50%)',
        color: '#475569', fontSize: 11, fontFamily: 'monospace',
        letterSpacing: '0.15em', textTransform: 'uppercase',
        opacity: bloomed && !closing ? 0.7 : 0,
        transition: 'opacity 0.5s ease 1.5s',
        whiteSpace: 'nowrap',
      }}>
        <span className="flower-hint-desktop">click a petal to explore</span>
        <span className="flower-hint-mobile" style={{ display: 'none' }}>tap a petal to explore</span>
      </div>

      {/* ══ CLICK FULLSCREEN OVERLAY — big section name flashes on click ══ */}
      {clickedPetal && (
        <div style={{
          position: 'fixed', inset: 0,
          zIndex: 10000,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: `radial-gradient(ellipse at 50% 48%, ${clickedPetal.color}20 0%, rgba(5,5,5,0.88) 68%)`,
          backdropFilter: 'blur(10px)',
          animationName: 'fade-in',
          animationDuration: '0.2s',
          animationFillMode: 'forwards',
          pointerEvents: 'none',
        }}>
          <div style={{ textAlign: 'center', padding: '0 48px' }}>
            <div style={{
              fontSize: 11,
              color: clickedPetal.color,
              fontFamily: 'monospace',
              letterSpacing: '0.55em',
              textTransform: 'uppercase',
              marginBottom: 20,
              opacity: 0.7,
            }}>
              {clickedPetal.num}
            </div>
            <div style={{
              fontSize: Math.max(52, Math.min(120, Math.round(96 * scale))),
              fontWeight: 900,
              color: '#ffffff',
              letterSpacing: '-0.03em',
              lineHeight: 0.92,
              textShadow: `0 0 60px ${clickedPetal.color}, 0 0 120px ${clickedPetal.color}70, 0 0 200px ${clickedPetal.color}30`,
            }}>
              {clickedPetal.label}
            </div>
            <div style={{
              marginTop: 28,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
            }}>
              <div style={{ width: 32, height: 1, background: `${clickedPetal.color}60` }} />
              <div style={{ width: 6, height: 6, borderRadius: '50%', background: clickedPetal.color, boxShadow: `0 0 10px ${clickedPetal.color}` }} />
              <div style={{ width: 32, height: 1, background: `${clickedPetal.color}60` }} />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

/* ─── Slide wrapper ─── */
function Slide({ children }: { children: ReactNode }) {
  return <div className="relative w-full flex flex-col" style={{ height: 'calc(100vh - 56px)' }}>{children}</div>
}

/* ─── Section arrows ─── */
function Arrows({ idx, total, onNext, onPrev, onHome }: {
  idx: number; total: number; onNext: () => void; onPrev: () => void; onHome: () => void
}) {
  return (
    <>
      {idx === 0 ? (
        <button onClick={onHome}
          className="absolute top-20 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-500/25 bg-cyan-500/8 hover:bg-cyan-500/15 text-cyan-400 hover:text-cyan-300 transition-all text-xs font-medium">
          <Home size={12} /> Back to Flower
        </button>
      ) : (
        <button onClick={onPrev}
          className="absolute top-20 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 hover:border-cyan-500/40 text-slate-400 hover:text-cyan-400 transition-all text-xs font-medium">
          <ChevronUp size={14} /><span>{SECTIONS[idx - 1].label}</span>
        </button>
      )}
      {idx < total - 1 && (
        <button onClick={onNext}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-1 px-6 py-2.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 hover:text-cyan-300 transition-all">
          <ChevronDown size={20} className="animate-bounce" />
        </button>
      )}
    </>
  )
}

/* ══════════════════════════════════════
   EXPERIENCE SECTION
══════════════════════════════════════ */
function ExperienceSection() {
  const [revealed,   setRevealed]   = useState(false)
  const [cardVis,    setCardVis]    = useState<boolean[]>(Array(7).fill(false))
  const [openCards,  setOpenCards]  = useState<boolean[]>(Array(7).fill(false))
  const [arrowVis,   setArrowVis]   = useState<boolean[]>(Array(7).fill(false))

  const exps = [
    { role: 'AI GTM Engineer',              type: 'Internship', org: 'EigenH AI',           period: 'Jul 2026 – Sep 30, 2026', duration: '3 mo', color: '#2dd4bf', active: false, icon: '⚡', desc: 'Researched and evaluated AI-powered tools for lead generation, outreach, and business automation. Identified potential business clients and worked on AI-driven outreach strategies and automation workflows to support growth.', skills: ['Apollo','Apify','n8n','Bright Data','Instantly','AI Automation'], highlights: ['Evaluated AI tools (Apollo, Apify, n8n, Bright Data, Instantly)','Researched clients & AI digital-presence opportunities','Built AI-driven outreach strategies & automation workflows'] },
    { role: 'Machine Learning Intern',      type: 'Internship', org: 'FlyRank AI',          period: 'Jul 2026 – Present',  duration: '1 mo',  color: '#60a5fa', active: true,  icon: '🤖', desc: 'Fine-tuned ML models for ranking and recommendation tasks, integrated models into production APIs, and conducted performance benchmarking.', skills: ['Python','ML Models','APIs','Ranking Algorithms'], highlights: ['Fine-tuned ranking & recommendation models','Integrated ML into production APIs','Benchmarked model performance metrics'] },
    { role: 'AI Automation & Intelligence', type: 'Internship', org: 'CSRBOX®',             period: 'Jun 2026 – Present',  duration: '2 mo',  color: '#f97316', active: true,  icon: '⚙️', desc: 'Building AI-driven automation solutions for social impact initiatives, leveraging ML to address real-world challenges.',                      skills: ['AI Automation','Machine Learning','Social Impact','Python'],   highlights: ['AI solutions for social impact','Automated ML-driven workflows','Real-world problem solving'] },
    { role: 'Data Science & ML Intern',     type: 'Internship', org: 'Upskill Campus',      period: 'Apr 2026 – Jun 2026', duration: '3 mo',  color: '#f59e0b', active: false, icon: '📊', desc: 'Worked on ML model pipelines, data preprocessing, EDA, feature engineering, and built classification and regression models.',                 skills: ['Python','scikit-learn','Pandas','NumPy','Data Science'],       highlights: ['Built end-to-end ML pipelines','EDA & feature engineering','Classification & regression models'] },
    { role: 'Full Stack Developer',         type: 'Internship', org: 'IntellioAI',          period: 'Aug 2025 – Apr 2026', duration: '9 mo',  color: '#818cf8', active: false, icon: '💻', desc: 'Built full-stack features including CraveCorner — a student e-commerce app with cart, wishlist, order tracking, and REST API integration.', skills: ['React','Node.js','Express','SQLite3','Full-Stack'],             highlights: ['Built CraveCorner e-commerce app','Cart, wishlist & order tracking','REST API integration'] },
    { role: 'Head of Operations',           type: 'Leadership', org: 'AI Club — KG Reddy',  period: 'Aug 2024 – Jun 2025', duration: '11 mo', color: '#7c3aed', active: false, icon: '🎯', desc: 'Managed AI club operations, organised 20+ workshops and hackathons, mentored students and coordinated IKARUS Technical Fest.',              skills: ['Leadership','Event Management','AI/ML','Team Coordination'],   highlights: ['Organised 20+ workshops & hackathons','Coordinated IKARUS Technical Fest','Mentored 200+ students'] },
    { role: 'Ignite Venture Program',       type: 'Program',    org: 'Wadhwani Foundation', period: '2025',                duration: '6 mo',  color: '#7c3aed', active: false, icon: '🚀', desc: 'Entrepreneurship and innovation program — developed business model, pitch deck, and learned lean startup methodology.',                        skills: ['Entrepreneurship','Business Modeling','Pitching','Innovation'], highlights: ['Developed full business model','Created investor pitch deck','Lean startup methodology'] },
  ]

  useEffect(() => { const t = setTimeout(() => setRevealed(true), 200); return () => clearTimeout(t) }, [])

  /* Sequential one-by-one: slide in → expand → arrow → next card */
  useEffect(() => {
    if (!revealed) return
    // Tablets & phones get a tighter cadence so all seven cards finish revealing quickly.
    const compact = window.innerWidth <= 1023
    const STEP = compact ? 380 : 1400  // ms between each card starting
    const slideAt = compact ? 40 : 100
    const openAt  = compact ? 240 : 800
    const arrowAt = compact ? 350 : 1200
    const timers: ReturnType<typeof setTimeout>[] = []
    exps.forEach((_, i) => {
      timers.push(setTimeout(() => setCardVis(p   => { const n=[...p]; n[i]=true; return n }),  slideAt + i * STEP))
      timers.push(setTimeout(() => setOpenCards(p => { const n=[...p]; n[i]=true; return n }),  openAt  + i * STEP))
      timers.push(setTimeout(() => setArrowVis(p  => { const n=[...p]; n[i]=true; return n }),  arrowAt + i * STEP))
    })
    return () => timers.forEach(clearTimeout)
  }, [revealed])

  return (
    <div className="exp-section section-root" style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', flexDirection: 'column', overflow: 'hidden', padding: '20px 32px 10px' }}>

      <div style={{ position: 'absolute', top: -60, left: -60, width: 260, height: 260, borderRadius: '50%', background: 'radial-gradient(circle,rgba(129,140,248,0.07) 0%,transparent 70%)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: -60, right: -60, width: 240, height: 240, borderRadius: '50%', background: 'radial-gradient(circle,rgba(232,121,249,0.06) 0%,transparent 70%)', pointerEvents: 'none' }} />

      {/* Header */}
      <div style={{ opacity: revealed ? 1 : 0, transform: revealed ? 'translateY(0)' : 'translateY(-16px)', transition: 'all 0.6s ease', marginBottom: 14, flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 5, flexWrap: 'wrap', rowGap: 4 }}>
          <span style={{ fontSize: 10, color: '#60a5fa', letterSpacing: '0.3em', textTransform: 'uppercase', fontFamily: 'monospace' }}>04 / Experience</span>
          <div style={{ flex: 1, height: 1, background: 'linear-gradient(90deg,rgba(129,140,248,0.4),transparent)' }} />
          <span style={{ fontSize: 9, color: '#475569', fontFamily: 'monospace' }}>{exps.filter(e=>e.active).length} Active · {exps.length} Roles</span>
        </div>
        <h2 style={{ fontSize: 'clamp(20px,3vw,34px)', fontWeight: 900, color: '#fff', lineHeight: 1.1, margin: 0 }}>
          <span style={{ background: 'linear-gradient(135deg,#60a5fa,#818cf8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Professional</span>{' '}Experience
        </h2>
      </div>

      {/* ── ZIGZAG TREE ── */}
      <div className="exp-scroll" style={{ flex: 1, overflowY: 'auto', overflowX: 'hidden' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
          {exps.map((e, i) => {
            const isLeft  = i % 2 === 0
            const isLast  = i === exps.length - 1
            const isOpen  = openCards[i]
            const nextColor = !isLast ? exps[i + 1].color : e.color
            const pathD  = isLeft ? 'M 435 8 C 500 8, 500 42, 565 42' : 'M 565 8 C 500 8, 500 42, 435 42'
            const arrowRefX = isLeft ? 5 : 1

            return (
              <div key={i}>
                {/* ── Card row (inlined to keep DOM stable for CSS transitions) ── */}
                <div className="exp-row" style={{ display: 'flex', justifyContent: isLeft ? 'flex-start' : 'flex-end' }}>
                  <div
                    className="exp-card"
                    style={{
                      width: '46%', borderRadius: 16, overflow: 'hidden',
                      background: isOpen
                        ? `radial-gradient(ellipse at ${isLeft ? '0%' : '100%'} 40%, ${e.color}1a 0%, rgba(5,5,5,0.97) 65%)`
                        : 'rgba(255,255,255,0.025)',
                      borderTop: `3px solid ${e.color}`,
                      borderRight: `1px solid ${isOpen ? e.color+'55' : 'rgba(255,255,255,0.07)'}`,
                      borderBottom: `1px solid ${isOpen ? e.color+'55' : 'rgba(255,255,255,0.07)'}`,
                      borderLeft: `1px solid ${isOpen ? e.color+'55' : 'rgba(255,255,255,0.07)'}`,
                      boxShadow: isOpen ? `0 0 35px ${e.color}20` : 'none',
                      opacity: cardVis[i] ? 1 : 0,
                      transform: cardVis[i]
                        ? 'translateX(0) scale(1)'
                        : `translateX(${isLeft ? '-80px' : '80px'}) scale(0.90)`,
                      transition: 'background 0.5s ease, border-color 0.5s ease, box-shadow 0.5s ease, opacity 0.9s ease, transform 0.9s cubic-bezier(0.34,1.1,0.64,1)',
                    }}
                  >
                    {/* Card header */}
                    <div style={{ padding: '12px 14px 10px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                          <span style={{ fontSize: 18, filter: isOpen ? `drop-shadow(0 0 7px ${e.color}90)` : 'none', transition: 'filter 0.3s' }}>{e.icon}</span>
                          {e.active && (
                            <div style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                              <div style={{ width: 5, height: 5, borderRadius: '50%', background: '#c084fc', boxShadow: '0 0 6px #c084fc', animationName: 'pulse-glow', animationDuration: '1.4s', animationIterationCount: 'infinite', animationTimingFunction: 'step-end' }} />
                              <span style={{ fontSize: 8, color: '#c084fc', fontFamily: 'monospace' }}>LIVE</span>
                            </div>
                          )}
                        </div>
                        <span style={{ fontSize: 8, padding: '2px 7px', borderRadius: 5, background: `${e.color}15`, border: `1px solid ${e.color}30`, color: e.color, fontFamily: 'monospace' }}>{e.type}</span>
                      </div>
                      <p style={{ fontSize: 12, fontWeight: 800, color: '#fff', margin: '0 0 3px', lineHeight: 1.25 }}>{e.role}</p>
                      <p style={{ fontSize: 10, color: e.color, fontWeight: 600, margin: '0 0 2px' }}>{e.org}</p>
                      <p style={{ fontSize: 9, color: '#475569', fontFamily: 'monospace', margin: 0 }}>{e.period} · {e.duration}</p>
                    </div>

                    {/* Expanded detail — auto-revealed by openCards[i] */}
                    {openCards[i] && (
                      <div style={{ padding: '0 14px 13px', animation: 'fade-in 0.8s ease both' }}>
                        <div style={{ height: 1, background: `linear-gradient(${isLeft ? '90deg' : '270deg'}, ${e.color}40, transparent)`, marginBottom: 10 }} />
                        <p style={{ fontSize: 10.5, color: '#c084fc', lineHeight: 1.65, marginBottom: 10 }}>{e.desc}</p>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 5, marginBottom: 10 }}>
                          {e.highlights.map((h, hi) => (
                            <div key={hi} style={{ display: 'flex', alignItems: 'center', gap: 7, padding: '4px 9px', borderRadius: 7, background: `${e.color}07`, border: `1px solid ${e.color}18`, animation: `fade-in 0.3s ease ${hi*0.08}s both` }}>
                              <div style={{ width: 4, height: 4, borderRadius: '50%', background: e.color, boxShadow: `0 0 4px ${e.color}`, flexShrink: 0 }} />
                              <span style={{ fontSize: 10, color: '#cbd5e1' }}>{h}</span>
                            </div>
                          ))}
                        </div>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                          {e.skills.map((s, si) => (
                            <span key={s} style={{ padding: '2px 8px', borderRadius: 6, background: `${e.color}10`, border: `1px solid ${e.color}28`, color: e.color, fontSize: 9, fontWeight: 600, animation: `fade-in 0.25s ease ${si*0.06}s both` }}>{s}</span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* ── Arrow connector SVG ── */}
                {!isLast && (
                  <svg width="100%" height="48" viewBox="0 0 1000 50" preserveAspectRatio="none" style={{ display: 'block', overflow: 'visible' }}>
                    <defs>
                      <marker id={`ah${i}`} markerWidth="7" markerHeight="7" refX={arrowRefX} refY="3.5" orient="auto">
                        <polygon points={isLeft ? '0,0 7,3.5 0,7' : '7,0 0,3.5 7,7'} fill={nextColor} opacity="0.85" />
                      </marker>
                      <linearGradient id={`grad${i}`} x1={isLeft ? '0%' : '100%'} y1="0%" x2={isLeft ? '100%' : '0%'} y2="0%">
                        <stop offset="0%" stopColor={e.color} stopOpacity="0.7" />
                        <stop offset="100%" stopColor={nextColor} stopOpacity="0.7" />
                      </linearGradient>
                    </defs>

                    {/* Arrow path — draws in when arrowVis[i] triggers */}
                    <path
                      d={pathD} fill="none"
                      stroke={`url(#grad${i})`} strokeWidth="2" strokeLinecap="round"
                      strokeDasharray="220" strokeDashoffset={arrowVis[i] ? 0 : 220}
                      markerEnd={`url(#ah${i})`}
                      style={{ transition: 'stroke-dashoffset 1.1s cubic-bezier(0.22,1,0.36,1)' }}
                    />

                    {/* Traveling glowing dot — appears fresh when arrowVis[i] becomes true */}
                    {arrowVis[i] && (
                      <>
                        {/* Outer glow ring */}
                        <circle r="9" fill={e.color} opacity="0.18">
                          <animateMotion dur="1.1s" begin="0s" fill="freeze" path={pathD} />
                        </circle>
                        {/* Inner bright dot */}
                        <circle r="4.5" fill={e.color} opacity="0.95">
                          <animateMotion dur="1.1s" begin="0s" fill="freeze" path={pathD} />
                        </circle>
                      </>
                    )}
                  </svg>
                )}
              </div>
            )
          })}

          {/* Stats row at bottom */}
          <div className="exp-stats" style={{ display: 'flex', justifyContent: 'center', marginTop: 8, opacity: revealed ? 1 : 0, transition: 'opacity 0.6s ease 1.6s' }}>
            <div style={{ display: 'flex', gap: 24, padding: '10px 28px', borderRadius: 14, background: 'rgba(3,4,10,0.9)', border: '1px solid rgba(255,255,255,0.07)' }}>
              {[{ v:'5+', l:'Internships' },{ v:'2', l:'Active Now' },{ v:'30+', l:'Months Exp.' }].map(({ v, l }) => (
                <div key={l} style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 17, fontWeight: 900, color: '#60a5fa', fontFamily: 'monospace' }}>{v}</div>
                  <div style={{ fontSize: 8, color: '#475569', letterSpacing: '0.08em' }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ══════════════════════════════════════
   EDUCATION SECTION
══════════════════════════════════════ */
function EducationSection() {
  const [revealed, setRevealed] = useState(false)
  const [cgpa, setCgpa] = useState(0)
  const [scanPos, setScanPos] = useState(0)

  useEffect(() => {
    const t = setTimeout(() => setRevealed(true), 80)
    return () => clearTimeout(t)
  }, [])

  /* CGPA count-up 0 → 7.98 over 3 s */
  useEffect(() => {
    if (!revealed) return
    const duration = 3000
    const start = performance.now()
    let raf: number
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1)
      const ease = 1 - Math.pow(1 - p, 3)
      setCgpa(parseFloat((7.98 * ease).toFixed(2)))
      if (p < 1) raf = requestAnimationFrame(tick)
      else setCgpa(7.98)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [revealed])

  /* Scan-line loop */
  useEffect(() => {
    let raf: number
    const tick = (now: number) => { setScanPos((now / 3000) % 1); raf = requestAnimationFrame(tick) }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  const subjects = [
    'Machine Learning', 'Deep Learning', 'Computer Vision', 'NLP',
    'Python', 'Data Structures', 'Web Technologies', 'Statistics',
    'Neural Networks', 'Database Systems',
  ]

  const highlights = [
    { icon: '🏅', text: 'Consistent academic performance across all levels', color: '#f59e0b' },
    { icon: '🧠', text: 'Specialising in AI/ML — the future of tech', color: '#7c3aed' },
    { icon: '📈', text: 'Scored 96% & 100% in pre-university studies', color: '#7c3aed' },
    { icon: '🎯', text: 'Expected graduation: 2027 · 4-year B.Tech', color: '#818cf8' },
  ]

  return (
    <div className="edu-section section-root" style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden', padding: '24px 40px 16px' }}>

      <div style={{ position: 'absolute', top: -80, right: -80, width: 280, height: 280, borderRadius: '50%', background: 'radial-gradient(circle, rgba(245,158,11,0.07) 0%, transparent 70%)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: -60, left: -60, width: 220, height: 220, borderRadius: '50%', background: 'radial-gradient(circle, rgba(251,191,36,0.05) 0%, transparent 70%)', pointerEvents: 'none' }} />

      {/* Header */}
      <div style={{ opacity: revealed ? 1 : 0, transform: revealed ? 'translateY(0)' : 'translateY(-18px)', transition: 'all 0.6s ease', marginBottom: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
          <span style={{ fontSize: 10, color: '#f59e0b', letterSpacing: '0.3em', textTransform: 'uppercase', fontFamily: 'monospace' }}>02 / Education</span>
          <div style={{ flex: 1, height: 1, background: 'linear-gradient(90deg, rgba(245,158,11,0.4), transparent)' }} />
          <span style={{ fontSize: 9, color: '#475569', fontFamily: 'monospace', letterSpacing: '0.15em' }}>2020 – 2027</span>
        </div>
        <h2 style={{ fontSize: 'clamp(22px, 3.5vw, 38px)', fontWeight: 900, color: '#fff', lineHeight: 1.1, margin: 0 }}>
          <span style={{ background: 'linear-gradient(135deg, #f59e0b, #f97316)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Education</span>
          {' '}& Academic Path
        </h2>
      </div>

      {/* Two-column layout */}
      <div className="edu-grid" style={{ display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: 20, height: 'calc(100% - 90px)' }}>

        {/* LEFT — B.Tech holographic card */}
        <div className="edu-main-card" style={{
          position: 'relative', borderRadius: 22,
          background: 'radial-gradient(ellipse at 70% 20%, rgba(245,158,11,0.15) 0%, rgba(5,5,5,0.97) 65%)',
          border: '1.5px solid rgba(245,158,11,0.28)',
          boxShadow: '0 0 50px rgba(245,158,11,0.07), inset 0 0 40px rgba(245,158,11,0.03)',
          overflow: 'hidden', padding: '26px 24px',
          opacity: revealed ? 1 : 0,
          transform: revealed ? 'translateX(0)' : 'translateX(-28px)',
          transition: 'all 0.7s ease 0.15s',
        }}>
          {/* Scan line */}
          <div style={{
            position: 'absolute', left: 0, right: 0,
            top: `${scanPos * 100}%`, height: 2, pointerEvents: 'none',
            background: 'linear-gradient(90deg, transparent, rgba(245,158,11,0.45), transparent)',
            boxShadow: '0 0 14px rgba(245,158,11,0.35)',
          }} />
          {/* Corner brackets */}
          <div style={{ position: 'absolute', top: 12, left: 12, width: 18, height: 18, borderTop: '2px solid rgba(245,158,11,0.5)', borderLeft: '2px solid rgba(245,158,11,0.5)', pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', top: 12, right: 12, width: 18, height: 18, borderTop: '2px solid rgba(245,158,11,0.5)', borderRight: '2px solid rgba(245,158,11,0.5)', pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', bottom: 12, left: 12, width: 18, height: 18, borderBottom: '2px solid rgba(245,158,11,0.5)', borderLeft: '2px solid rgba(245,158,11,0.5)', pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', bottom: 12, right: 12, width: 18, height: 18, borderBottom: '2px solid rgba(245,158,11,0.5)', borderRight: '2px solid rgba(245,158,11,0.5)', pointerEvents: 'none' }} />

          <div style={{ position: 'relative', zIndex: 2 }}>
            {/* Badge */}
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 7, padding: '5px 13px', borderRadius: 20, background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.28)', marginBottom: 16 }}>
              <span style={{ fontSize: 12 }}>🎓</span>
              <span style={{ fontSize: 9, color: '#f59e0b', fontFamily: 'monospace', letterSpacing: '0.12em', textTransform: 'uppercase' }}>Currently Pursuing</span>
            </div>

            <h3 style={{ fontSize: 21, fontWeight: 900, color: '#fff', lineHeight: 1.15, marginBottom: 4 }}>B.Tech — CSE</h3>
            <p style={{ fontSize: 14, color: '#f59e0b', fontWeight: 700, marginBottom: 2 }}>Artificial Intelligence & Machine Learning</p>
            <p style={{ fontSize: 11, color: '#64748b', marginBottom: 3 }}>KG Reddy College of Engineering & Technology</p>
            <p style={{ fontSize: 10, color: '#475569', fontFamily: 'monospace', marginBottom: 20 }}>Hyderabad, Telangana · 2023 – 2027</p>

            {/* CGPA — big animated number */}
            <div className="edu-cgpa" style={{ display: 'flex', alignItems: 'flex-end', gap: 14, marginBottom: 20, padding: '14px 18px', borderRadius: 14, background: 'rgba(245,158,11,0.06)', border: '1px solid rgba(245,158,11,0.16)' }}>
              <div>
                <div style={{ fontSize: 9, color: '#64748b', fontFamily: 'monospace', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 4 }}>Current CGPA</div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 3 }}>
                  <span style={{ fontSize: 46, fontWeight: 900, color: '#f59e0b', fontFamily: 'monospace', lineHeight: 1, textShadow: '0 0 30px rgba(245,158,11,0.55)' }}>
                    {cgpa.toFixed(2)}
                  </span>
                  <span style={{ fontSize: 16, color: '#78350f', fontWeight: 700 }}>/10</span>
                </div>
              </div>
              <div className="edu-cgpa-bar" style={{ flex: 1, paddingBottom: 4 }}>
                <div style={{ height: 6, borderRadius: 6, background: 'rgba(255,255,255,0.05)', overflow: 'hidden', marginBottom: 6 }}>
                  <div style={{
                    height: '100%', borderRadius: 6,
                    background: 'linear-gradient(90deg, #f59e0b, #fbbf24)',
                    width: revealed ? '79.8%' : '0%',
                    transition: 'width 3s cubic-bezier(0.22,1,0.36,1) 0.4s',
                    boxShadow: '0 0 10px rgba(245,158,11,0.6)',
                  }} />
                </div>
                <div style={{ fontSize: 9, color: '#475569', fontFamily: 'monospace' }}>79.8 percentile</div>
              </div>
            </div>

            {/* Coursework tags */}
            <div style={{ fontSize: 9, color: '#475569', fontFamily: 'monospace', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 8 }}>Core Coursework</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
              {subjects.map((s, si) => (
                <span key={s} style={{
                  padding: '3px 9px', borderRadius: 7,
                  background: 'rgba(245,158,11,0.06)', border: '1px solid rgba(245,158,11,0.16)',
                  color: '#fcd34d', fontSize: 9, fontWeight: 500,
                  opacity: revealed ? 1 : 0,
                  transform: revealed ? 'translateY(0)' : 'translateY(8px)',
                  transition: `all 0.4s ease ${0.65 + si * 0.06}s`,
                }}>{s}</span>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT — Secondary cards + highlights */}
        <div className="edu-side" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>

          {/* Intermediate */}
          <div className="edu-sub-card" style={{
            borderRadius: 20, padding: '20px 22px', overflow: 'hidden',
            background: 'radial-gradient(ellipse at 0% 50%, rgba(245,158,11,0.1) 0%, rgba(5,5,5,0.97) 65%)',
            border: '1.5px solid rgba(245,158,11,0.2)',
            opacity: revealed ? 1 : 0,
            transform: revealed ? 'translateX(0)' : 'translateX(28px)',
            transition: 'all 0.7s ease 0.25s',
          }}>
            <div className="edu-sub-head" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
              <div>
                <div style={{ fontSize: 9, color: '#f59e0b', fontFamily: 'monospace', letterSpacing: '0.18em', textTransform: 'uppercase', marginBottom: 4 }}>Intermediate · MPC</div>
                <h3 style={{ fontSize: 16, fontWeight: 800, color: '#fff', margin: 0, lineHeight: 1.2 }}>Sri Sai Junior College</h3>
                <p style={{ fontSize: 10, color: '#475569', margin: '3px 0 0', fontFamily: 'monospace' }}>Narayanpet, Telangana · 2021–2023</p>
              </div>
              <div style={{ textAlign: 'right', flexShrink: 0 }}>
                <div style={{ fontSize: 9, color: '#64748b', marginBottom: 3 }}>Score</div>
                <div style={{ fontSize: 30, fontWeight: 900, color: '#f59e0b', fontFamily: 'monospace', lineHeight: 1, textShadow: '0 0 20px rgba(245,158,11,0.5)' }}>
                  96<span style={{ fontSize: 14, color: '#78350f' }}>%</span>
                </div>
              </div>
            </div>
            <div style={{ height: 4, borderRadius: 4, background: 'rgba(255,255,255,0.04)', overflow: 'hidden' }}>
              <div style={{
                height: '100%', borderRadius: 4,
                background: 'linear-gradient(90deg, #f59e0b, #fbbf24)',
                width: revealed ? '96%' : '0%',
                transition: 'width 2s cubic-bezier(0.22,1,0.36,1) 0.9s',
                boxShadow: '0 0 8px rgba(245,158,11,0.5)',
              }} />
            </div>
          </div>

          {/* Class X */}
          <div className="edu-classx" style={{
            borderRadius: 20, padding: '20px 22px', position: 'relative', overflow: 'hidden',
            background: 'radial-gradient(ellipse at 0% 50%, rgba(52,211,153,0.08) 0%, rgba(5,5,5,0.97) 65%)',
            border: '1.5px solid rgba(52,211,153,0.18)',
            opacity: revealed ? 1 : 0,
            transform: revealed ? 'translateX(0)' : 'translateX(28px)',
            transition: 'all 0.7s ease 0.4s',
          }}>
            <div style={{ position: 'absolute', top: 10, right: 12, display: 'flex', alignItems: 'center', gap: 4, padding: '3px 8px', borderRadius: 8, background: 'rgba(52,211,153,0.1)', border: '1px solid rgba(52,211,153,0.2)' }}>
              <span style={{ fontSize: 9 }}>⭐</span>
              <span style={{ fontSize: 8, color: '#34d399', fontFamily: 'monospace', letterSpacing: '0.1em' }}>PERFECT</span>
            </div>
            <div className="edu-sub-head" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
              <div>
                <div style={{ fontSize: 9, color: '#34d399', fontFamily: 'monospace', letterSpacing: '0.18em', textTransform: 'uppercase', marginBottom: 4 }}>Secondary · Class X</div>
                <h3 style={{ fontSize: 16, fontWeight: 800, color: '#fff', margin: 0, lineHeight: 1.2 }}>Little Star High School</h3>
                <p style={{ fontSize: 10, color: '#475569', margin: '3px 0 0', fontFamily: 'monospace' }}>Narayanpet, Telangana · 2020–2021</p>
              </div>
              <div style={{ textAlign: 'right', flexShrink: 0, marginTop: 20 }}>
                <div style={{ fontSize: 9, color: '#64748b', marginBottom: 3 }}>Score</div>
                <div style={{ fontSize: 30, fontWeight: 900, color: '#34d399', fontFamily: 'monospace', lineHeight: 1, textShadow: '0 0 20px rgba(52,211,153,0.5)' }}>
                  100<span style={{ fontSize: 14, color: '#065f46' }}>%</span>
                </div>
              </div>
            </div>
            <div style={{ height: 4, borderRadius: 4, background: 'rgba(255,255,255,0.04)', overflow: 'hidden' }}>
              <div style={{
                height: '100%', borderRadius: 4,
                background: 'linear-gradient(90deg, #7c3aed, #34d399)',
                width: revealed ? '100%' : '0%',
                transition: 'width 2s cubic-bezier(0.22,1,0.36,1) 1.1s',
                boxShadow: '0 0 8px rgba(52,211,153,0.5)',
              }} />
            </div>
          </div>

          {/* Academic highlights */}
          <div style={{
            flex: 1, borderRadius: 20, padding: '18px 22px',
            background: 'rgba(3,4,10,0.95)', border: '1px solid rgba(255,255,255,0.055)',
            opacity: revealed ? 1 : 0,
            transform: revealed ? 'translateY(0)' : 'translateY(18px)',
            transition: 'all 0.7s ease 0.55s',
          }}>
            <div style={{ fontSize: 9, color: '#475569', fontFamily: 'monospace', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 12 }}>Academic Highlights</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
              {highlights.map((item, i) => (
                <div key={i} style={{
                  display: 'flex', alignItems: 'center', gap: 10,
                  padding: '7px 12px', borderRadius: 10,
                  background: `${item.color}07`, border: `1px solid ${item.color}18`,
                  opacity: revealed ? 1 : 0,
                  transform: revealed ? 'translateX(0)' : 'translateX(12px)',
                  transition: `all 0.5s ease ${1.0 + i * 0.1}s`,
                }}>
                  <span style={{ fontSize: 14 }}>{item.icon}</span>
                  <span style={{ fontSize: 10, color: '#c084fc', lineHeight: 1.4 }}>{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ══════════════════════════════════════
   LEADERSHIP SECTION
══════════════════════════════════════ */
function LeadershipSection() {
  const [revealed, setRevealed] = useState(false)
  const [activeNode, setActiveNode] = useState<number | null>(null)
  const [terminalLine, setTerminalLine] = useState(0)
  const [orbitAngle, setOrbitAngle] = useState(0)
  const [counts, setCounts] = useState([0, 0, 0, 0, 0, 0])

  useEffect(() => {
    const t = setTimeout(() => setRevealed(true), 80)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    if (!revealed) return
    let i = 0
    const iv = setInterval(() => { i++; setTerminalLine(i); if (i >= 5) clearInterval(iv) }, 380)
    return () => clearInterval(iv)
  }, [revealed])

  useEffect(() => {
    let raf: number
    const tick = (now: number) => {
      setOrbitAngle((now / 1000 / 10 * 360) % 360)
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  /* Count-up animation for stat nodes */
  const nodeTargets = [20, 80, 200, 15, 10, 10]
  useEffect(() => {
    if (!revealed) return
    const duration = 3200
    const start = performance.now()
    let raf: number
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1)
      const ease = 1 - Math.pow(1 - p, 3)
      setCounts(nodeTargets.map(t => Math.floor(t * ease)))
      if (p < 1) raf = requestAnimationFrame(tick)
      else setCounts([...nodeTargets])
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [revealed])

  const responsibilities = [
    'Organized and managed 20+ student workshops & hackathons',
    'Led IKARUS Technical Fest with 80+ active participants',
    'Coordinated cross-functional teams and event logistics',
    'Mentored junior members on core AI/ML concepts',
    'Liaised with college administration and industry speakers',
  ]

  const nodes = [
    { target: 20,  suffix: '+',   sub: 'Workshops',         color: '#7c3aed', icon: '⚡' },
    { target: 80,  suffix: '+',   sub: 'Fest Participants',  color: '#818cf8', icon: '🎯' },
    { target: 200, suffix: '+',   sub: 'Students Reached',   color: '#7c3aed', icon: '👥' },
    { target: 15,  suffix: '+',   sub: 'Volunteers Led',     color: '#f59e0b', icon: '🔥' },
    { target: 10,  suffix: 'mo',  sub: 'Leadership Tenure',  color: '#f472b6', icon: '📅' },
    { target: 10,  suffix: '+',   sub: 'Events Executed',    color: '#c084fc', icon: '🏆' },
  ]

  const tags = ['Event Management', 'Team Coordination', 'Mentoring', 'Public Speaking', 'AI/ML Education']

  return (
    <div className="lead-section section-root" style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden', padding: '24px 40px 16px' }}>


      {/* Corner accent glows */}
      <div style={{ position: 'absolute', top: -80, left: -80, width: 260, height: 260, borderRadius: '50%', background: 'radial-gradient(circle, rgba(124,58,237,0.07) 0%, transparent 70%)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: -60, right: -60, width: 200, height: 200, borderRadius: '50%', background: 'radial-gradient(circle, rgba(129,140,248,0.06) 0%, transparent 70%)', pointerEvents: 'none' }} />

      {/* ── Header ── */}
      <div style={{ opacity: revealed ? 1 : 0, transform: revealed ? 'translateY(0)' : 'translateY(-18px)', transition: 'all 0.6s ease', marginBottom: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
          <span style={{ fontSize: 10, color: '#7c3aed', letterSpacing: '0.3em', textTransform: 'uppercase', fontFamily: 'monospace' }}>03 / Leadership</span>
          <div style={{ flex: 1, height: 1, background: 'linear-gradient(90deg, rgba(124,58,237,0.4), transparent)' }} />
          <span style={{ fontSize: 9, color: '#475569', fontFamily: 'monospace', letterSpacing: '0.15em' }}>Aug 2024 – Jun 2025</span>
        </div>
        <h2 style={{ fontSize: 'clamp(22px, 3.5vw, 38px)', fontWeight: 900, color: '#fff', lineHeight: 1.1, margin: 0 }}>
          <span style={{ background: 'linear-gradient(135deg, #7c3aed, #818cf8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Leadership</span>
          {' '}&amp; Roles
        </h2>
      </div>

      {/* ── Main Grid ── */}
      <div className="lead-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1.45fr', gap: 20, height: 'calc(100% - 90px)' }}>

        {/* LEFT COLUMN */}
        <div className="lead-left" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>

          {/* Command Center card */}
          <div className="lead-cmd" style={{
            position: 'relative', flex: 1, borderRadius: 22,
            background: 'radial-gradient(ellipse at 28% 24%, rgba(124,58,237,0.14) 0%, rgba(5,5,5,0.97) 68%)',
            border: '1.5px solid rgba(124,58,237,0.28)',
            boxShadow: '0 0 50px rgba(124,58,237,0.06), inset 0 0 40px rgba(124,58,237,0.03)',
            padding: '24px 22px', overflow: 'hidden',
            opacity: revealed ? 1 : 0,
            transform: revealed ? 'translateX(0)' : 'translateX(-28px)',
            transition: 'all 0.7s ease 0.15s',
          }}>

            {/* Orbital ring 1 */}
            <div style={{
              position: 'absolute', top: '50%', left: '50%',
              width: 220, height: 220, marginLeft: -110, marginTop: -110,
              borderRadius: '50%', border: '1px dashed rgba(124,58,237,0.18)', pointerEvents: 'none',
              transform: `rotate(${orbitAngle}deg)`,
            }}>
              <div style={{ position: 'absolute', top: -5, left: '50%', marginLeft: -5, width: 10, height: 10, borderRadius: '50%', background: '#7c3aed', boxShadow: '0 0 14px #7c3aed, 0 0 28px rgba(124,58,237,0.5)' }} />
            </div>

            {/* Orbital ring 2 */}
            <div style={{
              position: 'absolute', top: '50%', left: '50%',
              width: 150, height: 150, marginLeft: -75, marginTop: -75,
              borderRadius: '50%', border: '1px dashed rgba(129,140,248,0.14)', pointerEvents: 'none',
              transform: `rotate(${-orbitAngle * 1.4}deg)`,
            }}>
              <div style={{ position: 'absolute', bottom: -4, left: '50%', marginLeft: -4, width: 8, height: 8, borderRadius: '50%', background: '#818cf8', boxShadow: '0 0 10px #818cf8' }} />
            </div>

            {/* Scanning line */}
            <div style={{
              position: 'absolute', inset: 0, pointerEvents: 'none',
              background: `linear-gradient(180deg, transparent ${((orbitAngle / 360) * 100).toFixed(1)}%, rgba(124,58,237,0.04) ${((orbitAngle / 360) * 100 + 2).toFixed(1)}%, transparent ${((orbitAngle / 360) * 100 + 4).toFixed(1)}%)`,
            }} />

            {/* Role content */}
            <div style={{ position: 'relative', zIndex: 2 }}>
              {/* Completed badge */}
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 7, padding: '5px 13px', borderRadius: 20, background: 'rgba(100,116,139,0.1)', border: '1px solid rgba(100,116,139,0.28)', marginBottom: 14 }}>
                <svg width="10" height="10" viewBox="0 0 12 12" fill="none"><circle cx="6" cy="6" r="5.5" stroke="#64748b" strokeWidth="1"/><path d="M3.5 6.5L5 8L8.5 4.5" stroke="#64748b" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                <span style={{ fontSize: 9, color: '#64748b', fontFamily: 'monospace', letterSpacing: '0.12em', textTransform: 'uppercase' }}>Completed · Jun 2025</span>
              </div>

              <h3 style={{ fontSize: 20, fontWeight: 900, color: '#fff', lineHeight: 1.2, marginBottom: 4 }}>Head of Operations</h3>
              <p style={{ fontSize: 13, color: '#7c3aed', fontWeight: 700, marginBottom: 2 }}>College AI Club</p>
              <p style={{ fontSize: 10, color: '#475569', fontFamily: 'monospace', marginBottom: 14 }}>Aug 2024 – Jun 2025</p>

              {/* Tenure progress bar */}
              <div style={{ marginBottom: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                  <span style={{ fontSize: 9, color: '#475569', fontFamily: 'monospace', letterSpacing: '0.08em' }}>Tenure Progress</span>
                  <span style={{ fontSize: 9, color: '#7c3aed', fontFamily: 'monospace' }}>10 / 10 mo</span>
                </div>
                <div style={{ height: 4, borderRadius: 4, background: 'rgba(255,255,255,0.05)', overflow: 'hidden' }}>
                  <div style={{
                    height: '100%', borderRadius: 4,
                    background: 'linear-gradient(90deg, #7c3aed, #818cf8)',
                    width: revealed ? '100%' : '0%',
                    transition: 'width 1.4s cubic-bezier(0.22,1,0.36,1) 0.6s',
                    boxShadow: '0 0 8px rgba(124,58,237,0.6)',
                  }} />
                </div>
              </div>

              {/* Key highlight pills */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 14 }}>
                {[
                  { icon: '⚡', text: 'Drove 20+ workshops end-to-end', color: '#7c3aed' },
                  { icon: '🎯', text: 'Directed IKARUS fest — 80+ attendees', color: '#818cf8' },
                  { icon: '👥', text: 'Mentored 200+ students in AI/ML', color: '#7c3aed' },
                ].map((item, i) => (
                  <div key={i} style={{
                    display: 'flex', alignItems: 'center', gap: 8,
                    padding: '5px 10px', borderRadius: 10,
                    background: `${item.color}08`,
                    border: `1px solid ${item.color}20`,
                    opacity: revealed ? 1 : 0,
                    transform: revealed ? 'translateX(0)' : 'translateX(-10px)',
                    transition: `all 0.5s ease ${0.8 + i * 0.12}s`,
                  }}>
                    <span style={{ fontSize: 12 }}>{item.icon}</span>
                    <span style={{ fontSize: 10, color: '#c084fc', lineHeight: 1.4 }}>{item.text}</span>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {tags.map(tag => (
                  <span key={tag} style={{ padding: '3px 10px', borderRadius: 8, background: 'rgba(124,58,237,0.07)', border: '1px solid rgba(124,58,237,0.18)', color: '#6ee7b7', fontSize: 9, fontWeight: 600, letterSpacing: '0.04em' }}>{tag}</span>
                ))}
              </div>
            </div>
          </div>

          {/* IKARUS card */}
          <div className="lead-ikarus" style={{
            borderRadius: 18,
            background: 'linear-gradient(135deg, rgba(232,121,249,0.1) 0%, rgba(5,5,5,0.97) 80%)',
            border: '1px solid rgba(232,121,249,0.22)',
            padding: '14px 18px',
            opacity: revealed ? 1 : 0,
            transform: revealed ? 'translateX(0)' : 'translateX(-28px)',
            transition: 'all 0.7s ease 0.35s',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
              <div style={{ fontSize: 22 }}>🚀</div>
              <div>
                <p style={{ fontSize: 13, fontWeight: 800, color: '#fff', margin: 0 }}>IKARUS Technical Fest</p>
                <p style={{ fontSize: 9, color: '#7c3aed', fontFamily: 'monospace', letterSpacing: '0.1em', margin: 0 }}>National · 80+ Participants · 15+ Volunteers</p>
              </div>
            </div>
            <p style={{ fontSize: 11, color: '#64748b', lineHeight: 1.65, margin: 0 }}>
              Spearheaded planning & execution of the college&apos;s premier tech festival — coordinating 15+ volunteers across 10+ events.
            </p>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="lead-right" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>

          {/* Stats nodes */}
          <div className="lead-nodes" style={{
            display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10,
            opacity: revealed ? 1 : 0,
            transform: revealed ? 'translateY(0)' : 'translateY(18px)',
            transition: 'all 0.7s ease 0.3s',
          }}>
            {nodes.map((n, i) => (
              <div
                key={i}
                onMouseEnter={() => setActiveNode(i)}
                onMouseLeave={() => setActiveNode(null)}
                style={{
                  borderRadius: 16, textAlign: 'center', padding: '14px 8px', cursor: 'default',
                  background: activeNode === i
                    ? `radial-gradient(ellipse at 50% 0%, ${n.color}22 0%, rgba(5,5,5,0.97) 70%)`
                    : 'rgba(255,255,255,0.018)',
                  border: `1px solid ${activeNode === i ? n.color + '50' : 'rgba(255,255,255,0.055)'}`,
                  boxShadow: activeNode === i ? `0 0 28px ${n.color}18, inset 0 1px 0 ${n.color}20` : 'none',
                  transform: activeNode === i ? 'translateY(-3px) scale(1.04)' : 'scale(1)',
                  transition: 'all 0.28s cubic-bezier(0.34,1.56,0.64,1)',
                }}
              >
                <div style={{ fontSize: 18, marginBottom: 4, filter: activeNode === i ? `drop-shadow(0 0 6px ${n.color})` : 'none', transition: 'filter 0.3s' }}>{n.icon}</div>
                <div style={{ fontSize: 20, fontWeight: 900, color: n.color, lineHeight: 1, textShadow: activeNode === i ? `0 0 18px ${n.color}` : 'none', transition: 'text-shadow 0.3s', fontFamily: 'monospace' }}>
                  {counts[i]}{n.suffix}
                </div>
                <div style={{ fontSize: 9, color: '#475569', marginTop: 3, letterSpacing: '0.04em' }}>{n.sub}</div>
              </div>
            ))}
          </div>

          {/* Terminal */}
          <div className="lead-terminal" style={{
            flex: 1, borderRadius: 18,
            background: 'rgba(3,4,10,0.97)',
            border: '1px solid rgba(124,58,237,0.18)',
            boxShadow: 'inset 0 0 30px rgba(124,58,237,0.03)',
            padding: '14px 18px', fontFamily: 'monospace', overflow: 'hidden',
            opacity: revealed ? 1 : 0, transition: 'opacity 0.6s ease 0.5s',
          }}>
            {/* Title bar */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 12, paddingBottom: 10, borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#f472b6' }} />
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#f59e0b' }} />
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#7c3aed' }} />
              <span style={{ fontSize: 10, color: '#334155', marginLeft: 10, letterSpacing: '0.08em' }}>responsibilities.log</span>
              <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 4 }}>
                <div style={{ width: 5, height: 5, borderRadius: '50%', background: '#7c3aed', boxShadow: '0 0 6px #7c3aed', animationName: 'pulse-glow', animationDuration: '1.6s', animationIterationCount: 'infinite', animationTimingFunction: 'step-end' }} />
                <span style={{ fontSize: 9, color: '#7c3aed', letterSpacing: '0.1em' }}>LIVE</span>
              </div>
            </div>

            {/* Prompt line */}
            <div style={{ fontSize: 10, color: '#334155', marginBottom: 10 }}>
              <span style={{ color: '#7c3aed' }}>akshitha</span>
              <span style={{ color: '#475569' }}>@ai-club</span>
              <span style={{ color: '#334155' }}>:~$</span>
              <span style={{ color: '#64748b' }}> cat responsibilities.log</span>
            </div>

            {/* Lines */}
            {responsibilities.map((r, i) => (
              <div key={i} style={{
                display: 'flex', gap: 8, marginBottom: 9, alignItems: 'flex-start',
                opacity: i < terminalLine ? 1 : 0,
                transform: i < terminalLine ? 'translateX(0)' : 'translateX(-12px)',
                transition: 'all 0.35s ease',
              }}>
                <span style={{ color: '#7c3aed', fontSize: 11, flexShrink: 0, marginTop: 1 }}>▸</span>
                <span style={{ fontSize: 11, color: '#c084fc', lineHeight: 1.55 }}>{r}</span>
              </div>
            ))}

            {/* Blinking cursor */}
            {terminalLine >= responsibilities.length && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 4 }}>
                <span style={{ fontSize: 10, color: '#334155' }}>
                  <span style={{ color: '#7c3aed' }}>akshitha</span>
                  <span style={{ color: '#475569' }}>@ai-club</span>
                  <span style={{ color: '#334155' }}>:~$</span>
                </span>
                <span style={{ display: 'inline-block', width: 7, height: 13, background: '#7c3aed', opacity: 0.85, verticalAlign: 'middle', animationName: 'pulse-glow', animationDuration: '0.9s', animationIterationCount: 'infinite', animationTimingFunction: 'step-end' }} />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

/* ══════════════════════════════════════
   PROJECTS SECTION  ——  Quantum Orb Field
══════════════════════════════════════ */
function ProjectsSection() {
  const [active,   setActive]   = useState<number | null>(null)
  const [hovered,  setHovered]  = useState<number | null>(null)
  const [panelKey, setPanelKey] = useState(0)
  const [revealed, setRevealed] = useState(false)
  const [tab,      setTab]      = useState<'brief'|'modules'|'stack'>('brief')
  const panelRef = useRef<HTMLDivElement>(null)

  /* Each orb: position as % of field, size px, float & morph timing */
  const BLOB_META = [
    { x: 13, y: 17, sz: 106, fd: 5.8, fDl: 0.0, md: 7.2, mDl: 0.0 },
    { x: 40, y: 36, sz:  96, fd: 7.1, fDl: 1.4, md: 8.5, mDl: 1.8 },
    { x: 16, y: 66, sz:  92, fd: 6.3, fDl: 2.7, md: 6.8, mDl: 3.1 },
    { x: 67, y: 14, sz:  99, fd: 8.0, fDl: 0.9, md: 9.2, mDl: 0.5 },
    { x: 56, y: 64, sz:  86, fd: 5.5, fDl: 3.5, md: 7.5, mDl: 4.0 },
    { x: 80, y: 40, sz:  90, fd: 6.8, fDl: 1.8, md: 8.0, mDl: 2.2 },
    { x: 35, y: 83, sz:  83, fd: 7.4, fDl: 2.2, md: 6.5, mDl: 1.1 },
    { x: 80, y: 78, sz:  88, fd: 6.6, fDl: 0.5, md: 7.8, mDl: 1.6 },
    { x: 38, y: 12, sz:  88, fd: 6.2, fDl: 1.9, md: 8.1, mDl: 0.8 },
  ]

  const projs = [
    { id:1, title:'Style AI',              emoji:'👗', date:'Feb 2026',      color:'#ec4899', status:'DEPLOYED', type:'AI / ML',
      tech:['React','Groq LLaMA 3.3','Gemini Vision','IBM AI','Python','Flask'],
      role:'Lead Developer & AI Engineer',
      duration:'~6 weeks · Feb 2026',
      problem:'People struggle with dressing sense — we buy clothes randomly without knowing if they will actually look good on us.',
      solution:'Upload your photo and the AI analyses your face structure, hair type, body shape and skin tone — then recommends the exact dress styles that suit you best.',
      outcome:'Deployed live AI fashion assistant handling real-time photo analysis across 3 AI models simultaneously.',
      highlights:['Integrated Gemini Vision for body structure & skin tone detection','Built personalised recommendation engine layering IBM AI + Groq LLaMA 3.3','Served all models via a single Flask API with sub-2s response time'],
      features:['Face structure & skin tone detection','Body shape & hair type analysis','Personalised dress-style recommendations','Real-time AI photo processing','Fashion engine powered by Gemini Vision'],
      impact:'Personalised AI fashion for everyone' },
    { id:2, title:'Vaani AI',              emoji:'🎙️', date:'2026',           color:'#818cf8', status:'ACTIVE',   type:'NLP / Voice',
      tech:['React','Python','Whisper','Flask','NLP'],
      role:'Full Stack + NLP Engineer',
      duration:'Ongoing · 2026',
      problem:'Low-literacy and non-English speaking citizens struggle to fill government forms online.',
      solution:'A multilingual voice platform that lets users fill government forms through speech in their native language — no typing needed.',
      outcome:'Enabling frictionless government form filling for non-English citizens through voice alone.',
      highlights:['Integrated OpenAI Whisper for real-time multilingual speech-to-text','Built NLP intent parser to map spoken phrases to government form fields','Designed zero-text UX — entire flow navigable without reading or typing'],
      features:['Voice-to-text in multiple Indian languages','Auto-fills government form fields','NLP-powered intent detection','Designed for low-literacy users','Real-time speech with Whisper'],
      impact:'Accessibility for non-English speakers' },
    { id:3, title:'Tribal Mart',           emoji:'🧵', date:'Aug–Oct 2025',  color:'#f59e0b', status:'COMPLETE', type:'Full Stack',
      tech:['Next.js','Tailwind','MongoDB','Razorpay'],
      role:'Full Stack Developer',
      duration:'3 months · Aug–Oct 2025',
      problem:'Tribal artisans lack a platform to sell handmade products to a wider audience.',
      solution:'A full-stack e-commerce platform for tribal artisans with seller dashboards, product listings, cart, and integrated Razorpay checkout.',
      outcome:'End-to-end marketplace live with dual-role auth, product catalog, and payment processing.',
      highlights:['Implemented Razorpay checkout with real-time order status tracking','Built dual-role auth system for artisan sellers and buyers','Deployed with MongoDB Atlas + Next.js SSR for fast cold loads'],
      features:['Artisan seller dashboards','Product catalog with search & filters','Cart & wishlist functionality','Razorpay payment integration','Order tracking system'],
      impact:'Empowered tribal artisans digitally' },
    { id:4, title:'Scene Weaver',          emoji:'🎬', date:'Jan–Mar 2025',  color:'#a78bfa', status:'COMPLETE', type:'AI / Full Stack',
      tech:['React','Next.js','Groq LLM','WebSocket'],
      role:'AI + Full Stack Developer',
      duration:'3 months · Jan–Mar 2025',
      problem:'Collaborative screenwriting is chaotic — multiple writers produce drafts with clashing tone and style.',
      solution:'An AI scriptwriting platform that merges different writers\' drafts into cohesive scenes with consistent tone and style.',
      outcome:'Real-time AI screenwriting platform enabling multi-writer collaboration with zero style conflicts.',
      highlights:['Designed WebSocket sync for live multi-writer session management','Built LLM scene harmonisation pipeline using Groq API','Implemented export-ready screenplay formatting engine (Final Draft spec)'],
      features:['AI-powered scene harmonisation','Multi-writer real-time collaboration','WebSocket live sync','Tone & style consistency engine','Export-ready script formatting'],
      impact:'Streamlined collaborative screenwriting' },
    { id:5, title:'CodeZEN',               emoji:'💻', date:'Feb–Apr 2025',  color:'#34d399', status:'COMPLETE', type:'EdTech',
      tech:['React','TailwindCSS','JSON Schema'],
      role:'Frontend + EdTech Developer',
      duration:'3 months · Feb–Apr 2025',
      problem:'Students learning web development need an interactive, self-paced environment with real coding practice.',
      solution:'An educational platform with interactive quizzes, structured learning paths, and a live in-browser code playground.',
      outcome:'Interactive learning platform with browser-based code execution and adaptive quiz engine.',
      highlights:['Built live in-browser sandbox running HTML/CSS/JS with real-time output','Designed adaptive quiz engine with JSON schema–driven learning paths','Created progress dashboard tracking per-module curriculum completion'],
      features:['Live browser-based code playground','Adaptive learning quizzes','Structured curriculum paths','Progress tracking dashboard','Peer learning community'],
      impact:'Peer-driven web development learning' },
    { id:6, title:'CraveCorner',           emoji:'🛒', date:'Oct–Nov 2025',  color:'#60a5fa', status:'COMPLETE', type:'Full Stack',
      tech:['React','Node.js','Express','SQLite3'],
      role:'Full Stack Developer · IntellioAI Internship',
      duration:'2 months · Oct–Nov 2025',
      problem:'Campus students have no dedicated marketplace to browse and order products within their college.',
      solution:'A student-focused e-commerce app with a full product catalog, wishlist, cart, and live order tracking built at IntellioAI.',
      outcome:'Campus-wide student marketplace shipped during internship at IntellioAI with full order lifecycle.',
      highlights:['Built RESTful Express API with SQLite3 serving product & order endpoints','Implemented real-time order tracking visible to both students and sellers','Delivered complete search, filter, cart & wishlist within a 2-month sprint'],
      features:['Product catalog with search & filters','Cart & wishlist management','Real-time order tracking','REST API backend with Express','SQLite3 database'],
      impact:'Campus marketplace for students' },
    { id:7, title:'Candidate Elimination', emoji:'🤖', date:'Nov 2025',      color:'#e879f9', status:'COMPLETE', type:'ML / Edu',
      tech:['Python','Streamlit'],
      role:'ML Developer & Educator',
      duration:'1 month · Nov 2025',
      problem:'ML students find the Candidate Elimination algorithm hard to grasp from theory alone.',
      solution:'An interactive Streamlit app that walks through the Candidate Elimination algorithm step by step on real weather datasets.',
      outcome:'Visual ML teaching tool deployed on Streamlit Cloud and used in classroom sessions.',
      highlights:['Animated step-by-step hypothesis space reduction with visual diffs','Applied to real weather datasets so learners see practical ML in action','Shareable via public Streamlit link — zero install needed for students'],
      features:['Step-by-step algorithm walkthrough','Interactive dataset input','Visual hypothesis space display','Applied on real weather datasets','Easy sharing via Streamlit'],
      impact:'ML visualisation tool for students' },
    { id:8, title:'medify',                emoji:'🩺', date:'2026',          color:'#2dd4bf', status:'COMPLETE', type:'AI / Healthcare',
      tech:['Python','Flask','React','Next.js','TypeScript','Pandas','NumPy','Scikit-learn','Tailwind CSS'],
      role:'Full Stack & ML Developer',
      duration:'2026',
      problem:'Healthcare datasets frequently suffer from missing patient values and poor data quality, hindering accurate analysis and clinical decisions.',
      solution:'HealthClean — a healthcare data cleaning & imputation platform powered by MissForest (Random Forest-based imputation) that identifies missing values, analyzes data quality, and intelligently imputes incomplete patient records.',
      outcome:'Automated end-to-end healthcare data cleaning with interactive before-and-after quality reports and seamless CSV/Excel export.',
      highlights:['Implemented MissForest (Random Forest-based imputation) for numeric and categorical patient data','Built a React/Next.js + TypeScript frontend paired with a Python Flask API backend','Generated before-and-after data quality reports with interactive visualizations'],
      features:['MissForest Random Forest-based imputation','Automated data analysis & data validation','Missing-value visualization & interactive charts','Numeric and categorical data imputation','Before-and-after quality reports','CSV and Excel upload and download'],
      impact:'Intelligent healthcare data cleaning & imputation' },
    { id:9, title:'OncoSense',             emoji:'🎗️', date:'2026',          color:'#f43f5e', status:'COMPLETE', type:'AI / Healthcare',
      tech:['Python','PyTorch','ResNet18','Streamlit','OpenCV','Pandas','NumPy','Scikit-learn','Grad-CAM'],
      role:'ML & Full Stack Developer',
      duration:'2026',
      problem:'Interpreting mammogram images accurately is complex and time-consuming, and lack of visual explainability limits clinician trust in AI-assisted screening.',
      solution:'An AI-powered healthcare web application using ResNet18 transfer learning on the CBIS-DDSM dataset to classify breast abnormalities as benign or malignant with Grad-CAM explainability.',
      outcome:'Delivered an end-to-end explainable mammogram screening platform with dedicated doctor and patient portals, robustness testing, and an integrated breast-health AI assistant.',
      highlights:['Implemented ResNet18 transfer learning trained on the CBIS-DDSM mammogram dataset','Integrated Grad-CAM heatmaps for explainable AI and visual prediction insights','Added robustness testing, subgroup analysis, and a breast-health AI assistant'],
      features:['ResNet18 transfer learning (CBIS-DDSM)','Grad-CAM explainable AI visualizations','Mammogram preprocessing & image-quality validation','Doctor & patient portals with screening reports','History & appointment management','Robustness testing, subgroup analysis & AI assistant'],
      impact:'Explainable AI-assisted breast cancer screening' },
  ]

  useEffect(() => { const t = setTimeout(() => setRevealed(true), 120); return () => clearTimeout(t) }, [])

  const pick = (i: number) => {
    if (active === i) { setActive(null); return }
    setActive(i)
    setTab('brief')
    setPanelKey(k => k + 1)
    // On stacked layouts the detail panel sits below the orb field — bring it into view.
    if (typeof window !== 'undefined' && window.matchMedia('(max-width: 1023px)').matches) {
      setTimeout(() => panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 120)
    }
  }

  const p = active !== null ? projs[active] : null

  const STATUS_DOT: Record<string, string> = { ACTIVE:'#4ade80', DEPLOYED:'#06b6d4', COMPLETE:'#818cf8' }

  return (
    <div className="proj-section section-root" style={{ width:'100%', height:'100%', display:'flex', flexDirection:'column', overflow:'hidden', position:'relative', background:'#050505' }}>

      {/* ── Subtle edge vignette — stays behind content ── */}
      <div style={{ position:'absolute', inset:0, pointerEvents:'none', zIndex:0,
        background:'radial-gradient(ellipse 90% 90% at 50% 50%, transparent 50%, rgba(0,0,0,0.3) 100%)' }} />

      {/* ── Header ── */}
      <div style={{
        flexShrink:0, display:'flex', alignItems:'center', gap:10, padding:'12px 20px 9px',
        position:'relative', zIndex:2, flexWrap:'wrap', rowGap:4,
        opacity:revealed?1:0, transform:revealed?'none':'translateY(-10px)', transition:'all 0.5s ease',
      }}>
        <div style={{ display:'flex', alignItems:'center', gap:7 }}>
          <div style={{ width:5, height:5, borderRadius:'50%', background:'#a78bfa', boxShadow:'0 0 8px #a78bfa' }} />
          <span style={{ fontSize:8.5, color:'#a78bfa', letterSpacing:'0.35em', textTransform:'uppercase', fontFamily:'monospace' }}>05 / PROJECTS</span>
        </div>
        <div style={{ flex:1, height:1, background:'linear-gradient(90deg,rgba(167,139,250,0.25),transparent)' }} />
        <span style={{ fontSize:8, color:'#64748b', fontFamily:'monospace' }}>{projs.length} orbs · tap to explore</span>
      </div>

      {/* ── Body ── */}
      <div className="proj-body" style={{ flex:1, display:'flex', minHeight:0, overflow:'hidden', position:'relative', zIndex:2 }}>

        {/* ══ LEFT: Quantum Orb Field ══ */}
        <div className="proj-field" style={{ flex:'0 0 58%', position:'relative', overflow:'hidden' }}>

          {/* Soft background glows per orb */}
          {projs.map((proj, i) => {
            const m = BLOB_META[i]
            return (
              <div key={`glow-${i}`} className={`proj-glow proj-glow-${i}`} style={{
                position:'absolute',
                left:`${m.x}%`, top:`${m.y}%`,
                width: m.sz * 3, height: m.sz * 3,
                marginLeft: -m.sz * 1.5, marginTop: -m.sz * 1.5,
                borderRadius:'50%',
                background:`radial-gradient(circle, ${proj.color}${active === i ? '18' : '0a'} 0%, transparent 70%)`,
                pointerEvents:'none', transition:'background 0.6s ease',
              }} />
            )
          })}

          {/* SVG connection lines from active orb to others sharing tech */}
          {active !== null && (
            <svg style={{ position:'absolute', inset:0, width:'100%', height:'100%', pointerEvents:'none', zIndex:4 }}>
              {projs.map((proj, i) => {
                if (i === active) return null
                const from = BLOB_META[active]
                const to   = BLOB_META[i]
                const shared = projs[active].tech.some(t => proj.tech.includes(t))
                if (!shared) return null
                return (
                  <line key={i}
                    x1={`${from.x}%`} y1={`${from.y}%`}
                    x2={`${to.x}%`}   y2={`${to.y}%`}
                    stroke={projs[active].color} strokeWidth="0.8"
                    strokeOpacity="0.22" strokeDasharray="4 6"
                    style={{ animation:'fade-in 0.6s ease both' }}
                  />
                )
              })}
            </svg>
          )}

          {/* ══ Floating morphing orbs ══ */}
          {projs.map((proj, i) => {
            const m    = BLOB_META[i]
            const isAc = active  === i
            const isHv = hovered === i
            return (
              /* Float wrapper — handles vertical drift */
              <div key={proj.id} className={`proj-orb proj-orb-${i}`} style={{
                position:'absolute', left:`${m.x}%`, top:`${m.y}%`,
                zIndex: isAc ? 20 : isHv ? 15 : 8,
                animationName:'float-bob',
                animationDuration:`${m.fd}s`,
                animationDelay:`${m.fDl}s`,
                animationTimingFunction:'ease-in-out',
                animationIterationCount:'infinite',
                animationDirection:'alternate',
                animationFillMode:'both',
              }}>
                {/* Pulsing rings on active */}
                {isAc && ([0,1,2] as const).map(ri => (
                  <div key={ri} style={{
                    position:'absolute',
                    top:'50%', left:'50%',
                    width: m.sz + ri * 22,
                    height: m.sz + ri * 22,
                    marginLeft: -(m.sz + ri * 22) / 2,
                    marginTop:  -(m.sz + ri * 22) / 2,
                    borderRadius:'50%',
                    border:`${1.2 - ri * 0.3}px solid ${proj.color}${ri === 0 ? '55' : ri === 1 ? '28' : '12'}`,
                    animationName:'ping-ring',
                    animationDuration:'2s',
                    animationDelay:`${ri * 0.65}s`,
                    animationTimingFunction:'ease-out',
                    animationIterationCount:'infinite',
                    pointerEvents:'none',
                  }} />
                ))}

                {/* The orb itself — morphs border-radius */}
                <div
                  onClick={() => pick(i)}
                  onMouseEnter={() => setHovered(i)}
                  onMouseLeave={() => setHovered(null)}
                  style={{
                    width: m.sz, height: m.sz,
                    transform: `translate(-50%,-50%) scale(${isAc ? 1.16 : isHv ? 1.08 : 1})`,
                    transition:'transform 0.4s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.4s ease',
                    borderRadius:'60% 40% 30% 70% / 60% 30% 70% 40%',
                    background:`radial-gradient(circle at 30% 28%, ${proj.color}ee 0%, ${proj.color}88 35%, ${proj.color}33 65%, ${proj.color}08 90%)`,
                    boxShadow: isAc
                      ? `0 0 0 2px ${proj.color}70, 0 0 36px ${proj.color}60, 0 0 72px ${proj.color}30, inset 0 0 24px ${proj.color}30`
                      : isHv
                        ? `0 0 0 1px ${proj.color}45, 0 0 28px ${proj.color}55, 0 0 56px ${proj.color}22`
                        : `0 0 18px ${proj.color}28, 0 0 38px ${proj.color}12`,
                    cursor:'pointer',
                    display:'flex', alignItems:'center', justifyContent:'center',
                    animationName:'morph-blob',
                    animationDuration:`${m.md}s`,
                    animationDelay:`${m.mDl}s`,
                    animationTimingFunction:'ease-in-out',
                    animationIterationCount:'infinite',
                    opacity: revealed ? 1 : 0,
                    animationFillMode: revealed ? 'none' : 'both',
                  }}
                >
                  <span style={{
                    fontSize: m.sz * 0.38, lineHeight:1, pointerEvents:'none',
                    filter:`drop-shadow(0 2px 10px ${proj.color}aa)`,
                    transform: `translate(${isAc ? '0' : '0'}, -2px)`,
                    transition:'transform 0.3s ease',
                  }}>{proj.emoji}</span>
                </div>

                {/* Floating label — always visible */}
                <div className="proj-orb-label" style={{
                  position:'absolute', bottom:`calc(100% - ${m.sz * 0.38}px)`,
                  left:'50%', transform:'translateX(-50%)',
                  textAlign:'center', pointerEvents:'none', whiteSpace:'nowrap',
                  opacity: revealed ? 1 : 0,
                  transition:'opacity 0.4s ease',
                }}>
                  <div style={{
                    fontSize: isAc ? 13 : isHv ? 12.5 : 11.5,
                    fontWeight:800, color:'#fff', letterSpacing:'0.01em',
                    textShadow: isAc
                      ? `0 0 18px ${proj.color}, 0 0 36px ${proj.color}90`
                      : `0 0 10px ${proj.color}80, 0 0 20px ${proj.color}40`,
                    marginBottom:3,
                    transition:'font-size 0.25s ease, text-shadow 0.25s ease',
                  }}>{proj.title}</div>
                  <div style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:4 }}>
                    <div style={{ width:4, height:4, borderRadius:'50%', background: STATUS_DOT[proj.status] || '#818cf8',
                      boxShadow:`0 0 5px ${STATUS_DOT[proj.status]}`,
                      ...(proj.status !== 'COMPLETE' ? { animationName:'pulse-glow', animationDuration:'1.4s', animationIterationCount:'infinite', animationTimingFunction:'ease-in-out' } : {}),
                    }} />
                    <span style={{ fontSize:7.5, color: STATUS_DOT[proj.status], fontFamily:'monospace', letterSpacing:'0.15em' }}>{proj.status}</span>
                  </div>
                </div>
              </div>
            )
          })}

          {/* Hint when nothing selected */}
          {active === null && revealed && (
            <div style={{
              position:'absolute', bottom:18, left:'50%', transform:'translateX(-50%)',
              fontSize:9.5, color:'#94a3b8', fontFamily:'monospace', letterSpacing:'0.2em',
              textTransform:'uppercase', whiteSpace:'nowrap',
              animation:'fade-in 0.8s ease 0.8s both',
            }}>click an orb →</div>
          )}
        </div>

        {/* ══ RIGHT: Project detail panel ══ */}
        <div className="proj-panel" ref={panelRef} style={{
          flex:1, display:'flex', flexDirection:'column',
          borderLeft:'1px solid rgba(255,255,255,0.08)',
          overflow:'hidden', position:'relative',
          background:'rgba(5,5,15,0.6)',
        }}>
          {p === null ? (
            /* Empty state */
            <div className="proj-empty" style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:20 }}>
              <div style={{
                width:72, height:72, borderRadius:'50%',
                border:'1px solid rgba(167,139,250,0.25)',
                display:'flex', alignItems:'center', justifyContent:'center',
                animationName:'spin', animationDuration:'14s',
                animationTimingFunction:'linear', animationIterationCount:'infinite',
              }}>
                <div style={{ width:48, height:48, borderRadius:'50%', border:'1px dashed rgba(167,139,250,0.15)',
                  animationName:'spin', animationDuration:'8s',
                  animationTimingFunction:'linear', animationIterationCount:'infinite', animationDirection:'reverse',
                }} />
              </div>
              <div style={{ textAlign:'center' }}>
                <p style={{ fontSize:11, color:'#cbd5e1', fontFamily:'monospace', letterSpacing:'0.18em', margin:'0 0 6px', textTransform:'uppercase' }}>
                  Select an orb
                </p>
                <p style={{ fontSize:9.5, color:'#64748b', fontFamily:'monospace', letterSpacing:'0.12em', margin:0 }}>
                  ← to explore projects
                </p>
              </div>
            </div>
          ) : (
            /* Detail panel */
            <div className="proj-detail" key={panelKey} style={{
              flex:1, display:'flex', flexDirection:'column', overflow:'hidden',
              animation:'reveal-right 0.4s cubic-bezier(0.22,1,0.36,1) both',
            }}>
              {/* Top accent */}
              <div style={{ height:2, background:`linear-gradient(90deg,${p.color},${p.color}40,transparent)`, flexShrink:0 }} />

              {/* Header */}
              <div style={{ padding:'14px 18px 10px', borderBottom:`1px solid ${p.color}15`, flexShrink:0 }}>
                <div style={{ display:'flex', alignItems:'center', gap:10, flexWrap:'wrap', rowGap:6 }}>
                  <span style={{ fontSize:36, filter:`drop-shadow(0 0 14px ${p.color}88)` }}>{p.emoji}</span>
                  <div style={{ flex:1, minWidth:0 }}>
                    <h3 style={{ fontSize:'clamp(16px,2.4vw,26px)', fontWeight:900, color:'#fff', margin:'0 0 3px', letterSpacing:'-0.02em', lineHeight:1 }}>{p.title}</h3>
                    <div style={{ display:'flex', alignItems:'center', gap:6 }}>
                      <div style={{ width:5, height:5, borderRadius:'50%', background: STATUS_DOT[p.status] || '#818cf8', boxShadow:`0 0 6px ${STATUS_DOT[p.status]}` }} />
                      <span style={{ fontSize:8, color: STATUS_DOT[p.status], fontFamily:'monospace', letterSpacing:'0.15em' }}>{p.status}</span>
                      <span style={{ fontSize:8, color:'#64748b' }}>·</span>
                      <span style={{ fontSize:8, color:'#94a3b8', fontFamily:'monospace' }}>{p.type}</span>
                      <span style={{ fontSize:8, color:'#64748b' }}>·</span>
                      <span style={{ fontSize:8, color:'#94a3b8', fontFamily:'monospace' }}>{p.date}</span>
                    </div>
                  </div>
                  <button onClick={() => setActive(null)} style={{
                    flexShrink:0, width:24, height:24, borderRadius:'50%',
                    background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.1)',
                    color:'#94a3b8', cursor:'pointer', fontSize:13, display:'flex', alignItems:'center', justifyContent:'center',
                  }}>×</button>
                </div>
                {/* Impact line */}
                <p style={{ fontSize:11, color:p.color, fontFamily:'monospace', margin:'8px 0 0', letterSpacing:'0.04em', fontWeight:600 }}>
                  ✦ {p.impact}
                </p>
              </div>

              {/* Tabs */}
              <div style={{ display:'flex', borderBottom:`1px solid ${p.color}30`, flexShrink:0 }}>
                {(['brief','modules','stack'] as const).map(t => (
                  <button key={t} onClick={() => setTab(t)} style={{
                    flex:1, padding:'8px 0', fontSize:9, fontFamily:'monospace',
                    letterSpacing:'0.15em', textTransform:'uppercase', cursor:'pointer',
                    background:'transparent', border:'none',
                    borderBottom: tab === t ? `2px solid ${p.color}` : '2px solid transparent',
                    color: tab === t ? p.color : '#64748b',
                    transition:'all 0.2s ease',
                  }}>{t}</button>
                ))}
              </div>

              {/* Tab content */}
              <div className="proj-tab-content" style={{ flex:1, overflowY:'auto', padding:'14px 18px', display:'flex', flexDirection:'column', gap:10 }}>

                {tab === 'brief' && (
                  <>
                    {/* Role + Duration row */}
                    <div style={{ display:'flex', gap:8, animation:'reveal-up 0.28s ease both' }}>
                      <div style={{ flex:1, padding:'9px 12px', borderRadius:8, background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.10)' }}>
                        <span style={{ fontSize:8, color:'#94a3b8', fontFamily:'monospace', letterSpacing:'0.18em', textTransform:'uppercase', fontWeight:700 }}>Role</span>
                        <p style={{ fontSize:10.5, color:'#e2e8f0', lineHeight:1.5, margin:'5px 0 0', fontWeight:600 }}>{p.role}</p>
                      </div>
                      <div style={{ minWidth:90, padding:'9px 12px', borderRadius:8, background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.10)', textAlign:'center' }}>
                        <span style={{ fontSize:8, color:'#94a3b8', fontFamily:'monospace', letterSpacing:'0.18em', textTransform:'uppercase', fontWeight:700 }}>Duration</span>
                        <p style={{ fontSize:10, color:p.color, lineHeight:1.5, margin:'5px 0 0', fontWeight:700, fontFamily:'monospace' }}>{p.duration}</p>
                      </div>
                    </div>

                    {/* Problem */}
                    <div style={{ padding:'10px 13px', borderRadius:8, background:'rgba(239,68,68,0.08)', border:'1px solid rgba(239,68,68,0.22)', animation:'reveal-up 0.32s ease 0.04s both' }}>
                      <span style={{ fontSize:8, color:'#f87171', fontFamily:'monospace', letterSpacing:'0.2em', textTransform:'uppercase', fontWeight:700 }}>Problem</span>
                      <p style={{ fontSize:11, color:'#e2e8f0', lineHeight:1.7, margin:'6px 0 0' }}>{p.problem}</p>
                    </div>

                    {/* Solution */}
                    <div style={{ padding:'10px 13px', borderRadius:8, background:`${p.color}12`, border:`1px solid ${p.color}30`, animation:'reveal-up 0.32s ease 0.08s both' }}>
                      <span style={{ fontSize:8, color:p.color, fontFamily:'monospace', letterSpacing:'0.2em', textTransform:'uppercase', fontWeight:700 }}>Solution</span>
                      <p style={{ fontSize:11, color:'#f1f5f9', lineHeight:1.7, margin:'6px 0 0' }}>{p.solution}</p>
                    </div>

                    {/* Outcome */}
                    <div style={{ padding:'10px 13px', borderRadius:8, background:'rgba(52,211,153,0.07)', border:'1px solid rgba(52,211,153,0.25)', animation:'reveal-up 0.32s ease 0.12s both' }}>
                      <span style={{ fontSize:8, color:'#34d399', fontFamily:'monospace', letterSpacing:'0.2em', textTransform:'uppercase', fontWeight:700 }}>Outcome</span>
                      <p style={{ fontSize:11, color:'#f1f5f9', lineHeight:1.7, margin:'6px 0 0' }}>{p.outcome}</p>
                    </div>

                    {/* Highlights */}
                    <div style={{ padding:'10px 13px', borderRadius:8, background:'rgba(255,255,255,0.03)', border:`1px solid ${p.color}25`, animation:'reveal-up 0.32s ease 0.16s both' }}>
                      <span style={{ fontSize:8, color:p.color, fontFamily:'monospace', letterSpacing:'0.2em', textTransform:'uppercase', fontWeight:700 }}>Highlights</span>
                      <div style={{ display:'flex', flexDirection:'column', gap:6, marginTop:8 }}>
                        {p.highlights.map((h, hi) => (
                          <div key={hi} style={{ display:'flex', gap:8, alignItems:'flex-start', animation:`fade-in 0.25s ease ${0.18 + hi*0.07}s both` }}>
                            <span style={{ color:p.color, fontFamily:'monospace', fontSize:10, fontWeight:700, flexShrink:0, marginTop:1 }}>▹</span>
                            <span style={{ fontSize:10.5, color:'#cbd5e1', lineHeight:1.55 }}>{h}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </>
                )}

                {tab === 'modules' && (
                  <div style={{ display:'flex', flexDirection:'column', gap:5, animation:'reveal-up 0.35s ease both' }}>
                    {p.features.map((f, fi) => (
                      <div key={fi} style={{
                        display:'flex', alignItems:'center', gap:8,
                        padding:'7px 11px', borderRadius:7,
                        background:`${p.color}11`, border:`1px solid ${p.color}30`,
                        animation:`fade-in 0.3s ease ${fi*0.06}s both`,
                      }}>
                        <span style={{ fontSize:10, color:p.color, fontFamily:'monospace', flexShrink:0, fontWeight:700 }}>{String(fi+1).padStart(2,'0')}</span>
                        <div style={{ width:1, height:14, background:`${p.color}30`, flexShrink:0 }} />
                        <span style={{ fontSize:10.5, color:'#f1f5f9', lineHeight:1.35 }}>{f}</span>
                      </div>
                    ))}
                  </div>
                )}

                {tab === 'stack' && (
                  <div style={{ display:'flex', flexWrap:'wrap', gap:8, animation:'reveal-up 0.35s ease both' }}>
                    {p.tech.map((t, ti) => (
                      <div key={t} style={{
                        padding:'10px 14px', borderRadius:10,
                        background:`${p.color}18`, border:`1px solid ${p.color}45`,
                        display:'flex', flexDirection:'column', alignItems:'center', gap:3,
                        animation:`scale-in 0.3s ease ${ti*0.07}s both`,
                        minWidth:64,
                      }}>
                        <div style={{ width:6, height:6, borderRadius:'50%', background:p.color, boxShadow:`0 0 7px ${p.color}` }} />
                        <span style={{ fontSize:9.5, color:p.color, fontWeight:700, fontFamily:'monospace', textAlign:'center' }}>{t}</span>
                      </div>
                    ))}
                  </div>
                )}

              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

/* ══════════════════════════════════════
   SKILLS SECTION
══════════════════════════════════════ */
function SkillsSection() {
  const GROUPS = [
    { cat: 'Languages',      emoji: '⌨',  color: '#818cf8', skills: [{ name: 'Python', level: 88 }, { name: 'JavaScript', level: 82 }, { name: 'Java', level: 68 }, { name: 'HTML / CSS', level: 90 }] },
    { cat: 'Frontend',       emoji: '🎨', color: '#7c3aed', skills: [{ name: 'React', level: 85 }, { name: 'Next.js', level: 82 }, { name: 'TailwindCSS', level: 88 }, { name: 'TypeScript', level: 70 }] },
    { cat: 'Backend & DB',   emoji: '🗄',  color: '#7c3aed', skills: [{ name: 'Flask', level: 80 }, { name: 'Node / Express', level: 74 }, { name: 'MongoDB', level: 72 }] },
    { cat: 'AI & ML',        emoji: '🧠', color: '#f59e0b', skills: [{ name: 'scikit-learn', level: 78 }, { name: 'Groq / LLaMA', level: 80 }, { name: 'Whisper NLP', level: 74 }, { name: 'Gemini API', level: 72 }] },
    { cat: 'Cloud & DevOps', emoji: '☁',  color: '#60a5fa', skills: [{ name: 'Vercel', level: 85 }, { name: 'Render', level: 78 }, { name: 'GitHub', level: 88 }] },
    { cat: 'Automation',     emoji: '⚡', color: '#f472b6', skills: [{ name: 'n8n', level: 72 }, { name: 'Apollo', level: 70 }, { name: 'Workflow Automation', level: 68 }] },
  ]

  const [activeIdx, setActiveIdx] = useState(0)
  const [skillsKey, setSkillsKey] = useState(0)
  const [barVis, setBarVis] = useState<boolean[]>(GROUPS[0].skills.map(() => false))
  const scanRef = useRef<HTMLDivElement>(null)
  const N = GROUPS.length
  const CX = 200, CY = 200, R = 130

  const selectCategory = (i: number) => {
    if (i === activeIdx) return
    setActiveIdx(i)
    setSkillsKey(k => k + 1)
  }

  // animate bars whenever skillsKey changes (or on first mount at 0)
  useEffect(() => {
    const group = GROUPS[activeIdx]
    setBarVis(group.skills.map(() => false))
    const timers = group.skills.map((_, i) =>
      setTimeout(() => setBarVis(p => { const n = [...p]; n[i] = true; return n }), 350 + i * 220)
    )
    return () => timers.forEach(clearTimeout)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [skillsKey, activeIdx])

  // scan line — direct DOM mutation to avoid React re-render
  useEffect(() => {
    const el = scanRef.current
    if (!el) return
    let raf: number
    const loop = (ts: number) => {
      const pct = ((ts * 0.018) % 115) - 5
      el.style.top = `${pct}%`
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [])

  const ag = GROUPS[activeIdx]
  const avgLevel = Math.round(ag.skills.reduce((s, sk) => s + sk.level, 0) / ag.skills.length)
  const topSkill = ag.skills.reduce((a, b) => a.level > b.level ? a : b)

  // deterministic star positions
  const stars = Array.from({ length: 48 }, (_, i) => ({
    x: (i * 137.508) % 400,
    y: (i * 97.3 + 50) % 400,
    r: i % 5 === 0 ? 1.4 : 0.7,
    op: 0.15 + (i % 4) * 0.12,
  }))

  return (
    <div className="skills-section section-root" style={{ display: 'flex', height: 'calc(100vh - 116px)', background: '#050505', overflow: 'hidden', position: 'relative' }}>

      {/* LEFT: Constellation map */}
      <div className="skills-left" style={{ flex: '0 0 48%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative', padding: '24px 0' }}>

        {/* Section header */}
        <div className="skills-header" style={{ position: 'absolute', top: 28, left: 36, animation: 'fade-in 0.7s ease both' }}>
          <p style={{ fontSize: 10, color: '#7c3aed', letterSpacing: '0.22em', textTransform: 'uppercase', fontWeight: 700, margin: '0 0 4px' }}>06 / Skills</p>
          <h2 style={{ fontSize: 24, fontWeight: 900, color: '#f1f5f9', letterSpacing: '-0.03em', margin: 0, lineHeight: 1.1 }}>
            Tech{' '}
            <span className="about-shimmer-text">
              Constellation
            </span>
          </h2>
          <p style={{ fontSize: 11, color: '#cbd5e1', margin: '5px 0 0', fontFamily: 'monospace' }}>click a node to explore</p>
        </div>

        {/* SVG galaxy map */}
        <svg className="skills-svg" viewBox="0 0 400 400" style={{ width: 360, height: 360 }}>
          <defs>
            {GROUPS.map((g, i) => (
              <radialGradient key={i} id={`sg${i}`} cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor={g.color} stopOpacity="0.65" />
                <stop offset="100%" stopColor={g.color} stopOpacity="0" />
              </radialGradient>
            ))}
          </defs>

          {/* Starfield */}
          {stars.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="white" opacity={s.op} />)}

          {/* Outer orbit ring */}
          <circle cx={CX} cy={CY} r={R} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth={1} strokeDasharray="3 9" />

          {/* Connection lines + animated particles */}
          {GROUPS.map((g, i) => {
            const angle = (i * 2 * Math.PI) / N - Math.PI / 2
            const nx = CX + R * Math.cos(angle)
            const ny = CY + R * Math.sin(angle)
            const isActive = activeIdx === i
            const pathD = `M ${CX} ${CY} L ${nx} ${ny}`
            return (
              <g key={i}>
                <line x1={CX} y1={CY} x2={nx} y2={ny}
                  stroke={isActive ? g.color : 'rgba(255,255,255,0.07)'}
                  strokeWidth={isActive ? 1.6 : 0.8}
                  style={{ transition: 'stroke 0.45s ease, stroke-width 0.45s ease' }}
                />
                {isActive && (
                  <>
                    <circle r={4.5} fill={g.color} opacity={0.85}>
                      <animateMotion dur="1.9s" repeatCount="indefinite" path={pathD} />
                    </circle>
                    <circle r={2} fill="white" opacity={0.9}>
                      <animateMotion dur="1.9s" repeatCount="indefinite" begin="0.65s" path={pathD} />
                    </circle>
                  </>
                )}
              </g>
            )
          })}

          {/* Center CORE node */}
          <circle cx={CX} cy={CY} r={29} fill="#050505"
            stroke={ag.color} strokeWidth={1.6}
            style={{ filter: `drop-shadow(0 0 9px ${ag.color}77)`, transition: 'stroke 0.45s ease, filter 0.45s ease' }}
          />
          <circle cx={CX} cy={CY} r={20} fill={`${ag.color}18`} style={{ transition: 'fill 0.45s ease' }} />
          <text x={CX} y={CY + 1} textAnchor="middle" dominantBaseline="middle"
            fill={ag.color} fontSize={8} fontWeight={700} letterSpacing={1.5}
            style={{ transition: 'fill 0.45s ease' }}>CORE</text>

          {/* Category nodes */}
          {GROUPS.map((g, i) => {
            const angle = (i * 2 * Math.PI) / N - Math.PI / 2
            const nx = CX + R * Math.cos(angle)
            const ny = CY + R * Math.sin(angle)
            const isActive = activeIdx === i
            const labelY = ny > CY ? ny + 37 : ny - 28
            return (
              <g key={i} onClick={() => selectCategory(i)} style={{ cursor: 'pointer' }}>
                {/* glow halo */}
                {isActive && <circle cx={nx} cy={ny} r={33} fill={`url(#sg${i})`} opacity={0.8} />}
                {/* ripple ring when active */}
                {isActive && (
                  <circle cx={nx} cy={ny} r={23} fill="none" stroke={g.color} strokeWidth={1} opacity={0.4}>
                    <animate attributeName="r" values="22;36;22" dur="2.2s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.5;0;0.5" dur="2.2s" repeatCount="indefinite" />
                  </circle>
                )}
                {/* node ring */}
                <circle cx={nx} cy={ny} r={22} fill="#050505"
                  stroke={isActive ? g.color : 'rgba(255,255,255,0.38)'}
                  strokeWidth={isActive ? 2 : 1}
                  style={{ transition: 'stroke 0.45s ease, stroke-width 0.45s ease', filter: isActive ? `drop-shadow(0 0 11px ${g.color}aa)` : 'none' }}
                />
                {/* inner fill */}
                <circle cx={nx} cy={ny} r={15} fill={isActive ? `${g.color}33` : 'rgba(255,255,255,0.06)'} style={{ transition: 'fill 0.45s ease' }} />
                {/* emoji */}
                <text x={nx} y={ny + 1} textAnchor="middle" dominantBaseline="middle" fontSize={17} fill="white">{g.emoji}</text>
                {/* label */}
                <text x={nx} y={labelY} textAnchor="middle"
                  fill={isActive ? g.color : 'rgba(255,255,255,0.88)'}
                  fontSize={9} fontWeight={700}
                  style={{ transition: 'fill 0.45s ease' }}
                >{g.cat}</text>
              </g>
            )
          })}
        </svg>

        {/* Navigation dots */}
        <div style={{ display: 'flex', gap: 8, marginTop: 2 }}>
          {GROUPS.map((g, i) => (
            <div key={i} onClick={() => selectCategory(i)} style={{
              height: 6, width: activeIdx === i ? 22 : 6, borderRadius: 3,
              background: activeIdx === i ? g.color : 'rgba(255,255,255,0.12)',
              cursor: 'pointer', transition: 'all 0.35s ease',
            }} />
          ))}
        </div>
      </div>

      {/* VERTICAL DIVIDER */}
      <div className="skills-divider" style={{ width: 1, alignSelf: 'stretch', margin: '44px 0', background: 'linear-gradient(to bottom, transparent, rgba(255,255,255,0.09) 25%, rgba(255,255,255,0.09) 75%, transparent)' }} />

      {/* RIGHT: Skills detail */}
      <div className="skills-right" style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '32px 44px', position: 'relative', overflow: 'hidden' }}>

        {/* Animated scan line */}
        <div ref={scanRef} style={{
          position: 'absolute', left: 0, right: 0, height: 1, top: '0%',
          background: `linear-gradient(90deg, transparent 0%, ${ag.color}50 40%, ${ag.color}50 60%, transparent 100%)`,
          pointerEvents: 'none', zIndex: 2,
          transition: 'background 0.45s ease',
        }} />

        <div key={skillsKey} style={{ animation: 'fade-in 0.4s ease both' }}>
          {/* Category heading */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 26 }}>
            <div style={{
              width: 46, height: 46, borderRadius: 14, flexShrink: 0,
              background: `${ag.color}18`, border: `1.5px solid ${ag.color}44`,
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22,
              boxShadow: `0 0 24px ${ag.color}22`,
            }}>{ag.emoji}</div>
            <div>
              <p style={{ fontSize: 10, color: ag.color, letterSpacing: '0.2em', textTransform: 'uppercase', fontWeight: 700, margin: '0 0 2px', fontFamily: 'monospace' }}>
                {String(activeIdx + 1).padStart(2, '0')} / {N} categories
              </p>
              <h3 style={{ fontSize: 22, fontWeight: 900, color: '#f1f5f9', margin: 0, letterSpacing: '-0.02em' }}>{ag.cat}</h3>
            </div>
          </div>

          {/* Skill bars */}
          {ag.skills.map((sk, si) => (
            <div key={si} style={{ marginBottom: 17, animation: `reveal-up 0.5s ease ${si * 110}ms both` }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 7 }}>
                <span style={{ fontSize: 12, fontWeight: 700, color: '#cbd5e1', fontFamily: 'monospace' }}>{sk.name}</span>
                <span style={{ fontSize: 11, fontWeight: 900, color: ag.color, fontFamily: 'monospace', minWidth: 36, textAlign: 'right' }}>
                  {barVis[si] ? sk.level : 0}%
                </span>
              </div>
              <div style={{ height: 7, background: 'rgba(255,255,255,0.05)', borderRadius: 5, overflow: 'hidden', position: 'relative' }}>
                {/* fill bar */}
                <div style={{
                  position: 'absolute', left: 0, top: 0, bottom: 0,
                  width: barVis[si] ? `${sk.level}%` : '0%',
                  background: `linear-gradient(90deg, ${ag.color}77, ${ag.color})`,
                  borderRadius: 5,
                  boxShadow: `0 0 10px ${ag.color}55`,
                  transition: 'width 1s cubic-bezier(0.22,1,0.36,1)',
                }} />
                {/* shimmer sweep */}
                {barVis[si] && (
                  <div style={{
                    position: 'absolute', left: 0, top: 0, bottom: 0, width: `${sk.level}%`,
                    background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.28) 50%, transparent 100%)',
                    backgroundSize: '60px 100%',
                    animationName: 'shimmer-x',
                    animationDuration: '2s',
                    animationTimingFunction: 'linear',
                    animationIterationCount: 'infinite',
                    borderRadius: 5,
                  }} />
                )}
              </div>
            </div>
          ))}

          {/* Stats row */}
          <div style={{ display: 'flex', gap: 10, marginTop: 26 }}>
            {[
              { label: 'TOOLS', value: String(ag.skills.length) },
              { label: 'AVG PROF.', value: `${avgLevel}%` },
              { label: 'TOP', value: topSkill.name.split(' ')[0] },
            ].map((stat, si) => (
              <div key={si} style={{
                flex: 1, padding: '10px 12px', borderRadius: 12,
                background: `${ag.color}09`, border: `1px solid ${ag.color}22`,
                animation: `reveal-up 0.5s ease ${(ag.skills.length + si) * 110 + 150}ms both`,
              }}>
                <p style={{ fontSize: 18, fontWeight: 900, color: ag.color, margin: '0 0 2px', fontFamily: 'monospace' }}>{stat.value}</p>
                <p style={{ fontSize: 9, color: '#475569', margin: 0, letterSpacing: '0.14em', fontFamily: 'monospace' }}>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

/* ══════════════════════════════════════
   CERTIFICATES SECTION
══════════════════════════════════════ */
const CERTS_DATA = [
  { title: 'Framework & Foundation',           org: 'Anthropic',               year: '2026', category: 'certificate', img: '/certs/anthropic.jpg'      },
  { title: 'Intro to Generative AI',           org: 'IBM SkillsBuild',         year: '2026', category: 'certificate', img: '/certs/ibm.jpg'             },
  { title: 'SAP Code Unnati — Emerging Tech',  org: 'SAP · Edunet Foundation', year: '2026', category: 'certificate', img: '/certs/sap-codeunnati.jpg'  },
  { title: 'Software Engineering Simulation',  org: 'Wells Fargo — Forage',    year: '2025', category: 'certificate', img: '/certs/wells-fargo.jpg'     },
  { title: 'Walmart Global Tech Simulation',   org: 'Walmart — Forage',        year: '2025', category: 'certificate', img: '/certs/walmart.jpg'         },
  { title: 'Solution Architecture Sim',        org: 'AWS — Forage',            year: '2025', category: 'certificate', img: '/certs/aws.jpg'             },
  { title: 'R Programming',                    org: 'Simplilearn',             year: '2024', category: 'certificate', img: '/certs/r-programming.jpg'   },
  { title: 'Ignite Venture Program',           org: 'Wadhwani Foundation',     year: '2024', category: 'certificate', img: '/certs/ignite-venture.jpg'  },
  { title: 'KGRCET CRT Assessment — Appreciation', org: 'ItsEasyNow AI · BKIT Solutions', year: '2026', category: 'certificate', img: '/certs/itseasynow-crt.jpg' },
  { title: 'Innovation Marathon — Excellence', org: 'SAP Code Unnati',         year: '2026', category: 'award',       img: '/certs/sap.jpg'             },
  { title: 'IdeaX PitchFest 2025',            org: 'IEC · Startups India',    year: '2025', category: 'award',       img: '/certs/iec-pitchfest.jpg'   },
  { title: 'Head of Operations — IKARUS',      org: 'KG Reddy College',        year: '2024', category: 'award',       img: '/certs/ikarus.jpg'          },
  { title: 'Hackstorm 2025 — Appreciation',   org: 'KG Reddy College',        year: '2025', category: 'award',       img: '/certs/hackstorm.jpg'       },
  { title: 'GenAI Hackathon & Bootcamp',       org: 'NASSCOM · SmartBridge',   year: '2026', category: 'hackathon',   img: '/certs/genai-hackathon.jpg' },
  { title: 'SparkCamp Hackathon — AI Days',   org: 'Swecha · VISWAM.AI',      year: '2025', category: 'hackathon',   img: '/certs/swecha-spark.jpg'    },
  { title: 'Hackstorm 2025 — Participation',  org: 'KG Reddy College',        year: '2025', category: 'hackathon',   img: '/certs/hackstorm2.jpg'      },
  { title: 'AI Hack Days 2025',               org: 'IIIT Hyd · Swecha',       year: '2025', category: 'hackathon',   img: '/certs/aihackdays.jpg'      },
  { title: 'Data Science & ML Internship',     org: 'Upskill Campus',          year: '2026', category: 'internship',  img: '/certs/upskill-intern.jpg'  },
  { title: 'GenAI Data Analytics Simulation',  org: 'Tata Group — Forage',     year: '2026', category: 'internship',  img: '/certs/tata-forage.jpg'     },
  { title: 'Full Stack Developer Internship',  org: 'IntellioAI',              year: '2026', category: 'internship',  img: '/certs/intellioai.jpg'      },
  { title: 'AI GTM Engineer Internship',       org: 'GLIDEE.AI · Valancify',   year: '2026', category: 'internship',  img: '/certs/glidee-intern.jpg'   },
  { title: 'AI Automation & Intelligent Solutions', org: 'BharatCares · AICTE · IBM', year: '2026', category: 'internship', img: '/certs/csrbox-intern.jpg' },
  { title: 'IBM SkillsBuild AI Automation',    org: 'CSRBOX · AICTE',          year: '2026', category: 'offer',       img: '/certs/csrbox-offer.jpg'    },
  { title: 'ML Internship Offer',              org: 'FlyRank AI',              year: '2026', category: 'offer',       img: '/certs/flyrank-offer.jpg'   },
  { title: 'Data Science Internship Offer',    org: 'Upskill Campus',          year: '2026', category: 'offer',       img: '/certs/upskill-offer.jpg'   },
  { title: 'AI GTM Engineer Intern Offer (Page 1)', org: 'GLIDEE.AI · Valancify', year: '2026', category: 'offer', img: '/certs/glidee-offer.jpg'    },
  { title: 'AI GTM Engineer Intern Offer (Signed)', org: 'GLIDEE.AI · Valancify', year: '2026', category: 'offer', img: '/certs/glidee-offer-p2.jpg' },
]

const CERT_CATS = [
  { key: 'certificate', label: 'Certificates',  icon: '📜', color: '#7c3aed' },
  { key: 'award',       label: 'Awards',        icon: '🏆', color: '#f59e0b' },
  { key: 'hackathon',   label: 'Hackathons',    icon: '⚡', color: '#818cf8' },
  { key: 'internship',  label: 'Internships',   icon: '💼', color: '#34d399' },
  { key: 'offer',       label: 'Offer Letters', icon: '📩', color: '#f472b6' },
]

function CertificatesSection() {
  const [activeCat,  setActiveCat]  = useState('all')
  const [activeIdx,  setActiveIdx]  = useState(0)
  const [fullscreen, setFullscreen] = useState(false)
  const [revealed,   setRevealed]   = useState(false)

  const TABS = [
    { key: 'all',         label: 'All' },
    { key: 'certificate', label: 'Certificates' },
    { key: 'award',       label: 'Awards' },
    { key: 'hackathon',   label: 'Hackathons' },
    { key: 'internship',  label: 'Internships' },
    { key: 'offer',       label: 'Offers' },
  ]

  const filtered = activeCat === 'all'
    ? CERTS_DATA
    : CERTS_DATA.filter(c => c.category === activeCat)

  const total   = filtered.length
  const safeIdx = total > 0 ? Math.min(activeIdx, total - 1) : 0
  const current = filtered[safeIdx] ?? null
  const prev    = total > 1 ? filtered[(safeIdx - 1 + total) % total] : null
  const next    = total > 1 ? filtered[(safeIdx + 1) % total] : null

  const catLabel = (key: string) => TABS.find(t => t.key === key)?.label ?? 'Credential'

  const selectCat = (key: string) => {
    setActiveCat(key)
    setActiveIdx(0)
  }

  const go = useCallback((dir: 1 | -1) => {
    if (total <= 1) return
    setActiveIdx(i => (i + dir + total) % total)
  }, [total])

  useEffect(() => {
    const t = setTimeout(() => setRevealed(true), 80)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') go(1)
      else if (e.key === 'ArrowLeft') go(-1)
      else if (e.key === 'Escape' && fullscreen) setFullscreen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [go, fullscreen])

  const progressPct = total > 1 ? ((safeIdx) / (total - 1)) * 100 : 100

  return (
    <div className="certs-section section-root" style={{
      position: 'relative',
      width: '100%',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      overflow: 'hidden',
      background: '#060608',
      padding: '26px 40px 24px',
      boxSizing: 'border-box',
    }}>
      {/* Whisper-soft warm gold radial spotlight */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'radial-gradient(ellipse 55% 48% at 50% 46%, rgba(212,175,55,0.085) 0%, rgba(212,175,55,0.02) 42%, transparent 72%)',
        pointerEvents: 'none',
      }} />
      {/* Subtle architectural vignette */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'radial-gradient(ellipse 90% 90% at 50% 50%, transparent 55%, rgba(0,0,0,0.55) 100%)',
        pointerEvents: 'none',
      }} />

      {/* ── MINIMAL EDITORIAL HEADER ── */}
      <div className="certs-header" style={{
        position: 'relative',
        zIndex: 3,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 14,
        opacity: revealed ? 1 : 0,
        transform: revealed ? 'translateY(0)' : 'translateY(-10px)',
        transition: 'opacity 0.65s ease, transform 0.65s ease',
      }}>
        <div style={{ textAlign: 'center' }}>
          <p style={{
            fontSize: 9.5,
            fontFamily: 'monospace',
            letterSpacing: '0.38em',
            textTransform: 'uppercase',
            color: '#c9a84c',
            margin: '0 0 6px',
            fontWeight: 600,
          }}>
            07 &nbsp;&middot;&nbsp; Credentials &amp; Honors
          </p>
          <h2 style={{
            fontSize: 'clamp(24px, 3vw, 36px)',
            fontWeight: 600,
            color: '#f8f6f0',
            margin: 0,
            letterSpacing: '-0.025em',
            lineHeight: 1.08,
          }}>
            Selected{' '}
            <span style={{
              fontFamily: "Georgia, 'Times New Roman', serif",
              fontStyle: 'italic',
              fontWeight: 400,
              background: 'linear-gradient(135deg, #f5e2a3 0%, #d4af37 55%, #b58d22 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}>
              Credentials
            </span>
          </h2>
        </div>

        {/* Hairline underline filter bar */}
        <div className="certs-tabs" style={{
          display: 'flex',
          alignItems: 'center',
          gap: 24,
          borderBottom: '1px solid rgba(255,255,255,0.08)',
          padding: '0 8px',
          flexWrap: 'wrap',
          justifyContent: 'center',
        }}>
          {TABS.map(tab => {
            const count = tab.key === 'all'
              ? CERTS_DATA.length
              : CERTS_DATA.filter(c => c.category === tab.key).length
            const isActive = activeCat === tab.key
            return (
              <button
                key={tab.key}
                onClick={() => selectCat(tab.key)}
                style={{
                  position: 'relative',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  padding: '0 0 10px',
                  fontSize: 11.5,
                  fontWeight: isActive ? 600 : 400,
                  letterSpacing: '0.03em',
                  color: isActive ? '#f8f6f0' : '#7a7a85',
                  transition: 'color 0.25s ease',
                  display: 'flex',
                  alignItems: 'baseline',
                  gap: 5,
                }}
              >
                <span>{tab.label}</span>
                <span style={{
                  fontSize: 9,
                  fontFamily: 'monospace',
                  color: isActive ? '#d4af37' : '#52525c',
                }}>
                  {String(count).padStart(2, '0')}
                </span>
                {/* Active gold hairline underline */}
                <span style={{
                  position: 'absolute',
                  left: 0,
                  right: 0,
                  bottom: -1,
                  height: 1.5,
                  background: isActive ? 'linear-gradient(90deg, transparent, #d4af37, transparent)' : 'transparent',
                  transition: 'all 0.25s ease',
                }} />
              </button>
            )
          })}
        </div>
      </div>

      {/* ── CENTERPIECE GALLERY STAGE ── */}
      <div className="certs-stage" style={{
        position: 'relative',
        zIndex: 2,
        flex: 1,
        minHeight: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 'clamp(16px, 3vw, 48px)',
        padding: '18px 0 8px',
      }}>
        {/* Previous flanking ghost card */}
        {prev && (
          <button
            className="cert-ghost cert-ghost-prev"
            onClick={() => go(-1)}
            aria-label={`View previous: ${prev.title}`}
            style={{
              width: 'clamp(120px, 16vw, 220px)',
              aspectRatio: '16 / 11',
              padding: 8,
              background: 'rgba(255,255,255,0.92)',
              border: '1px solid rgba(255,255,255,0.14)',
              borderRadius: 4,
              cursor: 'pointer',
              opacity: 0.28,
              transform: 'scale(0.88) perspective(900px) rotateY(14deg)',
              boxShadow: '0 24px 60px rgba(0,0,0,0.65)',
              transition: 'all 0.35s cubic-bezier(0.22,1,0.36,1)',
              overflow: 'hidden',
              flexShrink: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.opacity = '0.58'
              e.currentTarget.style.transform = 'scale(0.92) perspective(900px) rotateY(8deg)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.opacity = '0.28'
              e.currentTarget.style.transform = 'scale(0.88) perspective(900px) rotateY(14deg)'
            }}
          >
            <img
              src={prev.img}
              alt={prev.title}
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', borderRadius: 2 }}
            />
          </button>
        )}

        {/* Active Hero Museum Frame */}
        {current && (
          <div
            className="cert-hero"
            key={`hero-${activeCat}-${safeIdx}`}
            onClick={() => setFullscreen(true)}
            role="button"
            tabIndex={0}
            onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') setFullscreen(true) }}
            style={{
              position: 'relative',
              height: 'min(100%, 340px)',
              maxWidth: 'min(58vw, 540px)',
              width: '100%',
              padding: 12,
              boxSizing: 'border-box',
              borderRadius: 6,
              background: 'linear-gradient(155deg, #ffffff 0%, #f1efe9 100%)',
              border: '1px solid rgba(212,175,55,0.42)',
              boxShadow: '0 0 0 1px rgba(255,255,255,0.08), 0 38px 90px rgba(0,0,0,0.82), 0 0 70px rgba(212,175,55,0.1)',
              cursor: 'zoom-in',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              animation: 'fade-in 0.38s cubic-bezier(0.22,1,0.36,1)',
              flexShrink: 1,
            }}
          >
            {/* Subtle corner gold registration marks */}
            <span style={{ position: 'absolute', top: 4, left: 4, width: 10, height: 10, borderTop: '1px solid rgba(212,175,55,0.65)', borderLeft: '1px solid rgba(212,175,55,0.65)', pointerEvents: 'none' }} />
            <span style={{ position: 'absolute', top: 4, right: 4, width: 10, height: 10, borderTop: '1px solid rgba(212,175,55,0.65)', borderRight: '1px solid rgba(212,175,55,0.65)', pointerEvents: 'none' }} />
            <span style={{ position: 'absolute', bottom: 4, left: 4, width: 10, height: 10, borderBottom: '1px solid rgba(212,175,55,0.65)', borderLeft: '1px solid rgba(212,175,55,0.65)', pointerEvents: 'none' }} />
            <span style={{ position: 'absolute', bottom: 4, right: 4, width: 10, height: 10, borderBottom: '1px solid rgba(212,175,55,0.65)', borderRight: '1px solid rgba(212,175,55,0.65)', pointerEvents: 'none' }} />

            <img
              className="cert-hero-img"
              src={current.img}
              alt={current.title}
              style={{
                maxWidth: '100%',
                maxHeight: '100%',
                objectFit: 'contain',
                display: 'block',
                borderRadius: 2,
                boxShadow: '0 2px 12px rgba(0,0,0,0.12)',
              }}
            />
          </div>
        )}

        {/* Next flanking ghost card */}
        {next && (
          <button
            className="cert-ghost cert-ghost-next"
            onClick={() => go(1)}
            aria-label={`View next: ${next.title}`}
            style={{
              width: 'clamp(120px, 16vw, 220px)',
              aspectRatio: '16 / 11',
              padding: 8,
              background: 'rgba(255,255,255,0.92)',
              border: '1px solid rgba(255,255,255,0.14)',
              borderRadius: 4,
              cursor: 'pointer',
              opacity: 0.28,
              transform: 'scale(0.88) perspective(900px) rotateY(-14deg)',
              boxShadow: '0 24px 60px rgba(0,0,0,0.65)',
              transition: 'all 0.35s cubic-bezier(0.22,1,0.36,1)',
              overflow: 'hidden',
              flexShrink: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.opacity = '0.58'
              e.currentTarget.style.transform = 'scale(0.92) perspective(900px) rotateY(-8deg)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.opacity = '0.28'
              e.currentTarget.style.transform = 'scale(0.88) perspective(900px) rotateY(-14deg)'
            }}
          >
            <img
              src={next.img}
              alt={next.title}
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', borderRadius: 2 }}
            />
          </button>
        )}
      </div>

      {/* ── EDITORIAL CAPTION & SCRUB RAIL ── */}
      {current && (
        <div className="certs-caption-wrap" style={{
          position: 'relative',
          zIndex: 3,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 14,
          flexShrink: 0,
        }}>
          {/* Caption */}
          <div
            key={`cap-${activeCat}-${safeIdx}`}
            style={{ textAlign: 'center', maxWidth: 600, animation: 'fade-in 0.35s ease' }}
          >
            <p style={{
              fontSize: 9.5,
              fontFamily: 'monospace',
              letterSpacing: '0.24em',
              textTransform: 'uppercase',
              color: '#c9a84c',
              margin: '0 0 6px',
            }}>
              {catLabel(current.category)} &nbsp;&middot;&nbsp; {current.year}
            </p>
            <h3 style={{
              fontSize: 'clamp(17px, 2vw, 22px)',
              fontWeight: 600,
              color: '#f8f6f0',
              margin: '0 0 4px',
              letterSpacing: '-0.015em',
              lineHeight: 1.25,
            }}>
              {current.title}
            </h3>
            <p style={{
              fontSize: 12.5,
              color: '#9a9aa6',
              margin: 0,
              fontWeight: 400,
              letterSpacing: '0.01em',
            }}>
              {current.org}
            </p>
          </div>

          {/* Controls row: Prev · Progress Rail · Counter · Next · Expand */}
          <div className="cert-controls" style={{
            width: '100%',
            maxWidth: 660,
            display: 'flex',
            alignItems: 'center',
            gap: 16,
          }}>
            <button
              className="cert-nav-btn"
              onClick={() => go(-1)}
              aria-label="Previous credential"
              style={{
                width: 34,
                height: 34,
                borderRadius: '50%',
                border: '1px solid rgba(255,255,255,0.14)',
                background: 'rgba(255,255,255,0.03)',
                color: '#e6e4de',
                fontSize: 16,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = '#d4af37'
                e.currentTarget.style.color = '#f5e2a3'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.14)'
                e.currentTarget.style.color = '#e6e4de'
              }}
            >
              ‹
            </button>

            {/* Hairline progress rail */}
            <div className="cert-progress" style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{
                position: 'relative',
                flex: 1,
                height: 1,
                background: 'rgba(255,255,255,0.12)',
              }}>
                <div style={{
                  position: 'absolute',
                  left: 0,
                  top: -0.5,
                  height: 2,
                  width: `${Math.max(4, progressPct)}%`,
                  background: 'linear-gradient(90deg, #b58d22, #f5e2a3)',
                  transition: 'width 0.35s cubic-bezier(0.22,1,0.36,1)',
                }} />
              </div>
              <span style={{
                fontSize: 11,
                fontFamily: "Georgia, 'Times New Roman', serif",
                fontStyle: 'italic',
                color: '#b8b6ae',
                letterSpacing: '0.06em',
                whiteSpace: 'nowrap',
              }}>
                {String(safeIdx + 1).padStart(2, '0')} &mdash; {String(total).padStart(2, '0')}
              </span>
            </div>

            <button
              className="cert-nav-btn"
              onClick={() => go(1)}
              aria-label="Next credential"
              style={{
                width: 34,
                height: 34,
                borderRadius: '50%',
                border: '1px solid rgba(255,255,255,0.14)',
                background: 'rgba(255,255,255,0.03)',
                color: '#e6e4de',
                fontSize: 16,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = '#d4af37'
                e.currentTarget.style.color = '#f5e2a3'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.14)'
                e.currentTarget.style.color = '#e6e4de'
              }}
            >
              ›
            </button>

            <button
              className="cert-view-btn"
              onClick={() => setFullscreen(true)}
              style={{
                padding: '7px 14px',
                borderRadius: 999,
                border: '1px solid rgba(212,175,55,0.42)',
                background: 'rgba(212,175,55,0.08)',
                color: '#f5e2a3',
                fontSize: 10,
                fontFamily: 'monospace',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                flexShrink: 0,
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = 'rgba(212,175,55,0.18)'
                e.currentTarget.style.borderColor = '#d4af37'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'rgba(212,175,55,0.08)'
                e.currentTarget.style.borderColor = 'rgba(212,175,55,0.42)'
              }}
            >
              <Eye size={12} /> View
            </button>
          </div>
        </div>
      )}

      {/* ── FULLSCREEN LIGHTBOX ── */}
      {fullscreen && current && (
        <div
          className="cert-lightbox"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 120,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'rgba(4,4,6,0.96)',
            backdropFilter: 'blur(24px)',
            padding: 28,
          }}
          onClick={() => setFullscreen(false)}
        >
          <button
            className="cert-lb-close"
            onClick={() => setFullscreen(false)}
            aria-label="Close preview"
            style={{
              position: 'absolute',
              top: 22,
              right: 26,
              width: 40,
              height: 40,
              borderRadius: '50%',
              border: '1px solid rgba(255,255,255,0.16)',
              background: 'rgba(255,255,255,0.04)',
              color: '#f8f6f0',
              fontSize: 16,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            ✕
          </button>

          <button
            className="cert-lb-prev"
            onClick={e => { e.stopPropagation(); go(-1) }}
            aria-label="Previous"
            style={{
              position: 'absolute',
              left: 26,
              top: '50%',
              transform: 'translateY(-50%)',
              width: 42,
              height: 42,
              borderRadius: '50%',
              border: '1px solid rgba(255,255,255,0.16)',
              background: 'rgba(255,255,255,0.04)',
              color: '#f8f6f0',
              fontSize: 22,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            ‹
          </button>

          <button
            className="cert-lb-next"
            onClick={e => { e.stopPropagation(); go(1) }}
            aria-label="Next"
            style={{
              position: 'absolute',
              right: 26,
              top: '50%',
              transform: 'translateY(-50%)',
              width: 42,
              height: 42,
              borderRadius: '50%',
              border: '1px solid rgba(255,255,255,0.16)',
              background: 'rgba(255,255,255,0.04)',
              color: '#f8f6f0',
              fontSize: 22,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            ›
          </button>

          <div
            className="cert-lb-content"
            onClick={e => e.stopPropagation()}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 16,
              maxWidth: '86vw',
              maxHeight: '90vh',
            }}
          >
            <div className="cert-lb-frame" style={{
              padding: 14,
              borderRadius: 6,
              background: 'linear-gradient(155deg, #ffffff 0%, #f1efe9 100%)',
              border: '1px solid rgba(212,175,55,0.45)',
              boxShadow: '0 40px 120px rgba(0,0,0,0.85)',
            }}>
              <img
                className="cert-lb-img"
                src={current.img}
                alt={current.title}
                style={{
                  display: 'block',
                  maxWidth: '80vw',
                  maxHeight: '72vh',
                  objectFit: 'contain',
                  borderRadius: 2,
                }}
              />
            </div>

            <div style={{ textAlign: 'center' }}>
              <p style={{
                fontSize: 9.5,
                fontFamily: 'monospace',
                letterSpacing: '0.26em',
                textTransform: 'uppercase',
                color: '#c9a84c',
                margin: '0 0 4px',
              }}>
                {catLabel(current.category)} &nbsp;&middot;&nbsp; {current.year} &nbsp;&middot;&nbsp; {String(safeIdx + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
              </p>
              <p style={{ fontSize: 16, fontWeight: 600, color: '#f8f6f0', margin: '0 0 2px' }}>
                {current.title}
              </p>
              <p style={{ fontSize: 12, color: '#9a9aa6', margin: 0 }}>
                {current.org}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

/* ══════════════════════════════════════
   CONTACT SECTION
══════════════════════════════════════ */
function ContactSection() {
  const [cName,     setCName]     = useState('')
  const [cMail,     setCMail]     = useState('')
  const [cMsg,      setCMsg]      = useState('')
  const [sending,   setSending]   = useState(false)
  const [sent,      setSent]      = useState(false)
  const [needsActivation, setNeedsActivation] = useState(false)
  const [netErr,    setNetErr]    = useState(false)
  const [lastMail,  setLastMail]  = useState('')

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!cName || !cMail || !cMsg) return
    setSending(true); setLastMail(cMail); setNeedsActivation(false); setNetErr(false)
    try {
      const res = await fetch('https://formsubmit.co/ajax/akshithanamaji19@gmail.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          _subject: `Portfolio Connector — Message from ${cName}`,
          _template: 'table',
          _replyto: cMail,
          _host: 'akshithanamaji.portfolio',
          'Sender Name': cName,
          'Sender Email': cMail,
          'Message': cMsg,
        }),
      })
      const data = await res.json()
      setSending(false)
      if (data.success === 'true' || data.success === true) {
        setSent(true); setCName(''); setCMail(''); setCMsg('')
        setTimeout(() => setSent(false), 6000)
      } else {
        setNeedsActivation(true)
      }
    } catch {
      setSending(false)
      setNetErr(true)
    }
  }

  return (
    <div className="contact-section section-root h-full flex overflow-hidden relative" style={{ padding: '18px 28px', gap: 0 }}>

      {/* faint "08" watermark */}
      <div className="absolute select-none pointer-events-none" style={{ right: '-2%', bottom: '-8%', fontSize: '32vw', fontWeight: 900, lineHeight: 1, letterSpacing: '-0.05em', color: 'rgba(244,114,182,0.028)', zIndex: 0 }}>08</div>

      {/* ══ LEFT — Contact info ══ */}
      <div className="contact-left flex flex-col justify-center min-w-0 pr-8" style={{ flex: '0 0 44%', zIndex: 1, borderRight: '1px solid rgba(255,255,255,0.055)' }}>

        <div className="flex items-center gap-2 mb-5" style={{ animation: 'reveal-left 0.55s cubic-bezier(0.22,1,0.36,1) both' }}>
          <div style={{ width: 20, height: 1.5, background: 'linear-gradient(90deg,#f472b6,#fb7185)', borderRadius: 2 }} />
          <span style={{ fontSize: 9, fontFamily: 'monospace', letterSpacing: '0.35em', textTransform: 'uppercase', color: '#f472b6', opacity: 0.85 }}>08 · Contact</span>
        </div>

        <h2 style={{ fontSize: 'clamp(1.8rem,3.5vw,2.8rem)', fontWeight: 900, lineHeight: 1.05, letterSpacing: '-0.03em', margin: '0 0 8px 0', color: '#f8fafc', animation: 'reveal-left 0.6s cubic-bezier(0.22,1,0.36,1) 70ms both' }}>
          Let&apos;s Build<br />
          <span style={{ background: 'linear-gradient(135deg,#f472b6,#fb7185)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Something</span>
          {' '}Together
        </h2>

        <div className="flex items-center gap-2 mb-6" style={{ animation: 'reveal-left 0.55s cubic-bezier(0.22,1,0.36,1) 130ms both' }}>
          <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#7c3aed', display: 'inline-block', boxShadow: '0 0 8px #7c3aed', animation: 'pulse-glow 2s ease-in-out infinite', flexShrink: 0 }} />
          <span style={{ fontSize: 11.5, color: '#64748b', fontWeight: 600, letterSpacing: '0.02em' }}>Open to opportunities · Fast responder</span>
        </div>

        <div className="flex flex-col gap-3" style={{ animation: 'reveal-up 0.65s cubic-bezier(0.22,1,0.36,1) 185ms both' }}>
          <a href="mailto:akshithanamaji19@gmail.com"
            style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px', borderRadius: 14, background: 'rgba(244,114,182,0.06)', border: '1px solid rgba(244,114,182,0.18)', textDecoration: 'none', transition: 'all 0.22s ease' }}
            onMouseEnter={e => { const el = e.currentTarget as HTMLAnchorElement; el.style.background='rgba(244,114,182,0.11)'; el.style.borderColor='rgba(244,114,182,0.35)'; el.style.transform='translateX(4px)' }}
            onMouseLeave={e => { const el = e.currentTarget as HTMLAnchorElement; el.style.background='rgba(244,114,182,0.06)'; el.style.borderColor='rgba(244,114,182,0.18)'; el.style.transform='none' }}
          >
            <Mail size={16} color="#f472b6" />
            <div>
              <p style={{ fontSize: 9, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.18em', margin: '0 0 2px', fontFamily: 'monospace' }}>Email</p>
              <p style={{ fontSize: 12, color: '#e2e8f0', fontWeight: 600, margin: 0 }}>akshithanamaji19@gmail.com</p>
            </div>
          </a>

          <a href="tel:+919381797245"
            style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px', borderRadius: 14, background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.07)', textDecoration: 'none', transition: 'all 0.22s ease' }}
            onMouseEnter={e => { const el = e.currentTarget as HTMLAnchorElement; el.style.background='rgba(244,114,182,0.06)'; el.style.borderColor='rgba(244,114,182,0.18)'; el.style.transform='translateX(4px)' }}
            onMouseLeave={e => { const el = e.currentTarget as HTMLAnchorElement; el.style.background='rgba(255,255,255,0.02)'; el.style.borderColor='rgba(255,255,255,0.07)'; el.style.transform='none' }}
          >
            <Phone size={16} color="#c084fc" />
            <div>
              <p style={{ fontSize: 9, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.18em', margin: '0 0 2px', fontFamily: 'monospace' }}>Phone</p>
              <p style={{ fontSize: 12, color: '#e2e8f0', fontWeight: 600, margin: 0 }}>+91 9381797245</p>
            </div>
          </a>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            {([
              { icon: GithubIcon,   href: 'https://github.com/akshithanamaji',                     label: 'GitHub'   },
              { icon: LinkedinIcon, href: 'https://www.linkedin.com/in/akshitha-namaji-532014330/', label: 'LinkedIn' },
            ] as { icon: (p: React.SVGProps<SVGSVGElement>) => React.ReactElement; href: string; label: string }[]).map(({ icon: Icon, href, label }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 14px', borderRadius: 12, background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.07)', color: '#c084fc', textDecoration: 'none', fontSize: 12, fontWeight: 600, transition: 'all 0.22s ease' }}
                onMouseEnter={e => { const el = e.currentTarget as HTMLAnchorElement; el.style.color='#f472b6'; el.style.borderColor='rgba(244,114,182,0.28)'; el.style.background='rgba(244,114,182,0.05)'; el.style.transform='translateY(-2px)' }}
                onMouseLeave={e => { const el = e.currentTarget as HTMLAnchorElement; el.style.color='#c084fc'; el.style.borderColor='rgba(255,255,255,0.07)'; el.style.background='rgba(255,255,255,0.02)'; el.style.transform='none' }}
              >
                <Icon style={{ width: 15, height: 15 }} />{label}
              </a>
            ))}
          </div>
        </div>

        <div style={{ marginTop: 16, padding: '12px 16px', borderRadius: 14, background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.07)', animation: 'reveal-up 0.6s cubic-bezier(0.22,1,0.36,1) 280ms both' }}>
          <p style={{ fontSize: 9, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.18em', margin: '0 0 8px', fontFamily: 'monospace' }}>Availability</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {['Internships', 'Collaborations', 'Full-time Roles', 'AI/ML Projects'].map(t => (
              <span key={t} style={{ padding: '3px 10px', borderRadius: 999, fontSize: 10, fontWeight: 600, background: 'rgba(244,114,182,0.08)', border: '1px solid rgba(244,114,182,0.2)', color: '#f472b6' }}>{t}</span>
            ))}
          </div>
        </div>
      </div>

      {/* ══ RIGHT — Form ══ */}
      <div className="contact-right flex flex-col justify-center flex-1 min-w-0 pl-8" style={{ zIndex: 1 }}>

        {sent ? (
          <div style={{ textAlign: 'center', padding: '24px', animation: 'scale-in 0.5s cubic-bezier(0.22,1,0.36,1) both' }}>
            <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'rgba(124,58,237,0.08)', border: '2px solid rgba(124,58,237,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', boxShadow: '0 0 28px rgba(124,58,237,0.14)' }}>
              <svg width={28} height={28} viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5" /></svg>
            </div>
            <h3 style={{ fontSize: 20, fontWeight: 800, color: '#f8fafc', marginBottom: 8 }}>Message Sent!</h3>
            <p style={{ fontSize: 13, color: '#64748b', lineHeight: 1.7, margin: 0 }}>
              Thanks! I&apos;ll reply to <span style={{ color: '#f472b6' }}>{lastMail}</span> soon.
            </p>
          </div>

        ) : needsActivation ? (
          <div style={{ padding: '20px', borderRadius: 16, background: 'rgba(245,158,11,0.05)', border: '1px solid rgba(245,158,11,0.2)', animation: 'scale-in 0.45s cubic-bezier(0.22,1,0.36,1) both' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
              <Mail size={18} color="#f59e0b" />
              <h3 style={{ fontSize: 14, fontWeight: 800, color: '#f8fafc', margin: 0 }}>One-Time Activation Needed</h3>
            </div>
            <p style={{ fontSize: 12, color: '#64748b', lineHeight: 1.7, margin: '0 0 14px' }}>
              Check <span style={{ color: '#f59e0b', fontWeight: 700 }}>akshithanamaji19@gmail.com</span> for an email from FormSubmit.co and click <strong style={{ color: '#e2e8f0' }}>&ldquo;Activate Form&rdquo;</strong> — then it works for every visitor automatically.
            </p>
            <div style={{ display: 'flex', gap: 8 }}>
              <a href="https://mail.google.com/mail/u/0/#search/from%3Anoreply%40formsubmit.co" target="_blank" rel="noopener noreferrer"
                style={{ padding: '8px 14px', borderRadius: 9, background: 'rgba(245,158,11,0.12)', border: '1px solid rgba(245,158,11,0.35)', color: '#f59e0b', textDecoration: 'none', fontSize: 11, fontWeight: 700 }}>
                Open Gmail →
              </a>
              <button type="button" onClick={() => setNeedsActivation(false)} style={{ padding: '8px 14px', borderRadius: 9, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.09)', color: '#64748b', fontSize: 11, fontWeight: 600, cursor: 'pointer' }}>
                ← Back
              </button>
            </div>
          </div>

        ) : netErr ? (
          <div style={{ padding: '20px', borderRadius: 16, background: 'rgba(244,114,182,0.05)', border: '1px solid rgba(244,114,182,0.18)', animation: 'scale-in 0.45s cubic-bezier(0.22,1,0.36,1) both' }}>
            <h3 style={{ fontSize: 14, fontWeight: 800, color: '#f8fafc', marginBottom: 8 }}>Connection Failed</h3>
            <p style={{ fontSize: 12, color: '#64748b', lineHeight: 1.7, margin: '0 0 14px' }}>
              Email directly: <a href="mailto:akshithanamaji19@gmail.com" style={{ color: '#f472b6', textDecoration: 'none', fontWeight: 700 }}>akshithanamaji19@gmail.com</a>
            </p>
            <button type="button" onClick={() => setNetErr(false)} style={{ padding: '8px 14px', borderRadius: 9, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.09)', color: '#64748b', fontSize: 11, fontWeight: 600, cursor: 'pointer' }}>← Try Again</button>
          </div>

        ) : (
          <form onSubmit={handleSend} style={{ display: 'flex', flexDirection: 'column', gap: 14, animation: 'reveal-right 0.6s cubic-bezier(0.22,1,0.36,1) both' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
              <div style={{ width: 20, height: 1.5, background: 'linear-gradient(90deg,#f472b6,#fb7185)', borderRadius: 2 }} />
              <span style={{ fontSize: 9, fontFamily: 'monospace', letterSpacing: '0.3em', textTransform: 'uppercase', color: '#f472b6', opacity: 0.85 }}>Send a Message</span>
            </div>

            {([
              { id: 'name',  label: 'Your Name',  type: 'text',  val: cName, set: setCName, ph: 'e.g. Priya Sharma' },
              { id: 'email', label: 'Your Email', type: 'email', val: cMail, set: setCMail, ph: 'your@email.com' },
            ] as { id: string; label: string; type: string; val: string; set: (v: string) => void; ph: string }[]).map(({ id, label, type, val, set, ph }) => (
              <div key={id}>
                <label style={{ fontSize: 10, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.15em', display: 'block', marginBottom: 6, fontFamily: 'monospace' }}>{label}</label>
                <input type={type} required value={val} onChange={e => set(e.target.value)} placeholder={ph}
                  style={{ width: '100%', boxSizing: 'border-box', padding: '10px 14px', borderRadius: 10, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.09)', color: '#e2e8f0', fontSize: 12.5, outline: 'none', fontFamily: 'inherit', transition: 'border-color 0.2s, background 0.2s' }}
                  onFocus={e => { e.target.style.borderColor='rgba(244,114,182,0.45)'; e.target.style.background='rgba(244,114,182,0.04)' }}
                  onBlur={e => { e.target.style.borderColor='rgba(255,255,255,0.09)'; e.target.style.background='rgba(255,255,255,0.03)' }}
                />
              </div>
            ))}

            <div>
              <label style={{ fontSize: 10, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.15em', display: 'block', marginBottom: 6, fontFamily: 'monospace' }}>Message</label>
              <textarea required rows={5} value={cMsg} onChange={e => setCMsg(e.target.value)} placeholder="Hi Akshitha, I'd like to collaborate on..."
                style={{ width: '100%', boxSizing: 'border-box', padding: '10px 14px', borderRadius: 10, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.09)', color: '#e2e8f0', fontSize: 12.5, outline: 'none', fontFamily: 'inherit', resize: 'vertical', transition: 'border-color 0.2s, background 0.2s' }}
                onFocus={e => { e.target.style.borderColor='rgba(244,114,182,0.45)'; e.target.style.background='rgba(244,114,182,0.04)' }}
                onBlur={e => { e.target.style.borderColor='rgba(255,255,255,0.09)'; e.target.style.background='rgba(255,255,255,0.03)' }}
              />
            </div>

            <button type="submit" disabled={sending}
              style={{ padding: '11px 20px', borderRadius: 11, border: 'none', background: sending ? 'rgba(244,114,182,0.2)' : 'linear-gradient(135deg,#f472b6,#fb7185)', color: '#fff', fontWeight: 700, fontSize: 13, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, cursor: sending ? 'not-allowed' : 'pointer', boxShadow: sending ? 'none' : '0 0 24px rgba(244,114,182,0.3)', transition: 'all 0.25s ease' }}
              onMouseEnter={e => { if (!sending) { const el = e.currentTarget as HTMLButtonElement; el.style.transform='translateY(-2px)'; el.style.boxShadow='0 0 36px rgba(244,114,182,0.45)' } }}
              onMouseLeave={e => { const el = e.currentTarget as HTMLButtonElement; el.style.transform='none'; el.style.boxShadow=sending?'none':'0 0 24px rgba(244,114,182,0.3)' }}
            >
              {sending
                ? <><span style={{ width: 14, height: 14, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: '#fff', borderRadius: '50%', display: 'inline-block', animation: 'spin 0.8s linear infinite' }} /> Sending...</>
                : <><Send size={13} /> Send Message</>
              }
            </button>
          </form>
        )}
      </div>
    </div>
  )
}

/* ══════════════════════════════════════
   MAIN PORTFOLIO
══════════════════════════════════════ */
export default function Portfolio() {
  const [mounted,    setMounted]    = useState(false)
  const [loaderDone, setLoaderDone] = useState(false)
  const [view,       setView]       = useState<'flower' | 'section'>('flower')
  const [flowerKey,  setFlowerKey]  = useState(0)
  const [current,    setCurrent]    = useState(0)
  const [animating,  setAnimating]  = useState(false)
  const [menuOpen,   setMenuOpen]   = useState(false)
  const [statCounts, setStatCounts] = useState([0, 0, 2020])

  const role = useTypewriter(ROLES)

  useEffect(() => {
    if (current !== 0) return
    const targets   = [22, 5, 2027]
    const starts    = [0,  0, 2020]
    const durations = [1200, 800, 1000]
    setStatCounts([...starts])
    const ease = (t: number) => 1 - Math.pow(1 - t, 3)
    const t0 = performance.now()
    let raf: number
    const run = (now: number) => {
      const elapsed = now - t0
      const next = targets.map((tgt, i) => {
        const p = Math.min(elapsed / durations[i], 1)
        return Math.round(starts[i] + (tgt - starts[i]) * ease(p))
      })
      setStatCounts(next)
      if (next.some((v, i) => v < targets[i])) raf = requestAnimationFrame(run)
      else setStatCounts(targets)
    }
    raf = requestAnimationFrame(run)
    return () => cancelAnimationFrame(raf)
  }, [current])

  useEffect(() => {
    setMounted(true)
    if (sessionStorage.getItem('_pl') === '1') setLoaderDone(true)
  }, [])


  const goTo = useCallback((n: number) => {
    if (animating || n === current || n < 0 || n >= SECTIONS.length) return
    setAnimating(true); setCurrent(n); setTimeout(() => setAnimating(false), 700)
  }, [animating, current])

  const goNext = useCallback(() => goTo(current + 1), [current, goTo])
  const goPrev = useCallback(() => goTo(current - 1), [current, goTo])

  const openSection = useCallback((idx: number) => {
    setCurrent(idx); setView('section')
  }, [])

  const goToFlower = useCallback(() => {
    setFlowerKey(k => k + 1)
    setView('flower')
  }, [])

  const onLoaderDone = useCallback(() => { sessionStorage.setItem('_pl', '1'); setLoaderDone(true) }, [])

  useEffect(() => {
    if (view !== 'section') return
    const fn = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown' || e.key === 'PageDown') { e.preventDefault(); goNext() }
      if (e.key === 'ArrowUp'   || e.key === 'PageUp')   { e.preventDefault(); goPrev() }
      if (e.key === 'Escape') goToFlower()
    }
    window.addEventListener('keydown', fn)
    return () => window.removeEventListener('keydown', fn)
  }, [view, goNext, goPrev, goToFlower])

  /* ── Data ── */
  const socials = [
    { icon: GithubIcon,   href: 'https://github.com',                               label: 'GitHub'   },
    { icon: LinkedinIcon, href: 'https://www.linkedin.com/in/akshitha-namaji-532014330/', label: 'LinkedIn' },
    { icon: Mail,         href: 'mailto:akshithanamaji19@gmail.com',                 label: 'Email'    },
  ]

  const projects = [
    { id: 1, title: 'Style AI',       date: 'Feb 2026',     tech: ['React','Groq LLaMA 3.3','Gemini','IBM AI','Python'], desc: 'AI-powered personal styling platform that analyses user photos to detect skin tone and body type, delivering personalised fashion recommendations with real-time image processing.', impact: 'Personalised AI fashion recommendations', star: true  },
    { id: 2, title: 'Vaani AI',       date: '2026',          tech: ['React','Python','Whisper','Flask','NLP'],             desc: 'Multilingual voice platform for filling government forms via speech — built for low-literacy users.',                                                                              impact: 'Accessibility for non-English speakers',  star: true  },
    { id: 3, title: 'Tribal Mart',    date: 'Aug–Oct 2025', tech: ['Next.js','Tailwind','MongoDB','Razorpay'],             desc: 'Full-stack e-commerce for tribal artisans with seller dashboards, cart, and Razorpay checkout.',                                                                            impact: 'Empowered artisans digitally',            star: true  },
    { id: 4, title: 'Scene Weaver',   date: 'Jan–Mar 2025', tech: ['React','Next.js','Groq LLM','WebSocket'],              desc: 'AI scriptwriting platform that merges drafts into cohesive scenes with tone harmonization.',                                                                                impact: 'Streamlined collaborative screenwriting', star: true  },
    { id: 5, title: 'CodeZEN',        date: 'Feb–Apr 2025', tech: ['React','TailwindCSS','JSON Schema'],                   desc: 'Educational platform with interactive quizzes, learning paths, and a live code playground.',                                                                                impact: 'Peer learning for web development',       star: false },
    { id: 6, title: 'CraveCorner',    date: 'Oct–Nov 2025', tech: ['React','Node.js','Express','SQLite3'],                 desc: 'Student e-commerce app at IntellioAI, with catalog search, wishlist, and order tracking.',                                                                                   impact: 'Campus marketplace for students',         star: false },
    { id: 7, title: 'Candidate Elimination', date: 'Nov 2025',     tech: ['Python','Streamlit'],                                  desc: 'Step-by-step visualization of the Candidate Elimination ML algorithm on weather datasets.',                                                                               impact: 'ML visualization for students',           star: false },
    { id: 8, title: 'medify',                date: '2026',         tech: ['Python','Flask','React','Next.js','TypeScript','Pandas','NumPy','Scikit-learn','Tailwind CSS'], desc: 'HealthClean – Healthcare data cleaning & imputation platform using MissForest (Random Forest-based imputation) to analyze data quality and impute incomplete patient records.', impact: 'Intelligent healthcare data cleaning',    star: true  },
    { id: 9, title: 'OncoSense',             date: '2026',         tech: ['Python','PyTorch','ResNet18','Streamlit','OpenCV','Pandas','NumPy','Scikit-learn','Grad-CAM'], desc: 'AI-assisted breast cancer detection platform analyzing mammogram images with ResNet18 transfer learning (CBIS-DDSM) and Grad-CAM explainability, plus doctor/patient portals.', impact: 'Explainable AI-assisted screening',       star: true  },
  ]

  const skillGroups = [
    { cat: 'Languages',    icon: Terminal, color: 'text-cyan-400',    bg: 'bg-cyan-500/10',    border: 'border-cyan-500/20',    items: [{ name: 'Python', level: 88 }, { name: 'JavaScript', level: 82 }, { name: 'Java', level: 68 }, { name: 'HTML / CSS', level: 90 }] },
    { cat: 'Frontend',     icon: Globe,    color: 'text-violet-400',  bg: 'bg-violet-500/10',  border: 'border-violet-500/20',  items: [{ name: 'React', level: 85 }, { name: 'Next.js', level: 82 }, { name: 'TailwindCSS', level: 88 }, { name: 'TypeScript', level: 70 }] },
    { cat: 'Backend & DB', icon: Database, color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20', items: [{ name: 'Flask', level: 80 }, { name: 'Node / Express', level: 74 }, { name: 'MongoDB', level: 72 }] },
    { cat: 'AI & ML',      icon: Zap,      color: 'text-amber-400',   bg: 'bg-amber-500/10',   border: 'border-amber-500/20',   items: [{ name: 'scikit-learn', level: 78 }, { name: 'Groq / LLaMA', level: 80 }, { name: 'Whisper NLP', level: 74 }, { name: 'Gemini API', level: 72 }] },
    { cat: 'Cloud & DevOps', icon: Cloud,  color: 'text-blue-400',    bg: 'bg-blue-500/10',    border: 'border-blue-500/20',    items: [{ name: 'Vercel', level: 85 }, { name: 'Render', level: 78 }, { name: 'GitHub', level: 88 }] },
    { cat: 'Automation',   icon: Wrench,   color: 'text-rose-400',    bg: 'bg-rose-500/10',    border: 'border-rose-500/20',    items: [{ name: 'n8n', level: 72 }, { name: 'Apollo', level: 70 }, { name: 'Workflow Automation', level: 68 }] },
  ]

  const experiences = [
    { role: 'AI GTM Engineer',                         type: 'Internship', org: 'EigenH AI',           period: 'Jul 2026 – Sep 30, 2026', duration: '3 months', color: 'text-teal-400',    bg: 'bg-teal-500/10',    border: 'border-teal-500/20',    dot: 'bg-teal-400',    desc: 'Researched and evaluated AI-powered tools (Apollo, Apify, n8n, Bright Data, Instantly) for lead generation, outreach, and business automation. Identified potential business clients and worked on AI-driven outreach strategies and workflows.', skills: ['Apollo','Apify','n8n','Bright Data','Instantly','AI Automation'] },
    { role: 'Machine Learning Intern',                 type: 'Internship', org: 'FlyRank AI',          period: 'Jul 2026 – Present',  duration: '1 month',   color: 'text-blue-400',    bg: 'bg-blue-500/10',    border: 'border-blue-500/20',    dot: 'bg-blue-400',    desc: 'Fine-tuned ML models for ranking and recommendation tasks, integrated models into production APIs, and conducted performance benchmarking.',                                                        skills: ['Python','ML Models','APIs','Ranking Algorithms']              },
    { role: 'Ai Automation & Intelligence Solutions',  type: 'Internship', org: 'CSRBOX®',             period: 'Jun 2026 – Present',  duration: '2 months',  color: 'text-orange-400',  bg: 'bg-orange-500/10',  border: 'border-orange-500/20',  dot: 'bg-orange-400',  desc: 'Building AI-driven automation and intelligence solutions for social impact initiatives, leveraging machine learning to address real-world challenges.',                                             skills: ['AI Automation','Machine Learning','Social Impact','Python']   },
    { role: 'Data Science & ML Intern',                type: 'Internship', org: 'Upskill Campus',      period: 'Apr 2026 – Jun 2026', duration: '3 months',  color: 'text-amber-400',   bg: 'bg-amber-500/10',   border: 'border-amber-500/20',   dot: 'bg-amber-400',   desc: 'Worked on ML model pipelines, data preprocessing, EDA, feature engineering, and built classification and regression models.',                                                                      skills: ['Python','scikit-learn','Pandas','NumPy','Data Science']       },
    { role: 'Full Stack Developer',                    type: 'Internship', org: 'IntellioAI',          period: 'Aug 2025 – Apr 2026', duration: '9 months',  color: 'text-cyan-400',    bg: 'bg-cyan-500/10',    border: 'border-cyan-500/20',    dot: 'bg-cyan-400',    desc: 'Built full-stack features including CraveCorner — a student e-commerce app with cart, wishlist, order tracking, and REST API integration.',                                                        skills: ['React','Node.js','Express','SQLite3','Full-Stack']            },
    { role: 'Head of Operations',                      type: 'Leadership', org: 'AI Club — KG Reddy',  period: 'Aug 2024 – Jun 2025', duration: '11 months', color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20', dot: 'bg-emerald-400', desc: 'Managed AI club operations, organised 20+ workshops and hackathons, mentored students and coordinated IKARUS Technical Fest.',                                                                      skills: ['Leadership','Event Management','AI/ML','Team Coordination']   },
    { role: 'Ignite Venture Program',                  type: 'Program',    org: 'Wadhwani Foundation', period: '2025',                duration: '6 months',  color: 'text-violet-400',  bg: 'bg-violet-500/10',  border: 'border-violet-500/20',  dot: 'bg-violet-400',  desc: 'Entrepreneurship and innovation program — developed business model, pitch deck, and learned lean startup methodology.',                                                                              skills: ['Entrepreneurship','Business Modeling','Pitching','Innovation'] },
  ]

  if (!mounted) return <div style={{ background: '#050505', minHeight: '100vh' }} />

  return (
    <>
      {!loaderDone && <PageLoader onComplete={onLoaderDone} />}

      <div className={`portfolio-shell bg-[#050505] text-slate-100 transition-opacity duration-700 ${loaderDone ? 'opacity-100' : 'opacity-0'}`}>

        {/* BACKGROUND */}
        <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
          <div className="animate-aurora1 absolute rounded-full blur-[160px]" style={{ width:720, height:520, top:-180,  left:-120,  background:'radial-gradient(ellipse, rgba(129,140,248,0.22) 0%, transparent 68%)' }} />
          <div className="animate-aurora2 absolute rounded-full blur-[160px]" style={{ width:650, height:550, bottom:-150,right:-100, background:'radial-gradient(ellipse, rgba(232,121,249,0.24) 0%, transparent 68%)' }} />
          <div className="animate-aurora3 absolute rounded-full blur-[130px]" style={{ width:420, height:420, top:'30%', left:'42%', background:'radial-gradient(ellipse, rgba(129,140,248,0.10) 0%, transparent 70%)' }} />
          <div className="animate-aurora4 absolute rounded-full blur-[110px]" style={{ width:320, height:320, top:'15%', right:'12%',background:'radial-gradient(ellipse, rgba(232,121,249,0.14) 0%, transparent 70%)' }} />
          <div className="animate-aurora5 absolute rounded-full blur-[110px]" style={{ width:300, height:300, bottom:'20%',left:'10%', background:'radial-gradient(ellipse, rgba(129,140,248,0.12) 0%, transparent 70%)' }} />
          <div className="absolute inset-0" style={{ background:'radial-gradient(ellipse 80% 80% at 50% 50%, transparent 35%, #050505 90%)' }} />
          {BG_PARTICLES.map((p, i) => <div key={i} className="absolute rounded-full" style={{ width:p.s, height:p.s, top:`${p.y}%`, left:`${p.x}%`, background:p.c, opacity:p.o, boxShadow:`0 0 ${p.s*3}px ${p.c}` }} />)}
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-violet-500/50 to-transparent" />
          <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-fuchsia-500/40 to-transparent" />
          <svg className="absolute inset-0 w-full h-full opacity-[0.028]" xmlns="http://www.w3.org/2000/svg">
            <filter id="bg-grain"><feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="4" stitchTiles="stitch" /><feColorMatrix type="saturate" values="0" /></filter>
            <rect width="100%" height="100%" filter="url(#bg-grain)" />
          </svg>
        </div>

        <MouseGlow />

        {/* Progress bar — only in section view */}
        {view === 'section' && (
          <div className="fixed top-0 left-0 z-[60] h-[2px] bg-gradient-to-r from-violet-500 via-fuchsia-500 to-purple-400 transition-all duration-500"
            style={{ width: `${(current / (SECTIONS.length - 1)) * 100}%` }} />
        )}

        {/* NAVBAR */}
        <header className="site-header fixed top-0 inset-x-0 z-50 h-14 flex items-center justify-between px-6 md:px-12 backdrop-blur-xl border-b border-white/[0.07]"
          style={{ background: 'rgba(5,5,5,0.5)' }}>
          {/* Brand — logo + full name on one line */}
          <button onClick={goToFlower} className="flex items-center gap-3 group">
            <div className="transition-transform duration-200 group-hover:scale-105 animate-logo-pulse">
              <Logo size={32} uid="nav" />
            </div>
            <span className="font-black text-[14px] text-white tracking-wide whitespace-nowrap">
              Akshitha Namaji
            </span>
          </button>

          {/* Center — current section indicator */}
          {view === 'section' && (
            <div className="hidden md:flex items-center gap-2">
              <span className="text-[10px] font-mono text-slate-600">{SECTIONS[current].num}</span>
              <span className="w-1 h-1 rounded-full bg-slate-700 inline-block" />
              <span className="text-[11px] font-semibold text-orange-400 uppercase tracking-widest">{SECTIONS[current].label}</span>
            </div>
          )}

          {/* Right — resume button + nav controls */}
          <div className="flex items-center gap-3">
            {view === 'section' && (
              <button onClick={goToFlower} className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08] text-slate-400 text-xs font-medium hover:text-cyan-400 hover:border-cyan-500/30 transition-all">
                <Home size={11} /> Home
              </button>
            )}

            {/* Resume button — unique design */}
            <a
              href="/resume"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 relative overflow-hidden group"
              style={{
                padding: '6px 14px',
                borderRadius: 9,
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                textDecoration: 'none',
                color: '#fff',
                background: 'linear-gradient(135deg, rgba(129,140,248,0.18) 0%, rgba(232,121,249,0.18) 100%)',
                border: '1px solid rgba(129,140,248,0.38)',
                boxShadow: '0 0 18px rgba(129,140,248,0.12), inset 0 0 12px rgba(232,121,249,0.06)',
                transition: 'all 0.25s ease',
              }}
              onMouseEnter={e => {
                const el = e.currentTarget as HTMLAnchorElement
                el.style.boxShadow = '0 0 28px rgba(129,140,248,0.35), 0 0 14px rgba(232,121,249,0.25)'
                el.style.borderColor = 'rgba(129,140,248,0.7)'
                el.style.background = 'linear-gradient(135deg, rgba(129,140,248,0.28) 0%, rgba(232,121,249,0.28) 100%)'
              }}
              onMouseLeave={e => {
                const el = e.currentTarget as HTMLAnchorElement
                el.style.boxShadow = '0 0 18px rgba(129,140,248,0.12), inset 0 0 12px rgba(232,121,249,0.06)'
                el.style.borderColor = 'rgba(129,140,248,0.38)'
                el.style.background = 'linear-gradient(135deg, rgba(129,140,248,0.18) 0%, rgba(232,121,249,0.18) 100%)'
              }}
            >
              {/* Shimmer sweep on hover */}
              <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ background: 'linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.12) 50%, transparent 70%)', transform: 'translateX(-100%)', animation: 'none' }}
              />
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-cyan-400 relative z-10">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <polyline points="14 2 14 8 20 8"/>
                <line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>
              </svg>
              <span className="relative z-10" style={{ background: 'linear-gradient(90deg,#818cf8,#a78bfa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                Resume
              </span>
              <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="#a78bfa" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="relative z-10">
                <line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/>
              </svg>
            </a>

            <button onClick={() => setMenuOpen(o => !o)} className="p-2 rounded-lg bg-white/[0.04] border border-white/[0.08] text-slate-400 hover:text-white transition-colors md:hidden">
              {menuOpen ? <XIcon /> : <Menu size={17} />}
            </button>
          </div>
        </header>

        {menuOpen && (
          <div className="mobile-menu fixed top-14 inset-x-0 z-50 bg-[#050505]/98 backdrop-blur-2xl border-b border-white/10 md:hidden">
            <button onClick={() => { goToFlower(); setMenuOpen(false) }} className="flex items-center gap-3 w-full px-6 py-3 border-b border-white/5 text-sm text-cyan-400">
              <Home size={13} /> Flower Home
            </button>
            {SECTIONS.map((s, i) => (
              <button key={s.id} onClick={() => { openSection(i); setMenuOpen(false) }}
                className={`flex items-center gap-3 w-full px-6 py-3 border-b border-white/5 last:border-0 text-sm transition-colors ${view === 'section' && i === current ? 'text-cyan-400 bg-cyan-500/5' : 'text-slate-400 hover:text-white'}`}>
                <span className="font-mono text-[10px] text-slate-600">{s.num}</span>{s.label}
              </button>
            ))}
          </div>
        )}

        {/* ══ FLOWER VIEW ══ */}
        {loaderDone && view === 'flower' && (
          <div className="pt-14">
            <FlowerLanding key={flowerKey} onSelect={openSection} role={role} />
          </div>
        )}

        {/* ══ SECTION VIEW — single section, scrollable, back button only ══ */}
        {view === 'section' && (
          <div className="section-scroller overflow-y-auto" style={{ height: 'calc(100vh - 56px)', marginTop: '56px' }}>

            {/* Sticky back button */}
            <div className="section-backbar sticky top-0 z-40 flex justify-center pt-4 pb-3 pointer-events-none">
              <button onClick={goToFlower}
                className="pointer-events-auto flex items-center gap-2 px-5 py-2 rounded-full border border-cyan-500/30 bg-[#050505]/90 backdrop-blur-xl text-cyan-400 text-xs font-semibold hover:bg-cyan-500/15 hover:border-cyan-500/50 transition-all shadow-lg shadow-cyan-500/10">
                <Home size={13} /> Back to Flower
              </button>
            </div>

            {/* 01 ABOUT */}
            {current === 0 && (
              <div className="about-section section-root h-full flex overflow-hidden relative" style={{ padding: '18px 28px 18px 28px', gap: 0 }}>

                {/* faint "01" watermark */}
                <div className="absolute select-none pointer-events-none" style={{ right: '-2%', bottom: '-8%', fontSize: '32vw', fontWeight: 900, lineHeight: 1, letterSpacing: '-0.05em', color: 'rgba(232,121,249,0.028)', zIndex: 0 }}>01</div>

                {/* ══ LEFT — Quote + Identity ══ */}
                <div className="about-left flex flex-col justify-center min-w-0 pr-8" style={{ flex: '0 0 44%', zIndex: 1, borderRight: '1px solid rgba(255,255,255,0.055)' }}>

                  {/* section label */}
                  <div className="flex items-center gap-2 mb-5" style={{ animation: 'reveal-left 0.55s cubic-bezier(0.22,1,0.36,1) both' }}>
                    <div style={{ width: 20, height: 1.5, background: 'linear-gradient(90deg,#7c3aed,#e879f9)', borderRadius: 2 }} />
                    <span style={{ fontSize: 9, fontFamily: 'monospace', letterSpacing: '0.35em', textTransform: 'uppercase', color: '#7c3aed', opacity: 0.85 }}>01 · About Me</span>
                  </div>

                  {/* name */}
                  <div className="mb-5" style={{ animation: 'reveal-left 0.6s cubic-bezier(0.22,1,0.36,1) 70ms both' }}>
                    <h1 style={{ fontSize: 'clamp(2.8rem,5vw,4rem)', fontWeight: 900, lineHeight: 0.9, letterSpacing: '-0.04em', margin: 0 }}>
                      <span style={{ color: '#f8fafc' }}>Akshitha</span><br />
                      <span style={{ color: '#f8fafc' }}>Namaji</span>
                    </h1>
                  </div>

                  {/* status row */}
                  <div className="about-status flex items-center gap-2 mb-6" style={{ animation: 'reveal-left 0.55s cubic-bezier(0.22,1,0.36,1) 130ms both' }}>
                    <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#7c3aed', display: 'inline-block', boxShadow: '0 0 8px #7c3aed', animation: 'pulse-glow 2s ease-in-out infinite', flexShrink: 0 }} />
                    <span style={{ fontSize: 11.5, color: '#64748b', fontWeight: 600, letterSpacing: '0.02em' }}>AI Developer &amp; Builder · Open to Work · Hyderabad</span>
                  </div>

                  {/* personal quote */}
                  <blockquote style={{ margin: '0 0 20px 0', padding: '14px 18px', borderLeft: '2px solid #7c3aed', background: 'rgba(232,121,249,0.06)', borderRadius: '0 12px 12px 0', animation: 'reveal-up 0.65s cubic-bezier(0.22,1,0.36,1) 185ms both' }}>
                    <p style={{ fontSize: 14, color: '#c4b5fd', fontStyle: 'italic', lineHeight: 1.6, margin: 0, fontWeight: 500 }}>
                      "I don't just write code — I build experiences that make a real difference in people's lives."
                    </p>
                  </blockquote>

                  {/* intro paragraph */}
                  <p style={{ fontSize: 12.5, color: '#64748b', lineHeight: 1.78, margin: '0 0 22px 0', animation: 'reveal-up 0.6s cubic-bezier(0.22,1,0.36,1) 240ms both' }}>
                    I'm a final-year <span style={{ color: '#a78bfa', fontWeight: 600 }}>CSE-AIML student</span> at KG Reddy College, Hyderabad — curious, driven, and always building something. I started coding to create things that actually help people, and I've spent four years turning that belief into projects, certifications, and real hands-on experience. Now, on the verge of graduating, I'm ready to take everything I've learned and make a real dent.
                  </p>

                  {/* chips */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7, animation: 'reveal-up 0.55s cubic-bezier(0.22,1,0.36,1) 300ms both' }}>
                    {[
                      { label: '📍 Hyderabad, India', c: '#818cf8' },
                      { label: '🚀 Open to Work',     c: '#7c3aed' },
                      { label: '🤝 Open to Collaborate', c: '#e879f9' },
                    ].map(({ label, c }) => (
                      <span key={label} style={{ padding: '5px 13px', borderRadius: 999, fontSize: 10.5, fontWeight: 600, background: `${c}10`, border: `1px solid ${c}28`, color: c, cursor: 'default', whiteSpace: 'nowrap' }}>{label}</span>
                    ))}
                  </div>

                  {/* quick stats */}
                  <div style={{ display: 'flex', gap: 0, marginTop: 20 }}>
                    {[
                      { label: 'Certifications', c: '#7c3aed', suffix: '+', idx: 0 },
                      { label: 'Projects',        c: '#818cf8', suffix: '+', idx: 1 },
                      { label: 'Graduating',      c: '#f59e0b', suffix: '',  idx: 2 },
                    ].map(({ label, c, suffix, idx }, i) => (
                      <div key={label} style={{ flex: 1, textAlign: 'center', padding: '10px 0', borderRight: i < 2 ? '1px solid rgba(255,255,255,0.06)' : 'none', animation: `scale-in 0.5s cubic-bezier(0.22,1,0.36,1) ${360 + i * 80}ms both` }}>
                        <div style={{ fontSize: 20, fontWeight: 900, color: c, lineHeight: 1, letterSpacing: '-0.03em' }}>
                          {statCounts[idx]}{suffix}
                        </div>
                        <div style={{ fontSize: 9.5, color: '#475569', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', marginTop: 3 }}>{label}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* ══ RIGHT — Story panels ══ */}
                <div className="about-right flex flex-col justify-center flex-1 min-w-0 pl-8 gap-4" style={{ zIndex: 1 }}>

                  {([
                    {
                      icon: '🔥', color: '#f59e0b', delay: 0,
                      heading: 'My Passion',
                      text: "I'm passionate about the intersection of AI and human experience. Whether it's helping someone with a disability communicate more freely, automating a tedious task for a small business owner, or making education more accessible — I want every line of code I write to solve something real.",
                    },
                    {
                      icon: '🎯', color: '#7c3aed', delay: 90,
                      heading: 'My Ambition',
                      text: "I want to become a product-focused AI developer who doesn't just ship features — but shapes experiences. I aim to build AI-powered products that reach millions of users, lead teams with empathy, and bridge the gap between cutting-edge technology and the people who need it most.",
                    },
                    {
                      icon: '🚀', color: '#818cf8', delay: 180,
                      heading: 'My Goals',
                      text: "Short-term: land meaningful internships and collaborate on projects that challenge me. Long-term: launch my own AI product, contribute to open-source, and build a career where innovation and impact go hand in hand. I'm not chasing a job — I'm building a mission.",
                    },
                    {
                      icon: '💡', color: '#ec4899', delay: 270,
                      heading: 'What I Build',
                      text: "Style AI (skin-tone-aware fashion recs), Vaani AI (voice-based govt forms for low-literacy users), Tribal Mart (e-commerce for artisans), Scene Weaver (AI scriptwriting), CodeZEN (learn-to-code platform) — every project I pick has a real person on the other end.",
                    },
                  ]).map(({ icon, color, delay, heading, text }) => (
                    <div key={heading}
                      style={{
                        padding: '16px 20px', borderRadius: 16,
                        background: `${color}07`, border: `1px solid ${color}1e`,
                        transition: 'all 0.25s ease', cursor: 'default',
                        animation: `reveal-right 0.6s cubic-bezier(0.22,1,0.36,1) ${delay}ms both`,
                      }}
                      onMouseEnter={e => {
                        const el = e.currentTarget as HTMLDivElement
                        el.style.background = `${color}12`
                        el.style.borderColor = `${color}40`
                        el.style.transform = 'translateX(-3px)'
                        el.style.boxShadow = `0 0 32px ${color}12`
                      }}
                      onMouseLeave={e => {
                        const el = e.currentTarget as HTMLDivElement
                        el.style.background = `${color}07`
                        el.style.borderColor = `${color}1e`
                        el.style.transform = 'none'
                        el.style.boxShadow = 'none'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                        <span style={{ fontSize: 18, lineHeight: 1 }}>{icon}</span>
                        <span style={{ fontSize: 13, fontWeight: 800, color: '#f1f5f9', letterSpacing: '-0.01em' }}>{heading}</span>
                        <div style={{ flex: 1, height: 1, background: `linear-gradient(90deg,${color}40,transparent)`, marginLeft: 4 }} />
                      </div>
                      <p style={{ fontSize: 12, color: '#64748b', lineHeight: 1.72, margin: 0 }}>{text}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 02 EDUCATION */}
            {current === 1 && <EducationSection />}

            {/* 03 LEADERSHIP */}
            {current === 2 && <LeadershipSection />}

            {/* 04 EXPERIENCE */}
            {current === 3 && <ExperienceSection />}

            {/* 05 PROJECTS */}
            {current === 4 && <ProjectsSection />}

            {/* 06 SKILLS */}
            {current === 5 && <SkillsSection />}

            {/* 07 CERTIFICATES */}
            {current === 6 && <CertificatesSection />}


            {/* 08 CONTACT */}
            {current === 7 && <ContactSection />}

            <div className="h-16" />
          </div>
        )}

      </div>
    </>
  )
}
