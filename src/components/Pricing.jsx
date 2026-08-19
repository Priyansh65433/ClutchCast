import { useEffect, useRef, useState } from 'react'
import { Check, Zap, TrendingUp, Building2, Star } from 'lucide-react'

const C = { canvas:'#e5e5e5', card:'#ffffff', ink:'#000000', slate:'#444444', smoke:'#979797', mint:'#d1ffca', ash:'#c6c6c6' }
function useInView(t=0.05){const ref=useRef(null);const[v,setV]=useState(false);useEffect(()=>{const el=ref.current;if(!el)return;const o=new IntersectionObserver(([e])=>{if(e.isIntersecting)setV(true)},{threshold:t});o.observe(el);return()=>o.disconnect()},[t]);return[ref,v]}

function Feature({ text, included=true }) {
  return (
    <li style={{ display:'flex', alignItems:'flex-start', gap:'10px', padding:'7px 0', borderBottom:`1px solid rgba(0,0,0,0.08)` }}>
      <span style={{ flexShrink:0, width:'18px', height:'18px', borderRadius:'50%', background:included?C.mint:'rgba(0,0,0,0.08)', display:'flex', alignItems:'center', justifyContent:'center', marginTop:'1px' }}>
        <Check size={10} color={included?C.ink:'rgba(0,0,0,0.30)'} strokeWidth={3} />
      </span>
      <span style={{ fontFamily:'var(--font-sans)', fontSize:'14px', fontWeight:500, color: included?C.slate:'rgba(0,0,0,0.30)', lineHeight:1.4 }}>{text}</span>
    </li>
  )
}

function FeatureInv({ text, included=true }) {
  return (
    <li style={{ display:'flex', alignItems:'flex-start', gap:'10px', padding:'7px 0', borderBottom:'1px solid rgba(255,255,255,0.08)' }}>
      <span style={{ flexShrink:0, width:'18px', height:'18px', borderRadius:'50%', background:included?C.mint:'rgba(255,255,255,0.10)', display:'flex', alignItems:'center', justifyContent:'center', marginTop:'1px' }}>
        <Check size={10} color={C.ink} strokeWidth={3} />
      </span>
      <span style={{ fontFamily:'var(--font-sans)', fontSize:'14px', fontWeight:500, color:included?'rgba(255,255,255,0.80)':'rgba(255,255,255,0.28)', lineHeight:1.4 }}>{text}</span>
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

function TierCard({ tier, i, inView }) {
  const d = `${i * 0.10}s`
  return (
    <div style={{ position:'relative', borderRadius:'32px', padding: tier.inverted?'2px':'0', background: tier.inverted?C.ink:'transparent', opacity:inView?1:0, transform:inView?'translateY(0)':'translateY(24px)', transition:`opacity 0.55s ease ${d}, transform 0.55s ease ${d}` }}>
      {tier.inverted && (
        <div style={{ position:'absolute', top:'-13px', left:'50%', transform:'translateX(-50%)', display:'flex', alignItems:'center', gap:'5px', background:C.mint, color:C.ink, fontFamily:'var(--font-mono)', fontSize:'10px', fontWeight:400, letterSpacing:'-0.36px', padding:'3px 16px', borderRadius:'64px', whiteSpace:'nowrap', zIndex:10 }}>
          <Star size={9} fill={C.ink} strokeWidth={0} /> MOST POPULAR
        </div>
      )}
      <div style={{ background: tier.inverted?C.ink:C.card, borderRadius:'32px', padding:'32px 28px', display:'flex', flexDirection:'column', height:'100%' }}>
        {/* Header */}
        <div style={{ marginBottom:'20px' }}>
          <div style={{ display:'flex', alignItems:'center', gap:'10px', marginBottom:'12px' }}>
            <div style={{ width:'38px', height:'38px', borderRadius:'10px', background: tier.inverted?C.mint:C.mint, display:'flex', alignItems:'center', justifyContent:'center' }}>
              <tier.Icon size={17} color={C.ink} strokeWidth={2} />
            </div>
            <div>
              <span style={{ fontFamily:'var(--font-mono)', fontSize:'10px', color: tier.inverted?'rgba(255,255,255,0.45)':C.smoke, letterSpacing:'-0.36px', display:'block' }}>{tier.badge}</span>
              <h3 style={{ fontFamily:'var(--font-display)', fontSize:'40px', fontWeight:700, lineHeight:1.0, letterSpacing:'-0.02em', textTransform:'uppercase', color:tier.inverted?'#fff':C.ink, margin:0 }}>{tier.name}</h3>
            </div>
          </div>
          <p style={{ fontFamily:'var(--font-sans)', fontSize:'14px', color: tier.inverted?'rgba(255,255,255,0.55)':C.slate, lineHeight:1.55, margin:0 }}>{tier.tagline}</p>
        </div>

        {/* Price */}
        <div style={{ marginBottom:'20px', paddingBottom:'20px', borderBottom:`1px solid ${tier.inverted?'rgba(255,255,255,0.12)':C.ash}` }}>
          {tier.price ? (
            <div style={{ display:'flex', alignItems:'flex-end', gap:'2px' }}>
              <span style={{ fontFamily:'var(--font-display)', fontSize:'80px', fontWeight:700, lineHeight:0.9, letterSpacing:'-0.03em', color:tier.inverted?'#fff':C.ink }}>
                <span style={{ fontSize:'32px', verticalAlign:'top', marginTop:'14px', display:'inline-block' }}>₹</span>{tier.price}
              </span>
              <span style={{ fontFamily:'var(--font-sans)', fontSize:'14px', color: tier.inverted?'rgba(255,255,255,0.45)':C.smoke, marginBottom:'10px' }}>/mo</span>
            </div>
          ) : (
            <div style={{ fontFamily:'var(--font-display)', fontSize:'40px', fontWeight:700, textTransform:'uppercase', lineHeight:0.9, letterSpacing:'-0.02em', color:tier.inverted?'#fff':C.ink }}>CUSTOM<br />PRICING</div>
          )}
          {tier.note && <p style={{ fontFamily:'var(--font-mono)', fontSize:'11px', color: tier.inverted?C.mint:C.smoke, margin:'8px 0 0', letterSpacing:'-0.36px' }}>↳ {tier.note}</p>}
        </div>

        {/* CTA button */}
        {tier.cta === 'trial' ? (
          <a href="#trial" style={{ display:'flex', alignItems:'center', justifyContent:'center', padding:'14px', borderRadius:'8px', background: tier.inverted?'#fff':C.ink, color: tier.inverted?C.ink:'#fff', fontFamily:'var(--font-sans)', fontWeight:500, fontSize:'16px', textDecoration:'none', marginBottom:'20px', transition:'opacity 0.2s' }}
            onMouseEnter={e=>e.currentTarget.style.opacity='0.85'} onMouseLeave={e=>e.currentTarget.style.opacity='1'}
          >Start Free Trial</a>
        ) : (
          <a href="mailto:hello@clutchcast.ai" style={{ display:'flex', alignItems:'center', justifyContent:'center', padding:'14px', borderRadius:'4px', background:'transparent', border:`1.5px solid ${tier.inverted?'rgba(255,255,255,0.28)':C.slate}`, color: tier.inverted?'rgba(255,255,255,0.70)':C.slate, fontFamily:'var(--font-sans)', fontWeight:500, fontSize:'16px', textDecoration:'none', marginBottom:'20px', transition:'border-color 0.2s, color 0.2s' }}
            onMouseEnter={e=>{e.currentTarget.style.borderColor=tier.inverted?'#fff':C.ink;e.currentTarget.style.color=tier.inverted?'#fff':C.ink}} onMouseLeave={e=>{e.currentTarget.style.borderColor=tier.inverted?'rgba(255,255,255,0.28)':C.slate;e.currentTarget.style.color=tier.inverted?'rgba(255,255,255,0.70)':C.slate}}
          >Contact Us</a>
        )}

        {/* Features */}
        <p style={{ fontFamily:'var(--font-mono)', fontSize:'11px', color: tier.inverted?'rgba(255,255,255,0.35)':C.smoke, letterSpacing:'-0.36px', margin:'0 0 8px' }}>WHAT&apos;S INCLUDED</p>
        <ul style={{ listStyle:'none', margin:0, padding:0 }}>
          {tier.features.map((f,j) => tier.inverted
            ? <FeatureInv key={j} text={f.t} included={f.inc !== false} />
            : <Feature    key={j} text={f.t} included={f.inc !== false} />
          )}
        </ul>
      </div>
    </div>
  )
}

export default function Pricing({ nightMode }) {
  const [ref, inView] = useInView()
  return (
    <section id="pricing" ref={ref} style={{ background: nightMode?'#0a0808':C.canvas, transition:'background 0.4s' }}>
      <div style={{ maxWidth:'1200px', margin:'0 auto', padding:'clamp(56px,8vw,96px) clamp(16px,3vw,40px)' }}>
        {/* Header */}
        <div style={{ marginBottom:'48px', opacity:inView?1:0, transition:'opacity 0.5s' }}>
          <span style={{ display:'inline-block', background:C.mint, color:C.ink, fontFamily:'var(--font-mono)', fontSize:'12px', letterSpacing:'-0.36px', padding:'4px 16px', borderRadius:'64px' }}>PRICING</span>
          <h2 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(48px,8vw,80px)', fontWeight:700, lineHeight:0.9, letterSpacing:'-0.03em', textTransform:'uppercase', color: nightMode?'#fff':C.ink, margin:'24px 0 0' }}>
            SIMPLE PRICING.<br />NO SURPRISES.
          </h2>
        </div>
        {/* 3-column cards */}
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(280px,1fr))', gap:'20px', paddingTop:'16px' }}>
          {TIERS.map((tier, i) => <TierCard key={tier.name} tier={tier} i={i} inView={inView} />)}
        </div>
        {/* Trust bar */}
        <div style={{ marginTop:'40px', textAlign:'center', opacity:inView?1:0, transition:'opacity 0.5s ease 0.40s' }}>
          <span style={{ fontFamily:'var(--font-mono)', fontSize:'12px', color:C.smoke, letterSpacing:'-0.36px' }}>
            ✅ No credit card to start &nbsp;·&nbsp; 🔒 Cancel anytime &nbsp;·&nbsp; ⚡ Setup in 5 min &nbsp;·&nbsp; 🇮🇳 Priced for Indian creators
          </span>
        </div>
      </div>
    </section>
  )
}
