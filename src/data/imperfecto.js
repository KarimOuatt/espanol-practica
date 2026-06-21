// Notion : Imparfait (pretérito imperfecto)
export default {
  id: 'imperfecto',
  titre: 'Imparfait',
  emoji: '🌫️',
  niveau: 'intermédiaire',
  fiche: {
    regle:
      "L'imparfait décrit le passé : habitudes, décor, descriptions, actions en cours " +
      '(« avant », « tous les jours », « quand j’étais petit »).',
    formation: [
      'Réguliers -AR : -aba, -abas, -aba, -ábamos, -abais, -aban (hablaba, hablabas…).',
      'Réguliers -ER / -IR : -ía, -ías, -ía, -íamos, -íais, -ían (comía…, vivía…).',
      'Seulement 3 irréguliers, à connaître par cœur.',
    ],
    pieges: [
      'ser → era, eras, era, éramos, erais, eran.',
      'ir → iba, ibas, iba, íbamos, ibais, iban.',
      'ver → veía, veías, veía, veíamos, veíais, veían (accent sur le i, ver garde son « e »).',
    ],
    exemples: [
      { es: 'Cuando era niño, jugaba mucho.', fr: 'Quand j’étais enfant, je jouais beaucoup.' },
      { es: 'Íbamos a la playa cada verano.', fr: 'Nous allions à la plage chaque été.' },
      { es: 'Veía la tele todas las noches.', fr: 'Je regardais la télé tous les soirs.' },
    ],
  },
  questions: [
    {
      type: 'fill',
      prompt: 'Antes yo ___ en Madrid. (vivir)',
      answer: 'vivía',
      explication: 'vivir régulier : vivía (terminaison -ía).',
    },
    {
      type: 'qcm',
      prompt: 'Nosotros ___ amigos. (ser)',
      options: ['éramos', 'fuimos', 'somos', 'eramos'],
      answer: 'éramos',
      explication: 'ser à l’imparfait : éramos (avec accent sur le é).',
    },
    {
      type: 'fill',
      prompt: 'Ellos ___ al colegio juntos. (ir)',
      answer: 'iban',
      explication: 'ir à l’imparfait : iba, ibas, iba, íbamos, ibais, iban.',
    },
    {
      type: 'fill',
      prompt: 'Yo ___ la tele cada noche. (ver)',
      answer: 'veía',
      explication: 'ver garde son e : veía (accent sur le i, hiatus ve-í-a).',
    },
    {
      type: 'truefalse',
      statement: 'L’imparfait n’a que trois verbes irréguliers : ser, ir et ver.',
      answer: true,
      explication: 'Vrai : era, iba, veía. Tous les autres verbes sont parfaitement réguliers.',
    },
    {
      type: 'qcm',
      prompt: 'Ella ___ por teléfono. (hablar)',
      options: ['hablaba', 'habló', 'hablaría', 'hablara'],
      answer: 'hablaba',
      explication: 'hablar régulier à l’imparfait : hablaba.',
    },
    {
      type: 'fill',
      prompt: 'Nosotros ___ cada domingo. (ir)',
      answer: 'íbamos',
      explication: 'ir : nous → íbamos (accent sur le í).',
    },
    {
      type: 'match',
      instruction: 'Associe chaque pronom à la forme de « ser » à l’imparfait.',
      pairs: [
        { a: 'yo', b: 'era' },
        { a: 'tú', b: 'eras' },
        { a: 'nosotros', b: 'éramos' },
        { a: 'vosotros', b: 'erais' },
        { a: 'ellos', b: 'eran' },
      ],
      explication: 'ser : era, eras, era, éramos, erais, eran.',
    },
    {
      type: 'fill',
      prompt: 'Tú siempre ___ despacio. (comer)',
      answer: 'comías',
      explication: 'comer régulier : comías (terminaison -ías).',
    },
    {
      type: 'qcm',
      prompt: 'De pequeño, yo ___ muy tímido. (ser)',
      options: ['era', 'fui', 'sería', 'fuera'],
      answer: 'era',
      explication: 'Description dans le passé → imparfait : era.',
    },
    {
      type: 'truefalse',
      statement: '« Veía » s’écrit avec un accent sur le i.',
      answer: true,
      explication: 'Vrai : ver → veía, veías… L’accent marque le hiatus (ve-í-a).',
    },
  ],
}
