import { useEffect, useRef, useState } from 'react'

function useReveal() {
  const ref = useRef(null)
  const [vis, setVis] = useState(false)
  useEffect(() => {
    const el = ref.current; if (!el) return
    const ob = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVis(true); ob.disconnect() } }, { threshold: 0.06 })
    ob.observe(el)
    return () => ob.disconnect()
  }, [])
  return [ref, vis]
}

/* ── Pain cards ── */
const PAINS = [
  {
    num: '01',
    head: 'Chat kills your focus.',
    body: 'You\'re mid-fight and chat is demanding commentary. Managing viewers while aiming is impossible — and your placement shows it.',
  },
  {
    num: '02',
    head: 'Dead air kills your stream.',
    body: 'Silence triggers the algorithm to deprioritise your broadcast. Every quiet moment is viewer drop-off you\'ll never get back.',
  },
  {
    num: '03',
    head: 'Human commentators cost too much.',
    body: 'Professional casters charge ₹3,000–₹15,000 per session. For daily scrims and community tournaments, that\'s completely unviable.',
  },
]

/* ── Capability cards ── */
const CAPS = [
  {
    head: 'Sees what you see.',
    body: 'Computer vision reads every frame — kills, knocks, zones, vehicles, squad wipes — directly from your stream. No game API. No client hook.',
  },
  {
    head: 'Speaks under 3 seconds.',
    body: 'From raw gameplay event to a voiced commentary line in under three seconds. Automatic, always-on — no trigger, no mic, no manual activation.',
  },
  {
    head: 'Sounds like a real caster.',
    body: 'Trained specifically on BGMI: map callouts, squad dynamics, momentum swings. Commentary that\'s contextual — not generic robot narration.',
  },
  {
    head: 'Delivers anywhere.',
    body: 'Routes audio to your phone speaker, OBS overlay, observer monitor, or arena LED display simultaneously. One setup. All devices.',
  },
]

function PainCard({ item, delay, vis }) {
  return (
    <div className="card reveal" ref={null} style={{
      padding: '28px 24px',
      opacity: vis ? 1 : 0,
      transform: vis ? 'none' : 'translateY(20px)',
      transition: `opacity 0.55s ease ${delay}, transform 0.55s ease ${delay}`,
    }}>
      <span style={{ fontFamily: 'var(--font)', fontSize: '12px', fontWeight: 'var(--fw-r)', color: 'var(--t3)', letterSpacing: '0.08em', display: 'block', marginBottom: '20px' }}>
        {item.num}
      </span>
      <h3 style={{ fontFamily: 'var(--font)', fontSize: 'var(--fs-md)', fontWeight: 'var(--fw-b)', color: 'var(--t1)', lineHeight: 1.2, margin: '0 0 12px', letterSpacing: '-0.02em' }}>
        {item.head}
      </h3>
      <p style={{ fontFamily: 'var(--font)', fontSize: 'var(--fs-sm)', fontWeight: 'var(--fw-r)', color: 'var(--t2)', lineHeight: 1.65, margin: 0 }}>
        {item.body}
      </p>
    </div>
  )
}

function CapCard({ item, delay, vis }) {
  return (
    <div className="card" style={{
      padding: '28px 24px',
      opacity: vis ? 1 : 0,
      transform: vis ? 'none' : 'translateY(20px)',
      transition: `opacity 0.55s ease ${delay}, transform 0.55s ease ${delay}`,
    }}>
      <div style={{ width: '36px', height: '2px', background: 'var(--accent)', borderRadius: 'var(--r-pill)', marginBottom: '20px', opacity: 0.7 }} />
      <h3 style={{ fontFamily: 'var(--font)', fontSize: 'var(--fs-md)', fontWeight: 'var(--fw-b)', color: 'var(--t1)', lineHeight: 1.2, margin: '0 0 12px', letterSpacing: '-0.02em' }}>
        {item.head}
      </h3>
      <p style={{ fontFamily: 'var(--font)', fontSize: 'var(--fs-sm)', fontWeight: 'var(--fw-r)', color: 'var(--t2)', lineHeight: 1.65, margin: 0 }}>
        {item.body}
      </p>
    </div>
  )
}

export default function ProblemSolution() {
  const [painRef, painVis] = useReveal()
  const [capRef,  capVis]  = useReveal()

  return (
    <>
      {/* ══ THE PROBLEM ══ */}
      <section id="why-us" style={{ background: 'var(--surface)' }}>
        <div className="wrap sec">
          <div ref={painRef} style={{ marginBottom: '48px', opacity: painVis ? 1 : 0, transform: painVis ? 'none' : 'translateY(20px)', transition: 'opacity 0.55s, transform 0.55s' }}>
            <span style={{ fontFamily: 'var(--font)', fontSize: '12px', fontWeight: 'var(--fw-r)', color: 'var(--t3)', letterSpacing: '0.10em', textTransform: 'uppercase', display: 'block', marginBottom: '16px' }}>
              The problem
            </span>
            <h2 style={{ fontFamily: 'var(--font)', fontSize: 'var(--fs-xl)', fontWeight: 'var(--fw-b)', lineHeight: 1.0, letterSpacing: '-0.03em', color: 'var(--t1)', margin: 0, maxWidth: '600px', overflowWrap: 'anywhere' }}>
              Why streaming commentary fails.
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px,1fr))', gap: '16px' }}>
            {PAINS.map((p, i) => (
              <PainCard key={p.num} item={p} vis={painVis} delay={`${0.05 + i * 0.09}s`} />
            ))}
          </div>
        </div>
      </section>

      {/* ══ CAPABILITIES ══ */}
      <section id="product" style={{ background: 'var(--bg)' }}>
        <div className="wrap sec">
          <div ref={capRef} style={{ marginBottom: '48px', opacity: capVis ? 1 : 0, transform: capVis ? 'none' : 'translateY(20px)', transition: 'opacity 0.55s, transform 0.55s' }}>
            <span style={{ fontFamily: 'var(--font)', fontSize: '12px', fontWeight: 'var(--fw-r)', color: 'var(--t3)', letterSpacing: '0.10em', textTransform: 'uppercase', display: 'block', marginBottom: '16px' }}>
              What ClutchCast does
            </span>
            <h2 style={{ fontFamily: 'var(--font)', fontSize: 'var(--fs-xl)', fontWeight: 'var(--fw-b)', lineHeight: 1.0, letterSpacing: '-0.03em', color: 'var(--t1)', margin: 0, maxWidth: '600px', overflowWrap: 'anywhere' }}>
              Built for BGMI.<br />Not adapted from it.
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px,1fr))', gap: '16px' }}>
            {CAPS.map((c, i) => (
              <CapCard key={c.head} item={c} vis={capVis} delay={`${0.05 + i * 0.09}s`} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
