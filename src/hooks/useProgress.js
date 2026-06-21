import { useCallback, useEffect, useState } from 'react'

// Persistance simple en localStorage (pas de compte, pas de backend).
const KEY = 'esp-practica:v1'

const EMPTY = {
  totalCorrect: 0,
  totalAnswered: 0,
  bestStreak: 0,
  byNotion: {}, // { [id]: { correct, answered } }
  badges: [], // ids débloqués
}

// Catalogue des badges (jalons légers et encourageants).
export const BADGES = [
  { id: 'first', label: 'Premier pas', emoji: '🌱', test: (d) => d.totalCorrect >= 1 },
  { id: 'streak5', label: 'Série de 5', emoji: '🔥', test: (d) => d.bestStreak >= 5 },
  { id: 'streak10', label: 'Série de 10', emoji: '⚡', test: (d) => d.bestStreak >= 10 },
  { id: 'fifty', label: '50 réussites', emoji: '⭐', test: (d) => d.totalCorrect >= 50 },
  { id: 'century', label: '100 réussites', emoji: '🏆', test: (d) => d.totalCorrect >= 100 },
]

/** Métadonnées d'affichage d'un badge (gère aussi les badges "maîtrise:<notion>"). */
export function badgeMeta(id, notions = []) {
  const found = BADGES.find((b) => b.id === id)
  if (found) return found
  if (id.startsWith('master:')) {
    const n = notions.find((x) => x.id === id.slice(7))
    return { id, label: `Maîtrise · ${n ? n.titre : id.slice(7)}`, emoji: '🎓' }
  }
  return { id, label: id, emoji: '🏅' }
}

function computeBadges(d, existing, notionId) {
  const set = new Set(existing)
  BADGES.forEach((b) => b.test(d) && set.add(b.id))
  const nb = d.byNotion[notionId]
  if (nb && nb.correct >= 15) set.add('master:' + notionId)
  return Array.from(set)
}

function load() {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) return { ...EMPTY, ...JSON.parse(raw) }
  } catch {
    /* localStorage indisponible : on repart à zéro, sans planter. */
  }
  return { ...EMPTY }
}

export function useProgress() {
  const [data, setData] = useState(load)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(data))
    } catch {
      /* ignore */
    }
  }, [data])

  // Enregistre une réponse et met à jour stats + badges.
  const record = useCallback((notionId, correct, streak = 0) => {
    setData((prev) => {
      const n = prev.byNotion[notionId] || { correct: 0, answered: 0 }
      const byNotion = {
        ...prev.byNotion,
        [notionId]: {
          correct: n.correct + (correct ? 1 : 0),
          answered: n.answered + 1,
        },
      }
      const next = {
        ...prev,
        totalCorrect: prev.totalCorrect + (correct ? 1 : 0),
        totalAnswered: prev.totalAnswered + 1,
        bestStreak: Math.max(prev.bestStreak, streak),
        byNotion,
      }
      next.badges = computeBadges(next, prev.badges, notionId)
      return next
    })
  }, [])

  const reset = useCallback(() => setData({ ...EMPTY }), [])

  return { data, record, reset }
}
