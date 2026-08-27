import { useEffect, useRef, useState } from 'react'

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

const STEPS = [
  {
    n: '01',
    head: 'Connect your stream.',
    body: 'Link ClutchCast to your OBS or RTMP output in under 60 seconds. One URL, no plugins, no game client hooks.',
  },
  {
    n: '02',
    head: 'AI watches every frame.',
    body: 'Computer vision processes your live video: kill feeds, zone timers, knock indicators, vehicle movements, squad wipes — all detected in real time.',
  },
  {
    n: '03',
    head: 'Context engine tracks the match.',
    body: 'A stateful model follows squad count, zone progression, kill streaks, and match momentum — so commentary never repeats and always feels aware.',
  },
  {
    n: '04',
    head: 'Language model generates the line.',
    body: 'A BGMI-trained LLM writes the commentary: map callouts, clutch hype, zone warnings — voiced like a real caster, not a robot reading coordinates.',
  },
  {
    n: '05',
    head: 'Audio arrives on your device.',
    body: 'High-fidelity TTS with emotion-matched pacing delivers to your phone, OBS overlay, observer monitor, or arena LED display in under three seconds.',
  },
]

export default function HowItWorks() {
  const [ref, vis] = useReveal()

  return (
    <section id="how-it-works" style={{ background: 'var(--surface)' }}>
      <div className="wrap sec" ref={ref}>

        {/* Header */}
        <div style={{ marginBottom: '64px', opacity: vis ? 1 : 0, transform: vis ? 'none' : 'translateY(20px)', transition: 'opacity 0.55s, transform 0.55s' }}>
          <span style={{ fontFamily: 'var(--font)', fontSize: '12px', fontWeight: 'var(--fw-r)', color: 'var(--t3)', letterSpacing: '0.10em', textTransform: 'uppercase', display: 'block', marginBottom: '16px' }}>
            How it works
          </span>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'clamp(24px,5vw,80px)', alignItems: 'end' }}>
            <h2 style={{ fontFamily: 'var(--font)', fontSize: 'var(--fs-xl)', fontWeight: 'var(--fw-b)', lineHeight: 1.0, letterSpacing: '-0.03em', color: 'var(--t1)', margin: 0, overflowWrap: 'anywhere', minWidth: 0 }}>
              Five steps.<br />Zero friction.
            </h2>
            <p style={{ fontFamily: 'var(--font)', fontSize: 'var(--fs-sm)', fontWeight: 'var(--fw-r)', color: 'var(--t2)', lineHeight: 1.7, margin: 0, maxWidth: '420px' }}>
              From a raw BGMI stream frame to a voiced, contextual commentary line — fully automatic, in under three seconds, with no manual steps required.
            </p>
          </div>
        </div>

        {/* Steps */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {STEPS.map((s, i) => (
            <div key={s.n} className="step-item" style={{
              display: 'grid',
              gridTemplateColumns: '80px 1fr',
              gap: '24px',
              padding: '28px 0',
              borderTop: '1px solid var(--bd)',
              opacity: vis ? (1 - i * 0.06) : 0,
              transform: vis ? 'none' : 'translateY(16px)',
              transition: `opacity 0.55s ease ${0.08 + i * 0.08}s, transform 0.55s ease ${0.08 + i * 0.08}s`,
              cursor: 'default',
            }}>
              {/* Step number */}
              <div style={{ paddingTop: '4px' }}>
                <span style={{ fontFamily: 'var(--font)', fontSize: 'var(--fs-md)', fontWeight: 'var(--fw-b)', color: 'var(--t3)', letterSpacing: '-0.02em' }}>
                  {s.n}
                </span>
              </div>
              {/* Content */}
              <div>
                <h3 style={{ fontFamily: 'var(--font)', fontSize: 'var(--fs-md)', fontWeight: 'var(--fw-b)', color: 'var(--t1)', lineHeight: 1.2, letterSpacing: '-0.02em', margin: '0 0 10px' }}>
                  {s.head}
                </h3>
                <p style={{ fontFamily: 'var(--font)', fontSize: 'var(--fs-sm)', fontWeight: 'var(--fw-r)', color: 'var(--t2)', lineHeight: 1.65, margin: 0, maxWidth: '620px' }}>
                  {s.body}
                </p>
              </div>
            </div>
          ))}
          {/* Final border */}
          <div style={{ borderTop: '1px solid var(--bd)' }} />
        </div>

        {/* Pipeline summary */}
        <div style={{
          marginTop: '40px', padding: '18px 20px',
          background: 'var(--card)', border: '1px solid var(--bd)', borderRadius: 'var(--r)',
          opacity: vis ? 1 : 0, transition: 'opacity 0.55s ease 0.60s',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            {['STREAM','→','DETECT','→','CONTEXT','→','GENERATE','→','VOICE','→','DELIVER'].map((s, i) => (
              <span key={i} style={{
                fontFamily: 'var(--font)', fontSize: '12px', fontWeight: s === '→' ? 'var(--fw-r)' : 'var(--fw-b)',
                color: s === '→' ? 'var(--t3)' : 'var(--t2)',
                letterSpacing: s === '→' ? 0 : '0.06em',
              }}>{s}</span>
            ))}
          </div>
        </div>

      </div>

      {/* Responsive */}
      <style>{`
        @media (max-width: 600px) {
          #how-it-works .wrap > div:nth-child(2) > div {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  )
}
