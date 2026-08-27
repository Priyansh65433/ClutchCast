import { useEffect, useRef, useState } from 'react'
import { Check, Zap, TrendingUp, Building2, Star } from 'lucide-react'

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
function useInView(t=0.05){const ref=useRef(null);const[v,setV]=useState(false);useEffect(()=>{const el=ref.current;if(!el)return;const o=new IntersectionObserver(([e])=>{if(e.isIntersecting)setV(true)},{threshold:t});o.observe(el);return()=>o.disconnect()},[t]);return[ref,v]}

function Feature({ text, included=true, inverted=false }) {
  const checkBg = included ? (inverted ? C.volt : 'rgba(65,105,225,0.12)') : 'rgba(0,0,0,0.08)'
  const checkColor = included ? (inverted ? C.ink : C.blue) : (inverted ? 'rgba(255,255,255,0.20)' : 'rgba(0,0,0,0.25)')
  const textColor = included ? (inverted ? 'rgba(255,255,255,0.85)' : C.slate) : (inverted ? 'rgba(255,255,255,0.25)' : 'rgba(0,0,0,0.28)')
  return (
    <li style={{ display:'flex', alignItems:'flex-start', gap:'10px', padding:'7px 0', borderBottom:`1px solid ${inverted?'rgba(255,255,255,0.08)':'rgba(0,0,0,0.07)'}` }}>
      <span style={{ flexShrink:0, width:'18px', height:'18px', borderRadius:'50%', background:checkBg, display:'flex', alignItems:'center', justifyContent:'center', marginTop:'1px' }}>
        <Check size={10} color={checkColor} strokeWidth={3} />
      </span>
      <span style={{ fontFamily:'var(--font-sans)', fontSize:'13px', fontWeight:400, color:textColor, lineHeight:1.45 }}>{text}</span>
    </li>
  )
}

const TIERS = [
  { name:'STARTER', badge:'FOR SOLO STREAMERS', tagline:'Perfect for individual BGMI streamers who want AI commentary running while they focus on the game.', price:'399', note:'7-day free trial included', cta:'trial', Icon:Zap, inverted:false,
    features:[{t:'AI commentary up to 3 hrs/day'},{t:'1 stream connection (OBS / RTMP)'},{t:'Hindi + English commentary'},{t:'Core events — kills, knocks, zones'},{t:'2 styles: Hype & Tactical'},{t:'OBS text overlay + phone audio'},{t:'Community support (Discord)'},{t:'Multi-language commentary',inc:false},{t:'LED / arena display output',inc:false}] },
  { name:'GROWTH', badge:'FOR SERIOUS CREATORS', tagline:'For streamers who go live daily and small tournament organisers running weekly scrims and community brackets.', price:'699', note:'14-day free trial + setup call', cta:'trial', Icon:TrendingUp, inverted:true,
    features:[{t:'Unlimited streaming hours'},{t:'Up to 3 simultaneous streams'},{t:'Hindi, English + 1 regional language'},{t:'Full events — kills, knocks, zones, grenades, vehicles, squad wipes'},{t:'All 5 commentary styles'},{t:'HD TTS with emotion matching'},{t:'OBS + LED / arena screen output'},{t:'Commentary energy controls (live)'},{t:'Session analytics dashboard'},{t:'Repetition guard — no repeated lines'}] },
  { name:'ENTERPRISE', badge:'FOR ORGS & ESPORTS', tagline:'For tournament organizers, esports orgs, and platforms that need branded AI commentary at scale.', price:null, note:null, cta:'contact', Icon:Building2, inverted:false,
    features:[{t:'Unlimited streams & concurrent events'},{t:'Custom branded AI voice & persona'},{t:'Multi-language commentary (5+ languages)'},{t:'White-label deployment'},{t:'Custom event detection model training'},{t:'Full API access for integration'},{t:'Dedicated account manager & onboarding'},{t:'99.9% uptime SLA'},{t:'On-site setup for LAN events'}] },
]

function TierCard({ tier, i, inView, nightMode }) {
  const d = `${i * 0.10}s`
  const cardBg = tier.inverted ? C.ink : (nightMode ? C.nightcard : C.card)
  const headC  = tier.inverted ? '#ffffff' : (nightMode ? '#ffffff' : C.ink)
  const subC   = tier.inverted ? 'rgba(255,255,255,0.55)' : (nightMode ? 'rgba(255,255,255,0.50)' : C.slate)
  const noteC  = tier.inverted ? C.volt : C.blue
  const divC   = tier.inverted ? 'rgba(255,255,255,0.12)' : (nightMode ? 'rgba(255,255,255,0.10)' : C.ash)
  return (
    <div style={{ position:'relative', opacity:inView?1:0, transform:inView?'translateY(0)':'translateY(24px)', transition:`opacity 0.55s ease ${d}, transform 0.55s ease ${d}` }}>
      {tier.inverted && (
        <div style={{ position:'absolute', top:'-13px', left:'50%', transform:'translateX(-50%)', display:'flex', alignItems:'center', gap:'5px', background:C.volt, color:C.ink, fontFamily:'var(--font-mono)', fontSize:'10px', letterSpacing:'0.06em', padding:'3px 16px', borderRadius:'999px', whiteSpace:'nowrap', zIndex:10 }}>
          <Star size={9} fill={C.ink} strokeWidth={0} /> MOST POPULAR
        </div>
      )}
      <div style={{ background:cardBg, borderRadius:'24px', padding:'32px 28px', display:'flex', flexDirection:'column', height:'100%', border: tier.inverted?'none':(nightMode?'1px solid rgba(255,255,255,0.08)':'1px solid rgba(0,0,0,0.08)') }}>
        {/* Header */}
        <div style={{ marginBottom:'20px' }}>
          <div style={{ display:'flex', alignItems:'center', gap:'10px', marginBottom:'10px' }}>
            <div style={{ width:'38px', height:'38px', borderRadius:'10px', background: tier.inverted ? 'rgba(255,255,255,0.12)' : 'rgba(65,105,225,0.10)', display:'flex', alignItems:'center', justifyContent:'center' }}>
              <tier.Icon size={17} color={tier.inverted ? '#fff' : C.blue} strokeWidth={2} />
            </div>
            <div>
              <span style={{ fontFamily:'var(--font-mono)', fontSize:'10px', color:subC, letterSpacing:'0.06em', display:'block' }}>{tier.badge}</span>
              <h3 style={{ fontFamily:'var(--font-display)', fontSize:'32px', fontWeight:400, lineHeight:1.0, textTransform:'uppercase', color:headC, margin:0 }}>{tier.name}</h3>
            </div>
          </div>
          <p style={{ fontFamily:'var(--font-sans)', fontSize:'13px', color:subC, lineHeight:1.6, margin:0 }}>{tier.tagline}</p>
        </div>

        {/* Price */}
        <div style={{ marginBottom:'20px', paddingBottom:'20px', borderBottom:`1px solid ${divC}` }}>
          {tier.price ? (
            <div style={{ display:'flex', alignItems:'flex-end', gap:'2px' }}>
              <span style={{ fontFamily:'var(--font-display)', fontSize:'72px', fontWeight:400, lineHeight:0.9, color:headC }}>
                <span style={{ fontSize:'28px', verticalAlign:'top', marginTop:'12px', display:'inline-block' }}>₹</span>{tier.price}
              </span>
              <span style={{ fontFamily:'var(--font-sans)', fontSize:'13px', color:subC, marginBottom:'8px' }}>/mo</span>
            </div>
          ) : (
            <div style={{ fontFamily:'var(--font-display)', fontSize:'36px', fontWeight:400, textTransform:'uppercase', lineHeight:0.92, color:headC }}>CUSTOM<br />PRICING</div>
          )}
          {tier.note && <p style={{ fontFamily:'var(--font-mono)', fontSize:'11px', color:noteC, margin:'8px 0 0', letterSpacing:'0.05em' }}>↳ {tier.note}</p>}
        </div>

        {/* CTA */}
        {tier.cta === 'trial' ? (
          <a href="#trial" style={{ display:'flex', alignItems:'center', justifyContent:'center', padding:'13px', borderRadius:'999px', background: tier.inverted?C.volt:C.ink, color: tier.inverted?C.ink:'#fff', fontFamily:'var(--font-sans)', fontWeight:500, fontSize:'14px', letterSpacing:'0.04em', textDecoration:'none', marginBottom:'20px', transition:'opacity 0.2s' }}
            onMouseEnter={e=>e.currentTarget.style.opacity='0.85'} onMouseLeave={e=>e.currentTarget.style.opacity='1'}
          >START FREE TRIAL</a>
        ) : (
          <a href="mailto:hello@clutchcast.ai" style={{ display:'flex', alignItems:'center', justifyContent:'center', padding:'13px', borderRadius:'999px', background:'transparent', border:`1.5px solid ${tier.inverted?'rgba(255,255,255,0.30)':C.ash}`, color: tier.inverted?'rgba(255,255,255,0.75)':C.slate, fontFamily:'var(--font-sans)', fontWeight:500, fontSize:'14px', letterSpacing:'0.04em', textDecoration:'none', marginBottom:'20px', transition:'border-color 0.2s, color 0.2s' }}
            onMouseEnter={e=>{e.currentTarget.style.borderColor=tier.inverted?'#fff':C.ink;e.currentTarget.style.color=tier.inverted?'#fff':C.ink}} onMouseLeave={e=>{e.currentTarget.style.borderColor=tier.inverted?'rgba(255,255,255,0.30)':C.ash;e.currentTarget.style.color=tier.inverted?'rgba(255,255,255,0.75)':C.slate}}
          >CONTACT US</a>
        )}

        {/* Features */}
        <p style={{ fontFamily:'var(--font-mono)', fontSize:'10px', color:subC, letterSpacing:'0.08em', margin:'0 0 8px' }}>WHAT&apos;S INCLUDED</p>
        <ul style={{ listStyle:'none', margin:0, padding:0 }}>
          {tier.features.map((f,j) => <Feature key={j} text={f.t} included={f.inc !== false} inverted={tier.inverted} />)}
        </ul>
      </div>
    </div>
  )
}

export default function Pricing({ nightMode }) {
  const [ref, inView] = useInView()
  const pageBg    = nightMode ? C.night : C.paper
  const headColor = nightMode ? '#ffffff' : C.ink
  return (
    <section id="pricing" ref={ref} style={{ background: pageBg, transition:'background 0.4s' }}>
      <div style={{ maxWidth:'1200px', margin:'0 auto', padding:'clamp(56px,8vw,96px) clamp(16px,3vw,40px)' }}>
        {/* Header */}
        <div style={{ marginBottom:'56px', opacity:inView?1:0, transition:'opacity 0.5s' }}>
          <span style={{ display:'inline-block', background:C.volt, color:C.ink, fontFamily:'var(--font-mono)', fontSize:'11px', letterSpacing:'0.08em', padding:'4px 14px', borderRadius:'999px' }}>PRICING</span>
          <h2 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(40px,7vw,72px)', fontWeight:400, lineHeight:0.92, textTransform:'uppercase', color:headColor, margin:'20px 0 0' }}>
            SIMPLE PRICING.<br />NO SURPRISES.
          </h2>
        </div>
        {/* 3-column cards */}
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(280px,1fr))', gap:'20px', paddingTop:'16px' }}>
          {TIERS.map((tier, i) => <TierCard key={tier.name} tier={tier} i={i} inView={inView} nightMode={nightMode} />)}
        </div>
        {/* Trust bar */}
        <div style={{ marginTop:'40px', textAlign:'center', opacity:inView?1:0, transition:'opacity 0.5s ease 0.40s' }}>
          <span style={{ fontFamily:'var(--font-mono)', fontSize:'11px', color: nightMode?'rgba(255,255,255,0.35)':C.smoke, letterSpacing:'0.05em' }}>
            ✅ No credit card to start &nbsp;·&nbsp; 🔒 Cancel anytime &nbsp;·&nbsp; ⚡ Setup in 5 min &nbsp;·&nbsp; 🇮🇳 Priced for Indian creators
          </span>
        </div>
      </div>
    </section>
  )
}
