import { useEffect, useState } from 'react'

/* ── Commentary event data ── */
const EVENTS = [
  { id:0, type:'ELIMINATION', color:'#f87171', bg:'rgba(239,68,68,0.10)',
    text:'AWM headshot at 247 metres — squad leader down. Three remain in sector E4.' },
  { id:1, type:'BLUE ZONE',   color:'#fbbf24', bg:'rgba(245,158,11,0.10)',
    text:'Fourteen seconds before impact. Rotate northwest now — cover is available.' },
  { id:2, type:'CLUTCH',      color:'#c084fc', bg:'rgba(168,85,247,0.10)',
    text:'1 vs 3 situation. Last survivor. Every decision from here decides the match.' },
  { id:3, type:'KNOCKED',     color:'#fb923c', bg:'rgba(249,115,22,0.10)',
    text:'Kar98 body shot connects. Rival down — enemies closing in for the revive.' },
  { id:4, type:'ROTATE',      color:'#60a5fa', bg:'rgba(59,130,246,0.10)',
    text:'High ground secured at Hacienda. Superior angle on all remaining squads.' },
  { id:5, type:'SQUAD WIPE',  color:'#4ade80', bg:'rgba(74,222,128,0.10)',
    text:'Full squad eliminated. 8 kills, sector clear. Zone is yours.' },
  { id:6, type:'CLUTCH',      color:'#c084fc', bg:'rgba(168,85,247,0.10)',
    text:'Final circle — 40 metres across. Two squads remain. This is the championship.' },
]

/* ── Match stats that cycle ── */
const MAPS = ['ERANGEL', 'MIRAMAR', 'SANHOK', 'VIKENDI']
const MODES = ['FPP', 'TPP']

function CommentaryFeed() {
  const [head, setHead]         = useState(0)       // index of newest event
  const [alive, setAlive]       = useState(38)
  const [processing, setProc]   = useState(false)
  const [progress, setProgress] = useState(0)
  const [mapIdx, setMapIdx]     = useState(0)
  const [key, setKey]           = useState(0)       // forces re-mount for animation

  useEffect(() => {
    const tick = setInterval(() => {
      setProc(true)
      setProgress(0)

      let p = 0
      const bar = setInterval(() => {
        p = Math.min(p + 12, 100)
        setProgress(p)
        if (p >= 100) clearInterval(bar)
      }, 90)

      setTimeout(() => {
        setHead(h => (h + 1) % EVENTS.length)
        setAlive(a => Math.max(a - Math.floor(Math.random() * 3 + 1), 2))
        setKey(k => k + 1)
        setProc(false)
        setProgress(0)
      }, 1100)
    }, 4200)
    return () => clearInterval(tick)
  }, [])

  const indices = [head, (head + EVENTS.length - 1) % EVENTS.length, (head + EVENTS.length - 2) % EVENTS.length]

  return (
    <div style={{
      background: 'var(--card)',
      border: '1px solid var(--bd)',
      borderRadius: 'var(--r)',
      display: 'flex', flexDirection: 'column',
      height: '100%', overflow: 'hidden',
    }}>
      {/* Header */}
      <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--bd)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span className="live-dot" />
          <span style={{ fontFamily: 'var(--font)', fontSize: '12px', fontWeight: 'var(--fw-b)', color: 'var(--t1)', letterSpacing: '0.04em' }}>
            LIVE COMMENTARY
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ fontFamily: 'var(--font)', fontSize: '12px', fontWeight: 'var(--fw-r)', color: 'var(--t3)', letterSpacing: '0.04em' }}>
            {MAPS[mapIdx % MAPS.length]} · {MODES[mapIdx % MODES.length]}
          </span>
          <span style={{ fontFamily: 'var(--font)', fontSize: '11px', fontWeight: 'var(--fw-b)', background: 'var(--accent-bg)', color: 'var(--accent)', padding: '3px 10px', borderRadius: 'var(--r-pill)', letterSpacing: '0.04em', whiteSpace: 'nowrap' }}>
            {alive} ALIVE
          </span>
        </div>
      </div>

      {/* Events feed */}
      <div style={{ flex: 1, padding: '12px', display: 'flex', flexDirection: 'column', gap: '10px', overflow: 'hidden' }}>
        {indices.map((idx, i) => {
          const evt = EVENTS[idx]
          const isNew = i === 0
          return (
            <div key={isNew ? `${key}-new` : `${idx}-${i}`}
              className={isNew ? 'line-in' : ''}
              style={{
                padding: '12px',
                background: 'var(--surface)',
                borderRadius: 'var(--r-xs)',
                border: '1px solid var(--bd)',
                opacity: i === 2 ? 0.38 : i === 1 ? 0.70 : 1,
                transition: 'opacity 0.5s ease',
                flexShrink: 0,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '7px' }}>
                <span style={{
                  fontFamily: 'var(--font)', fontSize: '11px', fontWeight: 'var(--fw-b)',
                  background: evt.bg, color: evt.color,
                  padding: '2px 9px', borderRadius: 'var(--r-pill)', letterSpacing: '0.06em',
                }}>{evt.type}</span>
                <span style={{ fontFamily: 'var(--font)', fontSize: '12px', fontWeight: 'var(--fw-r)', color: 'var(--t3)' }}>
                  {String(Math.floor(Math.random() * 2) + 3)}:{String(Math.floor(Math.random() * 59)).padStart(2,'0')}
                </span>
              </div>
              <p style={{ fontFamily: 'var(--font)', fontSize: '13px', fontWeight: 'var(--fw-r)', color: 'var(--t2)', lineHeight: 1.5, margin: 0 }}>
                {evt.text}
              </p>
            </div>
          )
        })}
      </div>

      {/* Footer — processing bar */}
      <div style={{ padding: '12px 16px', borderTop: '1px solid var(--bd)', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '7px' }}>
          <span style={{ fontFamily: 'var(--font)', fontSize: '11px', fontWeight: 'var(--fw-r)', color: 'var(--t3)', letterSpacing: '0.05em' }}>
            {processing ? 'AI PROCESSING EVENT…' : 'MONITORING GAMEPLAY'}
          </span>
          <span style={{ fontFamily: 'var(--font)', fontSize: '11px', fontWeight: 'var(--fw-r)', color: 'var(--t3)' }}>
            {processing ? `${(progress * 0.021).toFixed(1)}s` : '< 2.1s avg'}
          </span>
        </div>
        <div style={{ height: '2px', background: 'var(--bd)', borderRadius: 'var(--r-pill)', overflow: 'hidden', position: 'relative' }}>
          <div style={{
            position: 'absolute', inset: 0,
            background: 'var(--accent)',
            width: processing ? `${progress}%` : '28%',
            opacity: processing ? 1 : 0.3,
            borderRadius: 'var(--r-pill)',
            transition: processing ? 'width 0.1s linear' : 'none',
          }} />
        </div>
      </div>
    </div>
  )
}

/* ══════════════════════════════════════════════════════
   HERO
   ══════════════════════════════════════════════════════ */
export default function Hero() {
  return (
    <section id="home" aria-label="Hero" style={{
      background: 'var(--bg)',
      paddingTop: '56px',
      minHeight: '100vh',
      display: 'flex', alignItems: 'center',
    }}>
      <div className="wrap" style={{ paddingTop: 'clamp(48px,7vh,80px)', paddingBottom: 'clamp(48px,7vh,80px)', width: '100%' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'clamp(280px,50%,560px) 1fr',
          gap: 'clamp(32px,5vw,72px)',
          alignItems: 'center',
        }}>

          {/* ── Left: copy ── */}
          <div>
            {/* Live label */}
            <div className="hero-1" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '28px', padding: '5px 14px 5px 10px', background: 'var(--card)', border: '1px solid var(--bd)', borderRadius: 'var(--r-pill)' }}>
              <span className="live-dot" />
              <span style={{ fontFamily: 'var(--font)', fontSize: '12px', fontWeight: 'var(--fw-r)', color: 'var(--t2)', letterSpacing: '0.05em' }}>
                AI commentary · Early access open
              </span>
            </div>

            {/* Headline */}
            <h1 className="hero-2" style={{
              fontFamily: 'var(--font)',
              fontSize: 'var(--fs-xl)',
              fontWeight: 'var(--fw-b)',
              lineHeight: 1.0,
              letterSpacing: '-0.035em',
              color: 'var(--t1)',
              margin: '0 0 24px',
              overflowWrap: 'anywhere',
              minWidth: 0,
            }}>
              Your clutches<br />deserve a<br />commentator.
            </h1>

            {/* Body */}
            <p className="hero-3" style={{
              fontFamily: 'var(--font)',
              fontSize: 'var(--fs-sm)',
              fontWeight: 'var(--fw-r)',
              color: 'var(--t2)',
              lineHeight: 1.7,
              margin: '0 0 36px',
              maxWidth: '420px',
            }}>
              ClutchCast watches your live BGMI stream with AI — detecting every kill, zone push, and clutch moment — then delivers real-time voiced commentary automatically. Focus on winning. We handle the hype.
            </p>

            {/* CTAs */}
            <div className="hero-4" style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
              <a href="#trial" style={{
                fontFamily: 'var(--font)', fontSize: 'var(--fs-sm)', fontWeight: 'var(--fw-b)',
                background: 'var(--t1)', color: 'var(--bg)',
                padding: '13px 28px', borderRadius: 'var(--r-sm)',
                textDecoration: 'none', letterSpacing: '-0.01em',
                transition: 'opacity 0.2s', whiteSpace: 'nowrap',
              }}
                onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
                onMouseLeave={e => e.currentTarget.style.opacity = '1'}
              >
                Start free trial
              </a>
              <a href="#how-it-works" style={{
                fontFamily: 'var(--font)', fontSize: 'var(--fs-sm)', fontWeight: 'var(--fw-r)',
                color: 'var(--t2)',
                padding: '12px 24px', borderRadius: 'var(--r-sm)',
                border: '1px solid var(--bd-hi)',
                textDecoration: 'none',
                transition: 'color 0.2s, border-color 0.2s', whiteSpace: 'nowrap',
              }}
                onMouseEnter={e => { e.currentTarget.style.color = 'var(--t1)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.30)' }}
                onMouseLeave={e => { e.currentTarget.style.color = 'var(--t2)'; e.currentTarget.style.borderColor = 'var(--bd-hi)' }}
              >
                See how it works →
              </a>
            </div>

            {/* Trust */}
            <p className="hero-5" style={{ fontFamily: 'var(--font)', fontSize: '12px', fontWeight: 'var(--fw-r)', color: 'var(--t3)', margin: '20px 0 0', letterSpacing: '0.02em' }}>
              7-day free trial · No credit card · Setup in 5 minutes
            </p>
          </div>

          {/* ── Right: live commentary feed ── */}
          <div style={{ minHeight: 'clamp(380px, 55vh, 540px)' }}>
            <CommentaryFeed />
          </div>

        </div>
      </div>

      {/* Responsive: stack on mobile */}
      <style>{`
        @media (max-width: 768px) {
          #home > div > div {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  )
}
