import { useMemo, useRef, useState } from 'react'
import { notions, getNotion } from '../data/index.js'
import { buildSession } from '../engine/session.js'
import { badgeMeta } from '../hooks/useProgress.js'
import { EXERCISES } from './exercises/index.js'
import Feedback from './Feedback.jsx'
import { Button, Card, Pill, ProgressBar } from './ui.jsx'

const SESSION_SIZE = 10

// Message de fin selon le score.
function endMessage(pct) {
  if (pct >= 90) return '¡Increíble! Tu maîtrises ça à fond. 🌟'
  if (pct >= 70) return '¡Muy bien! Beau travail, continue comme ça. 💪'
  if (pct >= 50) return '¡Bien! Tu progresses — encore un petit tour ? 🌱'
  return 'Chaque erreur t’a appris quelque chose. On y retourne ? 🤗'
}

export default function Practice({ notionId, mix, progress, onHome }) {
  const [round, setRound] = useState(0)
  // Session figée pour la manche en cours.
  const session = useMemo(
    () => buildSession(notions, { notionId, mix, size: SESSION_SIZE }),
    [notionId, mix, round]
  )

  const [index, setIndex] = useState(0)
  const [result, setResult] = useState(null)
  const [score, setScore] = useState(0)
  const [streak, setStreak] = useState(0)
  const [finished, setFinished] = useState(false)
  // Badges possédés AVANT la session (pour repérer les nouveaux à la fin).
  const badgesBefore = useRef(progress.data.badges)

  const title = mix ? '🎲 Mélange' : getNotion(notionId)?.titre

  const handleSubmit = (r) => {
    if (result) return // déjà répondu
    const q = session[index]
    const newStreak = r.correct ? streak + 1 : 0
    setResult(r)
    setStreak(newStreak)
    if (r.correct) setScore((s) => s + 1)
    progress.record(q._notion, r.correct, newStreak)
  }

  const next = () => {
    if (index + 1 >= session.length) setFinished(true)
    else {
      setIndex((i) => i + 1)
      setResult(null)
    }
  }

  const replay = () => {
    badgesBefore.current = progress.data.badges
    setRound((r) => r + 1)
    setIndex(0)
    setResult(null)
    setScore(0)
    setStreak(0)
    setFinished(false)
  }

  // — Écran de fin —
  if (finished || session.length === 0) {
    const pct = session.length ? Math.round((score / session.length) * 100) : 0
    const newBadges = progress.data.badges.filter((b) => !badgesBefore.current.includes(b))
    return (
      <div className="mx-auto max-w-xl px-4 py-12">
        <Card className="text-center">
          <div className="text-5xl">{pct >= 70 ? '🎉' : '🌱'}</div>
          <h2 className="mt-4 text-2xl font-extrabold">Session terminée&nbsp;!</h2>
          <p className="mt-1 text-zinc-400">{title}</p>

          <div className="my-6 text-5xl font-extrabold text-accent">
            {score}
            <span className="text-2xl text-zinc-500">/{session.length}</span>
          </div>
          <p className="text-lg text-zinc-200">{endMessage(pct)}</p>

          {newBadges.length > 0 && (
            <div className="mt-6">
              <p className="mb-2 text-sm uppercase tracking-wide text-zinc-500">Nouveaux badges</p>
              <div className="flex flex-wrap justify-center gap-2">
                {newBadges.map((id) => {
                  const b = badgeMeta(id, notions)
                  return (
                    <Pill key={id} className="animate-pop bg-accent/15 text-accent">
                      {b.emoji} {b.label}
                    </Pill>
                  )
                })}
              </div>
            </div>
          )}

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button className="flex-1" onClick={replay}>
              🔁 Rejouer
            </Button>
            <Button variant="secondary" className="flex-1" onClick={onHome}>
              🏠 Accueil
            </Button>
          </div>
        </Card>
      </div>
    )
  }

  // — Écran d'exercice —
  const q = session[index]
  const Exercise = EXERCISES[q.type]

  return (
    <div className="mx-auto max-w-2xl px-4 py-6 sm:py-10">
      {/* Barre supérieure */}
      <div className="mb-4 flex items-center justify-between gap-3">
        <button onClick={onHome} className="text-sm text-zinc-400 hover:text-white">
          ← Quitter
        </button>
        <div className="flex items-center gap-2">
          {streak >= 2 && (
            <Pill className="animate-pop bg-accent/15 text-accent">🔥 {streak}</Pill>
          )}
          <Pill className="bg-panel2 text-zinc-300">
            {score} pt{score > 1 ? 's' : ''}
          </Pill>
        </div>
      </div>

      <div className="mb-6">
        <div className="mb-2 flex justify-between text-xs text-zinc-500">
          <span>{title}</span>
          <span>
            {index + 1} / {session.length}
          </span>
        </div>
        <ProgressBar value={index + (result ? 1 : 0)} max={session.length} />
      </div>

      {/* Carte d'exercice */}
      <Card className={result && !result.correct ? 'animate-shake' : ''}>
        <Exercise key={q._uid} question={q} submitted={!!result} onSubmit={handleSubmit} />
        {result && <Feedback result={result} question={q} />}
      </Card>

      {result && (
        <div className="mt-5 flex justify-end">
          <Button onClick={next} className="w-full sm:w-auto">
            {index + 1 >= session.length ? 'Voir le résultat' : 'Suivant →'}
          </Button>
        </div>
      )}
    </div>
  )
}
