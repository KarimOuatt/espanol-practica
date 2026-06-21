import { useMemo, useState } from 'react'
import { Button } from '../ui.jsx'
import { checkMatch } from '../../engine/check.js'
import { shuffle } from '../../engine/session.js'
import { normalize } from '../../engine/normalize.js'

// Appariement (« glisser-déposer » en clic-à-clic, fiable sur mobile).
// On clique un élément de gauche, puis sa correspondance à droite.
export default function Match({ question, submitted, onSubmit }) {
  const { pairs } = question
  // Colonne de droite mélangée une seule fois.
  const rights = useMemo(() => shuffle(pairs.map((p) => p.b)), [question])

  const [selected, setSelected] = useState(null) // index de gauche actif
  const [assign, setAssign] = useState({}) // { [indexGauche]: valeurDroite }

  const usedBy = (right) =>
    Object.keys(assign).find((k) => normalize(assign[k]) === normalize(right))

  const pickRight = (right) => {
    if (selected == null || submitted) return
    setAssign((prev) => {
      const next = { ...prev }
      // Une valeur de droite ne sert qu'une fois : on la retire d'un éventuel autre.
      for (const k of Object.keys(next)) if (normalize(next[k]) === normalize(right)) delete next[k]
      next[selected] = right
      return next
    })
    setSelected(null)
  }

  const allAssigned = Object.keys(assign).length === pairs.length
  const result = submitted ? checkMatch(pairs, assign) : null

  const submit = () => {
    if (!allAssigned) return
    onSubmit({ ...checkMatch(pairs, assign), userAnswer: assign })
  }

  return (
    <div>
      <p className="mb-5 text-lg font-medium leading-relaxed text-zinc-100">{question.instruction}</p>

      <div className="grid grid-cols-2 gap-3 sm:gap-4">
        {/* Colonne gauche */}
        <div className="grid gap-2.5">
          {pairs.map((p, i) => {
            const chosen = assign[i]
            const ok = result ? result.perPair[i] : null
            let cls = 'border-line bg-panel2'
            if (submitted) cls = ok ? 'border-accent bg-accent/10' : 'border-danger bg-danger/10'
            else if (selected === i) cls = 'border-accent bg-accent/10 ring-1 ring-accent'

            return (
              <button
                key={i}
                type="button"
                disabled={submitted}
                onClick={() => setSelected(i)}
                className={`flex flex-col items-start rounded-xl border px-3 py-2.5 text-left transition-all ${cls}`}
              >
                <span className="font-semibold text-white">{p.a}</span>
                {chosen ? (
                  <span className={`text-sm ${submitted && !ok ? 'text-danger' : 'text-accent'}`}>
                    → {chosen}
                  </span>
                ) : (
                  <span className="text-sm text-zinc-500">→ ?</span>
                )}
                {submitted && !ok && (
                  <span className="text-xs text-zinc-400">bonne réponse : {p.b}</span>
                )}
              </button>
            )
          })}
        </div>

        {/* Colonne droite */}
        <div className="grid content-start gap-2.5">
          {rights.map((r) => {
            const used = usedBy(r) != null
            return (
              <button
                key={r}
                type="button"
                disabled={submitted || selected == null}
                onClick={() => pickRight(r)}
                className={`rounded-xl border px-3 py-2.5 font-medium transition-all ${
                  used ? 'border-line bg-panel/60 text-zinc-500' : 'border-line bg-panel2 text-white'
                } ${selected != null && !submitted ? 'hover:border-accent/60' : ''}`}
              >
                {r} {used && '✓'}
              </button>
            )
          })}
        </div>
      </div>

      {!submitted && (
        <div className="mt-5 flex items-center gap-3">
          <Button disabled={!allAssigned} onClick={submit}>
            Vérifier
          </Button>
          <span className="text-sm text-zinc-500">
            {selected != null ? 'Choisis la correspondance à droite →' : 'Clique un élément de gauche'}
          </span>
        </div>
      )}
    </div>
  )
}
