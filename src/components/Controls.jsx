import { SERIES_FILTERS } from '../lib/eras'

export default function Controls({
  query,
  onQueryChange,
  series,
  onSeriesChange,
  powerTypes,
  onTogglePowerType,
  allPowerTypes,
  matchCount,
  total,
}) {
  return (
    <section className="hud-panel mb-6 space-y-4 px-5 py-4" aria-label="Search and filters">
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative min-w-0 flex-1 basis-64">
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-omni-dim">
            ⌕
          </span>
          <input
            type="search"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Search name, species, power… (fuzzy)"
            className="w-full border border-grid-line bg-void/60 py-2 pl-9 pr-3 text-sm text-omni-soft placeholder:text-omni-dim/60 focus:border-omni focus:outline-none"
            aria-label="Search aliens"
          />
        </div>
        <span className="font-display text-[10px] tracking-[0.25em] text-omni-dim">
          {matchCount}/{total} MATCHES
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <span className="mr-1 font-display text-[10px] tracking-[0.25em] text-omni-dim">SERIES</span>
        {SERIES_FILTERS.map((s) => (
          <button
            key={s.key}
            onClick={() => onSeriesChange(s.key)}
            className={`border px-2.5 py-1 text-[11px] tracking-wider transition-colors ${
              series === s.key
                ? 'border-omni bg-omni/15 text-omni'
                : 'border-grid-line text-omni-dim hover:border-omni-dim hover:text-omni-soft'
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <span className="mr-1 font-display text-[10px] tracking-[0.25em] text-omni-dim">POWER</span>
        {allPowerTypes.map((p) => (
          <button
            key={p}
            onClick={() => onTogglePowerType(p)}
            aria-pressed={powerTypes.includes(p)}
            className={`border px-2.5 py-1 text-[11px] uppercase tracking-wider transition-colors ${
              powerTypes.includes(p)
                ? 'border-omni bg-omni/15 text-omni'
                : 'border-grid-line text-omni-dim hover:border-omni-dim hover:text-omni-soft'
            }`}
          >
            {p}
          </button>
        ))}
        {powerTypes.length > 0 && (
          <button
            onClick={() => powerTypes.forEach(onTogglePowerType)}
            className="border border-danger/50 px-2.5 py-1 text-[11px] tracking-wider text-danger hover:bg-danger/10"
          >
            CLEAR
          </button>
        )}
      </div>
    </section>
  )
}
