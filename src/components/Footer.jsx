import { useEffect, useRef, useState } from 'react'
import { Zap, ArrowRight, Send } from 'lucide-react'

const C = { canvas:'#e5e5e5', card:'#ffffff', ink:'#000000', slate:'#444444', smoke:'#979797', mint:'#d1ffca', volt:'#fff100', ash:'#c6c6c6', graphite:'#2f2f2f' }
function useInView(t=0.05){const ref=useRef(null);const[v,setV]=useState(false);useEffect(()=>{const el=ref.current;if(!el)return;const o=new IntersectionObserver(([e])=>{if(e.isIntersecting)setV(true)},{threshold:t});o.observe(el);return()=>o.disconnect()},[t]);return[ref,v]}

const NAV_COLS = {
  Product: ['Features','How It Works','Live Demo','Pricing'],
  Company: ['About Us','Blog','Careers','Contact'],
  Legal:   ['Privacy Policy','Terms of Service','Refund Policy'],
}

function SocialIcon({ label, href, d }) {
  return (
    <a href={href} aria-label={label} style={{ width:'36px', height:'36px', borderRadius:'6px', background:'rgba(255,255,255,0.08)', border:'1px solid rgba(255,255,255,0.12)', display:'flex', alignItems:'center', justifyContent:'center', textDecoration:'none', color:'rgba(255,255,255,0.55)', transition:'background 0.2s' }}
      onMouseEnter={e=>e.currentTarget.style.background='rgba(255,255,255,0.18)'}
      onMouseLeave={e=>e.currentTarget.style.background='rgba(255,255,255,0.08)'}
    >
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={d}/></svg>
    </a>
  )
}

export default function Footer({ nightMode }) {
  const [ref, inView] = useInView()
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)
  function handleSub(e) { e.preventDefault(); if (email.includes('@')) { setDone(true); setEmail('') } }

  return (
    <footer ref={ref} style={{ background: C.graphite }}>

      {/* ════ Inverted black CTA block ════ */}
      <div style={{ background: C.ink, padding:'clamp(64px,10vw,120px) clamp(16px,3vw,40px)', textAlign:'center' }}>
        <div style={{ maxWidth:'900px', margin:'0 auto', opacity:inView?1:0, transform:inView?'none':'translateY(24px)', transition:'opacity 0.55s, transform 0.55s' }}>
          <span style={{ display:'inline-block', background:C.mint, color:C.ink, fontFamily:'var(--font-mono)', fontSize:'12px', letterSpacing:'-0.36px', padding:'4px 16px', borderRadius:'64px', marginBottom:'32px' }}>GET STARTED</span>
          <h2 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(40px,9vw,80px)', fontWeight:700, lineHeight:0.9, letterSpacing:'-0.03em', textTransform:'uppercase', color:'#ffffff', margin:'0 0 40px' }}>
            STOP SPLITTING<br />YOUR FOCUS.<br />START FREE.<br />
            <span style={{ background:C.mint, color:C.ink, padding:'0 8px', display:'inline' }}>AI CALLS THE ACTION.</span>
          </h2>
          <a href="#trial" style={{ display:'inline-flex', alignItems:'center', gap:'10px', padding:'16px 36px', borderRadius:'8px', background:'#ffffff', color:C.ink, fontFamily:'var(--font-sans)', fontWeight:500, fontSize:'18px', textDecoration:'none', transition:'opacity 0.2s' }}
            onMouseEnter={e=>e.currentTarget.style.opacity='0.88'}
            onMouseLeave={e=>e.currentTarget.style.opacity='1'}
          >
            Start Free Trial <ArrowRight size={18} strokeWidth={2} />
          </a>
          <p style={{ fontFamily:'var(--font-mono)', fontSize:'12px', color:'rgba(255,255,255,0.30)', marginTop:'20px', letterSpacing:'-0.36px' }}>
            No credit card &middot; 7-day free trial &middot; Cancel anytime
          </p>
        </div>
      </div>

      {/* ════ Dark footer body — max-width wrapper ════ */}
      <div style={{ maxWidth:'1200px', margin:'0 auto', padding:'clamp(48px,6vw,72px) clamp(16px,3vw,40px) 0' }}>

        {/* ── Responsive columns (CSS class handles breakpoints) ── */}
        <div className="footer-cols">

          {/* Brand */}
          <div>
            <div style={{ display:'flex', alignItems:'center', gap:'8px', marginBottom:'14px' }}>
              <div style={{ width:'30px', height:'30px', borderRadius:'8px', background:C.mint, display:'flex', alignItems:'center', justifyContent:'center' }}>
                <Zap size={14} color={C.ink} fill={C.ink} strokeWidth={0} />
              </div>
              <span style={{ fontFamily:'var(--font-display)', fontSize:'20px', fontWeight:700, color:'#fff', letterSpacing:'-0.02em', textTransform:'uppercase', lineHeight:1 }}>ClutchCast</span>
            </div>
            <p style={{ fontFamily:'var(--font-sans)', fontSize:'13px', color:'rgba(255,255,255,0.40)', lineHeight:1.6, margin:'0 0 16px' }}>
              AI-powered real-time commentary for BGMI streamers and tournament organisers.
            </p>
            <div style={{ display:'inline-flex', alignItems:'center', gap:'6px', padding:'4px 12px', borderRadius:'999px', background:'rgba(209,255,202,0.10)', border:'1px solid rgba(209,255,202,0.20)' }}>
              <span style={{ width:'6px', height:'6px', borderRadius:'50%', background:C.mint, boxShadow:`0 0 5px ${C.mint}` }}/>
              <span style={{ fontFamily:'var(--font-mono)', fontSize:'11px', color:C.mint, letterSpacing:'-0.36px' }}>All systems live</span>
            </div>
          </div>

          {/* Nav columns */}
          {Object.entries(NAV_COLS).map(([group, links]) => (
            <div key={group}>
              <p style={{ fontFamily:'var(--font-mono)', fontSize:'11px', letterSpacing:'-0.36px', color:'rgba(255,255,255,0.28)', margin:'0 0 16px', textTransform:'uppercase' }}>{group}</p>
              <ul style={{ listStyle:'none', margin:0, padding:0 }}>
                {links.map(l=>(
                  <li key={l} style={{ marginBottom:'10px' }}>
                    <a href="#" style={{ fontFamily:'var(--font-sans)', fontSize:'14px', fontWeight:500, color:'rgba(255,255,255,0.50)', textDecoration:'none', transition:'color 0.2s' }}
                      onMouseEnter={e=>e.currentTarget.style.color='#fff'}
                      onMouseLeave={e=>e.currentTarget.style.color='rgba(255,255,255,0.50)'}
                    >{l}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Subscribe */}
          <div>
            <p style={{ fontFamily:'var(--font-mono)', fontSize:'11px', letterSpacing:'-0.36px', color:'rgba(255,255,255,0.28)', margin:'0 0 16px', textTransform:'uppercase' }}>Subscribe to News</p>
            {done ? (
              <div style={{ padding:'12px 16px', borderRadius:'8px', background:'rgba(209,255,202,0.12)', border:'1px solid rgba(209,255,202,0.25)', fontFamily:'var(--font-sans)', fontSize:'13px', color:C.mint }}>
                ✓ You&apos;re subscribed!
              </div>
            ) : (
              <form onSubmit={handleSub} style={{ display:'flex', borderRadius:'8px', overflow:'hidden', border:'1px solid rgba(255,255,255,0.15)', background:'rgba(255,255,255,0.06)' }}>
                <input type="email" placeholder="Your e-mail" value={email} onChange={e=>setEmail(e.target.value)}
                  style={{ flex:1, background:'transparent', border:'none', outline:'none', padding:'11px 14px', fontFamily:'var(--font-sans)', fontSize:'13px', color:'#fff' }} />
                <button type="submit" style={{ background:C.mint, border:'none', cursor:'pointer', padding:'0 14px', display:'flex', alignItems:'center', justifyContent:'center', transition:'opacity 0.2s' }}
                  onMouseEnter={e=>e.currentTarget.style.opacity='0.85'} onMouseLeave={e=>e.currentTarget.style.opacity='1'}
                >
                  <Send size={13} color={C.ink} strokeWidth={2.5} />
                </button>
              </form>
            )}
            <div style={{ display:'flex', gap:'8px', marginTop:'16px' }}>
              {[
                ['YouTube','#','M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58zM9.75 15.02 15.5 12 9.75 8.98z'],
                ['X','#','M4 4l16 16M4 20L20 4'],
                ['Instagram','#','M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069z M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z M17.5 6.5h.01'],
                ['Discord','#','M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37'],
              ].map(([l,h,d])=><SocialIcon key={l} label={l} href={h} d={d}/>)}
            </div>
            <a href="mailto:hello@clutchcast.ai" style={{ display:'block', marginTop:'12px', fontFamily:'var(--font-mono)', fontSize:'11px', letterSpacing:'-0.36px', color:'rgba(255,255,255,0.32)', textDecoration:'none', transition:'color 0.2s' }}
              onMouseEnter={e=>e.currentTarget.style.color=C.mint} onMouseLeave={e=>e.currentTarget.style.color='rgba(255,255,255,0.32)'}
            >hello@clutchcast.ai</a>
          </div>

        </div>{/* end .footer-cols */}

        {/* ── Bottom bar ── */}
        <div style={{ borderTop:'1px solid rgba(255,255,255,0.08)', marginTop:'40px', paddingTop:'20px', paddingBottom:'24px', display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:'12px' }}>
          <p style={{ fontFamily:'var(--font-mono)', fontSize:'11px', color:'rgba(255,255,255,0.25)', margin:0, letterSpacing:'-0.36px' }}>
            &copy; {new Date().getFullYear()} ClutchCast. All rights reserved.
          </p>
          <div style={{ display:'flex', gap:'20px', flexWrap:'wrap' }}>
            {['Privacy Policy','Terms of Service','Refund Policy'].map(l=>(
              <a key={l} href="#" style={{ fontFamily:'var(--font-mono)', fontSize:'11px', letterSpacing:'-0.36px', color:'rgba(255,255,255,0.25)', textDecoration:'none', transition:'color 0.2s' }}
                onMouseEnter={e=>e.currentTarget.style.color='rgba(255,255,255,0.65)'} onMouseLeave={e=>e.currentTarget.style.color='rgba(255,255,255,0.25)'}
              >{l}</a>
            ))}
          </div>
        </div>

      </div>{/* end max-width wrapper */}
    </footer>
  )
}
