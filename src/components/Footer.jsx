import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Send } from 'lucide-react'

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
  graphite: '#1e1e1a',
  night:    '#0f0f0d',
}
function useInView(t=0.05){const ref=useRef(null);const[v,setV]=useState(false);useEffect(()=>{const el=ref.current;if(!el)return;const o=new IntersectionObserver(([e])=>{if(e.isIntersecting)setV(true)},{threshold:t});o.observe(el);return()=>o.disconnect()},[t]);return[ref,v]}

const NAV_COLS = {
  Product: ['Features','How It Works','Live Demo','Pricing'],
  Company: ['About Us','Blog','Careers','Contact'],
  Legal:   ['Privacy Policy','Terms of Service','Refund Policy'],
}

function SocialIcon({ label, href, d }) {
  return (
    <a href={href} aria-label={label} style={{ width:'34px', height:'34px', borderRadius:'8px', background:'rgba(255,255,255,0.07)', border:'1px solid rgba(255,255,255,0.12)', display:'flex', alignItems:'center', justifyContent:'center', textDecoration:'none', color:'rgba(255,255,255,0.50)', transition:'background 0.2s' }}
      onMouseEnter={e=>e.currentTarget.style.background='rgba(255,255,255,0.15)'}
      onMouseLeave={e=>e.currentTarget.style.background='rgba(255,255,255,0.07)'}
    >
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={d}/></svg>
    </a>
  )
}

export default function Footer({ nightMode }) {
  const [ref, inView] = useInView()
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)
  function handleSub(e) { e.preventDefault(); if (email.includes('@')) { setDone(true); setEmail('') } }

  /* CTA section is warm gray (not black) in Voxra style */
  const ctaBg  = nightMode ? C.graphite : C.panel
  const headC  = nightMode ? '#ffffff' : C.ink
  const subC   = nightMode ? 'rgba(255,255,255,0.55)' : C.slate

  return (
    <footer ref={ref} style={{ background: C.graphite }}>

      {/* ════ CTA block — warm gray / dark panel ════ */}
      <div style={{ background: ctaBg, padding:'clamp(56px,9vw,108px) clamp(16px,3vw,40px)', textAlign:'center', transition:'background 0.4s' }}>
        <div style={{ maxWidth:'860px', margin:'0 auto', opacity:inView?1:0, transform:inView?'none':'translateY(24px)', transition:'opacity 0.55s, transform 0.55s' }}>
          <span style={{ display:'inline-block', background:C.volt, color:C.ink, fontFamily:'var(--font-mono)', fontSize:'11px', letterSpacing:'0.08em', padding:'4px 16px', borderRadius:'999px', marginBottom:'28px' }}>GET STARTED</span>
          <h2 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(40px,8vw,72px)', fontWeight:400, lineHeight:0.92, textTransform:'uppercase', color:headC, margin:'0 0 36px' }}>
            STOP SPLITTING<br />YOUR FOCUS.<br />START FREE.<br />
            <span style={{ background:C.volt, color:C.ink, padding:'0 6px' }}>AI CALLS THE ACTION.</span>
          </h2>
          <a href="#trial" style={{ display:'inline-flex', alignItems:'center', gap:'10px', padding:'14px 32px', borderRadius:'999px', background:C.ink, color:'#ffffff', fontFamily:'var(--font-sans)', fontWeight:500, fontSize:'16px', textDecoration:'none', transition:'opacity 0.2s' }}
            onMouseEnter={e=>e.currentTarget.style.opacity='0.85'}
            onMouseLeave={e=>e.currentTarget.style.opacity='1'}
          >
            Start Free Trial <ArrowRight size={16} strokeWidth={2} />
          </a>
          <p style={{ fontFamily:'var(--font-mono)', fontSize:'11px', color: nightMode?'rgba(255,255,255,0.30)':C.smoke, marginTop:'18px', letterSpacing:'0.05em' }}>
            No credit card &middot; 7-day free trial &middot; Cancel anytime
          </p>
        </div>
      </div>

      {/* ════ Dark footer body ════ */}
      <div style={{ maxWidth:'1200px', margin:'0 auto', padding:'clamp(48px,6vw,72px) clamp(16px,3vw,40px) 0' }}>
        <div className="footer-cols">

          {/* Brand */}
          <div>
            <div style={{ fontFamily:'var(--font-display)', fontSize:'18px', fontWeight:400, color:'#fff', letterSpacing:'0.04em', textTransform:'uppercase', lineHeight:1.2, marginBottom:'14px' }}>
              CLUTCH<br />CAST
            </div>
            <p style={{ fontFamily:'var(--font-sans)', fontSize:'13px', color:'rgba(255,255,255,0.38)', lineHeight:1.6, margin:'0 0 16px' }}>
              AI-powered real-time commentary for BGMI streamers and tournament organisers.
            </p>
            <div style={{ display:'inline-flex', alignItems:'center', gap:'6px', padding:'4px 12px', borderRadius:'999px', background:'rgba(189,255,35,0.08)', border:'1px solid rgba(189,255,35,0.20)' }}>
              <span style={{ width:'6px', height:'6px', borderRadius:'50%', background:C.volt, boxShadow:`0 0 5px ${C.volt}` }}/>
              <span style={{ fontFamily:'var(--font-mono)', fontSize:'10px', color:C.volt, letterSpacing:'0.06em' }}>All systems live</span>
            </div>
          </div>

          {/* Nav columns */}
          {Object.entries(NAV_COLS).map(([group, links]) => (
            <div key={group}>
              <p style={{ fontFamily:'var(--font-mono)', fontSize:'10px', letterSpacing:'0.10em', color:'rgba(255,255,255,0.25)', margin:'0 0 14px', textTransform:'uppercase' }}>{group}</p>
              <ul style={{ listStyle:'none', margin:0, padding:0 }}>
                {links.map(l=>(
                  <li key={l} style={{ marginBottom:'10px' }}>
                    <a href="#" style={{ fontFamily:'var(--font-sans)', fontSize:'13px', fontWeight:400, color:'rgba(255,255,255,0.48)', textDecoration:'none', transition:'color 0.2s' }}
                      onMouseEnter={e=>e.currentTarget.style.color='#fff'}
                      onMouseLeave={e=>e.currentTarget.style.color='rgba(255,255,255,0.48)'}
                    >{l}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Subscribe */}
          <div>
            <p style={{ fontFamily:'var(--font-mono)', fontSize:'10px', letterSpacing:'0.10em', color:'rgba(255,255,255,0.25)', margin:'0 0 14px', textTransform:'uppercase' }}>Subscribe to News</p>
            {done ? (
              <div style={{ padding:'12px 16px', borderRadius:'10px', background:'rgba(189,255,35,0.10)', border:'1px solid rgba(189,255,35,0.22)', fontFamily:'var(--font-sans)', fontSize:'13px', color:C.volt }}>
                ✓ You&apos;re subscribed!
              </div>
            ) : (
              <form onSubmit={handleSub} style={{ display:'flex', borderRadius:'10px', overflow:'hidden', border:'1px solid rgba(255,255,255,0.12)', background:'rgba(255,255,255,0.05)' }}>
                <input type="email" placeholder="Your e-mail" value={email} onChange={e=>setEmail(e.target.value)}
                  style={{ flex:1, background:'transparent', border:'none', outline:'none', padding:'11px 14px', fontFamily:'var(--font-sans)', fontSize:'13px', color:'#fff' }} />
                <button type="submit" style={{ background:C.volt, border:'none', cursor:'pointer', padding:'0 14px', display:'flex', alignItems:'center', justifyContent:'center', transition:'opacity 0.2s' }}
                  onMouseEnter={e=>e.currentTarget.style.opacity='0.85'} onMouseLeave={e=>e.currentTarget.style.opacity='1'}
                >
                  <Send size={13} color={C.ink} strokeWidth={2.5} />
                </button>
              </form>
            )}
            <div style={{ display:'flex', gap:'8px', marginTop:'14px' }}>
              {[
                ['YouTube','#','M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58zM9.75 15.02 15.5 12 9.75 8.98z'],
                ['X','#','M4 4l16 16M4 20L20 4'],
                ['Instagram','#','M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069z M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z M17.5 6.5h.01'],
                ['Discord','#','M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37'],
              ].map(([l,h,d])=><SocialIcon key={l} label={l} href={h} d={d}/>)}
            </div>
            <a href="mailto:hello@clutchcast.ai" style={{ display:'block', marginTop:'12px', fontFamily:'var(--font-mono)', fontSize:'10px', letterSpacing:'0.06em', color:'rgba(255,255,255,0.28)', textDecoration:'none', transition:'color 0.2s' }}
              onMouseEnter={e=>e.currentTarget.style.color=C.volt} onMouseLeave={e=>e.currentTarget.style.color='rgba(255,255,255,0.28)'}
            >hello@clutchcast.ai</a>
          </div>

        </div>

        {/* Bottom bar */}
        <div style={{ borderTop:'1px solid rgba(255,255,255,0.07)', marginTop:'40px', paddingTop:'20px', paddingBottom:'24px', display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:'12px' }}>
          <p style={{ fontFamily:'var(--font-mono)', fontSize:'10px', color:'rgba(255,255,255,0.22)', margin:0, letterSpacing:'0.06em' }}>
            &copy; {new Date().getFullYear()} ClutchCast. All rights reserved.
          </p>
          <div style={{ display:'flex', gap:'20px', flexWrap:'wrap' }}>
            {['Privacy Policy','Terms of Service','Refund Policy'].map(l=>(
              <a key={l} href="#" style={{ fontFamily:'var(--font-mono)', fontSize:'10px', letterSpacing:'0.06em', color:'rgba(255,255,255,0.22)', textDecoration:'none', transition:'color 0.2s' }}
                onMouseEnter={e=>e.currentTarget.style.color='rgba(255,255,255,0.60)'} onMouseLeave={e=>e.currentTarget.style.color='rgba(255,255,255,0.22)'}
              >{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
