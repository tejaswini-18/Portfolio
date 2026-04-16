import { motion } from 'framer-motion'
import PageWrapper from './PageWrapper'

// ─── YOUR SKILLS ──────────────────────────────────────────────────────────────
// Add, remove, or rename categories and skills freely.
const SKILLS = [
  { category: 'Programming Languages', color: 'var(--blue)', items: ['Python', 'Java', 'C#'] },
  { category: 'Machine Learning', color: 'var(--purple)', items: ['NumPy', 'Pandas', 'Scikit-learn', 'Data Preprocessing', 'Model Evaluation', 'TF-IDF', 'SHAP'] },
  { category: 'Backend & APIs', color: 'var(--red)', items: ['FastAPI', 'REST APIs'] },
  { category: 'Web Development', color: 'var(--cyan)', items: ['HTML', 'CSS', 'WordPress'] },
  { category: 'UI & UX Tools', color: 'var(--green)', items: ['Figma', 'Elementor'] },
  { category: 'Developer Tools', color: 'var(--yellow)', items: ['Git', 'GitHub', 'Docker', 'VS Code', 'IBM watsonx Orchestrate'] },
  { category: 'Databases', color: 'var(--blue)', items: ['PostgreSQL'] },
]

export default function Skills({ onBack, onNavigate }) {
  return (
    <PageWrapper section="skills" onBack={onBack} onNavigate={onNavigate}>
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
          Competencies
        </div>
        <h2 className="serif" style={{ fontSize: 'clamp(3rem, 6vw, 5rem)', lineHeight: 1, margin: 0 }}>
          Skills
          <span style={{ color: 'var(--blue)' }}>.</span>
        </h2>
      </motion.div>

      {/* Brutalist Manifest Style */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24, borderTop: '4px solid var(--border)', paddingTop: 24 }}>
        {SKILLS.map((cat, i) => (
          <motion.div
            key={cat.category}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
            style={{
              display: 'flex', flexDirection: 'column', gap: 8,
              borderBottom: '2px solid var(--border)', paddingBottom: 16
            }}
          >
            <p style={{
              fontSize: 18, fontFamily: "'Space Mono', monospace",
              fontWeight: 'bold', color: 'var(--txt)',
              textTransform: 'uppercase', letterSpacing: '0.1em',
            }}>
              [{cat.category}]
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 8 }}>
              {cat.items.map((skill) => (
                <span
                  key={skill}
                  style={{
                    fontSize: 16, fontFamily: "'Space Mono', monospace",
                    color: 'var(--txt2)',
                  }}
                >
                  {skill} {skill !== cat.items[cat.items.length - 1] && <span style={{ color: 'var(--red)', margin: '0 4px' }}>/</span>}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </PageWrapper>
  )
}
