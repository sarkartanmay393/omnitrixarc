import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { availableEras } from '../lib/eras'
import DeltaList from './DeltaList'
import ImageSlot from './ImageSlot'

export default function Timeline({ aliens, selectedId, onSelectAlien }) {
  const alien = aliens.find((a) => a.id === selectedId) ?? aliens[0]
  const eras = useMemo(() => availableEras(alien), [alien])
  const [idx, setIdx] = useState(0)
  const [dir, setDir] = useState(1)

  useEffect(() => {
    setIdx(0)
    setDir(1)
  }, [alien.id])

  const clamped = Math.min(idx, eras.length - 1)
  const era = eras[clamped]
  const form = alien.forms[era.key]

  const go = (next) => {
    const target = Math.max(0, Math.min(eras.length - 1, next))
    setDir(target >= clamped ? 1 : -1)
    setIdx(target)
  }

  return (
    <div className="space-y-5">
      {/* alien picker */}
      <div className="hud-panel px-4 py-3">
        <span className="mb-2 block font-display text-[10px] tracking-[0.3em] text-omni-dim">
          SELECT SPECIMEN
        </span>
        <div className="flex snap-x gap-2 overflow-x-auto pb-1">
          {aliens.map((a) => (
            <button
              key={a.id}
              onClick={() => onSelectAlien(a.id)}
              className={`shrink-0 snap-start border px-3 py-1.5 font-display text-[10px] tracking-[0.15em] transition-colors ${
                a.id === alien.id
                  ? 'border-omni bg-omni/15 text-omni'
                  : 'border-grid-line text-omni-dim hover:border-omni-dim hover:text-omni-soft'
              }`}
            >
              {a.name.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* timeline track */}
      <div className="hud-panel hud-panel--glow px-6 py-5">
        <div className="relative mb-2 h-14">
          {/* base line + progress fill */}
          <div className="absolute left-0 right-0 top-[9px] h-0.5 bg-grid-line" />
          <motion.div
            className="absolute left-0 top-[9px] h-0.5 bg-omni shadow-[0_0_8px_rgba(94,255,94,0.8)]"
            animate={{ width: eras.length > 1 ? `${(clamped / (eras.length - 1)) * 100}%` : '100%' }}
            transition={{ duration: 0.25 }}
          />
          <div className="relative flex justify-between">
            {eras.map((e, i) => (
              <button
                key={e.key}
                onClick={() => go(i)}
                className="group flex w-20 flex-col items-center gap-1.5 text-center"
                aria-current={i === clamped ? 'step' : undefined}
              >
                <span
                  className={`h-5 w-5 rounded-full border-2 transition-all ${
                    i === clamped
                      ? 'scale-110 border-omni bg-omni shadow-[0_0_12px_rgba(94,255,94,0.9)]'
                      : i < clamped
                        ? 'border-omni bg-omni/40'
                        : 'border-grid-line bg-void group-hover:border-omni-dim'
                  }`}
                />
                <span
                  className={`font-display text-[9px] leading-tight tracking-wider ${
                    i === clamped ? 'text-omni' : 'text-omni-dim'
                  }`}
                >
                  {e.label.toUpperCase()}
                  <br />
                  <span className="text-[8px] opacity-70">{e.sub}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={() => go(clamped - 1)}
            disabled={clamped === 0}
            className="border border-grid-line px-3 py-1.5 font-display text-xs text-omni-dim hover:border-omni hover:text-omni disabled:cursor-not-allowed disabled:opacity-30"
            aria-label="Previous era"
          >
            ◀
          </button>
          <input
            type="range"
            className="omni-range flex-1"
            min={0}
            max={Math.max(eras.length - 1, 0)}
            step={1}
            value={clamped}
            onChange={(e) => go(Number(e.target.value))}
            aria-label="Scrub through eras"
          />
          <button
            onClick={() => go(clamped + 1)}
            disabled={clamped === eras.length - 1}
            className="border border-grid-line px-3 py-1.5 font-display text-xs text-omni-dim hover:border-omni hover:text-omni disabled:cursor-not-allowed disabled:opacity-30"
            aria-label="Next era"
          >
            ▶
          </button>
        </div>
      </div>

      {/* era card */}
      <div className="relative overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={`${alien.id}-${era.key}`}
            initial={{ opacity: 0, x: 80 * dir }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -80 * dir }}
            transition={{ duration: 0.22 }}
            className="hud-panel grid gap-5 p-5 sm:p-6 md:grid-cols-[260px_1fr]"
          >
            <ImageSlot
              alienId={alien.id}
              eraKey={era.key}
              alt={`${alien.name}, ${era.label}`}
              className="aspect-square w-full"
            />
            <div className="min-w-0">
              <h2 className="glow-text font-display text-lg font-bold tracking-[0.2em] text-omni">
                {alien.name.toUpperCase()}
              </h2>
              <p className="mb-4 font-display text-[10px] tracking-[0.25em] text-omni-dim">
                {era.label.toUpperCase()} // {era.sub} // RECORD {clamped + 1} OF {eras.length}
              </p>
              <h3 className="mb-2 font-display text-[10px] tracking-[0.3em] text-omni-dim">
                DESIGN LOG
              </h3>
              <p className="mb-5 border-l-2 border-omni/40 pl-3 text-sm leading-relaxed text-[#d7ffe0]">
                {form.design_notes}
              </p>
              <h3 className="mb-2 font-display text-[10px] tracking-[0.3em] text-omni-dim">
                POWER DELTA
              </h3>
              <DeltaList items={form.powers_delta} />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
