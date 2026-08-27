import { useEffect, useRef, useState } from 'react'
import { Check } from 'lucide-react'

function useReveal() {
  const ref = useRef(null)
  const [vis, setVis] = useState(false)
  useEffect(() => {
    const el = ref.current; if (!el) return
    const ob = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVis(true); ob.disconnect() } }, { threshold: 0.04 })
    ob.observe(el)
    return () => ob.disconnect()
  }, [])
  return [ref, vis]
}

const TIERS = [
  {
    name: 'Starter',
    badge: 'Solo streamers',
    desc: 'For individual BGMI streamers who want AI commentary while they focus entirely on the game.',
    price: '399',
    note: '7-day free trial included',
    cta: 'Start free trial',
    href: '#trial',
    featured: false,
    features: [
      'AI commentary up to 3 hrs / day',
      '1 stream connection (OBS / RTMP)',
      'Hindi + English commentary',
      'Core events — kills, knocks, zones',
      '2 styles: Hype & Tactical',
      'OBS text overlay + phone audio',
      'Community support (Discord)',
    ],
    unavailable: [
      'Multi-language commentary',
      'LED / arena display output',
    ],
  },
  {
    name: 'Growth',
    badge: 'Serious creators',
    desc: 'For streamers who go live daily and small tournament organisers running weekly scrims and brackets.',
    price: '699',
    note: '14-day free trial + setup call',
    cta: 'Start free trial',
    href: '#trial',
    featured: true,
    features: [
      'Unlimited streaming hours',
      'Up to 3 simultaneous streams',
      'Hindi, English + 1 regional language',
      'Full events — kills, knocks, zones, vehicles, squad wipes',
      'All 5 commentary styles',
      'HD TTS with emotion matching',
      'OBS + LED / arena screen output',
      'Commentary energy controls (live)',
      'Session analytics dashboard',
      'Repetition guard — no repeated lines',
    ],
    unavailable: [],
  },
  {
    name: 'Enterprise',
    badge: 'Orgs & esports',
    desc: 'For tournament organisers, esports orgs, and platforms that need branded AI commentary at scale.',
    price: null,
    note: null,
    cta: 'Contact us',
    href: 'mailto:hello@clutchcast.ai',
    featured: false,
    features: [
      'Unlimited streams & concurrent events',
      'Custom branded AI voice & persona',
      'Multi-language commentary (5+ languages)',
      'White-label deployment',
      'Custom event detection model training',
      'Full API access',
      'Dedicated account manager & onboarding',
      '99.9% uptime SLA',
      'On-site setup for LAN events',
    ],
    unavailable: [],
  },
]

function TierCard({ tier, i, vis }) {
  const delay = `${i * 0.10}s`

  /* Featured card gets white bg in dark mode, dark bg in light mode */
  const cardBg     = tier.featured ? 'var(--t1)'  : 'var(--card)'
  const cardBorder = tier.featured ? 'transparent' : 'var(--bd)'
  const headC      = tier.featured ? 'var(--bg)'  : 'var(--t1)'
  const bodyC      = tier.featured ? 'rgba(8,8,8,0.58)' : 'var(--t2)'
  const subC       = tier.featured ? 'rgba(8,8,8,0.40)' : 'var(--t3)'
  const lineC      = tier.featured ? 'rgba(8,8,8,0.10)' : 'var(--bd)'
  const checkFill  = tier.featured ? 'rgba(8,8,8,0.10)' : 'var(--accent-bg)'
  const checkColor = tier.featured ? '#080808' : 'var(--accent)'
  const priceC     = tier.featured ? 'var(--bg)'  : 'var(--t1)'
  const noteC      = tier.featured ? 'rgba(8,8,8,0.45)' : 'var(--t3)'

  return (
    <div style={{
      position: 'relative',
      background: cardBg,
      border: `1px solid ${cardBorder}`,
      borderRadius: 'var(--r)',
      padding: '28px',
      display: 'flex', flexDirection: 'column',
      opacity: vis ? 1 : 0,
      transform: vis ? 'none' : 'translateY(24px)',
      transition: `opacity 0.55s ease ${delay}, transform 0.55s ease ${delay}`,
    }}>
      {tier.featured && (
        <div style={{
          position: 'absolute', top: '-13px', left: '50%', transform: 'translateX(-50%)',
          fontFamily: 'var(--font)', fontSize: '11px', fontWeight: 'var(--fw-b)',
          background: 'var(--accent)', color: '#080808',
          padding: '3px 14px', borderRadius: 'var(--r-pill)',
          whiteSpace: 'nowrap', letterSpacing: '0.06em',
        }}>
          MOST POPULAR
        </div>
      )}

      {/* Header */}
      <div style={{ marginBottom: '20px' }}>
        <span style={{ fontFamily: 'var(--font)', fontSize: '12px', fontWeight: 'var(--fw-r)', color: subC, letterSpacing: '0.08em', textTransform: 'uppercase', display: 'block', marginBottom: '6px' }}>
          {tier.badge}
        </span>
        <h3 style={{ fontFamily: 'var(--font)', fontSize: 'var(--fs-md)', fontWeight: 'var(--fw-b)', color: headC, margin: '0 0 10px', letterSpacing: '-0.02em' }}>
          {tier.name}
        </h3>
        <p style={{ fontFamily: 'var(--font)', fontSize: 'var(--fs-sm)', fontWeight: 'var(--fw-r)', color: bodyC, lineHeight: 1.6, margin: 0 }}>
          {tier.desc}
        </p>
      </div>

      {/* Price */}
      <div style={{ borderTop: `1px solid ${lineC}`, borderBottom: `1px solid ${lineC}`, padding: '20px 0', marginBottom: '20px' }}>
        {tier.price ? (
          <>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: '4px' }}>
              <span style={{ fontFamily: 'var(--font)', fontSize: 'var(--fs-xl)', fontWeight: 'var(--fw-b)', color: priceC, lineHeight: 0.9, letterSpacing: '-0.03em' }}>
                <span style={{ fontSize: 'var(--fs-md)', verticalAlign: 'top', lineHeight: 1.4 }}>₹</span>{tier.price}
              </span>
              <span style={{ fontFamily: 'var(--font)', fontSize: 'var(--fs-sm)', fontWeight: 'var(--fw-r)', color: bodyC, marginBottom: '6px' }}>/mo</span>
            </div>
            {tier.note && <p style={{ fontFamily: 'var(--font)', fontSize: '12px', fontWeight: 'var(--fw-r)', color: noteC, margin: '8px 0 0', letterSpacing: '0.02em' }}>↳ {tier.note}</p>}
          </>
        ) : (
          <div style={{ fontFamily: 'var(--font)', fontSize: 'var(--fs-md)', fontWeight: 'var(--fw-b)', color: priceC, letterSpacing: '-0.02em', lineHeight: 1.2 }}>
            Custom<br />pricing
          </div>
        )}
      </div>

      {/* CTA */}
      <a href={tier.href} style={{
        display: 'block', textAlign: 'center',
        fontFamily: 'var(--font)', fontSize: 'var(--fs-sm)', fontWeight: 'var(--fw-b)',
        background: tier.featured ? 'var(--bg)' : 'var(--t1)',
        color: tier.featured ? 'var(--t1)' : 'var(--bg)',
        padding: '13px', borderRadius: 'var(--r-sm)',
        textDecoration: 'none', marginBottom: '20px',
        letterSpacing: '-0.01em',
        transition: 'opacity 0.2s',
      }}
        onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
        onMouseLeave={e => e.currentTarget.style.opacity = '1'}
      >
        {tier.cta}
      </a>

      {/* Features */}
      <p style={{ fontFamily: 'var(--font)', fontSize: '11px', fontWeight: 'var(--fw-r)', color: subC, letterSpacing: '0.08em', margin: '0 0 10px', textTransform: 'uppercase' }}>
        Included
      </p>
      <ul style={{ listStyle: 'none', margin: 0, padding: 0, flex: 1 }}>
        {tier.features.map(f => (
          <li key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', padding: '6px 0', borderBottom: `1px solid ${lineC}` }}>
            <span style={{ flexShrink: 0, width: '17px', height: '17px', borderRadius: '50%', background: checkFill, display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: '2px' }}>
              <Check size={9} color={checkColor} strokeWidth={3} />
            </span>
            <span style={{ fontFamily: 'var(--font)', fontSize: 'var(--fs-sm)', fontWeight: 'var(--fw-r)', color: bodyC, lineHeight: 1.45 }}>{f}</span>
          </li>
        ))}
        {tier.unavailable.map(f => (
          <li key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', padding: '6px 0', borderBottom: `1px solid ${lineC}` }}>
            <span style={{ flexShrink: 0, width: '17px', height: '17px', borderRadius: '50%', background: 'transparent', border: `1px solid ${lineC}`, marginTop: '2px' }} />
            <span style={{ fontFamily: 'var(--font)', fontSize: 'var(--fs-sm)', fontWeight: 'var(--fw-r)', color: subC, lineHeight: 1.45 }}>{f}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Pricing() {
  const [ref, vis] = useReveal()

  return (
    <section id="pricing" style={{ background: 'var(--bg)' }}>
      <div className="wrap sec" ref={ref}>

        {/* Header */}
        <div style={{ marginBottom: '56px', opacity: vis ? 1 : 0, transform: vis ? 'none' : 'translateY(20px)', transition: 'opacity 0.55s, transform 0.55s' }}>
          <span style={{ fontFamily: 'var(--font)', fontSize: '12px', fontWeight: 'var(--fw-r)', color: 'var(--t3)', letterSpacing: '0.10em', textTransform: 'uppercase', display: 'block', marginBottom: '16px' }}>
            Pricing
          </span>
          <h2 style={{ fontFamily: 'var(--font)', fontSize: 'var(--fs-xl)', fontWeight: 'var(--fw-b)', lineHeight: 1.0, letterSpacing: '-0.03em', color: 'var(--t1)', margin: 0, overflowWrap: 'anywhere' }}>
            Simple pricing.<br />No surprises.
          </h2>
        </div>

        {/* Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px,1fr))', gap: '20px', paddingTop: '16px' }}>
          {TIERS.map((t, i) => <TierCard key={t.name} tier={t} i={i} vis={vis} />)}
        </div>

        {/* Trust bar */}
        <div style={{ marginTop: '36px', textAlign: 'center', opacity: vis ? 1 : 0, transition: 'opacity 0.55s ease 0.45s' }}>
          <p style={{ fontFamily: 'var(--font)', fontSize: '12px', fontWeight: 'var(--fw-r)', color: 'var(--t3)', margin: 0, letterSpacing: '0.04em' }}>
            No credit card to start &nbsp;·&nbsp; Cancel anytime &nbsp;·&nbsp; Setup in 5 minutes &nbsp;·&nbsp; Priced for Indian creators
          </p>
        </div>

      </div>
    </section>
  )
}
