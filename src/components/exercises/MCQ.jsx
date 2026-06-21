import { useState } from 'react'
import { Button } from '../ui.jsx'
import { checkChoice } from '../../engine/check.js'
import { normalize } from '../../engine/normalize.js'

// QCM : une seule bonne réponse.
export default function MCQ({ question, submitted, onSubmit }) {
  const [choice, setChoice] = useState(null)

  const submit = () => {
    if (choice == null) return
    onSubmit({ ...checkChoice(choice, question.answer), userAnswer: choice })
  }

  return (
    <div>
      <p className="mb-5 text-lg font-medium leading-relaxed text-zinc-100">{question.prompt}</p>

      <div className="grid gap-3">
        {question.options.map((opt) => {
          const isChosen = choice === opt
          const isAnswer = normalize(opt) === normalize(question.answer)

          let cls = 'border-line bg-panel2 hover:border-accent/50'
          if (submitted) {
            if (isAnswer) cls = 'border-accent bg-accent/10 text-accent'
            else if (isChosen) cls = 'border-danger bg-danger/10 text-danger'
            else cls = 'border-line bg-panel2 opacity-60'
          } else if (isChosen) {
            cls = 'border-accent bg-accent/10'
          }

          return (
            <button
              key={opt}
              type="button"
              disabled={submitted}
              onClick={() => setChoice(opt)}
              className={`rounded-xl border px-4 py-3 text-left font-medium transition-all ${cls}`}
            >
              {opt}
            </button>
          )
        })}
      </div>

      {!submitted && (
        <Button className="mt-6 w-full sm:w-auto" disabled={choice == null} onClick={submit}>
          Vérifier
        </Button>
      )}
    </div>
  )
}
