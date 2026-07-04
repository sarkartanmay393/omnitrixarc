import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { availableEras } from '../lib/eras'
import DeltaList from './DeltaList'
import ImageSlot from './ImageSlot'

export default function AlienDetail({ alien, onClose, onViewTimeline }) {
  const eras = useMemo(() => availableEras(alien), [alien])
  const [tab, setTab] = useState(eras[0].key)
  const [compare, setCompare] = useState(false)

  useEffect(() => {
    setTab(availableEras(alien)[0].key)
    setCompare(false)
  }, [alien])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  const activeEra = eras.find((e) => e.key === tab) ?? eras[0]
  const activeForm = alien.forms[activeEra.key]

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 overflow-y-auto bg-void/85 p-4 backdrop-blur-sm sm:p-8"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${alien.name} details`}
    >
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24, scale: 0.98 }}
        transition={{ duration: 0.25 }}
        className="hud-panel hud-panel--glow mx-auto max-w-5xl p-5 sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        {/* header */}
        <div className="mb-5 flex flex-wrap items-start gap-3 border-b border-grid-line pb-4">
          <div className="min-w-0 flex-1">
            <h2 className="glow-text font-display text-2xl font-bold tracking-[0.2em] text-omni">
              {alien.name.toUpperCase()}
            </h2>
            <p className="mt-1 text-xs text-omni-dim">
              {alien.species} · {alien.homeworld} · First logged: {alien.firstAppearance.series} — “
              {alien.firstAppearance.episode}”
            </p>
          </div>
          <button
            onClick={() => onViewTimeline(alien.id)}
            className="border border-grid-line px-3 py-2 font-display text-[10px] tracking-[0.2em] text-omni-dim hover:border-omni hover:text-omni"
          >
            VIEW IN TIMELINE
          </button>
          <button
            onClick={onClose}
            aria-label="Close details"
            className="border border-grid-line px-3 py-2 font-display text-[10px] tracking-[0.2em] text-danger hover:border-danger"
          >
            CLOSE ✕
          </button>
        </div>

        <div className="grid gap-6 md:grid-cols-[280px_1fr]">
          {/* left: image + core stats */}
          <div>
            <ImageSlot
              alienId={alien.id}
              eraKey={activeEra.key}
              alt={`${alien.name}, ${activeEra.label}`}
              className="mb-4 aspect-square w-full"
            />
            <h3 className="mb-2 font-display text-[10px] tracking-[0.3em] text-omni-dim">
              CORE POWERS
            </h3>
            <ul className="mb-4 space-y-1.5 text-sm text-[#c4e8cc]">
              {alien.powers.map((p) => (
                <li key={p} className="flex gap-2">
                  <span className="text-omni">▸</span>
                  {p}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-1">
              {alien.powerTypes.map((p) => (
                <span
                  key={p}
                  className="border border-grid-line px-1.5 py-px text-[10px] uppercase tracking-wider text-omni-dim"
                >
                  {p}
                </span>
              ))}
            </div>
          </div>

          {/* right: era tabs / compare */}
          <div className="min-w-0">
            <div className="mb-4 flex flex-wrap items-center gap-2">
              {eras.map((era) => (
                <button
                  key={era.key}
                  onClick={() => setTab(era.key)}
                  className={`border px-3 py-1.5 font-display text-[10px] tracking-[0.15em] transition-colors ${
                    !compare && tab === era.key
                      ? 'border-omni bg-omni/15 text-omni'
                      : 'border-grid-line text-omni-dim hover:border-omni-dim hover:text-omni-soft'
                  }`}
                  disabled={compare}
                >
                  {era.label.toUpperCase()}
                </button>
              ))}
              <button
                onClick={() => setCompare((c) => !c)}
                aria-pressed={compare}
                className={`ml-auto border px-3 py-1.5 font-display text-[10px] tracking-[0.15em] ${
                  compare
                    ? 'border-warn bg-warn/10 text-warn'
                    : 'border-grid-line text-omni-dim hover:border-warn/60 hover:text-warn'
                }`}
              >
                {compare ? 'TAB VIEW' : 'COMPARE ALL'}
              </button>
            </div>

            {compare ? (
              <div className="flex snap-x gap-4 overflow-x-auto pb-2">
                {eras.map((era) => {
                  const form = alien.forms[era.key]
                  return (
                    <div key={era.key} className="hud-panel w-64 shrink-0 snap-start p-4">
                      <h3 className="mb-1 font-display text-xs tracking-[0.2em] text-omni">
                        {era.label.toUpperCase()}
                      </h3>
                      <p className="mb-3 text-[10px] text-omni-dim">{era.sub}</p>
                      <ImageSlot
                        alienId={alien.id}
                        eraKey={era.key}
                        alt={`${alien.name}, ${era.label}`}
                        className="mb-3 aspect-square w-full"
                      />
                      <p className="mb-3 text-xs leading-relaxed text-[#c4e8cc]">
                        {form.design_notes}
                      </p>
                      <DeltaList items={form.powers_delta} />
                    </div>
                  )
                })}
              </div>
            ) : (
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeEra.key}
                  initial={{ opacity: 0, x: 32 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -32 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="mb-4">
                    <span className="font-display text-[10px] tracking-[0.3em] text-omni-dim">
                      ERA // {activeEra.label.toUpperCase()} ({activeEra.sub})
                    </span>
                  </div>
                  <h3 className="mb-2 font-display text-[10px] tracking-[0.3em] text-omni-dim">
                    DESIGN LOG
                  </h3>
                  <p className="mb-5 border-l-2 border-omni/40 pl-3 text-sm leading-relaxed text-[#d7ffe0]">
                    {activeForm.design_notes}
                  </p>
                  <h3 className="mb-2 font-display text-[10px] tracking-[0.3em] text-omni-dim">
                    POWER DELTA
                  </h3>
                  <DeltaList items={activeForm.powers_delta} />
                </motion.div>
              </AnimatePresence>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
