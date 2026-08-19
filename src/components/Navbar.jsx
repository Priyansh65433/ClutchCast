import { useState } from 'react'
import { Menu, X, Moon, Sun, Zap } from 'lucide-react'

/* ─── Shared Dayos tokens ─── */
const T = {
  canvas:  '#e5e5e5',
  card:    '#ffffff',
  ink:     '#000000',
  slate:   '#444444',
  ash:     '#c6c6c6',
  mint:    '#d1ffca',
  mist:    '#f3f3f3',
}

export default function Navbar({ nightMode, onToggleNight }) {
  const [open, setOpen] = useState(false)

  const bg     = nightMode ? '#0A0808' : T.canvas
  const pillBg = nightMode ? '#1a1a1a' : T.card
  const text   = nightMode ? 'rgba(255,255,255,0.70)' : T.slate
  const logo   = nightMode ? '#ffffff' : T.ink

  const links = [
    { label: 'Home',         href: '#home' },
    { label: 'Why Us',       href: '#why-us' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Pricing',      href: '#pricing' },
    { label: 'FAQ',          href: '#faq' },
  ]

  return (
    <header style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
      height: '7rem',
      background: bg,
      transition: 'background 0.4s',
      display: 'flex', alignItems: 'center',
    }}>
      <div style={{
        maxWidth: '1200px', margin: '0 auto', width: '100%',
        padding: '0 clamp(16px, 3vw, 40px)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '24px',
      }}>

        {/* ── Logo ── */}
        <a href="#home" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px', flexShrink: 0 }}>
          <div style={{ width: '32px', height: '32px', background: nightMode ? '#A3FF50' : T.ink, borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <Zap size={16} color={nightMode ? '#09090B' : '#ffffff'} fill={nightMode ? '#09090B' : '#ffffff'} strokeWidth={0} />
          </div>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: '22px', fontWeight: 700, color: logo, letterSpacing: '-0.02em', textTransform: 'uppercase', lineHeight: 1 }}>
            ClutchCast
          </span>
        </a>

        {/* ── Desktop: floating pill nav ── */}
        <nav className="hidden md:flex" style={{
          background: pillBg,
          borderRadius: '48px',
          padding: '10px 8px',
          display: 'flex', alignItems: 'center', gap: '4px',
          boxShadow: nightMode ? 'none' : 'none',
          border: nightMode ? '1px solid rgba(255,255,255,0.08)' : 'none',
        }}>
          {links.map((l, i) => (
            <a key={l.label} href={l.href} style={{
              fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500,
              color: i === 0 ? (nightMode ? '#fff' : T.ink) : text,
              textDecoration: 'none', padding: '8px 18px', borderRadius: '40px',
              background: i === 0 ? (nightMode ? 'rgba(255,255,255,0.10)' : T.mist) : 'transparent',
              transition: 'background 0.2s, color 0.2s', whiteSpace: 'nowrap',
            }}
              onMouseEnter={e => { e.currentTarget.style.background = nightMode ? 'rgba(255,255,255,0.12)' : T.mist; e.currentTarget.style.color = nightMode ? '#fff' : T.ink }}
              onMouseLeave={e => { e.currentTarget.style.background = i === 0 ? (nightMode ? 'rgba(255,255,255,0.10)' : T.mist) : 'transparent'; e.currentTarget.style.color = i === 0 ? (nightMode ? '#fff' : T.ink) : text }}
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* ── Desktop right: night toggle + CTA ── */}
        <div className="hidden md:flex" style={{ display: 'flex', alignItems: 'center', gap: '12px', flexShrink: 0 }}>
          {/* Night mode toggle */}
          <button onClick={onToggleNight} aria-label="Toggle theme" style={{
            width: '38px', height: '38px', borderRadius: '50%',
            background: nightMode ? '#d1ffca' : T.ink,
            border: 'none', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            transition: 'background 0.3s',
          }}>
            {nightMode
              ? <Sun size={16} color="#000" strokeWidth={2} />
              : <Moon size={16} color="#fff" strokeWidth={2} />
            }
          </button>

          {/* Primary CTA — Dayos filled dark button */}
          <a href="#trial" style={{
            fontFamily: 'var(--font-sans)', fontSize: '15px', fontWeight: 600,
            background: nightMode ? '#d1ffca' : T.ink,
            color: nightMode ? '#000' : '#ffffff',
            padding: '10px 24px', borderRadius: '8px',
            textDecoration: 'none', whiteSpace: 'nowrap',
            transition: 'opacity 0.2s',
          }}
            onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
            onMouseLeave={e => e.currentTarget.style.opacity = '1'}
          >
            Start Free Trial
          </a>
        </div>

        {/* ── Mobile hamburger ── */}
        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          style={{ background: T.ink, border: 'none', cursor: 'pointer', width: '38px', height: '38px', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        >
          {open ? <X size={18} color="#fff" /> : <Menu size={18} color="#fff" />}
        </button>
      </div>

      {/* ── Mobile menu panel ── */}
      <div
        className="md:hidden"
        style={{ position: 'absolute', top: '100%', left: 0, right: 0, maxHeight: open ? '400px' : '0', overflow: 'hidden', transition: 'max-height 0.3s ease', background: nightMode ? '#0A0808' : T.card, borderTop: `1px solid ${T.ash}` }}
      >
        <div style={{ padding: '16px 24px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {links.map(l => (
            <a key={l.label} href={l.href} onClick={() => setOpen(false)} style={{ fontFamily: 'var(--font-sans)', fontSize: '16px', fontWeight: 500, color: nightMode ? '#fff' : T.ink, textDecoration: 'none', padding: '12px 0', borderBottom: `1px solid ${T.ash}` }}>
              {l.label}
            </a>
          ))}
          <a href="#trial" onClick={() => setOpen(false)} style={{ marginTop: '8px', padding: '14px', background: T.ink, color: '#fff', textAlign: 'center', borderRadius: '8px', fontWeight: 600, textDecoration: 'none' }}>
            Start Free Trial
          </a>
        </div>
      </div>
    </header>
  )
}
