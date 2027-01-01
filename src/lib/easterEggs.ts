export type EasterEggKind = 'love' | 'duck'

export const EASTER_EGG_DURATION_MS = 5000

// Basta che il testo inserito contenga una di queste sequenze di lettere
const TRIGGERS: { kind: EasterEggKind; words: string[] }[] = [
  { kind: 'love', words: ['amore', 'amo', 'love', 'cuore'] },
  { kind: 'duck', words: ['pato', 'papero', 'papera'] },
]

export const findEasterEgg = (text: string): EasterEggKind | null => {
  const lower = text.toLowerCase()
  const match = TRIGGERS.find(({ words }) =>
    words.some((word) => lower.includes(word))
  )
  return match ? match.kind : null
}
