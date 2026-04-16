import { motion } from 'framer-motion'

export default function Landing({ onEnter }) {
  return (
    <motion.div
      key="landing"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.02 }}
      transition={{ duration: 0.5 }}
      onClick={onEnter}
      style={{
        position: 'fixed', inset: 0, zIndex: 30,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        cursor: 'pointer',
        background: 'var(--bg)',
      }}
    >
      {/* Structural Grid overlay */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `
          linear-gradient(var(--bg3) 1px, transparent 1px),
          linear-gradient(90deg, var(--bg3) 1px, transparent 1px)
        `,
        backgroundSize: '80px 80px', pointerEvents: 'none', opacity: 0.5,
      }} />

      {/* Asymmetric Split Layout Container */}
      <div style={{
        width: '100%', maxWidth: '1400px', padding: '5%',
        display: 'flex', flexDirection: 'column',
        alignItems: 'flex-start', justifyContent: 'center',
        position: 'relative', zIndex: 1
      }}>

        {/* Eyebrow Label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          style={{
            background: 'var(--txt)', color: 'var(--bg)',
            padding: '4px 12px', fontSize: 12, textTransform: 'uppercase',
            letterSpacing: '0.15em', fontWeight: 'bold',
            marginBottom: '2rem', display: 'inline-block'
          }}
        >
          Creative Developer
        </motion.div>

        {/* Oversized typography block */}
        <div style={{ position: 'relative' }}>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="serif"
            style={{
              fontSize: 'clamp(5rem, 15vw, 12rem)',
              lineHeight: 0.85,
              color: 'var(--txt)',
              margin: 0,
              padding: 0,
            }}
          >
            Tejaswini
          </motion.h1>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
            className="serif"
            style={{
              fontSize: 'clamp(5rem, 15vw, 12rem)',
              lineHeight: 0.85,
              margin: 0,
              padding: 0,
              /* Outlined Text Effect for contrast */
              color: 'transparent',
              WebkitTextStroke: '2px var(--txt)',
              marginLeft: '15%', /* Asymmetric stagger */
            }}
          >
            Dharne
            {/* Hard Red Accent dot */}
            <span style={{ color: 'var(--red)', WebkitTextStroke: '0px' }}>.</span>
          </motion.h1>
        </div>

        {/* Action Panel */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          style={{
            marginTop: '4rem', marginLeft: '5%',
            display: 'flex', flexDirection: 'column', gap: '2rem',
            alignItems: 'flex-start'
          }}
        >
          <div style={{
            fontSize: 14, textTransform: 'uppercase',
            letterSpacing: '0.2em', color: 'var(--txt3)'
          }}>
            Portfolio &bull; 2026/27
          </div>

          <a
            href="/resume.pdf"
            download
            className="brutalist-button"
            onClick={(e) => e.stopPropagation()}
            style={{
              padding: '12px 24px', fontSize: 16,
              textDecoration: 'none',
              transform: 'rotate(-1deg)', /* Intentional imperfection */
            }}
          >
            Download Resume [PDF]
          </a>

          {/* Typewriter Prompt */}
          <motion.div
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              marginTop: '4rem',
              display: 'flex', alignItems: 'center', gap: '8px',
              color: 'var(--red)', fontWeight: 'bold'
            }}
          >
            <div style={{ width: 16, height: 16, background: 'var(--red)' }} />
            <span>CLICK TO INITIALIZE_</span>
          </motion.div>
        </motion.div>

      </div>
    </motion.div>
  )
}
