import { useState } from 'react'
import { ArrowRight, Send } from 'lucide-react'

const LINKS = {
  Product: ['Features', 'How it works', 'Pricing', 'Live demo'],
  Company: ['About', 'Blog', 'Careers', 'Contact'],
  Legal:   ['Privacy', 'Terms', 'Refunds'],
}

export default function Footer() {
  const [email, setEmail] = useState('')
  const [done, setDone]   = useState(false)

  function submit(e) {
    e.preventDefault()
    if (email.includes('@')) { setDone(true); setEmail('') }
  }

  return (
    <footer>

      {/* ══ CTA section ══ */}
      <section id="trial" style={{ background: 'var(--surface)', borderTop: '1px solid var(--bd)' }}>
        <div className="wrap" style={{ paddingTop: 'clamp(80px,10vw,120px)', paddingBottom: 'clamp(80px,10vw,120px)', textAlign: 'center' }}>
          <span style={{ fontFamily: 'var(--font)', fontSize: '12px', fontWeight: 'var(--fw-r)', color: 'var(--t3)', letterSpacing: '0.10em', textTransform: 'uppercase', display: 'block', marginBottom: '24px' }}>
            Get started
          </span>
          <h2 style={{ fontFamily: 'var(--font)', fontSize: 'var(--fs-xl)', fontWeight: 'var(--fw-b)', lineHeight: 1.0, letterSpacing: '-0.035em', color: 'var(--t1)', margin: '0 0 32px', overflowWrap: 'anywhere' }}>
            Stop splitting<br />your focus.
          </h2>
          <p style={{ fontFamily: 'var(--font)', fontSize: 'var(--fs-sm)', fontWeight: 'var(--fw-r)', color: 'var(--t2)', lineHeight: 1.7, margin: '0 auto 40px', maxWidth: '440px' }}>
            ClutchCast delivers real-time AI commentary automatically — so you can focus entirely on winning the match.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
            <a href="#pricing" style={{
              fontFamily: 'var(--font)', fontSize: 'var(--fs-sm)', fontWeight: 'var(--fw-b)',
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              background: 'var(--t1)', color: 'var(--bg)',
              padding: '13px 28px', borderRadius: 'var(--r-sm)',
              textDecoration: 'none', letterSpacing: '-0.01em',
              transition: 'opacity 0.2s',
            }}
              onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
              onMouseLeave={e => e.currentTarget.style.opacity = '1'}
            >
              Start free trial <ArrowRight size={14} strokeWidth={2.5} />
            </a>
            <a href="mailto:hello@clutchcast.ai" style={{
              fontFamily: 'var(--font)', fontSize: 'var(--fs-sm)', fontWeight: 'var(--fw-r)',
              display: 'inline-flex', alignItems: 'center',
              color: 'var(--t2)',
              padding: '12px 24px', borderRadius: 'var(--r-sm)',
              border: '1px solid var(--bd-hi)',
              textDecoration: 'none',
              transition: 'color 0.2s, border-color 0.2s',
            }}
              onMouseEnter={e => { e.currentTarget.style.color = 'var(--t1)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.28)' }}
              onMouseLeave={e => { e.currentTarget.style.color = 'var(--t2)'; e.currentTarget.style.borderColor = 'var(--bd-hi)' }}
            >
              Talk to us
            </a>
          </div>
          <p style={{ fontFamily: 'var(--font)', fontSize: '12px', fontWeight: 'var(--fw-r)', color: 'var(--t3)', margin: '20px 0 0', letterSpacing: '0.02em' }}>
            No credit card · 7-day free trial · Cancel anytime
          </p>
        </div>
      </section>

      {/* ══ Footer body ══ */}
      <div style={{ background: 'var(--bg)', borderTop: '1px solid var(--bd)' }}>
        <div className="wrap" style={{ paddingTop: '56px', paddingBottom: '32px' }}>

          {/* Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: '200px repeat(3,1fr) 220px', gap: '32px', marginBottom: '48px' }}>

            {/* Brand */}
            <div>
              <a href="#home" style={{ textDecoration: 'none', fontFamily: 'var(--font)', fontSize: 'var(--fs-sm)', fontWeight: 'var(--fw-b)', color: 'var(--t1)', letterSpacing: '-0.02em', display: 'block', marginBottom: '12px' }}>
                ClutchCast
              </a>
              <p style={{ fontFamily: 'var(--font)', fontSize: 'var(--fs-sm)', fontWeight: 'var(--fw-r)', color: 'var(--t3)', lineHeight: 1.6, margin: '0 0 16px' }}>
                AI-powered real-time commentary for BGMI streamers and tournament organisers.
              </p>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '4px 12px', background: 'var(--accent-bg)', border: '1px solid rgba(74,222,128,0.18)', borderRadius: 'var(--r-pill)' }}>
                <span className="live-dot" style={{ width: '6px', height: '6px' }} />
                <span style={{ fontFamily: 'var(--font)', fontSize: '11px', fontWeight: 'var(--fw-r)', color: 'var(--accent)', letterSpacing: '0.04em' }}>Systems live</span>
              </div>
            </div>

            {/* Nav cols */}
            {Object.entries(LINKS).map(([group, links]) => (
              <div key={group}>
                <p style={{ fontFamily: 'var(--font)', fontSize: '11px', fontWeight: 'var(--fw-b)', color: 'var(--t3)', letterSpacing: '0.10em', textTransform: 'uppercase', margin: '0 0 16px' }}>
                  {group}
                </p>
                <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
                  {links.map(l => (
                    <li key={l} style={{ marginBottom: '10px' }}>
                      <a href="#" style={{ fontFamily: 'var(--font)', fontSize: 'var(--fs-sm)', fontWeight: 'var(--fw-r)', color: 'var(--t2)', textDecoration: 'none', transition: 'color 0.2s' }}
                        onMouseEnter={e => e.currentTarget.style.color = 'var(--t1)'}
                        onMouseLeave={e => e.currentTarget.style.color = 'var(--t2)'}
                      >{l}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Subscribe */}
            <div>
              <p style={{ fontFamily: 'var(--font)', fontSize: '11px', fontWeight: 'var(--fw-b)', color: 'var(--t3)', letterSpacing: '0.10em', textTransform: 'uppercase', margin: '0 0 16px' }}>
                Updates
              </p>
              {done ? (
                <div style={{ padding: '12px 14px', background: 'var(--accent-bg)', border: '1px solid rgba(74,222,128,0.18)', borderRadius: 'var(--r-sm)', fontFamily: 'var(--font)', fontSize: 'var(--fs-sm)', color: 'var(--accent)' }}>
                  ✓ You&apos;re subscribed.
                </div>
              ) : (
                <form onSubmit={submit} style={{ display: 'flex', borderRadius: 'var(--r-sm)', overflow: 'hidden', border: '1px solid var(--bd)', background: 'var(--card)' }}>
                  <input
                    type="email" placeholder="your@email.com"
                    value={email} onChange={e => setEmail(e.target.value)}
                    aria-label="Email for updates"
                    style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', padding: '10px 12px', fontFamily: 'var(--font)', fontSize: 'var(--fs-sm)', color: 'var(--t1)' }}
                  />
                  <button type="submit" aria-label="Subscribe" style={{ background: 'var(--t1)', border: 'none', cursor: 'pointer', padding: '10px 14px', display: 'flex', alignItems: 'center', transition: 'opacity 0.2s' }}
                    onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
                    onMouseLeave={e => e.currentTarget.style.opacity = '1'}
                  >
                    <Send size={13} color="var(--bg)" strokeWidth={2.5} />
                  </button>
                </form>
              )}
              <p style={{ fontFamily: 'var(--font)', fontSize: '12px', fontWeight: 'var(--fw-r)', color: 'var(--t3)', margin: '10px 0 0' }}>
                Product updates only. No spam.
              </p>
            </div>
          </div>

          {/* Bottom bar */}
          <div style={{ borderTop: '1px solid var(--bd)', paddingTop: '20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
            <p style={{ fontFamily: 'var(--font)', fontSize: '12px', fontWeight: 'var(--fw-r)', color: 'var(--t3)', margin: 0 }}>
              © {new Date().getFullYear()} ClutchCast. All rights reserved.
            </p>
            <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
              {['Privacy', 'Terms', 'Refunds'].map(l => (
                <a key={l} href="#" style={{ fontFamily: 'var(--font)', fontSize: '12px', fontWeight: 'var(--fw-r)', color: 'var(--t3)', textDecoration: 'none', transition: 'color 0.2s' }}
                  onMouseEnter={e => e.currentTarget.style.color = 'var(--t2)'}
                  onMouseLeave={e => e.currentTarget.style.color = 'var(--t3)'}
                >{l}</a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Responsive: collapse footer grid */}
      <style>{`
        @media (max-width: 800px) {
          footer > div > div > div:first-child {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        @media (max-width: 480px) {
          footer > div > div > div:first-child {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </footer>
  )
}
