import { useEffect, useRef, useState } from 'react'
import { Video, ScanEye, Brain, MessageSquareText, Volume2, LayoutPanelTop, RefreshCcw } from 'lucide-react'

const C = { canvas:'#e5e5e5', card:'#ffffff', ink:'#000000', slate:'#444444', smoke:'#979797', mint:'#d1ffca', ash:'#c6c6c6' }

function useInView(t=0.05){const ref=useRef(null);const[v,setV]=useState(false);useEffect(()=>{const el=ref.current;if(!el)return;const o=new IntersectionObserver(([e])=>{if(e.isIntersecting)setV(true)},{threshold:t});o.observe(el);return()=>o.disconnect()},[t]);return[ref,v]}

function MintTag({ label }) {
  return <span style={{ display:'inline-block', background:C.mint, color:C.ink, fontFamily:'var(--font-mono)', fontSize:'12px', letterSpacing:'-0.36px', padding:'4px 16px', borderRadius:'64px' }}>{label}</span>
}

const STEPS = [
  { num:'01', Icon:Video,               title:'CAPTURE THE LIVE STREAM',       body:'ClutchCast connects to your OBS or RTMP stream in one click — no screen capture agent, no game client hook. It reads the same frames your viewers see.' },
  { num:'02', Icon:ScanEye,             title:'VISUAL EVENT DETECTION',         body:'Computer vision scans every frame in real time: kill feeds, knock indicators, zone timers, vehicle movements, squad wipes, headshot indicators.' },
  { num:'03', Icon:Brain,               title:'CONTEXT & NARRATIVE LAYER',      body:'A context model tracks match state — squad count, zone progression, kill streaks, momentum — commentary never repeats, always feels aware.' },
  { num:'04', Icon:MessageSquareText,   title:'COMMENTARY GENERATION',          body:'BGMI-trained LLM generates contextual voice lines: map callouts, clutch hype, zone warnings — phrased like a real caster, not a bot.' },
  { num:'05', Icon:Volume2,             title:'TEXT-TO-SPEECH',                 body:'High-fidelity TTS converts each line to natural-sounding audio with emotion-matched pacing — excited on clutches, urgent on zone, calm on rotations.' },
  { num:'06', Icon:LayoutPanelTop,      title:'OVERLAY & DELIVERY',             body:'Audio routes to your phone speaker, OBS overlay, observer monitor, or arena LED display — simultaneously, with sub-second latency.' },
  { num:'07', Icon:RefreshCcw,          title:'MONITORING & FEEDBACK LOOP',     body:'ClutchCast tracks detection accuracy, viewer retention signals, and commentary relevance. The model self-improves across sessions automatically.' },
]

function StepCard({ step, i, inView, inverted }) {
  const d = `${i * 0.06}s`
  return (
    <div style={{
      background: inverted ? 'rgba(255,255,255,0.06)' : C.card,
      borderRadius:'24px', padding:'24px',
      opacity:inView?1:0, transform:inView?'translateY(0)':'translateY(18px)',
      transition:`opacity 0.5s ease ${d}, transform 0.5s ease ${d}`,
    }}>
      {/* Mono number */}
      <span style={{ fontFamily:'var(--font-mono)', fontSize:'12px', letterSpacing:'-0.36px', color: inverted?'rgba(255,255,255,0.40)':C.smoke, display:'block', marginBottom:'16px' }}>{step.num}</span>
      {/* Mint icon circle */}
      <div style={{ width:'40px', height:'40px', borderRadius:'50%', background: inverted?'rgba(209,255,202,0.15)':C.mint, display:'flex', alignItems:'center', justifyContent:'center', marginBottom:'16px' }}>
        <step.Icon size={18} color={ inverted?C.mint:C.ink } strokeWidth={1.8} />
      </div>
      {/* Heading — 28px condensed */}
      <h3 style={{ fontFamily:'var(--font-display)', fontSize:'28px', fontWeight:700, lineHeight:1.1, letterSpacing:'-0.03em', textTransform:'uppercase', color: inverted?'#ffffff':C.ink, margin:'0 0 12px' }}>{step.title}</h3>
      <p style={{ fontFamily:'var(--font-sans)', fontSize:'14px', fontWeight:400, color: inverted?'rgba(255,255,255,0.55)':C.slate, lineHeight:1.55, margin:0 }}>{step.body}</p>
    </div>
  )
}

export default function HowItWorks({ nightMode }) {
  const [ref, inView] = useInView()
  const inverted = !nightMode // inverted on light mode = black block; on night mode = keep dark
  const sectionBg = nightMode ? '#060606' : C.ink

  return (
    <section id="how-it-works" ref={ref} style={{ background: sectionBg, transition:'background 0.4s' }}>
      <div style={{ maxWidth:'1200px', margin:'0 auto', padding:'clamp(56px,8vw,96px) clamp(16px,3vw,40px)' }}>

        {/* Section header — split layout */}
        <div style={{ display:'grid', gridTemplateColumns:'clamp(220px,35%,380px) 1fr', gap:'clamp(32px,6vw,80px)', alignItems:'end', marginBottom:'48px', opacity:inView?1:0, transition:'opacity 0.5s' }}>
          <div>
            <span style={{ display:'inline-block', background:C.mint, color:C.ink, fontFamily:'var(--font-mono)', fontSize:'12px', letterSpacing:'-0.36px', padding:'4px 16px', borderRadius:'64px' }}>HOW IT WORKS</span>
            <h2 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(48px,7vw,80px)', fontWeight:700, lineHeight:0.9, letterSpacing:'-0.03em', textTransform:'uppercase', color:'#ffffff', margin:'24px 0 0' }}>
              SEVEN<br />STEPS.<br />ZERO<br />FRICTION.
            </h2>
          </div>
          <p style={{ fontFamily:'var(--font-sans)', fontSize:'18px', fontWeight:400, color:'rgba(255,255,255,0.55)', lineHeight:1.55, maxWidth:'480px', margin:0, alignSelf:'end' }}>
            From a raw BGMI stream frame to a voiced, contextual commentary line — fully automatic, under 3 seconds, zero manual steps.
          </p>
        </div>

        {/* 2-column step grid */}
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(280px,1fr))', gap:'16px' }}>
          {STEPS.map((step, i) => <StepCard key={step.num} step={step} i={i} inView={inView} inverted={true} />)}
        </div>

        {/* Pipeline summary bar */}
        <div style={{ marginTop:'48px', padding:'20px 24px', background:'rgba(255,255,255,0.06)', borderRadius:'12px', opacity:inView?1:0, transition:'opacity 0.55s ease 0.50s' }}>
          <div style={{ display:'flex', alignItems:'center', gap:'8px', flexWrap:'wrap' }}>
            {['STREAM CAPTURE','→','EVENT DETECTION','→','CONTEXT MODEL','→','LLM GENERATION','→','TTS VOICE','→','DEVICE OUTPUT','→','FEEDBACK LOOP'].map((s,i)=>(
              <span key={i} style={{ fontFamily:'var(--font-mono)', fontSize:'11px', letterSpacing:'-0.36px', color: s==='→'?'rgba(255,255,255,0.25)':'rgba(209,255,202,0.70)' }}>{s}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
