import { beforeEach, expect, test, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import App from './App'
import { GAME_TITLE } from './constants/strings'
import { isWordInWordList, previousSolution, solution } from './lib/words'
import { getGuessStatuses } from './lib/statuses'
import { findEasterEgg } from './lib/easterEggs'
import { MAX_CHALLENGES } from './constants/settings'
import { WORDS } from './constants/wordlist'

beforeEach(() => {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: vi.fn().mockImplementation((query) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(), // deprecated
      removeListener: vi.fn(), // deprecated
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  })
})

test('renders App component', () => {
  render(<App />)
  const linkElement = screen.getByText(GAME_TITLE)
  expect(linkElement).toBeInTheDocument()
})

test('la parola di ieri è mostrata come indizio e non conta come tentativo', () => {
  localStorage.clear()
  const { container } = render(<App />)
  const rows = container.querySelectorAll('.pb-6 .flex.mb-1')
  // indizio + 6 righe per i tentativi
  expect(rows).toHaveLength(1 + MAX_CHALLENGES)
  expect(rows[0].textContent).toBe(previousSolution)
  expect(rows[0].children).toHaveLength(previousSolution.length)
  expect(rows[1].textContent).toBe('')
  expect(rows[1].children).toHaveLength(solution.length)
})

test('colora un indizio più lungo della soluzione', () => {
  // P è al posto giusto, O e A ci sono ma altrove, le altre no
  expect(getGuessStatuses('POLENTA', 'PRATO')).toEqual([
    'correct',
    'present',
    'absent',
    'absent',
    'absent',
    'present',
    'present',
  ])
})

test('colora un indizio più corto della soluzione', () => {
  expect(getGuessStatuses('PRATO', 'PARTIRE')).toEqual([
    'correct',
    'present',
    'present',
    'correct',
    'absent',
  ])
})

test('le soluzioni hanno da 5 a 8 lettere e sono tentativi validi', () => {
  expect(WORDS.every((w) => /^[a-z]{5,8}$/.test(w))).toBe(true)
  expect(new Set(WORDS).size).toBe(WORDS.length)
  expect(isWordInWordList(solution)).toBe(true)
})

test('riconosce le parole chiave degli easter egg dentro il testo inserito', () => {
  expect(findEasterEgg('AMORE')).toBe('love')
  expect(findEasterEgg('CHIAMO')).toBe('love')
  expect(findEasterEgg('LOVE')).toBe('love')
  expect(findEasterEgg('CUORE')).toBe('love')
  expect(findEasterEgg('PATO')).toBe('duck')
  expect(findEasterEgg('PAPERO')).toBe('duck')
  expect(findEasterEgg('PAPERA')).toBe('duck')
  expect(findEasterEgg('TAVOLO')).toBeNull()
  expect(findEasterEgg('')).toBeNull()
})
