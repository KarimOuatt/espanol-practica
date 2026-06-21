// Registre des notions.
// ► Pour AJOUTER une notion : crée un fichier `maNotion.js` dans ce dossier
//   (en suivant le même format que les autres), importe-le ici et ajoute-le
//   au tableau ci-dessous. Rien d'autre à modifier dans l'app.
import subjuntivo from './subjuntivo.js'
import imperativo from './imperativo.js'
import preterito from './preterito.js'
import imperfecto from './imperfecto.js'
import irregulares from './irregulares.js'
import pronombres from './pronombres.js'

export const notions = [subjuntivo, imperativo, preterito, imperfecto, irregulares, pronombres]

export const getNotion = (id) => notions.find((n) => n.id === id)
