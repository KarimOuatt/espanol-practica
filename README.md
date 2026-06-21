# Español · Práctica 🇪🇸

Web app de révision d'espagnol (niveau intermédiaire).
Apprends une notion via une fiche claire, puis pratique avec des exercices
variés et un feedback immédiat et bienveillant. Fond noir, épuré, responsive.

Aucun compte, aucun backend : la progression est sauvegardée dans le
**localStorage** du navigateur.

## Lancer le projet

Prérequis : [Node.js](https://nodejs.org) 18+ (testé avec Node 20/24).

```bash
npm install      # installe les dépendances
npm run dev      # démarre le serveur de dev (ouvre http://localhost:5173)
```

Autres commandes :

```bash
npm run build    # build de production dans dist/
npm run preview  # prévisualise le build
```

## Fonctionnalités

- **Accueil** : choix de la notion, ou **mode mélange** (pioche dans toutes).
- **Apprendre** : fiche courte (règle, formation, pièges, exemples traduits,
  + tableau de référence pour les verbes irréguliers).
- **Pratiquer** : sessions de 10 questions, types variés —
  QCM, compléter/conjuguer (tolérant aux accents), appariement (clic-à-clic),
  transformation de phrase, vrai/faux, flashcards.
- **Feedback** : bonne réponse → encouragement ; erreur → bonne réponse
  + mini-explication du *pourquoi*. Jamais culpabilisant.
- **Gamification légère** : score, barre de progression, série (streak),
  badges/jalons, message de fin positif.
- **Persistance** : score, réussite par notion, record de série et badges.

## Architecture

Le **contenu** (données) est strictement séparé de la **logique** (moteur + UI).

```
src/
├─ data/         ← LE CONTENU. Une notion = un fichier objet.
│  ├─ index.js   ← registre : la liste des notions
│  └─ *.js       ← subjuntivo, imperativo, preterito, imperfecto, irregulares, pronombres
├─ engine/       ← LA LOGIQUE réutilisable (ne bouge pas quand on ajoute une notion)
│  ├─ normalize.js  ← tolérance aux accents (NFD)
│  ├─ check.js      ← correction par type de question
│  └─ session.js    ← construit/mélange une session
├─ hooks/useProgress.js  ← persistance localStorage + badges
└─ components/   ← UI (écrans + exercices)
   └─ exercises/ ← un composant par type de question + une table type→composant
```

## ➕ Comment ajouter une notion

1. **Crée un fichier** `src/data/maNotion.js` qui exporte un objet :

```js
export default {
  id: 'maNotion',            // identifiant unique
  titre: 'Ma notion',
  emoji: '✨',
  niveau: 'intermédiaire',
  fiche: {
    regle: '…',
    formation: ['…', '…'],
    pieges: ['…'],
    exemples: [{ es: '…', fr: '…' }],
    // table: { cols: [...], rows: [[...], ...] }   // optionnel
  },
  questions: [
    // voir les types disponibles ci-dessous
  ],
}
```

2. **Enregistre-la** dans `src/data/index.js` :

```js
import maNotion from './maNotion.js'
export const notions = [ /* … */, maNotion ]
```

C'est tout : l'accueil, l'écran « Apprendre », le mode mélange et le moteur
d'exercices la prennent en compte automatiquement. **Aucune autre modification.**

### Types de questions disponibles

```js
// QCM
{ type: 'qcm', prompt: '…', options: ['a', 'b', 'c'], answer: 'b', explication: '…' }

// Compléter / conjuguer (saisie texte, tolérante aux accents)
{ type: 'fill', prompt: '… ___ …', answer: 'está', accept: ['variante'], explication: '…' }

// Transformer une phrase
{ type: 'transform', prompt: 'consigne', source: 'phrase de départ',
  answer: 'résultat', accept: ['autre forme valable'], explication: '…' }

// Vrai / Faux (la justification s'affiche en feedback)
{ type: 'truefalse', statement: '…', answer: true, explication: '…' }

// Appariement (clic à gauche, puis clic à droite)
{ type: 'match', instruction: '…', pairs: [{ a: 'ser', b: 'sea' }], explication: '…' }

// Flashcard (auto-évaluation)
{ type: 'flashcard', front: 'tener — prétérit (yo)', back: 'tuve' }
```

> La tolérance aux accents : « esta » est **accepté** pour « está » mais signalé
> (« attention à l'accent : está »). Géré dans `engine/normalize.js` + `check.js`.

### Ajouter un nouveau *type* d'exercice (plus rare)

Crée le composant dans `src/components/exercises/`, puis ajoute une entrée dans
la table `EXERCISES` de `src/components/exercises/index.js`. Le composant reçoit
`{ question, submitted, onSubmit }` et appelle `onSubmit({ correct, expected, … })`.
