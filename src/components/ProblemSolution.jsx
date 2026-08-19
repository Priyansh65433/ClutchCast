import { useEffect, useRef, useState } from 'react'
import { AlertCircle, TvMinimalPlay, Banknote, Eye, Cpu, Mic2, MonitorSpeaker } from 'lucide-react'

const C = { canvas:'#e5e5e5', card:'#ffffff', ink:'#000000', slate:'#444444', smoke:'#979797', mint:'#d1ffca', ash:'#c6c6c6', mist:'#f3f3f3' }

function useInView(t=0.06){const ref=useRef(null);const[v,setV]=useState(false);useEffect(()=>{const el=ref.current;if(!el)return;const o=new IntersectionObserver(([e])=>{if(e.isIntersecting)setV(true)},{threshold:t});o.observe(el);return()=>o.disconnect()},[t]);return[ref,v]}

function MintTag({ label }) {
  return <span style={{ display:'inline-block', background:C.mint, color:C.ink, fontFamily:'var(--font-mono)', fontSize:'12px', letterSpacing:'-0.36px', padding:'4px 16px', borderRadius:'64px' }}>{label}</span>
}

/* ─── PAIN CARD (on black inverted section) ─── */
function PainCard({ icon:Icon, title, body, color, delay, inView }) {
  return (
    <div style={{ background:'rgba(255,255,255,0.06)', borderRadius:'24px', padding:'28px 24px', opacity:inView?1:0, transform:inView?'translateY(0)':'translateY(20px)', transition:`opacity 0.5s ease ${delay}, transform 0.5s ease ${delay}` }}>
      <div style={{ width:'40px', height:'40px', borderRadius:'50%', background:`${color}22`, border:`1px solid ${color}40`, display:'flex', alignItems:'center', justifyContent:'center', marginBottom:'16px' }}>
        <Icon size={18} color={color} strokeWidth={1.8} />
      </div>
      <h3 style={{ fontFamily:'var(--font-display)', fontSize:'28px', fontWeight:700, color:'#ffffff', lineHeight:1.1, letterSpacing:'-0.02em', textTransform:'uppercase', margin:'0 0 12px' }}>{title}</h3>
      <p style={{ fontFamily:'var(--font-sans)', fontSize:'16px', fontWeight:400, color:'rgba(255,255,255,0.55)', lineHeight:1.55, margin:0 }}>{body}</p>
    </div>
  )
}

/* ─── SOLUTION CARD (on white card surface) ─── */
function SolCard({ icon:Icon, title, body, cta, delay, inView }) {
  return (
    <div style={{ background:C.card, borderRadius:'24px', padding:'28px 24px', opacity:inView?1:0, transform:inView?'translateY(0)':'translateY(20px)', transition:`opacity 0.5s ease ${delay}, transform 0.5s ease ${delay}` }}>
      <div style={{ width:'40px', height:'40px', borderRadius:'50%', background:C.mint, display:'flex', alignItems:'center', justifyContent:'center', marginBottom:'16px' }}>
        <Icon size={18} color={C.ink} strokeWidth={1.8} />
      </div>
      <h3 style={{ fontFamily:'var(--font-display)', fontSize:'28px', fontWeight:700, color:C.ink, lineHeight:1.1, letterSpacing:'-0.02em', textTransform:'uppercase', margin:'0 0 12px' }}>{title}</h3>
      <p style={{ fontFamily:'var(--font-sans)', fontSize:'16px', fontWeight:400, color:C.slate, lineHeight:1.55, margin:'0 0 20px' }}>{body}</p>
      <a href="#pricing" style={{ fontFamily:'var(--font-sans)', fontSize:'14px', fontWeight:500, color:C.ink, textDecoration:'none', borderBottom:'1px solid transparent', transition:'border-color 0.2s' }}
        onMouseEnter={e=>e.currentTarget.style.borderColor=C.ink} onMouseLeave={e=>e.currentTarget.style.borderColor='transparent'}
      >{cta} →</a>
    </div>
  )
}

export default function ProblemSolution({ nightMode }) {
  const [painRef, painInView] = useInView()
  const [solRef,  solInView]  = useInView()

  const pain = [
    { icon:TvMinimalPlay, color:'#FF4655', title:'Chat Kills Your Focus', body:'You\'re mid-fight but chat demands commentary. Managing viewers and aiming at the same time is impossible — and your game shows it.', delay:'0.05s' },
    { icon:AlertCircle,   color:'#F59E0B', title:'Dead Air Kills Your Stream', body:'Silence triggers the algorithm to deprioritise your stream. Every quiet moment is viewer drop-off you can never recover.', delay:'0.12s' },
    { icon:Banknote,      color:'#3B82F6', title:'Human Commentators Cost Too Much', body:'Professional commentators charge ₹3,000–₹15,000 per session. For daily scrims and community tournaments that\'s completely unviable.', delay:'0.20s' },
  ]

  const sol = [
    { icon:Eye,          title:'AI Watches The Game', body:'Computer vision reads every frame — kills, knocks, zones, vehicles, squad wipes — no game API, no screen capture agent needed.', cta:'Learn how detection works', delay:'0.05s' },
    { icon:Mic2,         title:'Auto Voice Commentary', body:'From gameplay event to voiced line in under 3 seconds. Automatic, always-on — no trigger, no mic, no manual activation.', cta:'See live example', delay:'0.12s' },
    { icon:MonitorSpeaker,title:'Any Device, One Setup', body:'Route commentary to your phone, observer monitor, or arena LED display simultaneously. Set up in under 5 minutes.', cta:'View supported devices', delay:'0.20s' },
    { icon:Cpu,          title:'BGMI-Trained, Not Generic', body:'Understands BGMI terminology, map callouts, squad dynamics. Commentary sounds like a real caster — not a robot reading coordinates.', cta:'View commentary samples', delay:'0.28s' },
  ]

  return (
    <>
      {/* ════ THE PROBLEM — Inverted black block ════ */}
      <section id="why-us" ref={painRef} style={{ background: nightMode ? '#000' : C.ink, transition:'background 0.4s' }}>
        <div style={{ maxWidth:'1200px', margin:'0 auto', padding:'clamp(56px,8vw,96px) clamp(16px,3vw,40px)' }}>
          <div style={{ marginBottom:'48px', opacity:painInView?1:0, transition:'opacity 0.5s' }}>
            <MintTag label="THE PROBLEM" />
            <h2 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(48px,8vw,80px)', fontWeight:700, lineHeight:0.9, letterSpacing:'-0.03em', textTransform:'uppercase', color:'#ffffff', margin:'24px 0 0' }}>
              WHY STREAMERS<br />STRUGGLE.
            </h2>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(260px,1fr))', gap:'24px' }}>
            {pain.map(p=><PainCard key={p.title} {...p} inView={painInView} />)}
          </div>
        </div>
      </section>

      {/* ════ THE SOLUTION — Canvas + white cards ════ */}
      <section id="product" ref={solRef} style={{ background: nightMode ? '#0a0808' : C.canvas, transition:'background 0.4s' }}>
        <div style={{ maxWidth:'1200px', margin:'0 auto', padding:'clamp(56px,8vw,96px) clamp(16px,3vw,40px)' }}>
          {/* Left-right split header */}
          <div style={{ display:'grid', gridTemplateColumns:'clamp(220px,35%,380px) 1fr', gap:'clamp(32px,6vw,80px)', alignItems:'end', marginBottom:'48px', opacity:solInView?1:0, transition:'opacity 0.5s' }}>
            <div>
              <MintTag label="THE SOLUTION" />
              <h2 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(48px,7vw,80px)', fontWeight:700, lineHeight:0.9, letterSpacing:'-0.03em', textTransform:'uppercase', color: nightMode?'#fff':C.ink, margin:'24px 0 0' }}>
                WHY<br />CLUTCHCAST.
              </h2>
            </div>
            <p style={{ fontFamily:'var(--font-sans)', fontSize:'18px', fontWeight:400, color: nightMode?'rgba(255,255,255,0.55)':C.slate, lineHeight:1.55, maxWidth:'480px', margin:0, alignSelf:'end' }}>
              The single system that connects to every device and automates vocal AI commentary by watching your live gameplay — so you never have to choose between playing and entertaining.
            </p>
          </div>
          {/* 2×2 card grid */}
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(260px,1fr))', gap:'16px' }}>
            {sol.map(s=><SolCard key={s.title} {...s} inView={solInView} />)}
          </div>
        </div>
      </section>
    </>
  )
}
