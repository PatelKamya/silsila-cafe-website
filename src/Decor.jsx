import { useId } from 'react'

// Whimsical bits shared across sections. All decorative = aria-hidden + pointer-events-none.

// Wavy edge: a row of `color` semicircles hanging from the top of the parent (rotate-180 for bottom edges).
export function Scallop({ className = '', color = 'var(--color-cream)' }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-x-0 z-[1] h-5 bg-[length:40px_20px] ${className}`}
      style={{ backgroundImage: `radial-gradient(circle at 50% 0, ${color} 70%, transparent 72%)` }}
    />
  )
}

export function Daisy({ className = '', petal = 'var(--color-cream)', center = '#e2a944', still }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden className={`pointer-events-none ${still ? '' : 'animate-float absolute'} ${className}`}>
      {[0, 45, 90, 135, 180, 225, 270, 315].map((r) => (
        <ellipse key={r} cx="20" cy="9" rx="5" ry="8" fill={petal} stroke="var(--color-espresso)" strokeOpacity=".15" transform={`rotate(${r} 20 20)`} />
      ))}
      <circle cx="20" cy="20" r="5.5" fill={center} />
    </svg>
  )
}

export function Sprig({ className = '' }) {
  return (
    <svg viewBox="0 0 60 90" aria-hidden className={`animate-sway pointer-events-none absolute ${className}`}>
      <path d="M30 88C30 60 32 30 30 4" stroke="var(--color-sage-deep)" strokeWidth="2" fill="none" />
      {[[70, -1], [52, 1], [34, -1], [18, 1]].map(([y, s]) => (
        <path key={y} d={`M30 ${y}c${s * 18}-4 ${s * 24}-16 ${s * 22}-22c${-s * 14} 2 ${-s * 22} 10 ${-s * 22} 22Z`} fill="var(--color-sage)" />
      ))}
    </svg>
  )
}

// Wavy underline for a highlighted word in a heading. Parent must be `relative inline-block`.
export function Squiggle({ className = 'text-rodeo' }) {
  return (
    <svg viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden className={`absolute -bottom-2 left-0 h-3 w-full ${className}`} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
      <path d="M2 8c20-8 30 6 50 0s30-8 50 0 30 6 50 0 30-6 46 0" />
    </svg>
  )
}

// Round sticker with text spinning around an icon.
export function Badge({ text, className = '', bg = 'bg-rodeo', children }) {
  const id = useId()
  return (
    <div aria-hidden className={`pointer-events-none grid place-items-center rounded-full shadow-lg ${bg} ${className}`}>
      <svg viewBox="0 0 100 100" className="animate-spin-slow absolute inset-0 h-full w-full">
        <defs>
          <path id={id} d="M50 50m-37 0a37 37 0 1 1 74 0a37 37 0 1 1-74 0" />
        </defs>
        <text className="fill-current text-[10.5px] tracking-[0.18em]">
          <textPath href={`#${id}`}>{text}</textPath>
        </text>
      </svg>
      {children ?? <CupIcon />}
    </div>
  )
}

export function CupIcon() {
  return (
    <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden>
      <path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9Z" />
      <path d="M17 11h1.5a2.5 2.5 0 0 1 0 5H17M8 3c0 1.5 1 1.5 1 3M12 3c0 1.5 1 1.5 1 3" />
    </svg>
  )
}

// Handwritten curly arrow; rotate/flip with className.
export function Arrow({ className = '' }) {
  return (
    <svg viewBox="0 0 60 40" aria-hidden className={`pointer-events-none ${className}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M4 4c10 22 28 30 50 26M46 22l8 8-10 5" />
    </svg>
  )
}

export function Eyebrow({ children, className = 'text-sage-deep' }) {
  return (
    <p className={`inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] ${className}`}>
      <Daisy still className="w-5" />
      {children}
    </p>
  )
}
