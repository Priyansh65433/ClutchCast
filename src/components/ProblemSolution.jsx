import { useEffect, useRef, useState } from 'react'
import { AlertCircle, TvMinimalPlay, Banknote, Eye, Cpu, Mic2, MonitorSpeaker } from 'lucide-react'

const C = {
  paper:    '#ebebE7',
  panel:    '#d8d8d2',
  card:     '#ffffff',
  ink:      '#0a0a0a',
  slate:    '#4a4a44',
  smoke:    '#8c8c86',
  ash:      '#c4c4be',
  volt:     '#bdff23',
  blue:     '#4169e1',
  green:    '#5c9c48',
  night:    '#0f0f0d',
  nightcard:'#1c1c18',
}

function useInView(t=0.06){const ref=useRef(null);const[v,setV]=useState(false);useEffect(()=>{const el=ref.current;if(!el)return;const o=new IntersectionObserver(([e])=>{if(e.isIntersecting)setV(true)},{threshold:t});o.observe(el);return()=>o.disconnect()},[t]);return[ref,v]}

function Tag({ label }) {
  return (
    <span style={{ display:'inline-block', background:C.volt, color:C.ink, fontFamily:'var(--font-mono)', fontSize:'11px', letterSpacing:'0.08em', padding:'4px 14px', borderRadius:'999px', fontWeight:400 }}>
      {label}
    </span>
  )
}

/* ─── PAIN CARD — light bg ─── */
function PainCard({ icon:Icon, title, body, color, delay, inView, nightMode }) {
  const bg = nightMode ? C.nightcard : C.card
  const tc = nightMode ? '#ffffff' : C.ink
  const bc = nightMode ? 'rgba(255,255,255,0.50)' : C.slate
  return (
    <div style={{ background:bg, borderRadius:'20px', padding:'28px 24px', opacity:inView?1:0, transform:inView?'translateY(0)':'translateY(20px)', transition:`opacity 0.5s ease ${delay}, transform 0.5s ease ${delay}` }}>
      <div style={{ width:'40px', height:'40px', borderRadius:'50%', background:`${color}18`, border:`1px solid ${color}40`, display:'flex', alignItems:'center', justifyContent:'center', marginBottom:'16px' }}>
        <Icon size={18} color={color} strokeWidth={1.8} />
      </div>
      <h3 style={{ fontFamily:'var(--font-display)', fontSize:'24px', fontWeight:400, color:tc, lineHeight:1.1, textTransform:'uppercase', margin:'0 0 12px' }}>{title}</h3>
      <p style={{ fontFamily:'var(--font-sans)', fontSize:'14px', fontWeight:400, color:bc, lineHeight:1.6, margin:0 }}>{body}</p>
    </div>
  )
}

/* ─── SOLUTION CARD — light bg ─── */
function SolCard({ icon:Icon, title, body, cta, delay, inView, nightMode }) {
  const bg = nightMode ? C.nightcard : C.card
  const tc = nightMode ? '#ffffff' : C.ink
  const bc = nightMode ? 'rgba(255,255,255,0.50)' : C.slate
  return (
    <div style={{ background:bg, borderRadius:'20px', padding:'28px 24px', opacity:inView?1:0, transform:inView?'translateY(0)':'translateY(20px)', transition:`opacity 0.5s ease ${delay}, transform 0.5s ease ${delay}` }}>
      <div style={{ width:'40px', height:'40px', borderRadius:'50%', background:'rgba(65,105,225,0.12)', display:'flex', alignItems:'center', justifyContent:'center', marginBottom:'16px' }}>
        <Icon size={18} color={C.blue} strokeWidth={1.8} />
      </div>
      <h3 style={{ fontFamily:'var(--font-display)', fontSize:'24px', fontWeight:400, color:tc, lineHeight:1.1, textTransform:'uppercase', margin:'0 0 12px' }}>{title}</h3>
      <p style={{ fontFamily:'var(--font-sans)', fontSize:'14px', fontWeight:400, color:bc, lineHeight:1.6, margin:'0 0 20px' }}>{body}</p>
      <a href="#pricing" style={{ fontFamily:'var(--font-sans)', fontSize:'13px', fontWeight:500, color:C.blue, textDecoration:'none', letterSpacing:'0.02em' }}
        onMouseEnter={e=>e.currentTarget.style.textDecoration='underline'} onMouseLeave={e=>e.currentTarget.style.textDecoration='none'}
      >{cta} →</a>
    </div>
  )
}

export default function ProblemSolution({ nightMode }) {
  const [painRef, painInView] = useInView()
  const [solRef,  solInView]  = useInView()

  const pageBg    = nightMode ? C.night   : C.paper
  const headColor = nightMode ? '#ffffff' : C.ink
  const subColor  = nightMode ? 'rgba(255,255,255,0.55)' : C.slate

  const pain = [
    { icon:TvMinimalPlay, color:'#e85555', title:'Chat Kills Your Focus',            body:'You\'re mid-fight but chat demands commentary. Managing viewers and aiming at the same time is impossible — and your game shows it.', delay:'0.05s' },
    { icon:AlertCircle,   color:'#d4900a', title:'Dead Air Kills Your Stream',        body:'Silence triggers the algorithm to deprioritise your stream. Every quiet moment is viewer drop-off you can never recover.',           delay:'0.12s' },
    { icon:Banknote,      color:C.blue,    title:'Human Commentators Cost Too Much',  body:'Professional commentators charge ₹3,000–₹15,000 per session. For daily scrims and community tournaments that\'s completely unviable.', delay:'0.20s' },
  ]

  const sol = [
    { icon:Eye,            title:'AI Watches The Game',     body:'Computer vision reads every frame — kills, knocks, zones, vehicles, squad wipes — no game API needed.',              cta:'Learn how detection works', delay:'0.05s' },
    { icon:Mic2,           title:'Auto Voice Commentary',   body:'From gameplay event to voiced line in under 3 seconds. Automatic, always-on — no trigger, no mic required.',          cta:'See live example',          delay:'0.12s' },
    { icon:MonitorSpeaker, title:'Any Device, One Setup',   body:'Route commentary to your phone, observer monitor, or arena LED display simultaneously. Set up in under 5 minutes.',   cta:'View supported devices',    delay:'0.20s' },
    { icon:Cpu,            title:'BGMI-Trained, Not Generic',body:'Understands BGMI terminology, map callouts, squad dynamics. Commentary sounds like a real caster — not a robot.',   cta:'View commentary samples',   delay:'0.28s' },
  ]

  return (
    <>
      {/* ════ THE PROBLEM ════ */}
      <section id="why-us" ref={painRef} style={{ background: pageBg, transition:'background 0.4s' }}>
        <div style={{ maxWidth:'1200px', margin:'0 auto', padding:'clamp(56px,8vw,96px) clamp(16px,3vw,40px)' }}>
          {/* Section header */}
          <div style={{ marginBottom:'48px', opacity:painInView?1:0, transition:'opacity 0.5s' }}>
            <Tag label="THE PROBLEM" />
            <h2 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(40px,7vw,72px)', fontWeight:400, lineHeight:0.92, textTransform:'uppercase', color:headColor, margin:'20px 0 0' }}>
              WHY STREAMERS<br />STRUGGLE.
            </h2>
          </div>
          {/* Pain cards — light white cards on warm gray bg */}
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(260px,1fr))', gap:'16px' }}>
            {pain.map(p=><PainCard key={p.title} {...p} inView={painInView} nightMode={nightMode} />)}
          </div>
        </div>
      </section>

      {/* ════ THE SOLUTION ════ */}
      <section id="product" ref={solRef} style={{ background: nightMode ? '#131310' : C.panel, transition:'background 0.4s' }}>
        <div style={{ maxWidth:'1200px', margin:'0 auto', padding:'clamp(56px,8vw,96px) clamp(16px,3vw,40px)' }}>
          {/* Split header */}
          <div className="split-header" style={{ opacity:solInView?1:0, transition:'opacity 0.5s' }}>
            <div>
              <Tag label="THE SOLUTION" />
              <h2 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(40px,6vw,68px)', fontWeight:400, lineHeight:0.92, textTransform:'uppercase', color:headColor, margin:'20px 0 0' }}>
                WHY<br />CLUTCH<br />CAST.
              </h2>
            </div>
            <p style={{ fontFamily:'var(--font-sans)', fontSize:'clamp(15px,1.8vw,18px)', fontWeight:400, color:subColor, lineHeight:1.6, maxWidth:'480px', margin:0, alignSelf:'end' }}>
              The single system that connects to every device and automates{' '}
              <span style={{ color:C.blue }}>vocal AI commentary</span>{' '}
              by watching your live gameplay — so you never have to choose between{' '}
              <span style={{ color:C.green }}>playing</span>{' '}
              and entertaining.
            </p>
          </div>
          {/* 2×2 solution cards */}
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(260px,1fr))', gap:'16px' }}>
            {sol.map(s=><SolCard key={s.title} {...s} inView={solInView} nightMode={nightMode} />)}
          </div>
        </div>
      </section>
    </>
  )
}
