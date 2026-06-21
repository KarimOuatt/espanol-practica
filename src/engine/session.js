// Construction d'une session d'exercices à partir des données.

/** Mélange (Fisher–Yates) — copie, ne mute pas l'entrée. */
export function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/**
 * Construit une liste de questions pour une session.
 * - mode notion : pioche dans une seule notion.
 * - mode mélange : pioche dans toutes les notions.
 * Chaque question reçoit `_notion` (id) et `_uid` (clé stable de rendu).
 */
export function buildSession(notions, { notionId, mix = false, size = 10 } = {}) {
  let pool = []
  const take = (n) => n.questions.map((q, i) => ({ ...q, _notion: n.id, _uid: `${n.id}-${i}` }))

  if (mix) {
    notions.forEach((n) => (pool = pool.concat(take(n))))
  } else {
    const n = notions.find((x) => x.id === notionId)
    if (n) pool = take(n)
  }

  return shuffle(pool).slice(0, Math.min(size, pool.length))
}
