import { motion } from 'framer-motion'
import Navbar from './Navbar'

// PageWrapper now accepts:
//   section    — string key of the current page ('projects' | 'education' | 'skills' | 'contact')
//   onBack     — () => void  goes back to Tetris menu (home)
//   onNavigate — (section) => void  jumps directly to another section
//   children   — page content
export default function PageWrapper({ section, onBack, onNavigate, children }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      style={{
        position: 'absolute', inset: 0,
        display: 'flex', flexDirection: 'column',
        zIndex: 10,
      }}
    >
      {/* ── Global Navbar ── */}
      <Navbar
        active={section}
        onHome={onBack}
        onNavigate={onNavigate}
      />

      {/* ── Main Scrollable Area ── */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '40px 24px' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          {children}
        </div>
      </div>
    </motion.div>
  )
}
