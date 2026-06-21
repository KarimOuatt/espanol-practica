// Feedback immédiat et bienveillant.
const PRAISE = ['¡Muy bien! 🎉', '¡Genial! ✨', '¡Perfecto!', '¡Eso es! 👏', '¡Bravo!']
const GENTLE = ['Presque !', 'Bonne tentative !', 'On note et on apprend :', 'Pas grave, regarde :']

// Choix déterministe (stable au re-render) basé sur une petite empreinte.
function pick(list, seed = '') {
  let h = 0
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) | 0
  return list[Math.abs(h) % list.length]
}

export default function Feedback({ result, question }) {
  const { correct, accentWarning, expected, selfGraded } = result
  const seed = question._uid || question.prompt || question.front || ''

  // Cas particulier : flashcard « À revoir » → ni faute, ni reproche.
  if (selfGraded && !correct) {
    return (
      <div className="mt-5 animate-fade-up rounded-xl border border-line bg-panel2/70 p-4">
        <p className="font-semibold text-zinc-100">À revoir — et c’est très bien comme ça 🌱</p>
        <p className="mt-1 text-zinc-300">
          La réponse était : <span className="font-bold text-accent">{expected}</span>. Tu la reverras !
        </p>
      </div>
    )
  }

  return (
    <div
      className={`mt-5 animate-fade-up rounded-xl border p-4 ${
        correct ? 'border-accent/40 bg-accent/10' : 'border-danger/40 bg-danger/10'
      }`}
    >
      <p className={`text-lg font-bold ${correct ? 'text-accent' : 'text-danger'}`}>
        {correct ? pick(PRAISE, seed) : pick(GENTLE, seed)}
      </p>

      {/* Accent oublié mais réponse juste */}
      {correct && accentWarning && (
        <p className="mt-1 text-sm text-zinc-300">
          Accepté, mais attention à l’accent : <span className="font-bold text-accent">{expected}</span>
        </p>
      )}

      {/* Mauvaise réponse → on montre la bonne forme */}
      {!correct && !selfGraded && (
        <p className="mt-1 text-zinc-200">
          La bonne réponse : <span className="font-bold text-white">{String(expected)}</span>
        </p>
      )}

      {/* Mini-explication du « pourquoi » (toujours utile, même quand c'est juste) */}
      {question.explication && <p className="mt-2 leading-relaxed text-zinc-300">{question.explication}</p>}
    </div>
  )
}
