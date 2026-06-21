// Notion : Pronoms compléments d'objet (COD / COI) + combinaison « se »
export default {
  id: 'pronombres',
  titre: 'Pronoms compléments',
  emoji: '🔁',
  niveau: 'intermédiaire',
  fiche: {
    regle:
      "Les pronoms compléments remplacent un nom déjà connu pour éviter de le répéter. " +
      'COD = qui/quoi ; COI = à qui.',
    formation: [
      'COD : lo, la, los, las (Veo a María → La veo).',
      'COI : me, te, le, nos, os, les (Le doy un libro = je lui donne un livre).',
      'Quand les deux se suivent, le COI vient avant le COD : Te lo doy.',
      'le/les + lo/la/los/las → le/les devient « se » : « Le lo doy » est interdit → Se lo doy.',
    ],
    pieges: [
      'Place : avant le verbe conjugué (La veo) ; collé à l’infinitif / au gérondif / à l’impératif affirmatif (voy a dártelo, dámelo).',
      'Avec un infinitif, deux placements corrects : « Lo voy a comprar » = « Voy a comprarlo ».',
      'Le « se » de combinaison n’a rien à voir avec le « se » réfléchi : ici il remplace simplement le/les.',
    ],
    exemples: [
      { es: 'Veo a María → La veo.', fr: 'Je vois María → Je la vois.' },
      { es: 'Le doy el libro → Se lo doy.', fr: 'Je lui donne le livre → Je le lui donne.' },
      { es: 'Escribo cartas a mis padres → Se las escribo.', fr: 'Je leur écris des lettres → Je les leur écris.' },
    ],
  },
  questions: [
    {
      type: 'qcm',
      prompt: 'Remplace le complément : « Veo a María » → ___',
      options: ['Lo veo', 'La veo', 'Le veo', 'Me veo'],
      answer: 'La veo',
      explication: 'María = COD féminin singulier → la. Le pronom passe avant le verbe : La veo.',
    },
    {
      type: 'transform',
      prompt: 'Remplace le COD par un pronom.',
      source: 'Compro el libro.',
      answer: 'Lo compro.',
      accept: ['lo compro'],
      explication: 'el libro = masculin singulier → lo. Placé avant le verbe : Lo compro.',
    },
    {
      type: 'qcm',
      prompt: '« Doy el regalo a Juan » → ___',
      options: ['Le lo doy', 'Se lo doy', 'Lo le doy', 'Le doy lo'],
      answer: 'Se lo doy',
      explication: 'le (a Juan) + lo (el regalo) : le devient « se » devant lo → Se lo doy.',
    },
    {
      type: 'transform',
      prompt: 'Remplace les deux compléments par des pronoms.',
      source: 'Escribo cartas a mis padres.',
      answer: 'Se las escribo.',
      accept: ['se las escribo'],
      explication: 'cartas = fém. pluriel → las ; a mis padres = les → « se » devant las → Se las escribo.',
    },
    {
      type: 'qcm',
      prompt: '« ¿Me das el boli? » — Sí, ___ doy.',
      options: ['te lo', 'me lo', 'se lo', 'lo te'],
      answer: 'te lo',
      explication: 'te (à toi) + lo (el boli) → te lo doy. Le COI (te) précède le COD (lo).',
    },
    {
      type: 'truefalse',
      statement: 'Dans « se lo di », le « se » remplace « le ».',
      answer: true,
      explication: 'Vrai : le/les deviennent « se » devant lo/la/los/las, pour éviter « le lo ».',
    },
    {
      type: 'match',
      instruction: 'Associe chaque groupe nominal à son pronom COD.',
      pairs: [
        { a: 'el coche', b: 'lo' },
        { a: 'la casa', b: 'la' },
        { a: 'los niños', b: 'los' },
        { a: 'las flores', b: 'las' },
      ],
      explication: 'COD : lo (masc. sg), la (fém. sg), los (masc. pl), las (fém. pl).',
    },
    {
      type: 'qcm',
      prompt: 'Pronom complément indirect pour « a nosotros » :',
      options: ['nos', 'os', 'les', 'se'],
      answer: 'nos',
      explication: 'COI 1re pers. pluriel = nos (Nos dan un regalo = on nous donne un cadeau).',
    },
    {
      type: 'transform',
      prompt: 'Remplace le COD par un pronom.',
      source: 'Veo a los niños.',
      answer: 'Los veo.',
      accept: ['los veo'],
      explication: 'los niños = COD masculin pluriel → los : Los veo.',
    },
    {
      type: 'transform',
      prompt: 'Remplace le COD (les deux placements sont acceptés).',
      source: 'Voy a comprar el pan.',
      answer: 'Lo voy a comprar.',
      accept: ['lo voy a comprar', 'voy a comprarlo'],
      explication: 'Avec un infinitif : « Lo voy a comprar » OU « Voy a comprarlo ». « Voy a lo comprar » est impossible.',
    },
    {
      type: 'truefalse',
      statement: 'Le pronom COD pour « el libro » est « lo ».',
      answer: true,
      explication: 'Vrai : COD masculin singulier (chose) → lo. « Veo el libro → Lo veo ».',
    },
  ],
}
