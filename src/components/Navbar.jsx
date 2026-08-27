import { useState } from 'react'
import { Menu, X, Moon, Sun, Search } from 'lucide-react'

const T = {
  paper:   '#ebebE7',
  panel:   '#d8d8d2',
  ink:     '#0a0a0a',
  slate:   '#4a4a44',
  smoke:   '#8c8c86',
  ash:     '#c4c4be',
  white:   '#ffffff',
  night:   '#0f0f0d',
  nightpanel: '#1a1a16',
  volt:    '#bdff23',
}

export default function Navbar({ nightMode, onToggleNight }) {
  const [open, setOpen] = useState(false)

  const navBg    = nightMode ? T.night     : T.white
  const text     = nightMode ? 'rgba(255,255,255,0.75)' : T.slate
  const brand    = nightMode ? '#ffffff'   : T.ink
  const border   = nightMode ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)'
  const inputBg  = nightMode ? 'rgba(255,255,255,0.07)' : '#f0f0ec'
  const inputTxt = nightMode ? 'rgba(255,255,255,0.50)' : T.smoke

  const links = [
    { label: 'ENGINE',   href: '#home' },
    { label: 'FEATURES', href: '#why-us' },
    { label: 'PIPELINE', href: '#how-it-works' },
    { label: 'PRICING',  href: '#pricing' },
    { label: 'ARCHIVE',  href: '#faq' },
  ]

  return (
    <header style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
      height: '64px',
      background: navBg,
      borderBottom: `1px solid ${border}`,
      transition: 'background 0.3s, border-color 0.3s',
      display: 'flex', alignItems: 'center',
    }}>
      <div style={{
        maxWidth: '1280px', margin: '0 auto', width: '100%',
        padding: '0 clamp(16px, 3vw, 40px)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '24px',
      }}>

        {/* ── Brand: stacked two-line block ── */}
        <a href="#home" style={{ textDecoration: 'none', flexShrink: 0 }}>
          <div style={{
            fontFamily: 'var(--font-display)',
            fontSize: '13px',
            fontWeight: 400,
            color: brand,
            letterSpacing: '0.04em',
            textTransform: 'uppercase',
            lineHeight: 1.2,
          }}>
            CLUTCH<br />CAST
          </div>
        </a>

        {/* ── Desktop nav — small-caps spaced links ── */}
        <nav className="hidden md:flex" style={{ alignItems: 'center', gap: 'clamp(16px,3vw,36px)' }}>
          {links.map((l, i) => (
            <a key={l.label} href={l.href} style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '12px',
              fontWeight: 500,
              letterSpacing: '0.13em',
              color: i === 0 ? brand : text,
              textDecoration: 'none',
              transition: 'color 0.2s',
              whiteSpace: 'nowrap',
            }}
              onMouseEnter={e => e.currentTarget.style.color = brand}
              onMouseLeave={e => e.currentTarget.style.color = i === 0 ? brand : text}
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* ── Desktop right: search + theme toggle ── */}
        <div className="hidden md:flex" style={{ alignItems: 'center', gap: '10px', flexShrink: 0 }}>
          {/* Search pill */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: inputBg, borderRadius: '999px', padding: '7px 14px', border: `1px solid ${border}` }}>
            <Search size={13} color={inputTxt} strokeWidth={2} />
            <span style={{ fontFamily: 'var(--font-sans)', fontSize: '12px', color: inputTxt, letterSpacing: '0.05em' }}>QUERY SYSTEM…</span>
          </div>

          {/* Night mode toggle */}
          <button onClick={onToggleNight} aria-label="Toggle theme" style={{
            width: '34px', height: '34px', borderRadius: '50%',
            background: nightMode ? T.volt : T.ink,
            border: 'none', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            transition: 'background 0.3s',
          }}>
            {nightMode
              ? <Sun size={14} color="#000" strokeWidth={2} />
              : <Moon size={14} color="#fff" strokeWidth={2} />
            }
          </button>
        </div>

        {/* ── Mobile hamburger ── */}
        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          style={{ background: T.ink, border: 'none', cursor: 'pointer', width: '36px', height: '36px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        >
          {open ? <X size={16} color="#fff" /> : <Menu size={16} color="#fff" />}
        </button>
      </div>

      {/* ── Mobile menu panel ── */}
      <div
        className="md:hidden"
        style={{ position: 'absolute', top: '100%', left: 0, right: 0, maxHeight: open ? '400px' : '0', overflow: 'hidden', transition: 'max-height 0.3s ease', background: navBg, borderTop: `1px solid ${border}` }}
      >
        <div style={{ padding: '16px 24px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {links.map(l => (
            <a key={l.label} href={l.href} onClick={() => setOpen(false)} style={{ fontFamily: 'var(--font-sans)', fontSize: '13px', fontWeight: 500, letterSpacing: '0.12em', color: nightMode ? '#fff' : T.ink, textDecoration: 'none', padding: '12px 0', borderBottom: `1px solid ${border}` }}>
              {l.label}
            </a>
          ))}
          <button onClick={onToggleNight} style={{ marginTop: '12px', padding: '12px', background: T.ink, color: '#fff', textAlign: 'center', borderRadius: '8px', fontWeight: 500, border: 'none', cursor: 'pointer', fontFamily: 'var(--font-sans)', fontSize: '13px' }}>
            {nightMode ? '☀ Light Mode' : '☽ Dark Mode'}
          </button>
        </div>
      </div>
    </header>
  )
}
