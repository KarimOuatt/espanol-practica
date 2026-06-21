import { normalize, stripAccents } from './normalize.js'

/**
 * Compare une saisie texte à une réponse attendue (+ variantes acceptées).
 * Tolérance aux accents : "esta" est accepté pour "está" mais signalé.
 *
 * @returns {{correct:boolean, accentWarning:boolean, expected:string}}
 */
export function checkText(userRaw, expected, accept = []) {
  const candidates = [expected, ...accept].filter(Boolean)
  const user = normalize(userRaw)

  // 1) Correspondance exacte, accents compris -> parfait.
  for (const c of candidates) {
    if (user === normalize(c)) {
      return { correct: true, accentWarning: false, expected: c }
    }
  }
  // 2) Correspondance une fois les accents retirés -> accepté, mais on signale.
  for (const c of candidates) {
    if (stripAccents(user) === stripAccents(normalize(c))) {
      return { correct: true, accentWarning: true, expected: c }
    }
  }
  return { correct: false, accentWarning: false, expected }
}

/** QCM : la réponse cochée doit être égale à `answer`. */
export function checkChoice(choice, answer) {
  return { correct: normalize(choice) === normalize(answer), expected: answer }
}

/** Vrai/Faux. */
export function checkBool(choice, answer) {
  return { correct: choice === answer, expected: answer }
}

/**
 * Appariement : `assignments` = { [indexGauche]: valeurDroiteChoisie }.
 * On vérifie que chaque paire a bien reçu son `b`.
 */
export function checkMatch(pairs, assignments) {
  const perPair = pairs.map((p, i) => normalize(assignments[i] || '') === normalize(p.b))
  return { correct: perPair.every(Boolean), perPair }
}
