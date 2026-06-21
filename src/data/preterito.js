// Notion : Prétérit (pretérito indefinido)
export default {
  id: 'preterito',
  titre: 'Prétérit (indefinido)',
  emoji: '⏪',
  niveau: 'intermédiaire',
  fiche: {
    regle:
      "Le pretérito indefinido raconte une action ponctuelle et terminée dans le passé " +
      '(« hier », « l’an dernier », « soudain »).',
    formation: [
      'Réguliers -AR : -é, -aste, -ó, -amos, -asteis, -aron (hablé, hablaste, habló…).',
      'Réguliers -ER / -IR : -í, -iste, -ió, -imos, -isteis, -ieron (comí…, viví…).',
      'Irréguliers forts : un radical à part + terminaisons -e, -iste, -o, -imos, -isteis, -ieron (sans accent sur e/o).',
      'tener→tuve, estar→estuve, poder→pude, poner→puse, saber→supe, venir→vine, querer→quise, andar→anduve.',
    ],
    pieges: [
      'ser et ir sont identiques : fui, fuiste, fue, fuimos, fuisteis, fueron.',
      'hacer : hice, hiciste, hizo (c→z devant o !), hicimos, hicisteis, hicieron.',
      'Radical en -j (decir→dij-, traer→traj-) : la 3e pl. est -eron, pas -ieron → dijeron, trajeron.',
    ],
    exemples: [
      { es: 'Ayer fui al cine.', fr: 'Hier, je suis allé au cinéma.' },
      { es: 'Hice la tarea.', fr: 'J’ai fait le devoir.' },
      { es: 'Tuvimos un problema.', fr: 'Nous avons eu un problème.' },
    ],
  },
  questions: [
    {
      type: 'fill',
      prompt: 'Ayer yo ___ con ella. (hablar)',
      answer: 'hablé',
      explication: 'hablar régulier : yo hablé (terminaison -é accentuée).',
    },
    {
      type: 'qcm',
      prompt: 'Él ___ la tarea. (hacer)',
      options: ['hació', 'hizo', 'hacía', 'hace'],
      answer: 'hizo',
      explication: 'hacer est irrégulier : hice, hiciste, hizo — le c devient z devant o.',
    },
    {
      type: 'fill',
      prompt: 'Ellos ___ que irse. (tener)',
      answer: 'tuvieron',
      explication: 'tener → radical tuv- + -ieron : tuvieron.',
    },
    {
      type: 'fill',
      prompt: 'El año pasado yo ___ a España. (ir)',
      answer: 'fui',
      explication: 'ir (= ser) au prétérit : fui, fuiste, fue…',
    },
    {
      type: 'qcm',
      prompt: 'Nosotros ___ en casa. (estar)',
      options: ['estuvimos', 'estábamos', 'estamos', 'estuvíamos'],
      answer: 'estuvimos',
      explication: 'estar → radical estuv- + -imos : estuvimos (sans accent).',
    },
    {
      type: 'fill',
      prompt: 'Ella ___ la verdad. (decir)',
      answer: 'dijo',
      explication: 'decir → radical dij- : dije, dijiste, dijo…',
    },
    {
      type: 'fill',
      prompt: 'Ellos no ___ venir. (poder)',
      answer: 'pudieron',
      explication: 'poder → radical pud- + -ieron : pudieron.',
    },
    {
      type: 'truefalse',
      statement: '« Fui » peut signifier « je suis allé » ou « je fus / j’ai été ».',
      answer: true,
      explication: 'Vrai : ser et ir ont le même prétérit (fui…). Le sens se déduit du contexte.',
    },
    {
      type: 'qcm',
      prompt: 'Ellos ___ tarde. (venir)',
      options: ['venieron', 'vinieron', 'venían', 'vinon'],
      answer: 'vinieron',
      explication: 'venir → radical vin- + -ieron : vinieron.',
    },
    {
      type: 'fill',
      prompt: 'Yo ___ los libros en la mesa. (poner)',
      answer: 'puse',
      explication: 'poner → radical pus- : puse, pusiste, puso…',
    },
    {
      type: 'match',
      instruction: 'Associe chaque verbe à sa forme « yo » au prétérit.',
      pairs: [
        { a: 'tener', b: 'tuve' },
        { a: 'hacer', b: 'hice' },
        { a: 'decir', b: 'dije' },
        { a: 'poder', b: 'pude' },
        { a: 'poner', b: 'puse' },
        { a: 'venir', b: 'vine' },
        { a: 'querer', b: 'quise' },
        { a: 'saber', b: 'supe' },
      ],
      explication: 'Tous ces irréguliers forts partagent les mêmes terminaisons (-e, -iste, -o…).',
    },
    {
      type: 'fill',
      prompt: 'Tú ___ muy amable. (estar)',
      answer: 'estuviste',
      explication: 'estar → estuv- + -iste : estuviste.',
    },
    {
      type: 'qcm',
      prompt: 'Ayer yo ___ paella. (comer)',
      options: ['comí', 'comié', 'comía', 'comó'],
      answer: 'comí',
      explication: 'comer régulier : yo comí (terminaison -í accentuée).',
    },
  ],
}
