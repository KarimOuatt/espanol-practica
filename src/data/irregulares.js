// Notion : Verbes irréguliers (table croisée verbe × temps) + flashcards
export default {
  id: 'irregulares',
  titre: 'Verbes irréguliers',
  emoji: '🗂️',
  niveau: 'intermédiaire',
  fiche: {
    regle:
      'Tableau de référence des verbes les plus fréquents, croisés avec les temps clés. ' +
      'À réviser en flashcards, puis à réutiliser dans les autres notions.',
    formation: [
      'Présent = forme « yo » (utile car elle sert de base au subjonctif et à l’impératif).',
      'Prétérit et imparfait = forme « yo ».',
      'Impératif = forme « tú » affirmative.',
    ],
    pieges: [
      'ir et ver font tous deux « ve » à l’impératif tú : grand classique de piège !',
      'ser et ir ont le même prétérit : fui.',
      'haber n’a pas d’impératif courant (—).',
    ],
    // Table affichée sur l'écran « Apprendre ».
    table: {
      cols: ['Infinitif', 'Présent (yo)', 'Prétérit (yo)', 'Imparfait (yo)', 'Subj. (yo)', 'Impér. (tú)'],
      rows: [
        ['ser', 'soy', 'fui', 'era', 'sea', 'sé'],
        ['ir', 'voy', 'fui', 'iba', 'vaya', 've'],
        ['hacer', 'hago', 'hice', 'hacía', 'haga', 'haz'],
        ['tener', 'tengo', 'tuve', 'tenía', 'tenga', 'ten'],
        ['decir', 'digo', 'dije', 'decía', 'diga', 'di'],
        ['poner', 'pongo', 'puse', 'ponía', 'ponga', 'pon'],
        ['venir', 'vengo', 'vine', 'venía', 'venga', 'ven'],
        ['salir', 'salgo', 'salí', 'salía', 'salga', 'sal'],
        ['poder', 'puedo', 'pude', 'podía', 'pueda', '—'],
        ['saber', 'sé', 'supe', 'sabía', 'sepa', 'sabe'],
        ['dar', 'doy', 'di', 'daba', 'dé', 'da'],
        ['estar', 'estoy', 'estuve', 'estaba', 'esté', 'está'],
        ['ver', 'veo', 'vi', 'veía', 'vea', 've'],
        ['haber', 'he', 'hube', 'había', 'haya', '—'],
      ],
    },
    exemples: [
      { es: 'Tengo → tuve → tenía → tenga → ten.', fr: 'avoir, à travers les temps.' },
      { es: 'Voy → fui → iba → vaya → ve.', fr: 'aller, à travers les temps.' },
    ],
  },
  questions: [
    { type: 'flashcard', front: 'tener — prétérit (yo)', back: 'tuve' },
    { type: 'flashcard', front: 'ir — imparfait (yo)', back: 'iba' },
    { type: 'flashcard', front: 'decir — prétérit (yo)', back: 'dije' },
    { type: 'flashcard', front: 'ser — imparfait (yo)', back: 'era' },
    { type: 'flashcard', front: 'estar — prétérit (yo)', back: 'estuve' },
    { type: 'flashcard', front: 'hacer — subjonctif (yo)', back: 'haga' },
    {
      type: 'fill',
      prompt: 'Subjonctif présent (yo) de « saber » : ___',
      answer: 'sepa',
      explication: 'saber est irrégulier au subjonctif : sepa, sepas, sepa…',
    },
    {
      type: 'qcm',
      prompt: 'Impératif « tú » de ir et de ver :',
      options: ['va / vea', 've / ve', 've / vea', 'id / ved'],
      answer: 've / ve',
      explication: 'Les deux donnent « ve » à l’impératif tú — un piège classique à mémoriser.',
    },
    {
      type: 'fill',
      prompt: 'Prétérit (yo) de « hacer » : ___',
      answer: 'hice',
      explication: 'hacer → hice, hiciste, hizo…',
    },
    {
      type: 'fill',
      prompt: 'Présent (yo) de « salir » : ___',
      answer: 'salgo',
      explication: 'salir → salgo (le -g- apparaît, comme tengo, pongo).',
    },
    {
      type: 'qcm',
      prompt: 'Prétérit (yo) de « dar » :',
      options: ['dé', 'di', 'daba', 'doy'],
      answer: 'di',
      explication: 'dar au prétérit : di, diste, dio… (sans accent). « dé » est le subjonctif.',
    },
    {
      type: 'fill',
      prompt: 'Imparfait (yo) de « ver » : ___',
      answer: 'veía',
      explication: 'ver garde son e : veía (accent sur le i).',
    },
  ],
}
