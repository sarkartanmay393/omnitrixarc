const MODES = [
  { key: 'grid', label: 'Archive Grid' },
  { key: 'timeline', label: 'Timeline' },
]

export default function Header({ mode, onModeChange, total }) {
  return (
    <header className="hud-panel hud-panel--glow mb-6 flex flex-wrap items-center gap-4 px-5 py-4">
      <svg viewBox="0 0 64 64" className="h-11 w-11 shrink-0" aria-hidden="true">
        <circle cx="32" cy="32" r="29" fill="#0a1410" stroke="#5eff5e" strokeWidth="4" />
        <path d="M14 16h36L32 32z" fill="#5eff5e" />
        <path d="M14 48h36L32 32z" fill="#5eff5e" />
      </svg>
      <div className="min-w-0 flex-1">
        <h1 className="glow-text font-display text-xl font-bold tracking-[0.25em] text-omni sm:text-2xl">
          OMNITRIX ARCHIVE
        </h1>
        <p className="text-[11px] tracking-[0.2em] text-omni-dim">
          GALVAN DNA DATABASE // {total} SPECIMENS // 4 BROADCAST ERAS
        </p>
      </div>
      <nav className="flex gap-2" aria-label="View mode">
        {MODES.map((m) => (
          <button
            key={m.key}
            onClick={() => onModeChange(m.key)}
            className={`border px-3 py-2 font-display text-[11px] tracking-[0.2em] transition-colors ${
              mode === m.key
                ? 'border-omni bg-omni/15 text-omni glow-text'
                : 'border-grid-line text-omni-dim hover:border-omni-dim hover:text-omni-soft'
            }`}
          >
            {m.label.toUpperCase()}
          </button>
        ))}
      </nav>
    </header>
  )
}
