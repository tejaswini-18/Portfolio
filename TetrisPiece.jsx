import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const BEVEL = 5

export default function TetrisPiece({
    cells,       // [{col, row}, …] — positions inside the shared 4×4 grid
    color,
    label,
    section,
    cellSize = 60,
    labelOffsetY = 0,  // extra px shift downward for the label
    delay = 0,   // ms before this piece starts falling
    onSelect,
}) {
    const [landed, setLanded] = useState(false)
    const [hovered, setHovered] = useState(false)
    const [clicked, setClicked] = useState(false)

    // Fire "landed" state ~700 ms after the spring settles (delay + fall duration)
    useEffect(() => {
        const t = setTimeout(() => setLanded(true), delay + 750)
        return () => clearTimeout(t)
    }, [delay])

    // Centre of this piece's bounding box → where the label goes
    const cols = cells.map(c => c.col)
    const rows = cells.map(c => c.row)
    const labelX = ((Math.min(...cols) + Math.max(...cols) + 1) / 2) * cellSize
    const labelY = ((Math.min(...rows) + Math.max(...rows) + 1) / 2) * cellSize + labelOffsetY

    const handleClick = () => {
        if (clicked) return
        setClicked(true)
        setTimeout(() => onSelect(section), 450)
    }

    // ── animation target ──────────────────────────────────────────────────────
    const animTarget = clicked
        ? { y: 0, rotate: 360, scale: 1.5, opacity: 0 }
        : hovered
            ? { y: -8, rotate: 0, scale: 1, opacity: 1 }
            : { y: 0, rotate: 0, scale: 1, opacity: 1 }

    const animTransition = clicked
        ? { duration: 0.45, ease: 'easeInOut' }
        : hovered
            ? { type: 'spring', stiffness: 280, damping: 22 }
            : {
                y: { type: 'spring', stiffness: 300, damping: 20, delay: delay / 1000 },
                opacity: { duration: 0, delay: delay / 1000 },
                rotate: { duration: 0 },
                scale: { duration: 0 },
            }

    return (
        <motion.div
            style={{
                position: 'absolute',
                top: 0,
                left: 0,
                cursor: 'pointer',
                zIndex: hovered || clicked ? 30 : 20,
            }}
            initial={{ y: -640, opacity: 0 }}
            animate={animTarget}
            transition={animTransition}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onClick={handleClick}
        >
            {/* ── Block cells ── */}
            {cells.map((c, i) => (
                <div
                    key={i}
                    style={{
                        position: 'absolute',
                        width: cellSize,
                        height: cellSize,
                        left: c.col * cellSize,
                        top: c.row * cellSize,
                        backgroundColor: color,
                        // 3-D bevel
                        borderTop: `${BEVEL}px solid rgba(255,255,255,0.55)`,
                        borderLeft: `${BEVEL}px solid rgba(255,255,255,0.55)`,
                        borderBottom: `${BEVEL}px solid rgba(0,0,0,0.42)`,
                        borderRight: `${BEVEL}px solid rgba(0,0,0,0.42)`,
                        boxSizing: 'border-box',
                        // inner grid separator line
                        outline: '1px solid rgba(0,0,0,0.18)',
                        outlineOffset: '-2px',
                        // glow on hover/click
                        boxShadow: clicked
                            ? `0 0 32px 12px ${color}ff`
                            : hovered
                                ? `0 0 16px 5px ${color}bb, inset 0 0 8px rgba(255,255,255,0.2)`
                                : 'none',
                        transition: 'box-shadow 0.15s',
                    }}
                />
            ))}

            {/* ── Label — fades in after landing ── */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: landed ? 1 : 0 }}
                transition={{ duration: 0.35 }}
                style={{
                    position: 'absolute',
                    left: labelX,
                    top: labelY,
                    transform: 'translate(-50%, -50%)',
                    pointerEvents: 'none',
                    background: 'rgba(255,255,255,0.93)',
                    color: '#111',
                    border: '2px solid #111',
                    boxShadow: '2px 2px 0px #111',
                    padding: '3px 8px',
                    fontFamily: "'Space Mono', monospace",
                    fontSize: 12,
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    whiteSpace: 'nowrap',
                    letterSpacing: '0.06em',
                }}
            >
                {label}
            </motion.div>
        </motion.div>
    )
}
