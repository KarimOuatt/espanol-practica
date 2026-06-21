import { getNotion } from '../data/index.js'
import { Button, Card } from './ui.jsx'

// Écran « Apprendre » : la fiche pédagogique avant la pratique.
export default function Learn({ notionId, onPractice, onHome }) {
  const n = getNotion(notionId)
  if (!n) return null
  const { fiche } = n

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:py-12">
      <button onClick={onHome} className="mb-6 text-sm text-zinc-400 hover:text-white">
        ← Accueil
      </button>

      <div className="mb-6 flex items-center gap-3">
        <span className="text-4xl">{n.emoji}</span>
        <div>
          <h1 className="text-3xl font-extrabold">{n.titre}</h1>
          <p className="text-xs uppercase tracking-wide text-zinc-500">{n.niveau}</p>
        </div>
      </div>

      {/* Règle */}
      <Card className="mb-4">
        <h2 className="mb-2 text-sm font-bold uppercase tracking-wide text-accent">La règle</h2>
        <p className="leading-relaxed text-zinc-200">{fiche.regle}</p>
      </Card>

      {/* Formation */}
      <Card className="mb-4">
        <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-accent">Formation</h2>
        <ul className="space-y-2">
          {fiche.formation.map((f, i) => (
            <li key={i} className="flex gap-3 text-zinc-200">
              <span className="mt-0.5 text-accent">›</span>
              <span className="leading-relaxed">{f}</span>
            </li>
          ))}
        </ul>
      </Card>

      {/* Pièges */}
      <Card className="mb-4 border-danger/20">
        <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-danger">Pièges à éviter</h2>
        <ul className="space-y-2">
          {fiche.pieges.map((p, i) => (
            <li key={i} className="flex gap-3 text-zinc-200">
              <span className="mt-0.5 text-danger">⚠</span>
              <span className="leading-relaxed">{p}</span>
            </li>
          ))}
        </ul>
      </Card>

      {/* Table croisée (optionnelle) */}
      {fiche.table && (
        <Card className="mb-4 overflow-x-auto">
          <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-accent">Tableau de référence</h2>
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr>
                {fiche.table.cols.map((c) => (
                  <th key={c} className="border-b border-line px-2 py-2 text-left font-semibold text-zinc-400">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {fiche.table.rows.map((row, i) => (
                <tr key={i} className="hover:bg-panel2/50">
                  {row.map((cell, j) => (
                    <td
                      key={j}
                      className={`border-b border-line/50 px-2 py-2 ${
                        j === 0 ? 'font-bold text-white' : 'text-zinc-300'
                      }`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}

      {/* Exemples */}
      <Card className="mb-8">
        <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-accent">Exemples</h2>
        <ul className="space-y-3">
          {fiche.exemples.map((ex, i) => (
            <li key={i}>
              <p className="text-lg font-medium text-white">{ex.es}</p>
              <p className="text-sm text-zinc-400">{ex.fr}</p>
            </li>
          ))}
        </ul>
      </Card>

      <div className="flex flex-col gap-3 sm:flex-row">
        <Button className="flex-1" onClick={() => onPractice(n.id)}>
          ✏️ Pratiquer cette notion
        </Button>
        <Button variant="ghost" onClick={onHome}>
          Plus tard
        </Button>
      </div>
    </div>
  )
}
