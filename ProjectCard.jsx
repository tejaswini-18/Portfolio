import { motion } from 'framer-motion'

export default function ProjectCard({ name, description, tags, demoLink, githubLink }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="brutalist-card"
      style={{
        padding: 24,
        display: 'flex', flexDirection: 'column',
        height: '100%',
      }}
    >
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start',
        borderBottom: '2px solid var(--border)', paddingBottom: 12, marginBottom: 16
      }}>
        <h3 className="serif" style={{ fontSize: 24, color: 'var(--txt)', margin: 0, lineHeight: 1.2 }}>{name}</h3>
        <span style={{ fontSize: 24, color: 'var(--red)', lineHeight: 1 }}>↗</span>
      </div>

      <p style={{ fontSize: 14, color: 'var(--txt2)', lineHeight: 1.5, marginBottom: 24, flex: 1 }}>
        {description}
      </p>

      {/* Tags */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 24 }}>
        {tags.map((t) => (
          <span key={t} style={{
            fontSize: 10, padding: '2px 6px',
            background: 'var(--txt)', color: 'var(--bg)',
            textTransform: 'uppercase', letterSpacing: '0.1em',
            fontFamily: "'Space Mono', monospace",
          }}>
            {t}
          </span>
        ))}
      </div>

      {/* Links */}
      <div style={{ display: 'flex', gap: 12, borderTop: '2px dashed var(--border)', paddingTop: 16 }}>
        {demoLink && (
          <a href={demoLink} target="_blank" rel="noreferrer"
            style={{ fontSize: 12, textDecoration: 'underline', color: 'var(--txt)', fontWeight: 'bold' }}>
            [LIVE DEMO]
          </a>
        )}
        {githubLink && (
          <a href={githubLink} target="_blank" rel="noreferrer"
            style={{ fontSize: 12, textDecoration: 'underline', color: 'var(--txt)', fontWeight: 'bold' }}>
            [GITHUB]
          </a>
        )}
      </div>
    </motion.div>
  )
}
