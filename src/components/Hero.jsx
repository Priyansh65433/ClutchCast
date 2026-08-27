import { useEffect, useState } from 'react'

/* ── Design tokens ── */
const C = {
  paper:   '#ebebE7',
  panel:   '#d8d8d2',
  card:    '#ffffff',
  ink:     '#0a0a0a',
  slate:   '#4a4a44',
  smoke:   '#8c8c86',
  mint:    '#d1ffca',
  volt:    '#bdff23',
  blue:    '#4169e1',
  green:   '#5c9c48',
  night:   '#0f0f0d',
  nightpanel: '#1c1c18',
}

/* ── Waveform ── */
function Waveform({ color = '#bdff23', bars = 8 }) {
  const cls = ['wave-bar-1','wave-bar-2','wave-bar-3','wave-bar-4','wave-bar-5','wave-bar-6','wave-bar-7','wave-bar-8']
  return (
    <div style={{ display:'flex', alignItems:'center', gap:'3px', height:'24px' }} aria-hidden="true">
      {Array.from({ length: bars }).map((_, i) => (
        <span key={i} className={`block rounded-full ${cls[i % cls.length]}`} style={{ width:'3px', background:color }} />
      ))}
    </div>
  )
}

/* ── 4 animated product scenes ── */
const SCENES = [
  { label:'THE PROBLEM',  color:'#FF4655', Component: S1 },
  { label:'THE SETUP',    color:'#3B82F6', Component: S2 },
  { label:'AI IN ACTION', color:'#bdff23', Component: S3 },
  { label:'THE RESULT',   color:'#F59E0B', Component: S4 },
]

function S1() { return (<>
  <rect width="328" height="195" fill="#0C0608" />
  <rect x="124" y="18" width="80" height="140" rx="10" fill="#1A1014" stroke="#FF4655" strokeWidth="1.5" />
  <rect x="134" y="30" width="60" height="108" rx="6" fill="#0C0608" />
  <text x="164" y="90" textAnchor="middle" fill="#FF4655" fontSize="22">🎮</text>
  <rect x="20" y="30" width="90" height="30" rx="8" fill="#1E1016" stroke="rgba(255,70,85,0.3)" strokeWidth="1" />
  <text x="65" y="50" textAnchor="middle" fill="rgba(255,255,255,0.65)" fontSize="9.5">😤 say something!!</text>
  <rect x="220" y="55" width="88" height="30" rx="8" fill="#1E1016" stroke="rgba(255,70,85,0.3)" strokeWidth="1" />
  <text x="264" y="75" textAnchor="middle" fill="rgba(255,255,255,0.65)" fontSize="9.5">💀 lol bro missed</text>
  <rect x="20" y="78" width="86" height="30" rx="8" fill="#1E1016" stroke="rgba(255,70,85,0.3)" strokeWidth="1" />
  <text x="63" y="98" textAnchor="middle" fill="rgba(255,255,255,0.65)" fontSize="9.5">🔴 viewers leaving</text>
  {[0,1,2,3].map(i=><line key={i} x1={158+i*6} y1={12} x2={160+i*6} y2={22} stroke="#FF4655" strokeWidth="1.5" opacity="0.7"/>)}
  <text x="164" y="182" textAnchor="middle" fill="rgba(255,255,255,0.35)" fontSize="10">Stream dying · Game suffering</text>
</>)}

function S2() { return (<>
  <rect width="328" height="195" fill="#060810" />
  <rect x="30" y="50" width="60" height="100" rx="8" fill="#0E1018" stroke="rgba(59,130,246,0.5)" strokeWidth="1.5" />
  <rect x="38" y="60" width="44" height="78" rx="4" fill="#060810" />
  <text x="60" y="105" textAnchor="middle" fill="#bdff23" fontSize="14">📱</text>
  <path d="M 95 100 L 128 100" stroke="#3B82F6" strokeWidth="2" strokeDasharray="5,3" />
  <polygon points="128,95 138,100 128,105" fill="#3B82F6" />
  <rect x="140" y="72" width="60" height="56" rx="10" fill="#0E1420" stroke="#3B82F6" strokeWidth="1.5" />
  <text x="170" y="98" textAnchor="middle" fill="#bdff23" fontSize="11" fontWeight="bold">CC</text>
  <text x="170" y="112" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="8">ClutchCast</text>
  <path d="M 205 100 L 238 100" stroke="#3B82F6" strokeWidth="2" strokeDasharray="5,3" />
  <polygon points="238,95 248,100 238,105" fill="#3B82F6" />
  <rect x="250" y="72" width="50" height="56" rx="8" fill="#080E18" stroke="rgba(59,130,246,0.3)" strokeWidth="1" />
  <text x="275" y="100" textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="18">🔊</text>
  <text x="164" y="158" textAnchor="middle" fill="rgba(255,255,255,0.40)" fontSize="10">Connect once. That&apos;s it.</text>
</>)}

function S3() { return (<>
  <rect width="328" height="195" fill="#060A06" />
  <rect x="100" y="20" width="60" height="105" rx="8" fill="#0C0E0C" stroke="rgba(189,255,35,0.4)" strokeWidth="1.5" />
  <rect x="108" y="30" width="44" height="82" rx="4" fill="#040804" />
  <text x="130" y="78" textAnchor="middle" fill="#bdff23" fontSize="12">🎮</text>
  <circle cx="230" cy="72" r="22" fill="none" stroke="#bdff23" strokeWidth="1.5" opacity="0.8" />
  <circle cx="230" cy="72" r="10" fill="rgba(189,255,35,0.12)" stroke="#bdff23" strokeWidth="1" />
  <circle cx="230" cy="72" r="4" fill="#bdff23" opacity="0.8" />
  <line x1="164" y1="60" x2="208" y2="68" stroke="#bdff23" strokeWidth="1" strokeDasharray="4,3" opacity="0.5" />
  <rect x="108" y="30" width="22" height="16" rx="3" fill="none" stroke="#FF4655" strokeWidth="1.2" opacity="0.9" />
  <text x="119" y="41" textAnchor="middle" fill="#FF4655" fontSize="7" fontWeight="bold">KILL</text>
  <rect x="130" y="60" width="22" height="16" rx="3" fill="none" stroke="#3B82F6" strokeWidth="1.2" opacity="0.9" />
  <text x="141" y="71" textAnchor="middle" fill="#3B82F6" fontSize="7" fontWeight="bold">ZONE</text>
  <rect x="14" y="130" width="200" height="40" rx="10" fill="#0C1208" stroke="rgba(189,255,35,0.25)" strokeWidth="1" />
  <text x="24" y="147" fill="#bdff23" fontSize="8" fontWeight="bold">🎙 KNOCKED! Clean AWM shot —</text>
  <text x="24" y="161" fill="rgba(255,255,255,0.65)" fontSize="8">180m cross-compound. INSANE!</text>
  <text x="164" y="188" textAnchor="middle" fill="rgba(255,255,255,0.30)" fontSize="9">Under 3 seconds · automatic</text>
</>)}

function S4() { return (<>
  <rect width="328" height="195" fill="#080608" />
  <rect x="30" y="40" width="70" height="100" rx="10" fill="#0E0C10" stroke="rgba(189,255,35,0.3)" strokeWidth="1.5" />
  <text x="65" y="82" textAnchor="middle" fontSize="20">🏆</text>
  <text x="65" y="102" textAnchor="middle" fill="#bdff23" fontSize="11" fontWeight="bold">#1</text>
  <text x="65" y="118" textAnchor="middle" fill="rgba(255,255,255,0.45)" fontSize="8">FOCUSED</text>
  <text x="210" y="42" textAnchor="middle" fill="#bdff23" fontSize="11" fontWeight="bold">↑ +147%</text>
  {[{x:160,h:30},{x:178,h:45},{x:196,h:60},{x:214,h:80},{x:232,h:105},{x:250,h:125}].map((b,i)=>(
    <rect key={i} x={b.x} y={130-b.h} width="14" height={b.h} rx="3" fill={i<4?`rgba(189,255,35,${0.3+i*0.12})`:'#bdff23'} />
  ))}
  <polyline points="167,110 185,95 203,80 221,60 239,40 257,18" fill="none" stroke="#bdff23" strokeWidth="1.5" strokeDasharray="4,2" opacity="0.7" />
  <text x="164" y="182" textAnchor="middle" fill="rgba(255,255,255,0.35)" fontSize="10">Play better · Earn more viewers</text>
</>)}

/* ── ProductStory animation ── */
function ProductStory() {
  const [scene, setScene] = useState(0)
  const [vis, setVis] = useState(true)
  const DUR = 8250
  useEffect(() => {
    const t = setInterval(() => {
      setVis(false)
      setTimeout(() => { setScene(s => (s+1) % SCENES.length); setVis(true) }, 380)
    }, DUR)
    return () => clearInterval(t)
  }, [])
  const cur = SCENES[scene]
  const Cmp = cur.Component
  return (
    <div style={{ background:'rgba(8,6,8,0.96)', display:'flex', flexDirection:'column', flex:1, height:'100%' }} role="img" aria-label="ClutchCast live AI commentary demo">
      {/* Header bar */}
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'12px 16px', borderBottom:'1px solid rgba(255,255,255,0.07)', flexShrink:0 }}>
        <div style={{ display:'flex', alignItems:'center', gap:'8px' }}>
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ background:cur.color }}/>
            <span className="relative inline-flex rounded-full h-2 w-2" style={{ background:cur.color }}/>
          </span>
          <span style={{ fontFamily:'var(--font-mono)', fontSize:'9px', letterSpacing:'0.08em', color:cur.color }}>{cur.label}</span>
        </div>
        <div style={{ display:'flex', gap:'5px' }}>
          {SCENES.map((s,i)=><span key={i} style={{ height:'5px', borderRadius:'999px', background:i===scene?s.color:'rgba(255,255,255,0.18)', width:i===scene?'16px':'5px', transition:'width 0.35s, background 0.35s' }}/>)}
        </div>
      </div>
      {/* SVG scene */}
      <div style={{ flex:1, overflow:'hidden' }}>
        <svg viewBox="0 0 328 195" style={{ width:'100%', height:'100%', display:'block', opacity:vis?1:0, transition:'opacity 0.38s ease' }} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <Cmp />
        </svg>
      </div>
      {/* Footer bar */}
      <div style={{ padding:'10px 16px 8px', display:'flex', alignItems:'center', justifyContent:'space-between', flexShrink:0, borderTop:'1px solid rgba(255,255,255,0.07)' }}>
        <Waveform color={cur.color} bars={8} />
        <span style={{ fontFamily:'var(--font-mono)', fontSize:'9px', color:'rgba(255,255,255,0.30)', letterSpacing:'0.05em' }}>{scene+1} / {SCENES.length} · AUTO</span>
      </div>
      {/* Progress bar */}
      <div style={{ height:'2px', background:'rgba(255,255,255,0.06)', flexShrink:0 }}>
        <div style={{ height:'100%', background:cur.color, width:vis?'100%':'0%', transition:vis?`width ${DUR}ms linear`:'width 0s' }}/>
      </div>
    </div>
  )
}

/* ══════════════════════════════════════
   HERO — Voxra two-panel card layout
   Left: warm gray panel + big headline
   Right: dark panel + ProductStory
   ══════════════════════════════════════ */
export default function Hero({ nightMode }) {
  const pageBg    = nightMode ? C.night   : C.paper
  const leftBg    = nightMode ? C.nightpanel : C.panel
  const headColor = nightMode ? '#ffffff' : C.ink
  const bodyColor = nightMode ? 'rgba(255,255,255,0.55)' : C.slate
  const metaColor = nightMode ? 'rgba(255,255,255,0.30)' : C.smoke

  return (
    <section id="home" aria-label="Hero" style={{
      background: pageBg,
      paddingTop: '64px',
      minHeight: '100vh',
      display: 'flex', flexDirection: 'column',
      transition: 'background 0.4s',
    }}>
      <div style={{
        maxWidth: '1280px', margin: '0 auto', width: '100%',
        padding: 'clamp(16px,2vw,24px) clamp(16px,3vw,32px)',
        flex: 1, display: 'flex',
      }}>
        <div className="hero-grid" style={{ width: '100%' }}>

          {/* ════ LEFT — warm gray card panel ════ */}
          <div className="card-panel" style={{
            background: leftBg,
            padding: 'clamp(28px,4vw,48px)',
            display: 'flex', flexDirection: 'column',
            justifyContent: 'space-between',
            position: 'relative',
            minHeight: 'clamp(460px, 70vh, 680px)',
          }}>
            {/* Meta labels — top right */}
            <div style={{ position: 'absolute', top: '24px', right: '24px', textAlign: 'right' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: metaColor, letterSpacing: '0.08em' }}>LATENCY: &lt;2s</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: metaColor, letterSpacing: '0.08em', marginTop: '3px' }}>VER: 1.0.0-AI</div>
            </div>

            {/* Big headline + arrow */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingRight: '40px' }}>
              <h1 style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(56px, 8.5vw, 100px)',
                fontWeight: 400,
                lineHeight: 0.92,
                letterSpacing: '-0.01em',
                textTransform: 'uppercase',
                color: headColor,
                margin: '0 0 20px',
              }}>
                THE AI<br />
                THAT<br />
                CALLS<br />
                THE PLAY.
              </h1>

              {/* Horizontal arrow line — extends toward right panel */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0', marginBottom: '28px' }}>
                <div style={{ height: '1px', background: headColor, opacity: 0.3, flex: 1, maxWidth: '120px' }} />
                <span style={{ fontSize: '18px', color: headColor, opacity: 0.4, lineHeight: 1 }}>→</span>
              </div>

              {/* Body text with blue + green accent words */}
              <p style={{
                fontFamily: 'var(--font-sans)',
                fontSize: 'clamp(13px,1.5vw,15px)',
                fontWeight: 400,
                color: bodyColor,
                lineHeight: 1.65,
                margin: 0,
                maxWidth: '340px',
              }}>
                Bridging the gap between{' '}
                <span style={{ color: C.blue }}>elite gameplay</span>{' '}
                and audience intimacy. ClutchCast monitors your live BGMI stream with{' '}
                <span style={{ color: C.green }}>computer vision</span>
                {' '}— detecting kills, zones, and clutches — then delivers{' '}
                <span style={{ color: C.blue }}>voiced AI commentary</span>{' '}
                in{' '}
                <span style={{ color: C.green }}>real-time.</span>
              </p>
            </div>

            {/* Status pill — bottom left */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '24px' }}>
              <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#5c9c48', boxShadow: '0 0 0 3px rgba(92,156,72,0.25)' }} />
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: metaColor, letterSpacing: '0.06em' }}>EARLY ACCESS OPEN</span>
            </div>
          </div>

          {/* ════ RIGHT — dark card panel + ProductStory ════ */}
          <div className="card-panel" style={{
            background: '#0a0808',
            display: 'flex', flexDirection: 'column',
            position: 'relative',
            minHeight: 'clamp(360px, 70vh, 680px)',
          }}>
            {/* ProductStory fills panel */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
              <ProductStory />
            </div>

            {/* Circular "AI LIVE" button — center overlay */}
            <div style={{
              position: 'absolute',
              top: '50%', left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '86px', height: '86px', borderRadius: '50%',
              background: 'rgba(255,255,255,0.92)',
              backdropFilter: 'blur(8px)',
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer',
              transition: 'transform 0.2s, background 0.2s',
              zIndex: 10,
            }}
              onMouseEnter={e => e.currentTarget.style.transform = 'translate(-50%, -50%) scale(1.05)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'translate(-50%, -50%) scale(1)'}
            >
              <span style={{ fontFamily: 'var(--font-sans)', fontSize: '11px', fontWeight: 700, color: C.ink, letterSpacing: '0.08em', textTransform: 'uppercase', lineHeight: 1.2, textAlign: 'center' }}>AI<br />LIVE</span>
            </div>

            {/* Bottom pill buttons bar */}
            <div style={{
              position: 'absolute', bottom: '20px', left: '50%',
              transform: 'translateX(-50%)',
              display: 'flex', gap: '10px', zIndex: 10,
              whiteSpace: 'nowrap',
            }}>
              {/* Primary: black filled pill */}
              <a href="#trial" style={{
                display: 'inline-flex', alignItems: 'center', gap: '8px',
                padding: '11px 22px', borderRadius: '999px',
                background: C.ink, color: '#ffffff',
                fontFamily: 'var(--font-sans)', fontSize: '13px', fontWeight: 500,
                textDecoration: 'none', letterSpacing: '0.03em',
                transition: 'opacity 0.2s',
              }}
                onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
                onMouseLeave={e => e.currentTarget.style.opacity = '1'}
              >
                START FREE <span style={{ fontSize: '15px', lineHeight: 1 }}>⊙</span>
              </a>
              {/* Secondary: white outlined pill */}
              <a href="#how-it-works" style={{
                display: 'inline-flex', alignItems: 'center', gap: '8px',
                padding: '11px 22px', borderRadius: '999px',
                background: 'rgba(255,255,255,0.15)', color: '#ffffff',
                border: '1px solid rgba(255,255,255,0.35)',
                fontFamily: 'var(--font-sans)', fontSize: '13px', fontWeight: 500,
                textDecoration: 'none', letterSpacing: '0.03em', backdropFilter: 'blur(8px)',
                transition: 'background 0.2s',
              }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.25)'}
                onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.15)'}
              >
                HOW IT WORKS ≡
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
