import { useState } from 'react'
import { Button } from '../ui.jsx'
import { checkBool } from '../../engine/check.js'

// Vrai / Faux (la justification s'affiche en feedback).
export default function TrueFalse({ question, submitted, onSubmit }) {
  const [choice, setChoice] = useState(null)

  const submit = () => {
    if (choice == null) return
    onSubmit({ ...checkBool(choice, question.answer), userAnswer: choice })
  }

  const options = [
    { val: true, label: 'Vrai' },
    { val: false, label: 'Faux' },
  ]

  return (
    <div>
      <p className="mb-6 text-lg font-medium leading-relaxed text-zinc-100">{question.statement}</p>

      <div className="grid grid-cols-2 gap-3">
        {options.map((o) => {
          const isChosen = choice === o.val
          const isAnswer = question.answer === o.val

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
              key={o.label}
              type="button"
              disabled={submitted}
              onClick={() => setChoice(o.val)}
              className={`rounded-xl border px-4 py-4 text-lg font-semibold transition-all ${cls}`}
            >
              {o.label}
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
