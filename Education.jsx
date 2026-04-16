import { motion } from 'framer-motion'
import PageWrapper from './PageWrapper'

// ─── YOUR EDUCATION ───────────────────────────────────────────────────────────
// Add or remove items. Fields: school, degree, year, description
const EDUCATION = [
  {
    school: 'Jain (Deemed-to-be University)',
    degree: 'Bachelor of Technology — Computer Science and Engineering (AI and ML)',
    year: 'Aug. 2024 — Present',
    location: 'Bengaluru, KA',
    description: 'Relevant Coursework: Artificial Intelligence, Machine Learning, Discrete Mathematics, Database Management Systems, Advanced Python Programming.',
  },
]

export default function Education({ onBack, onNavigate }) {
  return (
    <PageWrapper section="education" onBack={onBack} onNavigate={onNavigate}>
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
          Education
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

        {EDUCATION.map((item, i) => (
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
              <h3 className="serif" style={{ fontSize: 22, color: 'var(--txt)', marginBottom: 4 }}>{item.school}</h3>
              <p style={{ fontSize: 14, color: 'var(--txt2)', fontWeight: 'bold', marginBottom: 12 }}>{item.degree}</p>

              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16, flexWrap: 'wrap' }}>
                <div style={{
                  display: 'inline-block', padding: '2px 8px',
                  border: '1px solid var(--txt)', fontSize: 11,
                  fontFamily: "'Space Mono', monospace",
                }}>
                  {item.year}
                </div>
                {item.location && (
                  <div style={{
                    display: 'inline-block', padding: '2px 8px',
                    border: '1px solid var(--border)', fontSize: 11,
                    fontFamily: "'Space Mono', monospace", color: 'var(--txt3)',
                  }}>
                    {item.location}
                  </div>
                )}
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
