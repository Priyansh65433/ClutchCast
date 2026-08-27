import { useEffect, useRef, useState } from 'react'
import { Video, ScanEye, Brain, MessageSquareText, Volume2, LayoutPanelTop, RefreshCcw } from 'lucide-react'

const C = {
  paper:    '#ebebE7',
  panel:    '#d8d8d2',
  card:     '#ffffff',
  ink:      '#0a0a0a',
  slate:    '#4a4a44',
  smoke:    '#8c8c86',
  volt:     '#bdff23',
  blue:     '#4169e1',
  green:    '#5c9c48',
  night:    '#0f0f0d',
  nightcard:'#1c1c18',
}

function useInView(t=0.05){const ref=useRef(null);const[v,setV]=useState(false);useEffect(()=>{const el=ref.current;if(!el)return;const o=new IntersectionObserver(([e])=>{if(e.isIntersecting)setV(true)},{threshold:t});o.observe(el);return()=>o.disconnect()},[t]);return[ref,v]}

const STEPS = [
  { num:'01', Icon:Video,              title:'CAPTURE THE LIVE STREAM',   body:'ClutchCast connects to your OBS or RTMP stream in one click — no screen capture agent, no game client hook. It reads the same frames your viewers see.' },
  { num:'02', Icon:ScanEye,            title:'VISUAL EVENT DETECTION',    body:'Computer vision scans every frame in real time: kill feeds, knock indicators, zone timers, vehicle movements, squad wipes, headshot indicators.' },
  { num:'03', Icon:Brain,              title:'CONTEXT & NARRATIVE LAYER', body:'A context model tracks match state — squad count, zone progression, kill streaks, momentum — commentary never repeats, always feels aware.' },
  { num:'04', Icon:MessageSquareText,  title:'COMMENTARY GENERATION',     body:'BGMI-trained LLM generates contextual voice lines: map callouts, clutch hype, zone warnings — phrased like a real caster, not a bot.' },
  { num:'05', Icon:Volume2,            title:'TEXT-TO-SPEECH',            body:'High-fidelity TTS converts each line to natural-sounding audio with emotion-matched pacing — excited on clutches, urgent on zone, calm on rotations.' },
  { num:'06', Icon:LayoutPanelTop,     title:'OVERLAY & DELIVERY',        body:'Audio routes to your phone speaker, OBS overlay, observer monitor, or arena LED display — simultaneously, with sub-second latency.' },
  { num:'07', Icon:RefreshCcw,         title:'MONITORING & FEEDBACK',     body:'ClutchCast tracks detection accuracy, viewer retention signals, and commentary relevance. The model self-improves across sessions automatically.' },
]

function StepCard({ step, i, inView, nightMode }) {
  const d = `${i * 0.06}s`
  const bg = nightMode ? C.nightcard : C.card
  const tc = nightMode ? '#ffffff' : C.ink
  const bc = nightMode ? 'rgba(255,255,255,0.50)' : C.slate
  const nc = nightMode ? 'rgba(255,255,255,0.25)' : C.smoke
  return (
    <div style={{
      background: bg, borderRadius:'20px', padding:'24px',
      opacity:inView?1:0, transform:inView?'translateY(0)':'translateY(18px)',
      transition:`opacity 0.5s ease ${d}, transform 0.5s ease ${d}`,
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Large ghost step number */}
      <span style={{ position:'absolute', top:'-8px', right:'16px', fontFamily:'var(--font-display)', fontSize:'80px', fontWeight:400, color:'rgba(0,0,0,0.04)', userSelect:'none', lineHeight:1 }}>
        {step.num}
      </span>
      {/* Small mono label */}
      <span style={{ fontFamily:'var(--font-mono)', fontSize:'11px', letterSpacing:'0.08em', color:nc, display:'block', marginBottom:'14px' }}>{step.num}</span>
      {/* Icon circle */}
      <div style={{ width:'40px', height:'40px', borderRadius:'50%', background:'rgba(65,105,225,0.10)', display:'flex', alignItems:'center', justifyContent:'center', marginBottom:'14px' }}>
        <step.Icon size={18} color={C.blue} strokeWidth={1.8} />
      </div>
      <h3 style={{ fontFamily:'var(--font-display)', fontSize:'22px', fontWeight:400, lineHeight:1.1, textTransform:'uppercase', color:tc, margin:'0 0 10px' }}>{step.title}</h3>
      <p style={{ fontFamily:'var(--font-sans)', fontSize:'13px', fontWeight:400, color:bc, lineHeight:1.6, margin:0 }}>{step.body}</p>
    </div>
  )
}

export default function HowItWorks({ nightMode }) {
  const [ref, inView] = useInView()

  const pageBg    = nightMode ? '#0a0a08' : C.paper
  const headColor = nightMode ? '#ffffff' : C.ink
  const subColor  = nightMode ? 'rgba(255,255,255,0.55)' : C.slate

  return (
    <section id="how-it-works" ref={ref} style={{ background: pageBg, transition:'background 0.4s' }}>
      <div style={{ maxWidth:'1200px', margin:'0 auto', padding:'clamp(56px,8vw,96px) clamp(16px,3vw,40px)' }}>

        {/* Section header — split */}
        <div className="split-header" style={{ opacity:inView?1:0, transition:'opacity 0.5s' }}>
          <div>
            <span style={{ display:'inline-block', background:C.volt, color:C.ink, fontFamily:'var(--font-mono)', fontSize:'11px', letterSpacing:'0.08em', padding:'4px 14px', borderRadius:'999px' }}>HOW IT WORKS</span>
            <h2 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(40px,6vw,68px)', fontWeight:400, lineHeight:0.92, textTransform:'uppercase', color:headColor, margin:'20px 0 0' }}>
              SEVEN<br />STEPS.<br />ZERO<br />FRICTION.
            </h2>
          </div>
          <p style={{ fontFamily:'var(--font-sans)', fontSize:'clamp(15px,1.8vw,18px)', fontWeight:400, color:subColor, lineHeight:1.6, maxWidth:'480px', margin:0, alignSelf:'end' }}>
            From a raw BGMI stream frame to a voiced,{' '}
            <span style={{ color:C.blue }}>contextual commentary line</span>{' '}
            — fully automatic, under{' '}
            <span style={{ color:C.green }}>3 seconds</span>
            , zero manual steps.
          </p>
        </div>

        {/* Step cards — white on paper bg */}
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(270px,1fr))', gap:'16px' }}>
          {STEPS.map((step, i) => <StepCard key={step.num} step={step} i={i} inView={inView} nightMode={nightMode} />)}
        </div>

        {/* Pipeline summary bar */}
        <div style={{ marginTop:'40px', padding:'18px 24px', background: nightMode ? 'rgba(255,255,255,0.05)' : C.panel, borderRadius:'12px', opacity:inView?1:0, transition:'opacity 0.55s ease 0.50s' }}>
          <div style={{ display:'flex', alignItems:'center', gap:'8px', flexWrap:'wrap' }}>
            {['STREAM CAPTURE','→','EVENT DETECTION','→','CONTEXT MODEL','→','LLM GENERATION','→','TTS VOICE','→','DEVICE OUTPUT','→','FEEDBACK LOOP'].map((s,i)=>(
              <span key={i} style={{ fontFamily:'var(--font-mono)', fontSize:'11px', letterSpacing:'0.05em', color: s==='→' ? C.ash : (nightMode ? 'rgba(189,255,35,0.70)' : C.blue) }}>{s}</span>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
