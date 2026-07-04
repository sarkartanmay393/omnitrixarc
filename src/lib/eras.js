// Canonical era order. `ultimateForm` sits inside the Ultimate Alien era
// (Ultimatrix evolutions) but gets its own slot in tabs and the timeline.
export const ERAS = [
  { key: 'original', label: 'Ben 10', sub: '2005–2008', short: 'OS' },
  { key: 'alienForce', label: 'Alien Force', sub: '2008–2010', short: 'AF' },
  { key: 'ultimateAlien', label: 'Ultimate Alien', sub: '2010–2012', short: 'UA' },
  { key: 'ultimateForm', label: 'Ultimate Form', sub: 'Ultimatrix evolution', short: 'ULT' },
  { key: 'omniverse', label: 'Omniverse', sub: '2012–2014', short: 'OV' },
]

// The four series users can filter by (ultimateForm counts as Ultimate Alien).
export const SERIES_FILTERS = [
  { key: 'all', label: 'All series' },
  { key: 'original', label: 'Ben 10 (2005)' },
  { key: 'alienForce', label: 'Alien Force' },
  { key: 'ultimateAlien', label: 'Ultimate Alien' },
  { key: 'omniverse', label: 'Omniverse' },
]

export function availableEras(alien) {
  return ERAS.filter((era) => alien.forms[era.key])
}

export function appearsInSeries(alien, seriesKey) {
  if (seriesKey === 'all') return true
  if (seriesKey === 'ultimateAlien') {
    return Boolean(alien.forms.ultimateAlien || alien.forms.ultimateForm)
  }
  return Boolean(alien.forms[seriesKey])
}
