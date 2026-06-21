import { useRef, useState } from 'react'
import { Button, AccentKeys } from '../ui.jsx'
import { checkText } from '../../engine/check.js'

// Compléter / conjuguer : saisie texte, tolérante aux accents.
export default function FillBlank({ question, submitted, onSubmit }) {
  const [value, setValue] = useState('')
  const inputRef = useRef(null)

  const submit = () => {
    if (!value.trim()) return
    onSubmit({ ...checkText(value, question.answer, question.accept), userAnswer: value })
  }

  // Insère un caractère accentué à la position du curseur.
  const insert = (ch) => {
    const el = inputRef.current
    const start = el?.selectionStart ?? value.length
    const end = el?.selectionEnd ?? value.length
    setValue(value.slice(0, start) + ch + value.slice(end))
    requestAnimationFrame(() => {
      el?.focus()
      el?.setSelectionRange(start + 1, start + 1)
    })
  }

  return (
    <div>
      <p className="mb-5 text-lg font-medium leading-relaxed text-zinc-100">{question.prompt}</p>

      <input
        ref={inputRef}
        type="text"
        value={value}
        disabled={submitted}
        autoFocus
        autoComplete="off"
        autoCapitalize="off"
        spellCheck={false}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && !submitted && submit()}
        placeholder="Ta réponse…"
        className="w-full rounded-xl border border-line bg-panel2 px-4 py-3 text-lg text-white placeholder:text-zinc-500 focus:border-accent disabled:opacity-70"
      />

      {!submitted && (
        <>
          <AccentKeys onInsert={insert} />
          <Button className="mt-5 w-full sm:w-auto" disabled={!value.trim()} onClick={submit}>
            Vérifier
          </Button>
        </>
      )}
    </div>
  )
}
