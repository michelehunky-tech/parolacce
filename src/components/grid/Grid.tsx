import { MAX_CHALLENGES } from '../../constants/settings'
import { CLUE_ROW_LABEL } from '../../constants/strings'
import { CompletedRow } from './CompletedRow'
import { CurrentRow } from './CurrentRow'
import { EmptyRow } from './EmptyRow'

type Props = {
  clue: string
  guesses: string[]
  currentGuess: string
  isRevealing?: boolean
  currentRowClassName: string
}

export const Grid = ({
  clue,
  guesses,
  currentGuess,
  isRevealing,
  currentRowClassName,
}: Props) => {
  const empties =
    guesses.length < MAX_CHALLENGES - 1
      ? Array.from(Array(MAX_CHALLENGES - 1 - guesses.length))
      : []

  return (
    // le righe sono allineate a sinistra, così le colonne dell'indizio
    // corrispondono a quelle dei tentativi anche se le lunghezze sono diverse
    <div className="flex justify-center pb-6">
      <div>
        <p className="mx-0.5 mb-1 text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400">
          {CLUE_ROW_LABEL}
        </p>
        <div className="mb-4">
          <CompletedRow guess={clue} />
        </div>
        {guesses.map((guess, i) => (
          <CompletedRow
            key={i}
            guess={guess}
            isRevealing={isRevealing && guesses.length - 1 === i}
          />
        ))}
        {guesses.length < MAX_CHALLENGES && (
          <CurrentRow guess={currentGuess} className={currentRowClassName} />
        )}
        {empties.map((_, i) => (
          <EmptyRow key={i} />
        ))}
      </div>
    </div>
  )
}
