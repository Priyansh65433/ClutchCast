import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ProblemSolution from './components/ProblemSolution'
import HowItWorks from './components/HowItWorks'
import Pricing from './components/Pricing'
import Footer from './components/Footer'

export default function App() {
  const [nightMode, setNightMode] = useState(() => {
    try {
      // Default to true (dark mode) for the atmospheric theme
      const stored = localStorage.getItem('cc-night')
      return stored !== 'false'
    } catch { 
      return true 
    }
  })

  function toggleNight() {
    setNightMode(n => {
      const next = !n
      try { localStorage.setItem('cc-night', String(next)) } catch {}
      return next
    })
  }

  useEffect(() => {
    // Our new CSS tokens handle everything automatically when .theme-light is toggled
    if (!nightMode) {
      document.body.classList.add('theme-light')
      document.documentElement.classList.add('theme-light')
    } else {
      document.body.classList.remove('theme-light')
      document.documentElement.classList.remove('theme-light')
    }
    // Clean up hardcoded styles from previous implementations if they exist
    document.body.style.background = ''
    document.body.style.color = ''
  }, [nightMode])

  return (
    <>
      <Navbar nightMode={nightMode} onToggleNight={toggleNight} />
      <main>
        <Hero />
        <ProblemSolution />
        <HowItWorks />
        <Pricing />
      </main>
      <Footer />
    </>
  )
}
