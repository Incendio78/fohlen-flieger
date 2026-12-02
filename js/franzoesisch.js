'use strict';
// Französisch (À plus! 1, Gymnasium NRW Klasse 7) and the missing Mathe topics of class 7.
// Quarter of each topic (for the parent area) is in TOPIC_QUARTER (data.js).

(function () {
  const NB = '\u00a0'; // French typography: non-breaking space before ? and !
  const FR = {};
  const PRON = ['je', 'tu', 'il/elle/on', 'nous', 'vous', 'ils/elles'];
  // [text, person 0–5]
  const SUBJ = [['je', 0], ['tu', 1], ['il', 2], ['elle', 2], ['on', 2], ['Léa', 2], ['Hugo', 2],
    ['nous', 3], ['vous', 4], ['ils', 5], ['elles', 5], ['Léa et Paul', 5]];
  const cap = t => t[0].toUpperCase() + t.slice(1);
  const vowel = w => /^[aeiouyéèêàâîôûh]/i.test(w);
  const fr = (topic, q, c, w, ex) => make('franzoesisch', topic, q, c, w, ex);

  // ---------- verbs
  const IRR = {
    être: ['suis', 'es', 'est', 'sommes', 'êtes', 'sont'],
    avoir: ['ai', 'as', 'a', 'avons', 'avez', 'ont'],
    aller: ['vais', 'vas', 'va', 'allons', 'allez', 'vont'],
    faire: ['fais', 'fais', 'fait', 'faisons', 'faites', 'font'],
    prendre: ['prends', 'prends', 'prend', 'prenons', 'prenez', 'prennent'],
    vouloir: ['veux', 'veux', 'veut', 'voulons', 'voulez', 'veulent'],
    pouvoir: ['peux', 'peux', 'peut', 'pouvons', 'pouvez', 'peuvent'],
  };
  const IRR_OBJ = {
    être: ['en classe', 'à Paris', 'au stade', 'à la maison', 'dans le jardin', 'en retard'],
    avoir: ['un chien', 'une sœur', 'un vélo', 'douze ans', 'faim', 'un portable'],
    aller: ['au stade', 'à l\'école', 'à Paris', 'au cinéma', 'à la piscine'],
    faire: ['du foot', 'les devoirs', 'du vélo', 'un gâteau', 'une photo'],
    prendre: ['le bus', 'le train', 'une pizza', 'le métro', 'un croissant'],
    vouloir: ['un croissant', 'jouer au foot', 'aller au stade', 'un chien'],
    pouvoir: ['venir', 'jouer au foot', 'aller au cinéma', 'danser'],
  };
  const ER = [['parler', 'français'], ['jouer', 'au foot'], ['aimer', 'le chocolat'], ['habiter', 'à Paris'],
    ['regarder', 'la télé'], ['écouter', 'de la musique'], ['chercher', 'le ballon'], ['danser', 'à la boum'],
    ['chanter', 'une chanson'], ['travailler', 'beaucoup'], ['rester', 'à la maison'], ['arriver', 'à l\'école'],
    ['adorer', 'les maths'], ['détester', 'le lundi'], ['préparer', 'un gâteau'], ['inviter', 'des copains'],
    ['trouver', 'le chat'], ['rentrer', 'à huit heures'], ['visiter', 'le musée'], ['organiser', 'une fête']];
  const ER_END = ['e', 'es', 'e', 'ons', 'ez', 'ent'];
  const erForms = inf => ER_END.map(e => inf.slice(0, -2) + e);
  const table = (inf, forms) => `${inf}: ` + forms.map((f, i) => (i === 0 && vowel(f) ? `j'${f}` : `${PRON[i]} ${f}`)).join(', ');

  // "Je ___ (parler) français." – with elision "J'___" before a vowel
  function gap(subjText, form, obj, inf) {
    const elide = subjText === 'je' && vowel(form);
    const start = elide ? "J'___" : `${cap(subjText)} ___`;
    return `${start} ${obj}. (${inf})`;
  }
  function conjQ(topic, inf, forms, objs, explain) {
    const [st, p] = pick(SUBJ), form = forms[p];
    return fr(topic, `Ergänze die Verbform: ${gap(st, form, pick(objs), inf)}`, form,
      shuffle([...forms, inf]), explain || table(inf, forms));
  }
  FR.etre = () => conjQ('etre', 'être', IRR.être, IRR_OBJ.être);
  FR.avoir = () => conjQ('avoir', 'avoir', IRR.avoir, IRR_OBJ.avoir);
  FR.er = () => {
    const [inf, obj] = pick(ER);
    return conjQ('er', inf, erForms(inf), [obj], `-er-Verben: Stamm ${inf.slice(0, -2)}- + -e, -es, -e, -ons, -ez, -ent`);
  };
  FR.verbes = () => {
    const inf = pick(['prendre', 'vouloir', 'pouvoir']);
    return conjQ('verbes', inf, IRR[inf], IRR_OBJ[inf]);
  };

  // ---------- articles
  // [word, m|f|p, German]
  const NOUNS = [
    ['collège', 'm', 'Schule'], ['livre', 'm', 'Buch'], ['stylo', 'm', 'Kuli'], ['chat', 'm', 'Katze'], ['chien', 'm', 'Hund'],
    ['frère', 'm', 'Bruder'], ['père', 'm', 'Vater'], ['vélo', 'm', 'Fahrrad'], ['sac', 'm', 'Tasche'], ['cahier', 'm', 'Heft'],
    ['ordinateur', 'm', 'Computer'], ['ami', 'm', 'Freund'], ['avion', 'm', 'Flugzeug'], ['ballon', 'm', 'Ball'], ['gâteau', 'm', 'Kuchen'],
    ['copain', 'm', 'Kumpel'], ['jardin', 'm', 'Garten'], ['portable', 'm', 'Handy'], ['stade', 'm', 'Stadion'], ['oncle', 'm', 'Onkel'],
    ['maison', 'f', 'Haus'], ['école', 'f', 'Schule'], ['sœur', 'f', 'Schwester'], ['mère', 'f', 'Mutter'], ['chambre', 'f', 'Zimmer'],
    ['rue', 'f', 'Straße'], ['ville', 'f', 'Stadt'], ['famille', 'f', 'Familie'], ['copine', 'f', 'Freundin'], ['classe', 'f', 'Klasse'],
    ['voiture', 'f', 'Auto'], ['cantine', 'f', 'Kantine'], ['amie', 'f', 'Freundin'], ['équipe', 'f', 'Mannschaft'], ['pomme', 'f', 'Apfel'],
    ['photo', 'f', 'Foto'], ['fenêtre', 'f', 'Fenster'], ['tante', 'f', 'Tante'], ['boum', 'f', 'Party'], ['histoire', 'f', 'Geschichte'],
    ['copains', 'p', 'Kumpels'], ['livres', 'p', 'Bücher'], ['enfants', 'p', 'Kinder'], ['parents', 'p', 'Eltern'], ['élèves', 'p', 'Schüler'],
  ];
  const gName = { m: 'männlich', f: 'weiblich', p: 'Mehrzahl' };
  FR.articles = () => {
    const [w, g, de] = pick(NOUNS);
    if (Math.random() < 0.55) {
      const c = g === 'p' ? 'les' : vowel(w) ? "l'" : g === 'm' ? 'le' : 'la';
      const why = g === 'p' ? 'Mehrzahl → les' : vowel(w) ? `Vor Vokal oder stummem h wird le/la zu l' (${w} ist ${gName[g]}).` : `${w} ist ${gName[g]} → ${c}`;
      return fr('articles', `Bestimmter Artikel: ___ ${w} (${de})`, c, ['le', 'la', "l'", 'les'], why);
    }
    const c = g === 'p' ? 'des' : g === 'm' ? 'un' : 'une';
    return fr('articles', `Unbestimmter Artikel: ___ ${w} (${de})`, c, ['un', 'une', 'des'],
      g === 'p' ? 'Mehrzahl → des' : `${w} ist ${gName[g]} → ${c}`);
  };

  // ---------- possessives
  const POSS = [['mein', ['mon', 'ma', 'mes']], ['dein', ['ton', 'ta', 'tes']], ['sein/ihr', ['son', 'sa', 'ses']],
    ['unser', ['notre', 'notre', 'nos']], ['euer', ['votre', 'votre', 'vos']], ['ihr – mehrere Besitzer', ['leur', 'leur', 'leurs']]];
  FR.possessifs = () => {
    const [w, g, de] = pick(NOUNS);
    const [hint, forms] = pick(POSS);
    const fem = g === 'f' && !vowel(w);
    const c = g === 'p' ? forms[2] : fem ? forms[1] : forms[0];
    const other = pick(POSS.filter(x => x[1] !== forms))[1];
    const why = g === 'p' ? `Mehrzahl → ${forms[2]}` : g === 'f' && vowel(w)
      ? `${w} ist weiblich, beginnt aber mit Vokal → ${forms[0]} (nicht ${forms[1]})!` : `${w} ist ${gName[g]} → ${c}`;
    const start = g === 'p' ? 'Ce sont' : "C'est";
    return fr('possessifs', `${start} ___ ${w}. (${hint}) – ${de}`, c, [...forms, other[g === 'p' ? 2 : fem ? 1 : 0]], why);
  };

  // ---------- negation
  FR.negation = () => {
    const [st, p] = pick(SUBJ);
    let pos, neg, wrongs, ex = 'Verneinung: ne + Verb + pas (vor Vokal: n\').';
    const t = rnd(0, 3);
    if (t === 3) {
      const obj = pick(['un chien', 'une sœur', 'un vélo', 'un portable', 'une voiture']);
      const form = IRR.avoir[p];
      const subj = st === 'je' ? "J'" : cap(st) + ' ';
      pos = `${subj}${form} ${obj}.`;
      const n = obj.replace(/^une? /, '');
      neg = `${cap(st)} n'${form} pas de ${n}.`;
      wrongs = [`${cap(st)} n'${form} pas ${obj}.`, `${cap(st)} ne ${form} pas de ${n}.`, `${cap(st)} n'${form} de ${n} pas.`];
      ex = 'Nach ne … pas wird un/une/des zu de.';
    } else {
      const [inf, obj] = t === 2 ? ['être', pick(IRR_OBJ.être)] : pick(ER);
      const form = t === 2 ? IRR.être[p] : erForms(inf)[p];
      const v = vowel(form);
      pos = `${st === 'je' && v ? "J'" : cap(st) + ' '}${form} ${obj}.`;
      // after ne … pas, un/une/des/du/de la/de l' become de (d' before a vowel)
      const m = obj.match(/^(un|une|des|du|de la|de l') ?(.*)$/);
      const nobj = m && t !== 2 ? (vowel(m[2]) ? `d'${m[2]}` : `de ${m[2]}`) : obj;
      if (nobj !== obj) ex = 'Nach ne … pas wird un/une/des/du/de la zu de (vor Vokal d\').';
      neg = `${cap(st)} ${v ? "n'" : 'ne '}${form} pas ${nobj}.`;
      if (nobj !== obj) { wrongs = [`${cap(st)} ${v ? "n'" : 'ne '}${form} pas ${obj}.`, `${cap(st)} ne pas ${form} ${nobj}.`, `${cap(st)} ${form} ne pas ${nobj}.`]; }
      if (nobj === obj) wrongs = [`${cap(st)} ne pas ${form} ${obj}.`, `${cap(st)} ${form} ne pas ${obj}.`,
        v ? `${cap(st)} ne ${form} pas ${obj}.` : `${cap(st)} ne ${form} ${obj} pas.`];
    }
    return fr('negation', `Verneine: „${pos}“`, neg, wrongs, ex);
  };

  // ---------- question words
  const QW = [
    [`___ tu habites${NB}? – À Lyon.`, 'Où'], [`___ tu t'appelles${NB}? – Hugo.`, 'Comment'],
    [`___ tu fais${NB}? – Je joue au foot.`, "Qu'est-ce que"], [`___ tu aimes le foot${NB}? – Oui${NB}!`, 'Est-ce que'],
    [`___ est-ce${NB}? – C'est Léa.`, 'Qui'], [`___ commence le match${NB}? – À trois heures.`, 'Quand'],
    [`___ tu es triste${NB}? – Parce que je suis malade.`, 'Pourquoi'], [`___ coûte le ballon${NB}? – Dix euros.`, 'Combien'],
    [`___ va ta sœur${NB}? – Elle va bien.`, 'Comment'], [`___ est ton collège${NB}? – Rue Victor Hugo.`, 'Où'],
    [`___ tu regardes${NB}? – Un match de foot.`, "Qu'est-ce que"], [`___ tu as un chien${NB}? – Non.`, 'Est-ce que'],
    [`___ vous rentrez${NB}? – Ce soir.`, 'Quand'], [`___ joue avec toi${NB}? – Paul.`, 'Qui'],
    [`___ tu cherches${NB}? – Mon stylo.`, "Qu'est-ce que"], [`___ tu ne viens pas${NB}? – Parce que j'ai cours.`, 'Pourquoi'],
    [`___ habite Mathis${NB}? – À Marseille.`, 'Où'], [`___ elle s'appelle${NB}? – Chloé.`, 'Comment'],
    [`___ tu prends${NB}? – Une pizza.`, "Qu'est-ce que"], [`___ il arrive${NB}? – Demain.`, 'Quand'],
    [`___ vous habitez à Paris${NB}? – Oui.`, 'Est-ce que'], [`___ chante si bien${NB}? – C'est ma sœur.`, 'Qui'],
  ];
  const QW_ALL = ['Où', 'Comment', "Qu'est-ce que", 'Est-ce que', 'Qui', 'Quand', 'Pourquoi', 'Combien'];
  const QW_DE = { Où: 'wo', Comment: 'wie', "Qu'est-ce que": 'was', 'Est-ce que': 'Ja/Nein-Frage', Qui: 'wer', Quand: 'wann', Pourquoi: 'warum', Combien: 'wie viel' };
  FR.questions = () => {
    const [q, c] = pick(QW);
    return fr('questions', `Welches Fragewort passt? ${q}`, c, shuffle(QW_ALL), `${c} = ${QW_DE[c]}`);
  };

  // ---------- numbers
  const U = ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize'];
  const T = ['', '', 'vingt', 'trente', 'quarante', 'cinquante', 'soixante'];
  function nw(n) {
    if (n <= 16) return U[n];
    if (n < 20) return 'dix-' + U[n - 10];
    if (n < 70) { const t = T[Math.floor(n / 10)], u = n % 10; return u === 0 ? t : u === 1 ? `${t} et un` : `${t}-${U[u]}`; }
    if (n < 80) return n === 71 ? 'soixante et onze' : 'soixante-' + nw(n - 60);
    if (n < 100) return n === 80 ? 'quatre-vingts' : 'quatre-vingt-' + nw(n - 80);
    return 'cent';
  }
  function numQ(topic, lo, hi) {
    const n = rnd(lo, hi);
    const near = [n + 1, n - 1, n + 10, n - 10, (n % 10) * 10 + Math.floor(n / 10), n + 20, n - 20].filter(v => v >= lo && v <= hi && v !== n);
    const ex = n >= 70 && n < 80 ? `${n} = 60 + ${n - 60} → ${nw(n)}` : n >= 80 && n < 100 ? `${n} = 4 · 20 + ${n - 80} → ${nw(n)}` : `${n} = ${nw(n)}`;
    if (Math.random() < 0.5) return fr(topic, `Wie schreibt man ${n} auf Französisch?`, nw(n), shuffle(near).map(nw), ex);
    return fr(topic, `Welche Zahl ist „${nw(n)}“?`, String(n), shuffle(near).map(String), ex);
  }
  FR.nombres = () => numQ('nombres', 0, 20);
  FR.nombres3 = () => numQ('nombres3', 21, 69);
  FR.nombres2 = () => numQ('nombres2', 70, 100);

  // ---------- time and days
  const H = ['', 'une heure', 'deux heures', 'trois heures', 'quatre heures', 'cinq heures', 'six heures', 'sept heures', 'huit heures', 'neuf heures', 'dix heures', 'onze heures'];
  const DAYS = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];
  const DAYS_DE = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag', 'Sonntag'];
  function say(h, m) {
    if (m === 0) return `Il est ${H[h]}.`;
    if (m === 15) return `Il est ${H[h]} et quart.`;
    if (m === 30) return `Il est ${H[h]} et demie.`;
    if (m < 30) return `Il est ${H[h]} ${U[m] || { 20: 'vingt', 25: 'vingt-cinq' }[m]}.`;
    const r = 60 - m;
    return `Il est ${H[h + 1]} moins ${r === 15 ? 'le quart' : U[r] || { 20: 'vingt', 25: 'vingt-cinq' }[r]}.`;
  }
  const clock = (h, m) => `${h}:${String(m).padStart(2, '0')}`;
  FR.heure = () => {
    if (Math.random() < 0.3) {
      const i = rnd(0, 6), next = Math.random() < 0.5;
      const c = DAYS[(i + (next ? 1 : 6)) % 7];
      return fr('heure', `Welcher Tag kommt ${next ? 'nach' : 'vor'} „${DAYS[i]}“?`, c, shuffle(DAYS.filter(d => d !== DAYS[i])),
        `${DAYS.join(', ')} (${DAYS_DE[i]} → ${DAYS_DE[DAYS.indexOf(c)]})`);
    }
    const h = rnd(1, 10), m = pick([0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55]);
    const wrong = [clock(h + 1, m), clock(h, (60 - m) % 60), clock(m > 30 ? h + 1 : h, m === 0 ? 30 : (m + 30) % 60), clock(h === 1 ? 12 : h - 1, m)];
    return fr('heure', `Wie spät ist es? „${say(h, m)}“`, clock(h, m), wrong,
      m > 30 ? `„moins“ = vor der nächsten Stunde: ${H[h + 1]} moins … = ${clock(h, m)}` : 'et quart = Viertel nach, et demie = halb (30 Minuten nach!)');
  };

  // ---------- aller/faire + à + article
  const PLACES = [['cinéma', 'm'], ['stade', 'm'], ['parc', 'm'], ['collège', 'm'], ['supermarché', 'm'], ['musée', 'm'], ['zoo', 'm'], ['marché', 'm'],
    ['piscine', 'f'], ['gare', 'f'], ['plage', 'f'], ['boulangerie', 'f'], ['cantine', 'f'], ['bibliothèque', 'f'], ['boum', 'f'],
    ['école', 'v'], ['aéroport', 'v'], ['hôpital', 'v'], ['église', 'v'], ['toilettes', 'p']];
  FR.allerfaire = () => {
    if (Math.random() < 0.5) {
      const inf = pick(['aller', 'faire']);
      return conjQ('allerfaire', inf, IRR[inf], IRR_OBJ[inf]);
    }
    const [pl, g] = pick(PLACES), [st, p] = pick(SUBJ);
    const c = { m: 'au', f: 'à la', v: "à l'", p: 'aux' }[g];
    const why = { m: 'à + le = au', f: 'à + la bleibt à la', v: "Vor Vokal/stummem h: à l'", p: 'à + les = aux' }[g];
    return fr('allerfaire', `Ergänze: ${cap(st)} ${IRR.aller[p]} ___ ${pl}.`, c, shuffle(['au', 'à la', "à l'", 'aux', 'à le']), why);
  };

  // ---------- futur composé
  const FUT = [['jouer', 'au foot'], ['regarder', 'un film'], ['écouter', 'de la musique'], ['chercher', 'un cadeau'], ['danser', 'à la boum'],
    ['chanter', 'une chanson'], ['travailler', 'pour le test'], ['rester', 'à la maison'], ['préparer', 'un gâteau'], ['inviter', 'des copains'],
    ['visiter', 'Paris'], ['faire', 'les devoirs'], ['prendre', 'le train'], ['acheter', 'un maillot']];
  FR.futur = () => {
    const [inf, obj] = pick(FUT), [st, p] = pick(SUBJ), when = pick(['Demain', 'Ce soir', 'Samedi', 'La semaine prochaine', 'Ce week-end']);
    const present = IRR[inf] ? IRR[inf][p] : inf === 'acheter' ? ['achète', 'achètes', 'achète', 'achetons', 'achetez', 'achètent'][p] : erForms(inf)[p];
    const c = `${IRR.aller[p]} ${inf}`;
    const other = IRR.aller[(p + 3) % 6] === IRR.aller[p] ? IRR.aller[(p + 1) % 6] : IRR.aller[(p + 3) % 6];
    return fr('futur', `Futur composé: ${when}, ${st} ___ (${inf}) ${obj}.`, c,
      [`${IRR.aller[p]} ${present}`, `${other} ${inf}`, `${IRR.être[p]} ${inf}`, present],
      `Futur composé = aller (konjugiert) + Infinitiv: ${PRON[p]} ${IRR.aller[p]} ${inf}`);
  };

  // ---------- adjective agreement
  const ADJ = [['petit', 'petite', 'petits', 'petites', 'a'], ['grand', 'grande', 'grands', 'grandes', 'a'], ['joli', 'jolie', 'jolis', 'jolies', 'a'],
    ['beau', 'belle', 'beaux', 'belles', 'a'], ['nouveau', 'nouvelle', 'nouveaux', 'nouvelles', 'a'], ['noir', 'noire', 'noirs', 'noires', 't'],
    ['vert', 'verte', 'verts', 'vertes', 't'], ['blanc', 'blanche', 'blancs', 'blanches', 't'], ['gris', 'grise', 'gris', 'grises', 't'],
    ['intéressant', 'intéressante', 'intéressants', 'intéressantes', 't'], ['content', 'contente', 'contents', 'contentes', 'p'],
    ['sportif', 'sportive', 'sportifs', 'sportives', 'p'], ['gentil', 'gentille', 'gentils', 'gentilles', 'p'], ['fort', 'forte', 'forts', 'fortes', 'p']];
  // [subject, 0 m.sg | 1 f.sg | 2 m.pl | 3 f.pl, person/thing/both]
  const NOUN_S = [['Le chien', 0, 'b'], ['Les chats', 2, 'b'], ['Hugo', 0, 'p'], ['Léa', 1, 'p'], ['Mes copains', 2, 'p'], ['Mes copines', 3, 'p'],
    ['Les filles', 3, 'p'], ['Le prof', 0, 'p'], ['La maison', 1, 't'], ['Le stade', 0, 't'], ['La ville', 1, 't'], ['Les vélos', 2, 't'],
    ['Les voitures', 3, 't'], ['Les livres', 2, 't'], ['La voiture', 1, 't'], ['Le livre', 0, 't']];
  const FORM_DE = ['männlich Einzahl', 'weiblich Einzahl', 'männlich Mehrzahl', 'weiblich Mehrzahl'];
  FR.adjectifs = () => {
    const [subj, f, kind] = pick(NOUN_S);
    const a = pick(ADJ.filter(x => x[4] === 'a' || kind === 'b' || x[4] === kind));
    const c = a[f];
    return fr('adjectifs', `Ergänze: ${subj} ${f >= 2 ? 'sont' : 'est'} ___. (${a[0]})`, c, a.slice(0, 4),
      `${subj} → ${FORM_DE[f]} → ${c} (weiblich meist +e, Mehrzahl +s)`);
  };

  // ---------- partitive article
  const FOOD = [['pain', 'm'], ['fromage', 'm'], ['lait', 'm'], ['chocolat', 'm'], ["jus d'orange", 'm'], ['poulet', 'm'],
    ['salade', 'f'], ['confiture', 'f'], ['soupe', 'f'], ['viande', 'f'], ['pizza', 'f'], ['limonade', 'f'],
    ['eau', 'v'], ['huile', 'v'], ['frites', 'p'], ['pâtes', 'p'], ['céréales', 'p'], ['fraises', 'p']];
  FR.partitif = () => {
    const [food, g] = pick(FOOD);
    if (Math.random() < 0.3 && g !== 'p') {
      const c = g === 'v' ? "d'" : 'de';
      const frame = pick([`Je ne prends pas ___ ${food}.`, `Il n'y a pas ___ ${food}.`, `Nous n'achetons pas ___ ${food}.`]);
      return fr('partitif', `Ergänze: ${frame}`, c, [c === 'de' ? "d'" : 'de', 'du', 'de la', 'des'], 'Nach ne … pas steht nur de (vor Vokal d\').');
    }
    const c = { m: 'du', f: 'de la', v: "de l'", p: 'des' }[g];
    const frame = pick([`Je prends ___ ${food}.`, `Tu veux ___ ${food}${NB}?`, `Il y a ___ ${food}.`, `Nous achetons ___ ${food}.`]);
    return fr('partitif', `Ergänze: ${frame}`, c, ['du', 'de la', "de l'", 'des'], 'Teilungsartikel: du (m), de la (f), de l\' (Vokal), des (Mehrzahl)');
  };

  SUBJECTS.franzoesisch = {
    label: 'Französisch', icon: '🇫🇷', gen: FR, topics: {
      etre: 'être', articles: 'Artikel (le/la/l\'/les, un/une/des)', er: 'Verben auf -er', nombres: 'Zahlen 0–20', nombres3: 'Zahlen 21–69',
      avoir: 'avoir', possessifs: 'mon/ma/mes …', negation: 'Verneinung ne … pas', questions: 'Fragewörter',
      allerfaire: 'aller, faire, au/à la', heure: 'Uhrzeit & Wochentage', futur: 'Futur composé', nombres2: 'Zahlen 70–100',
      adjectifs: 'Adjektive (Angleichung)', verbes: 'prendre, vouloir, pouvoir', partitif: 'du, de la, des',
    },
  };

  // ---------- Mathe: Zinsen, Daten & Zufall
  MATHE.zinsen = () => {
    const K = pick([200, 400, 500, 600, 800, 1000, 1200, 1500, 2000, 2500]), p = pick([1, 2, 3, 4, 5]), Z = K * p / 100;
    const t = rnd(0, 2);
    if (t === 0) return make('mathe', 'zinsen', pick([
      `Raphael legt ${K} € auf ein Sparkonto. Zinssatz ${p} %. Wie viele Zinsen bekommt er nach einem Jahr?`,
      `Kapital ${K} €, Zinssatz ${p} %. Wie hoch sind die Jahreszinsen?`]), `${fmt(Z)} €`,
      nums(Z, [Z * 10, K / p, Z + p, K + Z], { pos: true }).map(x => `${x} €`), `Z = K · p / 100 = ${K} · ${p} / 100 = ${fmt(Z)} €`);
    if (t === 1) return make('mathe', 'zinsen', `${K} € bringen in einem Jahr ${fmt(Z)} € Zinsen. Wie hoch ist der Zinssatz?`, `${p} %`,
      nums(p, [p * 10, p + 1, p - 1, Z], { pos: true }).map(x => `${x} %`), `p = Z / K · 100 = ${fmt(Z)} / ${K} · 100 = ${p} %`);
    return make('mathe', 'zinsen', `Bei ${p} % Zinssatz gibt es ${fmt(Z)} € Zinsen im Jahr. Wie groß ist das Kapital?`, `${K} €`,
      nums(K, [K / 10, K * 2, Z * p, K + 100], { pos: true }).map(x => `${x} €`), `K = Z · 100 / p = ${fmt(Z)} · 100 / ${p} = ${K} €`);
  };
  MATHE.daten = () => {
    const t = rnd(0, 3);
    if (t === 3) {
      const a = rnd(1, 6), b = rnd(2, 7), n = a + b;
      return make('mathe', 'daten', `In einem Beutel sind ${a} grüne und ${b} weiße Kugeln. Wie groß ist die Wahrscheinlichkeit, eine grüne zu ziehen?`,
        frac(a, n), [frac(a, b), frac(b, n), frac(1, n), frac(a + 1, n + 1)], `günstige / mögliche = ${a}/${n}`);
    }
    let xs;
    do { xs = Array.from({ length: 5 }, () => rnd(0, 6)); } while (t === 0 && xs.reduce((s, x) => s + x, 0) % 5);
    const sorted = [...xs].sort((a, b) => a - b), sum = xs.reduce((s, x) => s + x, 0);
    const list = xs.join(', ');
    if (t === 0) return make('mathe', 'daten', `Gladbach-Tore in 5 Spielen: ${list}. Wie groß ist der Mittelwert?`, fmt(sum / 5),
      nums(sum / 5, [sorted[2], sum, sorted[4] - sorted[0], sum / 4]), `Summe ${sum} : 5 = ${fmt(sum / 5)}`);
    if (t === 1) return make('mathe', 'daten', `Gladbach-Tore in 5 Spielen: ${list}. Wie groß ist der Median (Zentralwert)?`, fmt(sorted[2]),
      nums(sorted[2], [xs[2], sum / 5, sorted[4] - sorted[0], sorted[1]]), `Sortiert: ${sorted.join(', ')} → der mittlere Wert ist ${sorted[2]}`);
    return make('mathe', 'daten', `Gladbach-Tore in 5 Spielen: ${list}. Wie groß ist die Spannweite?`, fmt(sorted[4] - sorted[0]),
      nums(sorted[4] - sorted[0], [sorted[4], sorted[4] + sorted[0], sorted[2]]), `größter − kleinster Wert = ${sorted[4]} − ${sorted[0]}`);
  };
  SUBJECTS.mathe.topics.zinsen = 'Zinsrechnung';
  SUBJECTS.mathe.topics.daten = 'Daten & Zufall';
})();
