import { motion } from 'framer-motion'
import TetrisPiece from './TetrisPiece'

// ── Cell size (px) ────────────────────────────────────────────────────────────
const CELL = 60 // 60 px per block unit

// ── Pre-planned 4×4 tiling — all 16 cells covered, zero gaps or overlaps ─────
//
//   Col:  0  1  2  3
//   Row 0: P  P  E  E
//   Row 1: P  S  E  E
//   Row 2: P  S  C  C
//   Row 3: S  S  C  C
//
// P = Projects  (J-piece, purple)
// E = Education (O-piece, orange)
// S = Skills    (L-piece, green )
// C = Contact   (O-piece, red   )
//
// Drop order: bottom-up  → C first, then S, then E, then P
// ─────────────────────────────────────────────────────────────────────────────
const PIECES = [
  {
    label: 'Contact',
    section: 'contact',
    color: '#e83a3a',
    cells: [
      { col: 2, row: 2 }, { col: 3, row: 2 },
      { col: 2, row: 3 }, { col: 3, row: 3 },
    ],
    delay: 0,
  },
  {
    label: 'Skills',
    section: 'skills',
    color: '#00cc55',
    cells: [
      { col: 1, row: 1 },
      { col: 1, row: 2 },
      { col: 0, row: 3 }, { col: 1, row: 3 },
    ],
    delay: 600,
    labelOffsetY: 30,
  },
  {
    label: 'Education',
    section: 'education',
    color: '#ff8c00',
    cells: [
      { col: 2, row: 0 }, { col: 3, row: 0 },
      { col: 2, row: 1 }, { col: 3, row: 1 },
    ],
    delay: 1200,
  },
  {
    label: 'Projects',
    section: 'projects',
    color: '#b44fff',
    cells: [
      { col: 0, row: 0 }, { col: 1, row: 0 },
      { col: 0, row: 1 },
      { col: 0, row: 2 },
    ],
    delay: 1800,
  },
]

export default function BubbleMenu({ onSelect }) {
  const W = window.innerWidth
  const H = window.innerHeight

  const gridW = 4 * CELL   // 240 px
  const gridH = 4 * CELL   // 240 px

  // Centre the assembled rectangle horizontally; rest at 42 % of screen height
  const gridLeft = Math.round(W / 2 - gridW / 2)
  const gridTop = Math.round(H * 0.38)

  return (
    <motion.div
      key="tetris-menu"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 20,
        // Tetris board grid — lines aligned to CELL size
        backgroundImage: `
          linear-gradient(rgba(0,0,0,0.10) 1px, transparent 1px),
          linear-gradient(90deg, rgba(0,0,0,0.10) 1px, transparent 1px)
        `,
        backgroundSize: `${CELL}px ${CELL}px`,
      }}
    >
      {/* ── "SELECT A BLOCK" hint ── */}
      <motion.p
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        style={{
          position: 'absolute',
          top: 36,
          left: '50%',
          transform: 'translateX(-50%)',
          whiteSpace: 'nowrap',
          fontFamily: "'Space Mono', monospace",
          fontSize: 11,
          letterSpacing: '0.38em',
          color: 'var(--txt3)',
          textTransform: 'uppercase',
          zIndex: 25,
        }}
      >
        ▲ SELECT A BLOCK ▲
      </motion.p>

      {/* ── Shared grid container — all pieces live here ── */}
      <div
        style={{
          position: 'absolute',
          left: gridLeft,
          top: gridTop,
          width: gridW,
          height: gridH,
          // Optional: faint outline to frame the assembled rectangle
          // boxShadow: '0 0 0 2px rgba(0,0,0,0.08)',
        }}
      >
        {PIECES.map((p) => (
          <TetrisPiece
            key={p.section}
            cells={p.cells}
            color={p.color}
            label={p.label}
            section={p.section}
            cellSize={CELL}
            delay={p.delay}
            labelOffsetY={p.labelOffsetY || 0}
            onSelect={onSelect}
          />
        ))}
      </div>

      {/* ── Bottom floor line ── */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 0.1, duration: 0.6 }}
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 4,
          background: 'var(--txt)',
          transformOrigin: 'left',
        }}
      />
    </motion.div>
  )
}
