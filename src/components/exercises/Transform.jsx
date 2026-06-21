import { useRef, useState } from 'react'
import { Button, AccentKeys } from '../ui.jsx'
import { checkText } from '../../engine/check.js'

// Transformer une phrase (ex. affirmatif → impératif négatif).
export default function Transform({ question, submitted, onSubmit }) {
  const [value, setValue] = useState('')
  const inputRef = useRef(null)

  const submit = () => {
    if (!value.trim()) return
    onSubmit({ ...checkText(value, question.answer, question.accept), userAnswer: value })
  }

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
      <p className="mb-2 text-sm font-medium uppercase tracking-wide text-accent">{question.prompt}</p>

      <div className="mb-4 rounded-xl border border-line bg-panel2/60 px-4 py-3 text-lg text-zinc-200">
        {question.source}
      </div>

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
        placeholder="Ta transformation…"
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
