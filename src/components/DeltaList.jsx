// powers_delta entries use a prefix convention:
//   "+" gained, "−"/"-" lost or weakness, "≈" unchanged, no prefix = baseline log
const TONES = {
  gained: { badge: 'GAINED', badgeClass: 'border-omni/60 text-omni', textClass: 'text-omni-soft' },
  lost: { badge: 'LOST', badgeClass: 'border-danger/60 text-danger', textClass: 'text-danger/90' },
  same: { badge: 'SAME', badgeClass: 'border-omni-dim/60 text-omni-dim', textClass: 'text-omni-dim' },
  log: { badge: 'LOG', badgeClass: 'border-grid-line text-omni-dim', textClass: 'text-[#c4e8cc]' },
}

function parseDelta(entry) {
  const c = entry.charAt(0)
  if (c === '+') return { tone: TONES.gained, text: entry.slice(1).trim() }
  if (c === '−' || c === '-') return { tone: TONES.lost, text: entry.slice(1).trim() }
  if (c === '≈') return { tone: TONES.same, text: entry.slice(1).trim() }
  return { tone: TONES.log, text: entry }
}

export default function DeltaList({ items, className = '' }) {
  return (
    <ul className={`space-y-2 ${className}`}>
      {items.map((entry) => {
        const { tone, text } = parseDelta(entry)
        return (
          <li key={entry} className="flex items-start gap-2 text-sm leading-snug">
            <span
              className={`mt-0.5 shrink-0 border px-1.5 py-px font-display text-[9px] tracking-[0.2em] ${tone.badgeClass}`}
            >
              {tone.badge}
            </span>
            <span className={tone.textClass}>{text}</span>
          </li>
        )
      })}
    </ul>
  )
}
