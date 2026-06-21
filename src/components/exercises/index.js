// Table de correspondance type de question → composant d'exercice.
// Ajouter un nouveau type d'exercice = ajouter une entrée ici.
import MCQ from './MCQ.jsx'
import FillBlank from './FillBlank.jsx'
import Transform from './Transform.jsx'
import TrueFalse from './TrueFalse.jsx'
import Match from './Match.jsx'
import Flashcard from './Flashcard.jsx'

export const EXERCISES = {
  qcm: MCQ,
  fill: FillBlank,
  transform: Transform,
  truefalse: TrueFalse,
  match: Match,
  flashcard: Flashcard,
}
