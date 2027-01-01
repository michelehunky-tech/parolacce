import { useMemo } from 'react'
import { EasterEggKind } from '../../lib/easterEggs'
// Bangers: font da fumetto (licenza OFL), incluso nel progetto
import '@fontsource/bangers/latin-400.css'
import './EasterEgg.css'

const HEART_COLORS = ['#ef4444', '#f43f5e', '#ec4899', '#f472b6', '#fb7185']
const HEART_COUNT = 48

const Hearts = () => {
  const hearts = useMemo(
    () =>
      Array.from({ length: HEART_COUNT }, (_, i) => ({
        left: Math.random() * 100,
        size: 14 + Math.random() * 50,
        delay: Math.random() * 3,
        duration: 2.2 + Math.random() * 2.2,
        color: HEART_COLORS[i % HEART_COLORS.length],
      })),
    []
  )

  return (
    <>
      {hearts.map((heart, i) => (
        <span
          key={i}
          className="egg-heart"
          aria-hidden="true"
          style={{
            left: `${heart.left}%`,
            fontSize: `${heart.size}px`,
            color: heart.color,
            animationDelay: `${heart.delay}s`,
            animationDuration: `${heart.duration}s`,
          }}
        >
          {/* U+FE0E: forza il glifo di testo, così prende il colore */}
          {'\u2665\uFE0E'}
        </span>
      ))}
      <p className="egg-title egg-title-love">ti amo!</p>
    </>
  )
}

const RubberDuck = () => (
  <svg viewBox="0 0 120 100" className="egg-duck" aria-hidden="true">
    <path d="M14 62 Q0 40 22 46 Z" fill="#facc15" />
    <ellipse cx="55" cy="68" rx="45" ry="26" fill="#facc15" />
    <ellipse cx="46" cy="68" rx="21" ry="12" fill="#eab308" />
    <circle cx="82" cy="34" r="22" fill="#facc15" />
    <path d="M100 30 q20 2 18 11 q-9 7 -20 2 Z" fill="#f97316" />
    <circle cx="88" cy="28" r="4" fill="#1f2937" />
    <circle cx="89.3" cy="26.7" r="1.3" fill="#ffffff" />
  </svg>
)

const Duck = () => (
  <>
    <div className="egg-water">
      <div className="egg-wave egg-wave-back" />
      <div className="egg-duck-drift">
        <RubberDuck />
      </div>
      <div className="egg-wave egg-wave-front" />
    </div>
    <p className="egg-title egg-title-duck">PAPEROTTA!</p>
  </>
)

type Props = {
  kind: EasterEggKind | null
}

// Copre tutto lo schermo e intercetta i tocchi: finché è visibile il gioco è in pausa
export const EasterEgg = ({ kind }: Props) => {
  if (!kind) return null

  return (
    <div className={`egg-overlay egg-overlay-${kind}`} role="status">
      {kind === 'love' ? <Hearts /> : <Duck />}
    </div>
  )
}
