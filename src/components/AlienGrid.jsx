import { AnimatePresence, motion } from 'framer-motion'
import AlienCard from './AlienCard'

export default function AlienGrid({ aliens, onSelect }) {
  if (aliens.length === 0) {
    return (
      <div className="hud-panel flex flex-col items-center gap-2 px-6 py-16 text-center">
        <span className="font-display text-sm tracking-[0.3em] text-danger">NO MATCHES IN ARCHIVE</span>
        <span className="text-xs text-omni-dim">Adjust the filters or clear the search query.</span>
      </div>
    )
  }

  return (
    <motion.div
      layout
      className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
    >
      <AnimatePresence mode="popLayout">
        {aliens.map((alien) => (
          <AlienCard key={alien.id} alien={alien} onSelect={onSelect} />
        ))}
      </AnimatePresence>
    </motion.div>
  )
}
