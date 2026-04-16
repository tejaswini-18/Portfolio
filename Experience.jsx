import { motion } from 'framer-motion'
import PageWrapper from './PageWrapper'

// ─── YOUR EXPERIENCE ───────────────────────────────────────────────────────────
// Add or remove items. Fields: company, role, date, description
const EXPERIENCE = [
  {
    company: 'Tech Innovators Inc.',
    role: 'Frontend Developer Intern',
    date: 'Summer 2023',
    description: 'Developed interactive dashboards using React and Vite. Improved loading performance by 25% through code splitting and memoization.',
  },
  {
    company: 'Open Source Contributor',
    role: 'Software Engineer',
    date: '2022 — Present',
    description: 'Contributed to various community-driven repositories, fixing bugs and adding minor features to React-based libraries.',
  },
]

export default function Experience({ onBack }) {
  return (
    <PageWrapper onBack={onBack}>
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
          Background
        </div>
        <h2 className="serif" style={{ fontSize: 'clamp(3rem, 6vw, 5rem)', lineHeight: 1, margin: 0 }}>
          Experience
          <span style={{ color: 'var(--red)' }}>.</span>
        </h2>
      </motion.div>

      {/* Brutalist Timeline */}
      <div style={{ position: 'relative', paddingLeft: 32 }}>
        {/* Structural vertical line */}
        <div style={{
          position: 'absolute', left: 4, top: 0, bottom: 0, width: 4,
          background: 'var(--txt)',
        }} />

        {EXPERIENCE.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.15 }}
            style={{ position: 'relative', marginBottom: 40 }}
          >
            {/* Square Node */}
            <div style={{
              position: 'absolute', left: -36, top: 0,
              width: 16, height: 16,
              background: 'var(--red)',
              border: '2px solid var(--txt)',
              boxShadow: '3px 3px 0px var(--txt)',
            }} />

            <div className="brutalist-card" style={{ padding: 24 }}>
              <h3 className="serif" style={{ fontSize: 22, color: 'var(--txt)', marginBottom: 4 }}>{item.role}</h3>
              <p style={{ fontSize: 14, color: 'var(--txt2)', fontWeight: 'bold', marginBottom: 12 }}>{item.company}</p>

              <div style={{
                display: 'inline-block', padding: '2px 8px',
                border: '1px solid var(--txt)', fontSize: 11,
                fontFamily: "'Space Mono', monospace", marginBottom: 16
              }}>
                {item.date}
              </div>

              {item.description && (
                <p style={{ fontSize: 14, color: 'var(--txt3)', lineHeight: 1.6 }}>{item.description}</p>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </PageWrapper>
  )
}
