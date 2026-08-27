import { useState } from 'react'
import { Menu, X, Moon, Sun } from 'lucide-react'

const LINKS = [
  { label: 'Product',      href: '#why-us' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Pricing',      href: '#pricing' },
]

export default function Navbar({ nightMode, onToggleNight }) {
  const [open, setOpen] = useState(false)

  return (
    <header style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
      height: '56px',
      background: 'var(--bg)',
      borderBottom: '1px solid var(--bd)',
      display: 'flex', alignItems: 'center',
      transition: 'background 0.35s, border-color 0.35s',
    }}>
      <div className="wrap" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', gap: '24px' }}>

        {/* Brand */}
        <a href="#home" style={{ textDecoration: 'none', fontFamily: 'var(--font)', fontSize: 'var(--fs-sm)', fontWeight: 'var(--fw-b)', color: 'var(--t1)', letterSpacing: '-0.02em', flexShrink: 0 }}>
          ClutchCast
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex" style={{ alignItems: 'center', gap: '32px' }}>
          {LINKS.map(l => (
            <a key={l.label} href={l.href}
              style={{ fontFamily: 'var(--font)', fontSize: 'var(--fs-sm)', fontWeight: 'var(--fw-r)', color: 'var(--t2)', textDecoration: 'none', transition: 'color 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.color = 'var(--t1)'}
              onMouseLeave={e => e.currentTarget.style.color = 'var(--t2)'}
            >{l.label}</a>
          ))}
        </nav>

        {/* Desktop right */}
        <div className="hidden md:flex" style={{ alignItems: 'center', gap: '10px', flexShrink: 0 }}>
          <button
            onClick={onToggleNight}
            aria-label={nightMode ? 'Switch to dark mode' : 'Switch to light mode'}
            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '6px', color: 'var(--t2)', display: 'flex', alignItems: 'center', transition: 'color 0.2s' }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--t1)'}
            onMouseLeave={e => e.currentTarget.style.color = 'var(--t2)'}
          >
            {nightMode ? <Sun size={15} /> : <Moon size={15} />}
          </button>
          <a href="#trial"
            style={{ fontFamily: 'var(--font)', fontSize: 'var(--fs-sm)', fontWeight: 'var(--fw-b)', background: 'var(--t1)', color: 'var(--bg)', padding: '9px 20px', borderRadius: 'var(--r-sm)', textDecoration: 'none', letterSpacing: '-0.01em', transition: 'opacity 0.2s', whiteSpace: 'nowrap' }}
            onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
            onMouseLeave={e => e.currentTarget.style.opacity = '1'}
          >
            Start free
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden"
          onClick={() => setOpen(o => !o)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--t1)', display: 'flex', padding: '6px' }}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div style={{ position: 'absolute', top: '56px', left: 0, right: 0, background: 'var(--surface)', borderBottom: '1px solid var(--bd)', padding: '16px var(--pad-x)', display: 'flex', flexDirection: 'column', zIndex: 40 }}>
          {LINKS.map(l => (
            <a key={l.label} href={l.href} onClick={() => setOpen(false)}
              style={{ fontFamily: 'var(--font)', fontSize: 'var(--fs-sm)', fontWeight: 'var(--fw-r)', color: 'var(--t2)', textDecoration: 'none', padding: '13px 0', borderBottom: '1px solid var(--bd)' }}
            >{l.label}</a>
          ))}
          <div style={{ display: 'flex', gap: '10px', marginTop: '16px' }}>
            <a href="#trial" onClick={() => setOpen(false)}
              style={{ flex: 1, textAlign: 'center', fontFamily: 'var(--font)', fontSize: 'var(--fs-sm)', fontWeight: 'var(--fw-b)', background: 'var(--t1)', color: 'var(--bg)', padding: '12px', borderRadius: 'var(--r-sm)', textDecoration: 'none' }}
            >Start free</a>
            <button onClick={() => { onToggleNight(); setOpen(false) }}
              style={{ padding: '12px 16px', background: 'var(--card)', border: '1px solid var(--bd)', borderRadius: 'var(--r-sm)', cursor: 'pointer', color: 'var(--t2)', display: 'flex', alignItems: 'center' }}
            >
              {nightMode ? <Sun size={15} /> : <Moon size={15} />}
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
