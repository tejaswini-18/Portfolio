import { useEffect, useRef } from 'react'

export default function StarsBackground() {
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 0,
        // Structural grid pattern
        backgroundImage: `
          linear-gradient(var(--bg3) 1px, transparent 1px),
          linear-gradient(90deg, var(--bg3) 1px, transparent 1px)
        `,
        backgroundSize: '40px 40px',
        opacity: 0.6,
      }}
    />
  )
}
