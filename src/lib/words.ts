import { WORDS } from '../constants/wordlist'
import { WRONG_SPOT_MESSAGE, NOT_CONTAINED_MESSAGE } from '../constants/strings'
import { getGuessStatuses } from './statuses'

export const isWordInWordList = (word: string) => {
  return validWords.has(word.toLowerCase())
}

export const isWinningWord = (word: string) => {
  return solution === word
}

// build a set of previously revealed letters - present and correct
// guess must use correct letters in that space and any other revealed letters
export const findFirstUnusedReveal = (word: string, guesses: string[]) => {
  const knownLetterSet = new Set<string>()
  for (const guess of guesses) {
    const statuses = getGuessStatuses(guess)

    for (let i = 0; i < guess.length; i++) {
      if (statuses[i] === 'correct' || statuses[i] === 'present') {
        knownLetterSet.add(guess[i])
      }
      if (statuses[i] === 'correct' && word[i] !== guess[i]) {
        return WRONG_SPOT_MESSAGE(guess[i], i + 1)
      }
    }
  }

  for (const letter of Array.from(knownLetterSet.values())) {
    // fail fast, always return first failed letter if applicable
    if (!word.includes(letter)) {
      return NOT_CONTAINED_MESSAGE(letter)
    }
  }
  return false
}

export const getWordOfDay = () => {
  // Inizio del gioco: il 30 dicembre 2026 è la partita numero 1
  const epochMs = new Date('December 29, 2026 00:00:00').valueOf()
  const now = Date.now()
  const msInDay = 86400000
  const index = Math.floor((now - epochMs) / msInDay)
  const nextday = (index + 1) * msInDay + epochMs

  // la soluzione di ieri: è l'indizio mostrato sopra la griglia, e può avere
  // un numero di lettere diverso dalla soluzione di oggi
  const previousIndex = (index - 1 + WORDS.length) % WORDS.length

  return {
    solution: WORDS[index % WORDS.length].toUpperCase(),
    previousSolution: WORDS[previousIndex].toUpperCase(),
    solutionIndex: index,
    tomorrow: nextday,
  }
}

export const { solution, previousSolution, solutionIndex, tomorrow } =
  getWordOfDay()

// colonne occupate dalla griglia: la riga più lunga tra indizio e soluzione
export const gridColumns = Math.max(solution.length, previousSolution.length)

// Il dizionario dei tentativi accettati è diviso per numero di lettere: si
// scarica solo quello che serve per la parola di oggi.
const loadValidGuesses = async (length: number): Promise<string[]> => {
  switch (length) {
    case 5:
      return (await import('../constants/validGuesses')).VALID_GUESSES
    case 6:
      return (await import('../constants/validGuesses6')).VALID_GUESSES_6
    case 7:
      return (await import('../constants/validGuesses7')).VALID_GUESSES_7
    case 8:
      return (await import('../constants/validGuesses8')).VALID_GUESSES_8
    default:
      return []
  }
}

const validWords = new Set([
  ...WORDS.filter((word) => word.length === solution.length),
  ...(await loadValidGuesses(solution.length)),
])
