// Notion : Subjonctif présent (presente de subjuntivo)
export default {
  id: 'subjuntivo',
  titre: 'Subjonctif présent',
  emoji: '🌀',
  niveau: 'intermédiaire',
  fiche: {
    regle:
      "Le subjonctif exprime le souhait, le doute, l'émotion, la nécessité ou l'ordre indirect. " +
      'Il apparaît surtout dans les subordonnées introduites par « que ».',
    formation: [
      'Base = 1re personne du singulier de l’indicatif présent, sans le -o : hablo→habl-, tengo→teng-, conozco→conozc-.',
      'On ajoute les terminaisons « inversées ». Verbes en -AR : -e, -es, -e, -emos, -éis, -en.',
      'Verbes en -ER / -IR : -a, -as, -a, -amos, -áis, -an.',
      'Exemple complet : tener → tengo → tenga, tengas, tenga, tengamos, tengáis, tengan.',
    ],
    pieges: [
      '6 irréguliers ne suivent pas la règle du « yo » : ser→sea, estar→esté, ir→vaya, haber→haya, saber→sepa, dar→dé.',
      'Les déclencheurs : ojalá, que, quiero que, espero que, es importante/necesario que, para que, cuando (futur), no creo que…',
      'La certitude garde l’indicatif : « es verdad que viene » (indicatif), mais « no es verdad que venga » (subjonctif).',
    ],
    exemples: [
      { es: 'Quiero que vengas.', fr: 'Je veux que tu viennes.' },
      { es: 'Ojalá haya suerte.', fr: 'Pourvu qu’on ait de la chance.' },
      { es: 'Es importante que estudies.', fr: 'Il est important que tu étudies.' },
    ],
  },
  questions: [
    {
      type: 'qcm',
      prompt: 'Quiero que tú ___ a la fiesta. (venir)',
      options: ['vienes', 'vengas', 'venga', 'vendrás'],
      answer: 'vengas',
      explication:
        '« Quiero que » (souhait) → subjonctif. Base « vengo » → veng- + terminaison -er du subjonctif : vengas.',
    },
    {
      type: 'fill',
      prompt: 'Ojalá ___ suerte. (haber)',
      answer: 'haya',
      explication: 'haber est irrégulier au subjonctif : haya, hayas, haya… « Ojalá » impose toujours le subjonctif.',
    },
    {
      type: 'fill',
      prompt: 'Es necesario que nosotros ___ español. (hablar)',
      answer: 'hablemos',
      explication: 'hablar → hablo → habl- + -emos (nous, verbe en -ar) : hablemos.',
    },
    {
      type: 'qcm',
      prompt: 'Espero que ellos ___ felices. (ser)',
      options: ['son', 'sean', 'serán', 'sienten'],
      answer: 'sean',
      explication: '« Espero que » (souhait) → subjonctif. ser est irrégulier : sea, seas, sea, seamos, seáis, sean.',
    },
    {
      type: 'truefalse',
      statement: '« Es verdad que viene » exige le subjonctif.',
      answer: false,
      explication:
        'Faux : « es verdad que » exprime une certitude → indicatif (viene). Le subjonctif vient avec le doute/la négation : « No es verdad que venga ».',
    },
    {
      type: 'match',
      instruction: 'Associe chaque verbe à sa forme « yo » du subjonctif (les 6 irréguliers clés).',
      pairs: [
        { a: 'ser', b: 'sea' },
        { a: 'estar', b: 'esté' },
        { a: 'ir', b: 'vaya' },
        { a: 'haber', b: 'haya' },
        { a: 'saber', b: 'sepa' },
        { a: 'dar', b: 'dé' },
      ],
      explication: 'Ces 6 verbes ne se forment pas sur le « yo » de l’indicatif : il faut les mémoriser.',
    },
    {
      type: 'fill',
      prompt: 'Cuando ___ a casa, llámame. (llegar, tú)',
      answer: 'llegues',
      explication: '« Cuando » + action future/éventuelle → subjonctif. llegar → llegues (avec -gu- devant -e).',
    },
    {
      type: 'qcm',
      prompt: 'No creo que él ___ venir. (poder)',
      options: ['puede', 'pueda', 'podía', 'pudo'],
      answer: 'pueda',
      explication: '« No creo que » (doute) → subjonctif. poder → puedo → pued- → pueda (diphtongue o→ue conservée).',
    },
    {
      type: 'fill',
      prompt: 'Es una pena que tú no ___ aquí. (estar)',
      answer: 'estés',
      explication: 'estar est irrégulier au subjonctif et porte un accent : esté, estés, esté, estemos, estéis, estén.',
    },
    {
      type: 'truefalse',
      statement: 'La base du subjonctif se prend sur la 1re personne du singulier de l’indicatif présent.',
      answer: true,
      explication: 'Vrai : tengo→tenga, conozco→conozca, salgo→salga. Sauf les 6 irréguliers (sea, esté, vaya, haya, sepa, dé).',
    },
    {
      type: 'qcm',
      prompt: 'Para que tú me ___… (entender)',
      options: ['entiendes', 'entiendas', 'entenderás', 'entendías'],
      answer: 'entiendas',
      explication: '« Para que » → subjonctif. entender → entiendo → entiend- → entiendas (diphtongue e→ie).',
    },
    {
      type: 'fill',
      prompt: 'Te pido que me ___ la verdad. (decir)',
      answer: 'digas',
      explication: 'decir → digo → dig- → digas. Le « que » de demande déclenche le subjonctif.',
    },
  ],
}
