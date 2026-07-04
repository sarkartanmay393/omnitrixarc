import { motion } from 'framer-motion'
import { ERAS, availableEras } from '../lib/eras'
import ImageSlot from './ImageSlot'

export default function AlienCard({ alien, onSelect }) {
  const eras = availableEras(alien)
  const heroEra = eras[0]?.key ?? 'original'

  return (
    <motion.button
      layout
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.92 }}
      transition={{ duration: 0.2 }}
      whileHover={{ y: -4 }}
      onClick={() => onSelect(alien.id)}
      className="hud-panel group cursor-pointer p-3 text-left transition-shadow hover:shadow-[0_0_24px_rgba(94,255,94,0.15)]"
    >
      <ImageSlot
        alienId={alien.id}
        eraKey={heroEra}
        alt={`${alien.name}, ${heroEra} era`}
        className="mb-3 aspect-square w-full"
      />
      <h2 className="font-display text-sm font-bold tracking-[0.15em] text-omni group-hover:glow-text">
        {alien.name.toUpperCase()}
      </h2>
      <p className="mb-2 text-[11px] text-omni-dim">
        {alien.species} · {alien.homeworld}
      </p>
      <div className="mb-2 flex flex-wrap gap-1">
        {alien.powerTypes.map((p) => (
          <span
            key={p}
            className="border border-grid-line px-1.5 py-px text-[9px] uppercase tracking-wider text-omni-dim"
          >
            {p}
          </span>
        ))}
      </div>
      <div className="flex gap-1" aria-label="Eras with recorded forms">
        {ERAS.map((era) => {
          const present = Boolean(alien.forms[era.key])
          return (
            <span
              key={era.key}
              title={`${era.label}: ${present ? 'recorded' : 'no record'}`}
              className={`px-1 font-display text-[9px] tracking-widest ${
                present ? 'text-omni' : 'text-grid-line'
              }`}
            >
              {era.short}
            </span>
          )
        })}
      </div>
    </motion.button>
  )
}
