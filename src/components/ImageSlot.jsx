import { useEffect, useState } from 'react'

// Tries /public/aliens/{id}/{era}.png; renders a labeled HUD placeholder
// until the user drops their own artwork at that path.
export default function ImageSlot({ alienId, eraKey, alt, className = '' }) {
  const src = `/aliens/${alienId}/${eraKey}.png`
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    setFailed(false)
  }, [src])

  if (failed) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center gap-2 overflow-hidden bg-panel-2 p-3 text-center ${className}`}
        role="img"
        aria-label={`${alt} — artwork not yet added`}
      >
        <div className="pointer-events-none absolute inset-2 border border-dashed border-grid-line" />
        <svg viewBox="0 0 64 64" className="h-10 w-10 opacity-40" aria-hidden="true">
          <circle cx="32" cy="32" r="29" fill="none" stroke="#5eff5e" strokeWidth="3" />
          <path d="M14 16h36L32 32z" fill="#5eff5e" />
          <path d="M14 48h36L32 32z" fill="#5eff5e" />
        </svg>
        <span className="font-display text-[10px] tracking-[0.3em] text-omni-dim">
          NO VISUAL RECORD
        </span>
        <span className="max-w-full truncate text-[10px] text-omni-dim/70">
          /aliens/{alienId}/{eraKey}.png
        </span>
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      className={`object-contain ${className}`}
    />
  )
}
