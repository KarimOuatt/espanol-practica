import { notions } from '../data/index.js'
import { Button, Card, Pill } from './ui.jsx'
import { badgeMeta } from '../hooks/useProgress.js'

// Écran d'accueil : choix de la notion (ou mode « mélange »).
export default function Home({ progress, onLearn, onPractice, onMix }) {
  const { data } = progress
  const accuracy = data.totalAnswered
    ? Math.round((data.totalCorrect / data.totalAnswered) * 100)
    : 0

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:py-14">
      {/* En-tête */}
      <header className="mb-8 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
          Español <span className="text-accent">·</span> Práctica
        </h1>
        <p className="mt-3 text-zinc-400">
          Révise l’espagnol à ton rythme, sans stress. Apprends, puis pratique 💚
        </p>
      </header>

      {/* Stats globales */}
      {data.totalAnswered > 0 && (
        <div className="mb-8 flex flex-wrap items-center justify-center gap-2">
          <Pill className="bg-panel2 text-zinc-300">
            ✅ {data.totalCorrect} bonne{data.totalCorrect > 1 ? 's' : ''} réponse
            {data.totalCorrect > 1 ? 's' : ''}
          </Pill>
          <Pill className="bg-panel2 text-zinc-300">🎯 {accuracy}% de réussite</Pill>
          <Pill className="bg-panel2 text-zinc-300">🔥 record : {data.bestStreak}</Pill>
          {data.badges.map((id) => {
            const b = badgeMeta(id, notions)
            return (
              <Pill key={id} className="bg-accent/10 text-accent">
                {b.emoji} {b.label}
              </Pill>
            )
          })}
        </div>
      )}

      {/* Mode mélange */}
      <Card className="mb-6 flex flex-col items-center gap-4 border-accent/30 bg-gradient-to-br from-accent/10 to-transparent sm:flex-row sm:justify-between">
        <div className="text-center sm:text-left">
          <h2 className="text-xl font-bold">🎲 Mode mélange</h2>
          <p className="text-sm text-zinc-400">Un mix surprise piochant dans toutes les notions.</p>
        </div>
        <Button onClick={onMix}>Lancer un mix</Button>
      </Card>

      {/* Liste des notions */}
      <div className="grid gap-4 sm:grid-cols-2">
        {notions.map((n) => {
          const stat = data.byNotion[n.id]
          return (
            <Card key={n.id} className="flex flex-col">
              <div className="mb-3 flex items-start justify-between">
                <div>
                  <div className="text-3xl">{n.emoji}</div>
                  <h3 className="mt-2 text-lg font-bold">{n.titre}</h3>
                  <p className="text-xs uppercase tracking-wide text-zinc-500">{n.niveau}</p>
                </div>
                {stat && (
                  <Pill className="bg-panel2 text-zinc-400">
                    {stat.correct}/{stat.answered}
                  </Pill>
                )}
              </div>

              <div className="mt-auto flex gap-2 pt-2">
                <Button variant="secondary" className="flex-1" onClick={() => onLearn(n.id)}>
                  📖 Apprendre
                </Button>
                <Button className="flex-1" onClick={() => onPractice(n.id)}>
                  ✏️ Pratiquer
                </Button>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Réinitialisation (discrète) */}
      {data.totalAnswered > 0 && (
        <div className="mt-10 text-center">
          <button
            onClick={() => {
              if (confirm('Réinitialiser toute la progression ?')) progress.reset()
            }}
            className="text-sm text-zinc-600 hover:text-danger"
          >
            Réinitialiser ma progression
          </button>
        </div>
      )}
    </div>
  )
}
