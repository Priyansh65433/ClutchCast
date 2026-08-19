import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ProblemSolution from './components/ProblemSolution'
import HowItWorks from './components/HowItWorks'
import Pricing from './components/Pricing'
import Footer from './components/Footer'

export default function App() {
  const [nightMode, setNightMode] = useState(() => {
    try { return localStorage.getItem('cc-night') === 'true' } catch { return false }
  })

  function toggleNight() {
    setNightMode(n => {
      try { localStorage.setItem('cc-night', String(!n)) } catch {}
      return !n
    })
  }

  useEffect(() => {
    document.body.style.background = nightMode ? '#080608' : '#e5e5e5'
    document.body.style.color = nightMode ? '#ffffff' : '#000000'
  }, [nightMode])

  // ── Section scroll-reveal (all sections except hero) ──
  useEffect(() => {
    const targets = document.querySelectorAll('section:not(#home), footer')
    targets.forEach(el => el.classList.add('section-will-reveal'))

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('section-revealed')
            // Keep staggered cascade by checking for children with existing transitions
            observer.unobserve(entry.target) // once revealed, stay revealed
          }
        })
      },
      { threshold: 0.04, rootMargin: '0px 0px -48px 0px' }
    )

    targets.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <Navbar nightMode={nightMode} onToggleNight={toggleNight} />
      <main>
        <Hero nightMode={nightMode} />
        <ProblemSolution nightMode={nightMode} />
        <HowItWorks nightMode={nightMode} />
        <Pricing nightMode={nightMode} />
        <Footer nightMode={nightMode} />
      </main>
    </>
  )
}
