// Outils de normalisation de texte pour la correction tolérante.

/** Enlève les diacritiques (accents, tilde) : "está" -> "esta", "niño" -> "nino". */
export function stripAccents(str) {
  return String(str).normalize('NFD').replace(/[̀-ͯ]/g, '')
}

/** Minuscule, espaces compactés, ponctuation de bord enlevée. Conserve les accents. */
export function normalize(str) {
  return String(str)
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .replace(/^[¡¿"'.]+|[!?.,;:"']+$/g, '')
}
