import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Landing from './Landing'
import BubbleMenu from './BubbleMenu'
import Projects from './Projects'
import Education from './Education'
import Skills from './Skills'
import Contact from './Contact'
import Experience from './Experience'
import AILab from './AILab'
import StarsBackground from './StarsBackground'

// ─── SCREENS ──────────────────────────────────────────────────────────────────
// 'landing' → 'bubbles' → 'projects' | 'education' | 'skills' | 'contact' | 'experience'

export default function App() {
  const [screen, setScreen] = useState('landing')

  const goTo = (s) => setScreen(s)
  const goBack = () => setScreen('bubbles')

  const pageMap = {
    projects: <Projects onBack={goBack} onNavigate={goTo} />,
    education: <Education onBack={goBack} onNavigate={goTo} />,
    skills: <Skills onBack={goBack} onNavigate={goTo} />,
    contact: <Contact onBack={goBack} onNavigate={goTo} />,
    experience: <Experience onBack={goBack} onNavigate={goTo} />,
    ailab: <AILab onBack={goBack} onNavigate={goTo} />,
  }

  return (
    <div style={{ width: '100vw', height: '100vh', overflow: 'hidden', position: 'relative', background: 'var(--bg)' }}>
      <StarsBackground />

      <AnimatePresence mode="wait">
        {screen === 'landing' && (
          <Landing key="landing" onEnter={() => goTo('bubbles')} />
        )}

        {screen === 'bubbles' && (
          <BubbleMenu key="bubbles" onSelect={(s) => goTo(s)} />
        )}

        {pageMap[screen] && (
          <div key={screen}>
            {pageMap[screen]}
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
