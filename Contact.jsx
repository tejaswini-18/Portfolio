import { motion } from 'framer-motion'
import { useState } from 'react'
import PageWrapper from './PageWrapper'

// ─── YOUR CONTACT DETAILS ─────────────────────────────────────────────────────
const LINKS = [
  { type: 'GitHub', icon: '⌂', value: 'github.com/tejaswini-18', href: 'https://github.com/tejaswini-18' },
  { type: 'LinkedIn', icon: '⬡', value: 'linkedin.com/in/tejaswini-dharne', href: 'https://linkedin.com/in/tejaswini-dharne' },
  { type: 'Email', icon: '✉', value: 'jessdharnee@gmail.com', href: 'mailto:jessdharnee@gmail.com' },
]

const inputStyle = {
  background: 'var(--bg)', border: '3px solid var(--border)',
  padding: '12px 16px', color: 'var(--txt)',
  fontFamily: "'Space Mono', monospace", fontSize: 14, outline: 'none',
  width: '100%', transition: 'all 0.1s',
  boxShadow: '4px 4px 0px var(--txt)',
}

export default function Contact({ onBack, onNavigate }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    // ── Replace this with your actual form submission logic (e.g. EmailJS, Formspree)
    console.log('Form submitted:', form)
    setSent(true)
    setTimeout(() => setSent(false), 3000)
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <PageWrapper section="contact" onBack={onBack} onNavigate={onNavigate}>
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
          Communication
        </div>
        <h2 className="serif" style={{ fontSize: 'clamp(3rem, 6vw, 5rem)', lineHeight: 1, margin: 0 }}>
          Contact
          <span style={{ color: 'var(--yellow)' }}>.</span>
        </h2>
      </motion.div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 40 }}>

        {/* Form */}
        <motion.form
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          onSubmit={handleSubmit}
          style={{ display: 'flex', flexDirection: 'column', gap: 24, padding: 24, border: '3px solid var(--border)', background: 'var(--bg2)' }}
        >
          <div style={{ paddingBottom: 16, borderBottom: '2px solid var(--border)', marginBottom: 8 }}>
            <h3 className="serif" style={{ fontSize: 24, margin: 0 }}>Send a Message</h3>
          </div>

          <div>
            <p style={{ fontSize: 14, fontWeight: 'bold', textTransform: 'uppercase', color: 'var(--txt)', marginBottom: 8, fontFamily: "'Space Mono', monospace" }}>Name</p>
            <input
              style={inputStyle}
              type="text" placeholder="WHO ARE YOU?" value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              onFocus={(e) => { e.target.style.borderColor = 'var(--blue)'; e.target.style.boxShadow = '6px 6px 0px var(--blue)' }}
              onBlur={(e) => { e.target.style.borderColor = 'var(--border)'; e.target.style.boxShadow = '4px 4px 0px var(--txt)' }}
              required
            />
          </div>
          <div>
            <p style={{ fontSize: 14, fontWeight: 'bold', textTransform: 'uppercase', color: 'var(--txt)', marginBottom: 8, fontFamily: "'Space Mono', monospace" }}>Email</p>
            <input
              style={inputStyle}
              type="email" placeholder="WHERE TO REPLY?" value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              onFocus={(e) => { e.target.style.borderColor = 'var(--blue)'; e.target.style.boxShadow = '6px 6px 0px var(--blue)' }}
              onBlur={(e) => { e.target.style.borderColor = 'var(--border)'; e.target.style.boxShadow = '4px 4px 0px var(--txt)' }}
              required
            />
          </div>
          <div>
            <p style={{ fontSize: 14, fontWeight: 'bold', textTransform: 'uppercase', color: 'var(--txt)', marginBottom: 8, fontFamily: "'Space Mono', monospace" }}>Message</p>
            <textarea
              style={{ ...inputStyle, resize: 'vertical', minHeight: 120 }}
              placeholder="YOUR MESSAGE HERE..." value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              onFocus={(e) => { e.target.style.borderColor = 'var(--blue)'; e.target.style.boxShadow = '6px 6px 0px var(--blue)' }}
              onBlur={(e) => { e.target.style.borderColor = 'var(--border)'; e.target.style.boxShadow = '4px 4px 0px var(--txt)' }}
              required
            />
          </div>
          <button
            type="submit"
            className="brutalist-button"
            style={{
              padding: '16px 24px', fontSize: 18,
              background: sent ? 'var(--green)' : 'var(--bg)',
              color: sent ? 'var(--bg)' : 'var(--txt)',
              border: '3px solid var(--border)',
              marginTop: 16,
            }}
          >
            {sent ? '[ MESSAGE DELIVERED ]' : '[ SUBMIT ]'}
          </button>
        </motion.form>

        {/* Links */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          style={{ display: 'flex', flexDirection: 'column', gap: 16 }}
        >
          {LINKS.map((link) => (
            <a
              key={link.type}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="brutalist-card"
              style={{
                display: 'flex', alignItems: 'center', gap: 16,
                padding: '20px 24px', textDecoration: 'none', color: 'var(--txt)',
              }}
            >
              <span style={{ fontSize: 32, lineHeight: 1 }}>{link.icon}</span>
              <div>
                <p style={{ fontSize: 20, fontFamily: "'Space Mono', monospace", fontWeight: 'bold', textTransform: 'uppercase' }}>{link.type}</p>
                <p style={{ fontSize: 14, marginTop: 4 }}>{link.value}</p>
              </div>
            </a>
          ))}
        </motion.div>
      </div>
    </PageWrapper>
  )
}
