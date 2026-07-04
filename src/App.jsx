import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Fuse from 'fuse.js'
import aliens from './data/aliens.json'
import { appearsInSeries } from './lib/eras'
import Header from './components/Header'
import Controls from './components/Controls'
import AlienGrid from './components/AlienGrid'
import AlienDetail from './components/AlienDetail'
import Timeline from './components/Timeline'

const ALL_POWER_TYPES = [...new Set(aliens.flatMap((a) => a.powerTypes))].sort()

export default function App() {
  const [mode, setMode] = useState('grid') // 'grid' | 'timeline'
  const [query, setQuery] = useState('')
  const [series, setSeries] = useState('all')
  const [powerTypes, setPowerTypes] = useState([])
  const [selectedId, setSelectedId] = useState(null)
  const [timelineId, setTimelineId] = useState(aliens[0].id)

  const fuse = useMemo(
    () =>
      new Fuse(aliens, {
        keys: [
          { name: 'name', weight: 0.5 },
          { name: 'species', weight: 0.2 },
          { name: 'powers', weight: 0.2 },
          { name: 'homeworld', weight: 0.1 },
        ],
        threshold: 0.38,
        ignoreLocation: true,
      }),
    []
  )

  const filtered = useMemo(() => {
    let list = query.trim() ? fuse.search(query.trim()).map((r) => r.item) : aliens
    list = list.filter((a) => appearsInSeries(a, series))
    if (powerTypes.length > 0) {
      list = list.filter((a) => powerTypes.some((p) => a.powerTypes.includes(p)))
    }
    return list
  }, [query, series, powerTypes, fuse])

  const togglePowerType = (p) =>
    setPowerTypes((prev) => (prev.includes(p) ? prev.filter((x) => x !== p) : [...prev, p]))

  const selectedAlien = aliens.find((a) => a.id === selectedId)

  const openTimeline = (id) => {
    setTimelineId(id)
    setSelectedId(null)
    setMode('timeline')
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      <Header mode={mode} onModeChange={setMode} total={aliens.length} />

      <Controls
        query={query}
        onQueryChange={setQuery}
        series={series}
        onSeriesChange={setSeries}
        powerTypes={powerTypes}
        onTogglePowerType={togglePowerType}
        allPowerTypes={ALL_POWER_TYPES}
        matchCount={filtered.length}
        total={aliens.length}
      />

      <AnimatePresence mode="wait">
        {mode === 'grid' ? (
          <motion.main
            key="grid"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
          >
            <AlienGrid aliens={filtered} onSelect={setSelectedId} />
          </motion.main>
        ) : (
          <motion.main
            key="timeline"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
          >
            <Timeline
              aliens={filtered.length > 0 ? filtered : aliens}
              selectedId={timelineId}
              onSelectAlien={setTimelineId}
            />
          </motion.main>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selectedAlien && (
          <AlienDetail
            alien={selectedAlien}
            onClose={() => setSelectedId(null)}
            onViewTimeline={openTimeline}
          />
        )}
      </AnimatePresence>

      <footer className="mt-10 border-t border-grid-line pt-4 text-center text-[10px] tracking-wider text-omni-dim/70">
        FAN REFERENCE // DROP ARTWORK AT /public/aliens/&#123;id&#125;/&#123;era&#125;.png TO FILL THE
        VISUAL RECORDS
      </footer>
    </div>
  )
}
