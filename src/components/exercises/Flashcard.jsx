import { useState } from 'react'
import { Button } from '../ui.jsx'

// Flashcard : on réfléchit, on retourne, puis on s'auto-évalue.
export default function Flashcard({ question, submitted, onSubmit }) {
  const [flipped, setFlipped] = useState(false)

  const grade = (knew) => {
    // Auto-évaluation : « Je savais » compte comme réussite ; « À revoir » non,
    // mais le feedback reste bienveillant (aucune pénalité, on révise).
    onSubmit({ correct: knew, selfGraded: true, expected: question.back })
  }

  return (
    <div className="text-center">
      <p className="mb-4 text-sm uppercase tracking-wide text-zinc-500">Flashcard · que réponds-tu&nbsp;?</p>

      <button
        type="button"
        disabled={submitted}
        onClick={() => setFlipped((f) => !f)}
        className="mx-auto flex min-h-[160px] w-full max-w-md flex-col items-center justify-center rounded-2xl border border-line bg-panel2 px-6 py-8 transition-all hover:border-accent/50"
      >
        <span className="text-2xl font-bold text-white">{question.front}</span>
        {flipped ? (
          <span className="mt-4 text-3xl font-extrabold text-accent">{question.back}</span>
        ) : (
          <span className="mt-4 text-sm text-zinc-500">(clique pour retourner)</span>
        )}
      </button>

      {!submitted && (
        <div className="mt-6 flex flex-col items-center gap-3">
          {!flipped ? (
            <Button onClick={() => setFlipped(true)}>Retourner</Button>
          ) : (
            <div className="flex gap-3">
              <Button variant="secondary" onClick={() => grade(false)}>
                À revoir
              </Button>
              <Button onClick={() => grade(true)}>Je savais&nbsp;!</Button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
