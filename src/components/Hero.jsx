import { useEffect, useState } from 'react'

/* ─── Dayos tokens (local) ─── */
const C = { canvas:'#e5e5e5', card:'#ffffff', ink:'#000000', slate:'#444444', smoke:'#979797', mint:'#d1ffca', volt:'#fff100', ash:'#c6c6c6' }

/* ─── Waveform — animated ─── */
function Waveform({ color = '#A3FF50', bars = 8 }) {
  const cls = ['wave-bar-1','wave-bar-2','wave-bar-3','wave-bar-4','wave-bar-5','wave-bar-6','wave-bar-7','wave-bar-8']
  return (
    <div style={{ display:'flex', alignItems:'center', gap:'3px', height:'24px' }} aria-hidden="true">
      {Array.from({ length: bars }).map((_, i) => (
        <span key={i} className={`block rounded-full ${cls[i % cls.length]}`} style={{ width:'3px', background:color }} />
      ))}
    </div>
  )
}

/* ─── 4 animated product scenes ─── */
const SCENES = [
  { label:'THE PROBLEM',  color:'#FF4655', Component: S1 },
  { label:'THE SETUP',    color:'#3B82F6', Component: S2 },
  { label:'AI IN ACTION', color:'#A3FF50', Component: S3 },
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
  <text x="60" y="105" textAnchor="middle" fill="#A3FF50" fontSize="14">📱</text>
  <path d="M 95 100 L 128 100" stroke="#3B82F6" strokeWidth="2" strokeDasharray="5,3" />
  <polygon points="128,95 138,100 128,105" fill="#3B82F6" />
  <rect x="140" y="72" width="60" height="56" rx="10" fill="#0E1420" stroke="#3B82F6" strokeWidth="1.5" />
  <text x="170" y="98" textAnchor="middle" fill="#A3FF50" fontSize="11" fontWeight="bold">CC</text>
  <text x="170" y="112" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="8">ClutchCast</text>
  <path d="M 205 100 L 238 100" stroke="#3B82F6" strokeWidth="2" strokeDasharray="5,3" />
  <polygon points="238,95 248,100 238,105" fill="#3B82F6" />
  <rect x="250" y="72" width="50" height="56" rx="8" fill="#080E18" stroke="rgba(59,130,246,0.3)" strokeWidth="1" />
  <text x="275" y="100" textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="18">🔊</text>
  <text x="164" y="158" textAnchor="middle" fill="rgba(255,255,255,0.40)" fontSize="10">Connect once. That&apos;s it.</text>
</>)}

function S3() { return (<>
  <rect width="328" height="195" fill="#060A06" />
  <rect x="100" y="20" width="60" height="105" rx="8" fill="#0C0E0C" stroke="rgba(163,255,80,0.4)" strokeWidth="1.5" />
  <rect x="108" y="30" width="44" height="82" rx="4" fill="#040804" />
  <text x="130" y="78" textAnchor="middle" fill="#A3FF50" fontSize="12">🎮</text>
  <circle cx="230" cy="72" r="22" fill="none" stroke="#A3FF50" strokeWidth="1.5" opacity="0.8" />
  <circle cx="230" cy="72" r="10" fill="rgba(163,255,80,0.12)" stroke="#A3FF50" strokeWidth="1" />
  <circle cx="230" cy="72" r="4" fill="#A3FF50" opacity="0.8" />
  <line x1="164" y1="60" x2="208" y2="68" stroke="#A3FF50" strokeWidth="1" strokeDasharray="4,3" opacity="0.5" />
  <rect x="108" y="30" width="22" height="16" rx="3" fill="none" stroke="#FF4655" strokeWidth="1.2" opacity="0.9" />
  <text x="119" y="41" textAnchor="middle" fill="#FF4655" fontSize="7" fontWeight="bold">KILL</text>
  <rect x="130" y="60" width="22" height="16" rx="3" fill="none" stroke="#3B82F6" strokeWidth="1.2" opacity="0.9" />
  <text x="141" y="71" textAnchor="middle" fill="#3B82F6" fontSize="7" fontWeight="bold">ZONE</text>
  <rect x="14" y="130" width="200" height="40" rx="10" fill="#0C1208" stroke="rgba(163,255,80,0.25)" strokeWidth="1" />
  <text x="24" y="147" fill="#A3FF50" fontSize="8" fontWeight="bold">🎙 KNOCKED! Clean AWM shot —</text>
  <text x="24" y="161" fill="rgba(255,255,255,0.65)" fontSize="8">180m cross-compound. INSANE!</text>
  <text x="164" y="188" textAnchor="middle" fill="rgba(255,255,255,0.30)" fontSize="9">Under 3 seconds · automatic</text>
</>)}

function S4() { return (<>
  <rect width="328" height="195" fill="#080608" />
  <rect x="30" y="40" width="70" height="100" rx="10" fill="#0E0C10" stroke="rgba(163,255,80,0.3)" strokeWidth="1.5" />
  <text x="65" y="82" textAnchor="middle" fontSize="20">🏆</text>
  <text x="65" y="102" textAnchor="middle" fill="#A3FF50" fontSize="11" fontWeight="bold">#1</text>
  <text x="65" y="118" textAnchor="middle" fill="rgba(255,255,255,0.45)" fontSize="8">FOCUSED</text>
  <text x="210" y="42" textAnchor="middle" fill="#A3FF50" fontSize="11" fontWeight="bold">↑ +147%</text>
  {[{x:160,h:30},{x:178,h:45},{x:196,h:60},{x:214,h:80},{x:232,h:105},{x:250,h:125}].map((b,i)=>(
    <rect key={i} x={b.x} y={130-b.h} width="14" height={b.h} rx="3" fill={i<4?`rgba(163,255,80,${0.3+i*0.12})`:'#A3FF50'} />
  ))}
  <polyline points="167,110 185,95 203,80 221,60 239,40 257,18" fill="none" stroke="#A3FF50" strokeWidth="1.5" strokeDasharray="4,2" opacity="0.7" />
  <text x="164" y="182" textAnchor="middle" fill="rgba(255,255,255,0.35)" fontSize="10">Play better · Earn more viewers</text>
</>)}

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
    <div style={{ background:'rgba(12,8,10,0.97)', border:'1px solid rgba(255,255,255,0.07)', borderRadius:'20px', overflow:'hidden', display:'flex', flexDirection:'column', flex:1 }} role="img" aria-label="ClutchCast live AI commentary demo">
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'12px 16px', borderBottom:'1px solid rgba(255,255,255,0.07)', flexShrink:0 }}>
        <div style={{ display:'flex', alignItems:'center', gap:'8px' }}>
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ background:cur.color }}/>
            <span className="relative inline-flex rounded-full h-2 w-2" style={{ background:cur.color }}/>
          </span>
          <span style={{ fontFamily:'var(--font-mono)', fontSize:'9px', fontWeight:400, letterSpacing:'-0.36px', color:cur.color }}>{cur.label}</span>
        </div>
        <div style={{ display:'flex', gap:'5px' }}>
          {SCENES.map((s,i)=><span key={i} style={{ height:'5px', borderRadius:'999px', background:i===scene?s.color:'rgba(255,255,255,0.20)', width:i===scene?'16px':'5px', transition:'width 0.35s, background 0.35s' }}/>)}
        </div>
      </div>
      <div style={{ flex:1, background:'rgba(0,0,0,0.40)', overflow:'hidden' }}>
        <svg viewBox="0 0 328 195" style={{ width:'100%', height:'100%', display:'block', opacity:vis?1:0, transition:'opacity 0.38s ease' }} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <Cmp />
        </svg>
      </div>
      <div style={{ padding:'10px 16px 8px', display:'flex', alignItems:'center', justifyContent:'space-between', flexShrink:0 }}>
        <Waveform color={cur.color} bars={8} />
        <span style={{ fontFamily:'var(--font-mono)', fontSize:'9px', color:'rgba(255,255,255,0.30)', letterSpacing:'-0.36px' }}>{scene+1} / {SCENES.length} · AUTO PLAY</span>
      </div>
      <div style={{ height:'2px', background:'rgba(255,255,255,0.06)', flexShrink:0 }}>
        <div style={{ height:'100%', background:cur.color, width:vis?'100%':'0%', transition:vis?`width ${DUR}ms linear`:'width 0s' }}/>
      </div>
    </div>
  )
}

/* ════════════════════════════════════
   HERO — Dayos brutalist editorial
   130px condensed headline (left 50%)
   ProductStory device mockup (right 50%)
   ════════════════════════════════════ */
export default function Hero({ nightMode }) {
  const bg   = nightMode ? '#080608' : C.canvas
  const text = nightMode ? '#ffffff' : C.ink
  const sub  = nightMode ? 'rgba(255,255,255,0.58)' : C.slate

  return (
    <section id="home" aria-label="Hero" style={{ background: bg, paddingTop: '7rem', minHeight: '100vh', display: 'flex', alignItems: 'center', transition: 'background 0.4s' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', width: '100%', padding: '16px clamp(16px,3vw,40px)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.65fr', gap: 'clamp(32px,4vw,56px)', alignItems: 'center' }}>

          {/* ════ LEFT — Massive condensed headline ════ */}
          <div>
            {/* Mint chip tag */}
            <span style={{
              display: 'inline-block', marginBottom: '32px',
              background: C.mint, color: C.ink,
              fontFamily: 'var(--font-mono)', fontSize: '12px', fontWeight: 400,
              letterSpacing: '-0.36px',
              padding: '4px 16px', borderRadius: '64px',
            }}>AI-POWERED BGMI COMMENTARY</span>

            {/* Brutalist display headline */}
            <h1 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(64px, 10vw, 130px)',
              fontWeight: 700,
              lineHeight: 0.9,
              letterSpacing: '-0.03em',
              textTransform: 'uppercase',
              color: text,
              margin: '0 0 32px',
            }}>
              PLAY THE<br />
              MATCH.<br />
              <span style={{ background: nightMode ? '#d1ffca' : C.ink, color: nightMode ? '#000' : '#fff', display: 'inline', padding: '0 6px' }}>AI CALLS</span><br />
              THE ACTION.
            </h1>

            {/* Body text — Dayos 16px/500 #444444 */}
            <p style={{
              fontFamily: 'var(--font-sans)', fontSize: '16px', fontWeight: 500,
              color: sub, lineHeight: 1.55, margin: '0 0 32px', maxWidth: '400px',
            }}>
              ClutchCast watches your live BGMI stream with AI — detects every kill, zone move, and clutch moment — then delivers real-time commentary automatically.{' '}
              <strong style={{ color: nightMode ? '#d1ffca' : C.ink, background: nightMode ? 'transparent' : C.mint, padding: nightMode ? 0 : '1px 6px' }}>No second screen. No human commentator.</strong>
            </p>

            {/* Buttons — Dayos filled dark + ghost border */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
              {/* Primary: filled dark */}
              <a href="#trial" style={{
                fontFamily: 'var(--font-sans)', fontSize: '16px', fontWeight: 500,
                background: nightMode ? '#d1ffca' : C.ink,
                color: nightMode ? '#000' : '#fff',
                padding: '14px 28px', borderRadius: '8px',
                textDecoration: 'none', display: 'inline-block',
                transition: 'opacity 0.2s',
              }}
                onMouseEnter={e => e.currentTarget.style.opacity='0.85'}
                onMouseLeave={e => e.currentTarget.style.opacity='1'}
              >
                Start Free Trial
              </a>
              {/* Secondary: ghost border */}
              <a href="#how-it-works" style={{
                fontFamily: 'var(--font-sans)', fontSize: '16px', fontWeight: 500,
                background: 'transparent',
                color: nightMode ? 'rgba(255,255,255,0.70)' : C.slate,
                border: `1.5px solid ${nightMode ? 'rgba(255,255,255,0.28)' : C.slate}`,
                padding: '13px 24px', borderRadius: '4px',
                textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '6px',
                transition: 'border-color 0.2s, color 0.2s',
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = nightMode ? '#fff' : C.ink; e.currentTarget.style.color = nightMode ? '#fff' : C.ink }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = nightMode ? 'rgba(255,255,255,0.28)' : C.slate; e.currentTarget.style.color = nightMode ? 'rgba(255,255,255,0.70)' : C.slate }}
              >
                How it works <span style={{ fontSize: '18px', lineHeight: 1 }}>→</span>
              </a>
            </div>

            {/* Voltage yellow micro-badge */}
            <div style={{ marginTop: '24px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', background: C.volt, boxShadow: `0 0 0 3px ${C.volt}40` }} />
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: nightMode ? 'rgba(255,255,255,0.40)' : C.smoke, letterSpacing: '-0.36px' }}>
                Early access open · No credit card required
              </span>
            </div>
          </div>

          {/* ════ RIGHT — ProductStory (device mockup) ════ */}
          <div style={{ display: 'flex', flexDirection: 'column', minHeight: '520px' }}>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
              <ProductStory />
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
