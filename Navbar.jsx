// Navbar.jsx — Brutalist full-width navigation bar for all section pages
// Props:
//   active      — string, e.g. 'projects'
//   onNavigate  — called with section key when a link is clicked
//   onHome      — called when the logo / HOME button is clicked (goes to Tetris menu)

const NAV_LINKS = [
    { key: 'projects', label: 'Projects' },
    { key: 'ailab', label: 'AI Lab' },
    { key: 'education', label: 'Education' },
    { key: 'skills', label: 'Skills' },
    { key: 'contact', label: 'Contact' },
]

const MONO = "'Space Mono', monospace"

export default function Navbar({ active, onNavigate, onHome }) {
    return (
        <nav
            style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0 24px',
                height: 56,
                borderBottom: '3px solid var(--border)',
                background: 'var(--bg)',
                position: 'relative',
                zIndex: 30,
                flexShrink: 0,
                // Subtle hard shadow below the bar
                boxShadow: '0 3px 0 var(--border)',
            }}
        >
            {/* ── Left: logo / home ── */}
            <button
                onClick={onHome}
                title="Back to menu"
                style={{
                    background: 'var(--txt)',
                    color: 'var(--bg)',
                    border: '2px solid var(--border)',
                    fontFamily: MONO,
                    fontSize: 13,
                    fontWeight: 700,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    padding: '5px 12px',
                    cursor: 'pointer',
                    whiteSpace: 'nowrap',
                    boxShadow: '3px 3px 0px #0004',
                    transition: 'transform 0.08s, box-shadow 0.08s',
                }}
                onMouseEnter={e => {
                    e.currentTarget.style.transform = 'translate(-1px,-1px)'
                    e.currentTarget.style.boxShadow = '4px 4px 0px #0006'
                }}
                onMouseLeave={e => {
                    e.currentTarget.style.transform = ''
                    e.currentTarget.style.boxShadow = '3px 3px 0px #0004'
                }}
            >
                ⊞ TETRIS
            </button>


            {/* ── Right: nav links + resume ── */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, flexWrap: 'wrap' }}>
                {NAV_LINKS.map(({ key, label }) => {
                    const isActive = key === active
                    return (
                        <>
                            <button
                                key={key}
                                onClick={() => !isActive && onNavigate(key)}
                                style={{
                                    fontFamily: MONO,
                                    fontSize: 12,
                                    fontWeight: 700,
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.08em',
                                    padding: '5px 12px',
                                    cursor: isActive ? 'default' : 'pointer',
                                    border: '2px solid var(--border)',
                                    background: isActive ? 'var(--txt)' : 'transparent',
                                    color: isActive ? 'var(--bg)' : 'var(--txt)',
                                    boxShadow: isActive ? 'inset 2px 2px 0px rgba(0,0,0,0.3)' : 'none',
                                    transition: 'background 0.1s, color 0.1s, box-shadow 0.08s, transform 0.08s',
                                }}
                                onMouseEnter={e => {
                                    if (!isActive) {
                                        e.currentTarget.style.background = 'var(--txt)'
                                        e.currentTarget.style.color = 'var(--bg)'
                                        e.currentTarget.style.transform = 'translate(-1px,-1px)'
                                        e.currentTarget.style.boxShadow = '3px 3px 0px var(--txt)'
                                    }
                                }}
                                onMouseLeave={e => {
                                    if (!isActive) {
                                        e.currentTarget.style.background = 'transparent'
                                        e.currentTarget.style.color = 'var(--txt)'
                                        e.currentTarget.style.transform = ''
                                        e.currentTarget.style.boxShadow = 'none'
                                    }
                                }}
                            >
                                {isActive ? `[ ${label} ]` : label}
                            </button>

                            {/* Inject Resume right after Projects */}
                            {key === 'projects' && (
                                <a
                                    key="resume"
                                    href="/resume.pdf"
                                    download="Tejaswini_Dharne_Resume.pdf"
                                    title="Download Resume"
                                    style={{
                                        fontFamily: MONO,
                                        fontSize: 12,
                                        fontWeight: 700,
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.08em',
                                        padding: '5px 12px',
                                        cursor: 'pointer',
                                        whiteSpace: 'nowrap',
                                        textDecoration: 'none',
                                        border: '2px solid var(--border)',
                                        background: 'transparent',
                                        color: 'var(--txt)',
                                        boxShadow: 'none',
                                        transition: 'transform 0.08s, box-shadow 0.08s, background 0.1s, color 0.1s',
                                        display: 'inline-block',
                                    }}
                                    onMouseEnter={e => {
                                        e.currentTarget.style.background = 'var(--blue)'
                                        e.currentTarget.style.color = 'var(--bg)'
                                        e.currentTarget.style.transform = 'translate(-1px,-1px)'
                                        e.currentTarget.style.boxShadow = '3px 3px 0px var(--txt)'
                                    }}
                                    onMouseLeave={e => {
                                        e.currentTarget.style.background = 'transparent'
                                        e.currentTarget.style.color = 'var(--txt)'
                                        e.currentTarget.style.transform = ''
                                        e.currentTarget.style.boxShadow = 'none'
                                    }}
                                >
                                    [ RESUME ]
                                </a>
                            )}
                        </>
                    )
                })}
            </div>
        </nav>
    )
}
