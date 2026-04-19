import { motion } from 'framer-motion'
import PageWrapper from './PageWrapper'

export default function AILab({ onBack, onNavigate }) {
  return (
    <PageWrapper section="ailab" onBack={onBack} onNavigate={onNavigate}>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ marginBottom: 40 }}
      >
        <div style={{
          display: 'inline-block', background: 'var(--txt)', color: 'var(--bg)',
          padding: '4px 12px', fontSize: 12, textTransform: 'uppercase',
          letterSpacing: '0.15em', fontWeight: 'bold', marginBottom: '1rem',
        }}>
          Experimental Zone
        </div>
        <h2 className="serif" style={{ fontSize: 'clamp(3rem, 6vw, 5rem)', lineHeight: 1, margin: 0 }}>
          AI Lab<span style={{ color: 'var(--purple)' }}>.</span>
        </h2>
        <p style={{ fontSize: '1.1rem', opacity: 0.8, marginTop: '1rem', maxWidth: 600 }}>
          Interactive demos and experiments. Explore AI models, ML classifiers, and NLP projects in action.
        </p>
      </motion.div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 32, marginTop: 40 }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          style={{
            gridColumn: '1 / -1',
            border: '4px solid var(--border)',
            padding: '60px 40px',
            textAlign: 'center',
            background: 'linear-gradient(135deg, rgba(180, 79, 255, 0.05), rgba(0, 217, 255, 0.05))',
          }}
        >
          <h3 style={{
            fontSize: 'clamp(2rem, 5vw, 3.5rem)',
            fontWeight: 'bold',
            margin: 0,
            marginBottom: '12px',
            fontFamily: "'Space Mono', monospace",
          }}>
            Coming Soon
          </h3>
          <p style={{
            fontSize: '1rem',
            opacity: 0.7,
            margin: 0,
            fontFamily: "'Space Mono', monospace",
            letterSpacing: '0.05em',
          }}>
            Live AI demos launching soon. Check back for interactive experiences.
          </p>
        </motion.div>
      </div>
    </PageWrapper>
  )
}