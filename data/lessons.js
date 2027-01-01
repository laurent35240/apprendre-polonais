// @ts-check
/* =====================================================================
   CONTENU DES LEÇONS — Français → Polonais (style Assimil)
   ---------------------------------------------------------------------
   ⚠️  À RELIRE (idéalement avec une personne polonophone).
   Pour AJOUTER une leçon : copie un bloc { ... } et incrémente `order`.
   Pour CORRIGER : édite le texte, les champs `pl` / `fr`. Aucun code à toucher.

   Schéma d'un item :
     id            identifiant unique (sert au suivi de progression)
     pl            polonais
     fr            français
     ipa           (optionnel) aide de prononciation
     example       (optionnel) { pl, fr }
   ===================================================================== */

/** @type {Lesson[]} */
export const POLISH_LESSONS = [
  /* ================================ 1 ================================ */
  {
    id: "lesson-01",
    order: 1,
    title: "Cześć ! Les premiers mots",
    theme: "salutations",
    mascotIntro:
      "Żubr le bison te souhaite la bienvenue ! On commence tout doux : dire bonjour sans se mordre la langue. 🦬",
    grammarNotes: [
      {
        id: "g-01-1",
        title: "Pas d'articles en polonais",
        explanationFr:
          "Bonne nouvelle : le polonais n'a NI « le/la/les » NI « un/une ». « kot » veut dire aussi bien « un chat » que « le chat ». Un souci de moins !",
        examples: [
          { pl: "kot", fr: "un chat / le chat", note: "aucun article" },
          { pl: "dom", fr: "une maison / la maison" }
        ]
      },
      {
        id: "g-01-2",
        title: "Les sons qui piquent : cz, sz, ć, ś",
        explanationFr:
          "cz = « tch » (dur), ć/ci = « tch » (mou, mouillé). sz = « ch » (dur), ś/si = « ch » (mou). Le « ł » se prononce comme le « w » anglais (well).",
        examples: [
          { pl: "cześć", fr: "salut", note: "≈ « tchechtch »" },
          { pl: "dobrze", fr: "bien", note: "« rz » ≈ « j » de jour" }
        ]
      }
    ],
    vocabulary: [
      { id: "v-01-czesc", pl: "cześć", fr: "salut", category: "salutation",
        example: { pl: "Cześć, jak się masz?", fr: "Salut, comment vas-tu ?" } },
      { id: "v-01-dziendobry", pl: "dzień dobry", fr: "bonjour", category: "salutation" },
      { id: "v-01-dobrywieczor", pl: "dobry wieczór", fr: "bonsoir", category: "salutation" },
      { id: "v-01-dobranoc", pl: "dobranoc", fr: "bonne nuit", category: "salutation" },
      { id: "v-01-dowidzenia", pl: "do widzenia", fr: "au revoir", category: "salutation" },
      { id: "v-01-tak", pl: "tak", fr: "oui", category: "base" },
      { id: "v-01-nie", pl: "nie", fr: "non", category: "base" },
      { id: "v-01-dziekuje", pl: "dziękuję", fr: "merci", category: "politesse",
        example: { pl: "Dziękuję bardzo!", fr: "Merci beaucoup !" } },
      { id: "v-01-prosze", pl: "proszę", fr: "s'il te/vous plaît / je t'en prie", category: "politesse",
        example: { pl: "Proszę, to dla ciebie.", fr: "Tiens, c'est pour toi." } },
      { id: "v-01-przepraszam", pl: "przepraszam", fr: "pardon / excuse-moi", category: "politesse",
        example: { pl: "Przepraszam, nie wiem.", fr: "Pardon, je ne sais pas." } }
    ],
    sentences: [
      { id: "s-01-1", pl: "Cześć, jak się masz?", fr: "Salut, comment vas-tu ?", grammarFocus: "g-01-2",
        wordBank: ["Cześć", "jak", "się", "masz", "jestem", "dzień"] },
      { id: "s-01-2", pl: "Dzień dobry, dziękuję.", fr: "Bonjour, merci.", grammarFocus: "g-01-1",
        wordBank: ["Dzień", "dobry", "dziękuję", "dobranoc", "proszę"] },
      { id: "s-01-3", pl: "Tak, proszę.", fr: "Oui, s'il te plaît.", grammarFocus: "g-01-1",
        wordBank: ["Tak", "proszę", "nie", "dobry"] },
      { id: "s-01-4", pl: "Przepraszam, do widzenia.", fr: "Pardon, au revoir.", grammarFocus: "g-01-2",
        wordBank: ["Przepraszam", "do", "widzenia", "dobranoc", "dziękuję"] }
    ],
    dialogues: [
      {
        id: "d-01-1",
        title: "Première rencontre",
        lines: [
          { who: "A", pl: "Cześć, jak się masz?", fr: "Salut, comment vas-tu ?" },
          { who: "B", pl: "Dobrze, dziękuję. A ty?", fr: "Bien, merci. Et toi ?" },
          { who: "A", pl: "Dobrze! Proszę, to dla ciebie.", fr: "Bien ! Tiens, c'est pour toi." },
          { who: "B", pl: "Dziękuję bardzo!", fr: "Merci beaucoup !",
            target: true, wordBank: ["Dziękuję", "bardzo", "dobrze", "proszę"] }
        ]
      }
    ]
  },

  /* ================================ 2 ================================ */
  {
    id: "lesson-02",
    order: 2,
    title: "Se présenter — le verbe być (être)",
    theme: "présentation",
    mascotIntro:
      "« Qui es-tu, humain ? » demande Żubr. Aujourd'hui : dire qui on est. Spoiler : le verbe « być » va devenir ton meilleur ami.",
    grammarNotes: [
      {
        id: "g-02-1",
        title: "Le verbe być (être) au présent",
        explanationFr:
          "ja jestem (je suis), ty jesteś (tu es), on/ona jest (il/elle est), my jesteśmy (nous sommes), wy jesteście (vous êtes), oni/one są (ils/elles sont).",
        examples: [
          { pl: "Jestem Francuzem.", fr: "Je suis français.", note: "homme" },
          { pl: "Jestem Francuzką.", fr: "Je suis française.", note: "femme" }
        ]
      },
      {
        id: "g-02-2",
        title: "On omet souvent le pronom",
        explanationFr:
          "La terminaison du verbe indique déjà la personne, donc « ja », « ty »… sont souvent omis. « Jestem » suffit pour dire « je suis ».",
        examples: [
          { pl: "Nazywam się Laurent.", fr: "Je m'appelle Laurent." },
          { pl: "Mam trzydzieści lat.", fr: "J'ai trente ans." }
        ]
      }
    ],
    vocabulary: [
      { id: "v-02-jestem", pl: "jestem", fr: "je suis", category: "verbe",
        example: { pl: "Jestem w domu.", fr: "Je suis à la maison." } },
      { id: "v-02-jestes", pl: "jesteś", fr: "tu es", category: "verbe",
        example: { pl: "Jesteś bardzo miły.", fr: "Tu es très gentil." } },
      { id: "v-02-jest", pl: "jest", fr: "il/elle est", category: "verbe",
        example: { pl: "Ona jest z Polski.", fr: "Elle vient de Pologne." } },
      { id: "v-02-nazywamsie", pl: "nazywam się", fr: "je m'appelle", category: "présentation",
        example: { pl: "Nazywam się Anna Nowak.", fr: "Je m'appelle Anna Nowak." } },
      { id: "v-02-jakmaszimie", pl: "Jak masz na imię?", fr: "Comment t'appelles-tu ?", category: "présentation" },
      { id: "v-02-milomi", pl: "miło mi", fr: "enchanté(e)", category: "présentation" },
      { id: "v-02-skadjestes", pl: "Skąd jesteś?", fr: "D'où viens-tu ?", category: "présentation" },
      { id: "v-02-francja", pl: "Francja", fr: "la France", category: "pays" },
      { id: "v-02-polska", pl: "Polska", fr: "la Pologne", category: "pays" },
      { id: "v-02-mowie", pl: "mówię", fr: "je parle", category: "verbe",
        example: { pl: "Mówię trochę po polsku.", fr: "Je parle un peu polonais." } }
    ],
    sentences: [
      { id: "s-02-1", pl: "Cześć, jestem Laurent.", fr: "Salut, je suis Laurent.", grammarFocus: "g-02-1",
        wordBank: ["Cześć", "jestem", "Laurent", "jesteś", "jest"] },
      { id: "s-02-2", pl: "Jak masz na imię?", fr: "Comment t'appelles-tu ?", grammarFocus: "g-02-2",
        wordBank: ["Jak", "masz", "na", "imię", "mam", "jestem"] },
      { id: "s-02-3", pl: "Miło mi, jestem z Francji.", fr: "Enchanté, je viens de France.", grammarFocus: "g-02-1",
        wordBank: ["Miło", "mi", "jestem", "z", "Francji", "jesteś", "Francja"] },
      { id: "s-02-4", pl: "Mówię trochę po polsku.", fr: "Je parle un peu polonais.", grammarFocus: "g-02-2",
        wordBank: ["Mówię", "trochę", "po", "polsku", "mówisz", "polski"] }
    ],
    dialogues: [
      {
        id: "d-02-1",
        title: "Faire connaissance",
        lines: [
          { who: "A", pl: "Cześć! Jak masz na imię?", fr: "Salut ! Comment t'appelles-tu ?" },
          { who: "B", pl: "Nazywam się Anna. A ty?", fr: "Je m'appelle Anna. Et toi ?" },
          { who: "A", pl: "Jestem Laurent. Skąd jesteś?", fr: "Je suis Laurent. D'où viens-tu ?" },
          { who: "B", pl: "Jestem z Polski.", fr: "Je viens de Pologne.",
            target: true, wordBank: ["Jestem", "z", "Polski", "jest", "Polska"] }
        ]
      }
    ]
  },

  /* ======================= Pronoms (nominatif) ============= */
  {
    id: "lesson-61",
    order: 3,
    title: "Les pronoms personnels — ja, ty, on…",
    theme: "pronoms",
    mascotIntro:
      "« Ja, ty, on, ona… » Żubr te présente toute la troupe des pronoms — ceux qu'on a discrètement laissés de côté au chapitre précédent. 🎭",
    grammarNotes: [
      {
        id: "g-61-1",
        title: "Les pronoms personnels au nominatif",
        explanationFr:
          "ja (je), ty (tu), on (il), ona (elle), ono (il/elle, pour un nom neutre comme « dziecko »), my (nous), wy (vous), oni (ils, dès qu'un groupe compte au moins un homme), one (elles, pour un groupe de femmes, d'enfants, d'animaux ou de choses).",
        examples: [
          { pl: "To jest dziecko. Ono śpi.", fr: "C'est un enfant. Il/Elle dort.", note: "nom neutre → ono" },
          { pl: "Oni grają, a one śpiewają.", fr: "Ils jouent, et elles chantent.", note: "oni ≠ one" }
        ]
      },
      {
        id: "g-61-2",
        title: "Pourquoi le pronom redevient nécessaire",
        explanationFr:
          "On l'a vu précédemment : le pronom est souvent omis, la terminaison du verbe suffit. Mais à la 3e personne du singulier, on/ona/ono partagent la même forme (« jest ») — seul le pronom distingue alors le genre.",
        examples: [
          { pl: "On jest wysoki, a ona jest niska.", fr: "Il est grand, elle est petite." },
          { pl: "Oni są zajęci, a one są wolne.", fr: "Ils sont occupés, elles sont libres." }
        ]
      }
    ],
    vocabulary: [
      { id: "v-61-ja", pl: "ja", fr: "je / moi", category: "pronom",
        example: { pl: "To ja!", fr: "C'est moi !" } },
      { id: "v-61-ty", pl: "ty", fr: "tu / toi", category: "pronom",
        example: { pl: "A ty, skąd jesteś?", fr: "Et toi, d'où viens-tu ?" } },
      { id: "v-61-on", pl: "on", fr: "il (masculin)", category: "pronom",
        example: { pl: "On jest z Francji.", fr: "Il vient de France." } },
      { id: "v-61-ona", pl: "ona", fr: "elle (féminin)", category: "pronom",
        example: { pl: "Ona ma na imię Ewa.", fr: "Elle s'appelle Ewa." } },
      { id: "v-61-ono", pl: "ono", fr: "il/elle (neutre)", category: "pronom",
        example: { pl: "To jest dziecko. Ono śpi.", fr: "C'est un enfant. Il/Elle dort." } },
      { id: "v-61-my", pl: "my", fr: "nous", category: "pronom",
        example: { pl: "My jesteśmy z Polski.", fr: "Nous, nous venons de Pologne." } },
      { id: "v-61-wy", pl: "wy", fr: "vous (pluriel)", category: "pronom",
        example: { pl: "Skąd wy jesteście?", fr: "D'où venez-vous ? (à des amis)" } },
      { id: "v-61-oni", pl: "oni", fr: "ils (groupe avec au moins un homme)", category: "pronom",
        example: { pl: "Oni grają w piłkę.", fr: "Ils jouent au foot." } },
      { id: "v-61-one", pl: "one", fr: "elles (groupe de femmes, enfants, choses)", category: "pronom",
        example: { pl: "One są w szkole.", fr: "Elles sont à l'école." } }
    ],
    sentences: [
      { id: "s-61-1", pl: "Ja jestem szczęśliwy, a ty?", fr: "Je suis heureux, et toi ?", grammarFocus: "g-61-1",
        wordBank: ["Ja", "jestem", "szczęśliwy", "a", "ty", "ona", "jesteś"] },
      { id: "s-61-2", pl: "On jest wysoki, a ona jest niska.", fr: "Il est grand, elle est petite.", grammarFocus: "g-61-1",
        wordBank: ["On", "jest", "wysoki", "a", "ona", "jest", "niska", "ono", "jestem"] },
      { id: "s-61-3", pl: "My jesteśmy w domu, a wy jesteście w pracy.", fr: "Nous sommes à la maison, et vous êtes au travail.", grammarFocus: "g-61-2",
        wordBank: ["My", "jesteśmy", "w", "domu", "a", "wy", "jesteście", "w", "pracy", "oni", "są"] },
      { id: "s-61-4", pl: "Oni są zajęci, a one są wolne.", fr: "Ils sont occupés, elles sont libres.", grammarFocus: "g-61-2",
        wordBank: ["Oni", "są", "zajęci", "a", "one", "są", "wolne", "on", "jest"] }
    ],
    dialogues: [
      {
        id: "d-61-1",
        title: "Sur la photo",
        lines: [
          { who: "A", pl: "Kto to jest?", fr: "Qui est-ce ?" },
          { who: "B", pl: "To jest Ewa, a to jest Piotr.", fr: "C'est Ewa, et ça c'est Piotr." },
          { who: "A", pl: "Czy oni są z Polski?", fr: "Est-ce qu'ils viennent de Pologne ?" },
          { who: "B", pl: "Ona jest z Polski, a on jest z Francji.", fr: "Elle vient de Pologne, et lui vient de France.",
            target: true, wordBank: ["Ona", "jest", "z", "Polski", "a", "on", "jest", "z", "Francji", "oni", "są"] }
        ]
      }
    ]
  },

  /* ======================= Pays et nationalités ============ */
  {
    id: "lesson-51",
    order: 4,
    title: "Les pays et les nationalités",
    theme: "pays",
    mascotIntro:
      "Żubr est né en Pologne, mais il a des amis dans plein de pays. D'où viens-tu, toi ? 🌍",
    grammarNotes: [
      {
        id: "g-51-1",
        title: "D'où viens-tu ? « z » + le pays",
        explanationFr:
          "« Skąd jesteś? » (d'où viens-tu ?) se répond avec « z » + le pays dans une forme spéciale : z Polski, z Francji, z Niemiec, z Włoch. Retiens ces formes telles quelles pour l'instant — la règle complète (le génitif) est expliquée plus loin dans le parcours.",
        examples: [
          { pl: "Jestem z Polski.", fr: "Je viens de Pologne." },
          { pl: "Ona jest z Niemiec.", fr: "Elle vient d'Allemagne." }
        ]
      },
      {
        id: "g-51-2",
        title: "La nationalité s'accorde en genre",
        explanationFr:
          "Le nom de nationalité change selon qu'on parle d'un homme ou d'une femme : Polak/Polka, Niemiec/Niemka, Włoch/Włoszka, Amerykanin/Amerykanka (et Francuz/Francuzka, déjà vu).",
        examples: [
          { pl: "Mój kolega jest Włochem.", fr: "Mon copain est italien.", note: "Włoch → Włochem" },
          { pl: "Moja siostra jest Amerykanką.", fr: "Ma sœur est américaine.", note: "Amerykanka → Amerykanką" }
        ]
      }
    ],
    vocabulary: [
      { id: "v-51-niemcy", pl: "Niemcy", fr: "l'Allemagne", category: "pays" },
      { id: "v-51-wlochy", pl: "Włochy", fr: "l'Italie", category: "pays" },
      { id: "v-51-hiszpania", pl: "Hiszpania", fr: "l'Espagne", category: "pays" },
      { id: "v-51-anglia", pl: "Anglia", fr: "l'Angleterre", category: "pays" },
      { id: "v-51-stanyzjednoczone", pl: "Stany Zjednoczone", fr: "les États-Unis", category: "pays" },
      { id: "v-51-polak", pl: "Polak", fr: "le Polonais", category: "nationalité" },
      { id: "v-51-polka", pl: "Polka", fr: "la Polonaise", category: "nationalité" },
      { id: "v-51-niemiec", pl: "Niemiec", fr: "l'Allemand", category: "nationalité" },
      { id: "v-51-niemka", pl: "Niemka", fr: "l'Allemande", category: "nationalité" },
      { id: "v-51-wloch", pl: "Włoch", fr: "l'Italien", category: "nationalité" },
      { id: "v-51-wloszka", pl: "Włoszka", fr: "l'Italienne", category: "nationalité" },
      { id: "v-51-amerykanin", pl: "Amerykanin", fr: "l'Américain", category: "nationalité" }
    ],
    sentences: [
      { id: "s-51-1", pl: "Jestem z Polski.", fr: "Je viens de Pologne.", grammarFocus: "g-51-1",
        wordBank: ["Jestem", "z", "Polski", "Polska", "jesteś"] },
      { id: "s-51-2", pl: "Ona jest z Niemiec.", fr: "Elle vient d'Allemagne.", grammarFocus: "g-51-1",
        wordBank: ["Ona", "jest", "z", "Niemiec", "Niemcy", "jestem"] },
      { id: "s-51-3", pl: "Mój kolega jest Włochem.", fr: "Mon copain est italien.", grammarFocus: "g-51-2",
        wordBank: ["Mój", "kolega", "jest", "Włochem", "Włoch", "moja"] },
      { id: "s-51-4", pl: "Moja siostra jest Amerykanką.", fr: "Ma sœur est américaine.", grammarFocus: "g-51-2",
        wordBank: ["Moja", "siostra", "jest", "Amerykanką", "Amerykanin", "mój"] }
    ],
    dialogues: [
      {
        id: "d-51-1",
        title: "D'où viens-tu ?",
        lines: [
          { who: "A", pl: "Skąd jesteś?", fr: "D'où viens-tu ?" },
          { who: "B", pl: "Jestem z Niemiec.", fr: "Je viens d'Allemagne." },
          { who: "A", pl: "Czy jesteś Niemcem?", fr: "Es-tu allemand ?" },
          { who: "B", pl: "Tak, jestem Niemcem.", fr: "Oui, je suis allemand.",
            target: true, wordBank: ["Tak", "jestem", "Niemcem", "Niemiec", "jest"] }
        ]
      }
    ]
  },

  /* ================================ 3 ================================ */
  {
    id: "lesson-03",
    order: 5,
    title: "La famille — rodzina",
    theme: "famille",
    mascotIntro:
      "Żubr adore sa grande famille de bisons. Présente-lui la tienne : mama, tata, et toute la tribu !",
    grammarNotes: [
      {
        id: "g-03-1",
        title: "Les possessifs mój / moja / moje",
        explanationFr:
          "L'adjectif possessif s'accorde avec le genre du mot : mój (masculin), moja (féminin), moje (neutre). Ex : mój brat, moja siostra.",
        examples: [
          { pl: "mój brat", fr: "mon frère", note: "masculin → mój" },
          { pl: "moja siostra", fr: "ma sœur", note: "féminin → moja" }
        ]
      },
      {
        id: "g-03-2",
        title: "Genre des noms : le nerf de la guerre",
        explanationFr:
          "En général : consonne finale → masculin (brat), -a final → féminin (mama, siostra), -o/-e final → neutre (dziecko). Ça guide tout le reste !",
        examples: [
          { pl: "tata", fr: "papa", note: "en -a mais… masculin (exception !)" },
          { pl: "dziecko", fr: "enfant", note: "neutre" }
        ]
      }
    ],
    vocabulary: [
      { id: "v-03-rodzina", pl: "rodzina", fr: "la famille", category: "famille" },
      { id: "v-03-mama", pl: "mama", fr: "maman", category: "famille" },
      { id: "v-03-tata", pl: "tata", fr: "papa", category: "famille" },
      { id: "v-03-brat", pl: "brat", fr: "le frère", category: "famille" },
      { id: "v-03-siostra", pl: "siostra", fr: "la sœur", category: "famille" },
      { id: "v-03-syn", pl: "syn", fr: "le fils", category: "famille" },
      { id: "v-03-corka", pl: "córka", fr: "la fille (enfant)", category: "famille" },
      { id: "v-03-dziecko", pl: "dziecko", fr: "l'enfant", category: "famille" },
      { id: "v-03-zona", pl: "żona", fr: "l'épouse", category: "famille" },
      { id: "v-03-maz", pl: "mąż", fr: "le mari", category: "famille" },
      { id: "v-03-babcia", pl: "babcia", fr: "la grand-mère", category: "famille" },
      { id: "v-03-dziadek", pl: "dziadek", fr: "le grand-père", category: "famille" },
      { id: "v-03-rodzice", pl: "rodzice", fr: "les parents", category: "famille",
        example: { pl: "Moi rodzice mieszkają w Polsce.", fr: "Mes parents habitent en Pologne." } }
    ],
    sentences: [
      { id: "s-03-1", pl: "To jest moja rodzina.", fr: "Voici ma famille.", grammarFocus: "g-03-1", clozeWord: "moja",
        wordBank: ["To", "jest", "moja", "rodzina", "mój", "rodzinę"] },
      { id: "s-03-2", pl: "Mój brat ma na imię Piotr.", fr: "Mon frère s'appelle Piotr.", grammarFocus: "g-03-1", clozeWord: "Mój",
        wordBank: ["Mój", "brat", "ma", "na", "imię", "Piotr", "moja", "masz"] },
      { id: "s-03-3", pl: "Moja żona jest Polką.", fr: "Ma femme est polonaise.", grammarFocus: "g-03-2", clozeWord: "Moja",
        wordBank: ["Moja", "żona", "jest", "Polką", "mój", "Polak"] },
      { id: "s-03-4", pl: "Mam dwoje dzieci.", fr: "J'ai deux enfants.", grammarFocus: "g-03-2",
        wordBank: ["Mam", "dwoje", "dzieci", "dziecko", "dwa"] }
    ],
    dialogues: [
      {
        id: "d-03-1",
        title: "L'album de famille",
        lines: [
          { who: "A", pl: "Kto to jest?", fr: "Qui est-ce ?" },
          { who: "B", pl: "To jest moja siostra.", fr: "C'est ma sœur." },
          { who: "A", pl: "A to jest twój brat?", fr: "Et ça, c'est ton frère ?" },
          { who: "B", pl: "Tak, to jest mój brat.", fr: "Oui, c'est mon frère.",
            target: true, wordBank: ["Tak", "to", "jest", "mój", "brat", "moja", "moje"] }
        ]
      }
    ]
  },

  /* ================================ 4 ================================ */
  {
    id: "lesson-04",
    order: 11,
    title: "Les nombres et l'âge — liczby",
    theme: "nombres",
    mascotIntro:
      "Żubr compte ses sabots : jeden, dwa… puis il s'emmêle. Aide-le à compter jusqu'à dix (et au-delà) !",
    grammarNotes: [
      {
        id: "g-04-1",
        title: "Compter de 1 à 10",
        explanationFr:
          "jeden (1), dwa (2), trzy (3), cztery (4), pięć (5), sześć (6), siedem (7), osiem (8), dziewięć (9), dziesięć (10).",
        examples: [
          { pl: "pięć kotów", fr: "cinq chats" },
          { pl: "dziesięć złotych", fr: "dix zlotys" }
        ]
      },
      {
        id: "g-04-2",
        title: "Dire son âge : mam … lat / lata",
        explanationFr:
          "On utilise « mam » (j'ai) + le nombre. Attention : « rok » (1 an), « lata » (2-4 ans : dwa/trzy/cztery lata), « lat » (5 ans et +, et 11-14).",
        examples: [
          { pl: "Mam trzy lata.", fr: "J'ai trois ans." },
          { pl: "Mam pięć lat.", fr: "J'ai cinq ans." }
        ]
      }
    ],
    vocabulary: [
      { id: "v-04-jeden", pl: "jeden", fr: "un (1)", category: "nombre" },
      { id: "v-04-dwa", pl: "dwa", fr: "deux (2)", category: "nombre" },
      { id: "v-04-trzy", pl: "trzy", fr: "trois (3)", category: "nombre" },
      { id: "v-04-cztery", pl: "cztery", fr: "quatre (4)", category: "nombre" },
      { id: "v-04-piec", pl: "pięć", fr: "cinq (5)", category: "nombre" },
      { id: "v-04-szesc", pl: "sześć", fr: "six (6)", category: "nombre" },
      { id: "v-04-siedem", pl: "siedem", fr: "sept (7)", category: "nombre" },
      { id: "v-04-osiem", pl: "osiem", fr: "huit (8)", category: "nombre" },
      { id: "v-04-dziewiec", pl: "dziewięć", fr: "neuf (9)", category: "nombre" },
      { id: "v-04-dziesiec", pl: "dziesięć", fr: "dix (10)", category: "nombre" },
      { id: "v-04-ile", pl: "ile", fr: "combien", category: "question" },
      { id: "v-04-rok", pl: "rok", fr: "an / année", category: "temps" }
    ],
    sentences: [
      { id: "s-04-1", pl: "Ile masz lat?", fr: "Quel âge as-tu ?", grammarFocus: "g-04-2", clozeWord: "lat",
        wordBank: ["Ile", "masz", "lat", "mam", "rok"] },
      { id: "s-04-2", pl: "Mam czterdzieści lat.", fr: "J'ai quarante ans.", grammarFocus: "g-04-2", clozeWord: "lat",
        wordBank: ["Mam", "czterdzieści", "lat", "lata", "masz"] },
      { id: "s-04-3", pl: "Mam troje dzieci.", fr: "J'ai trois enfants.", grammarFocus: "g-04-1",
        wordBank: ["Mam", "troje", "dzieci", "dziecko", "trzy"] },
      { id: "s-04-4", pl: "Moja córka ma pięć lat.", fr: "Ma fille a cinq ans.", grammarFocus: "g-04-2", clozeWord: "lat",
        wordBank: ["Moja", "córka", "ma", "pięć", "lat", "lata", "mój"] }
    ],
    dialogues: [
      {
        id: "d-04-1",
        title: "Quel âge a-t-il ?",
        lines: [
          { who: "A", pl: "Masz dzieci?", fr: "Tu as des enfants ?" },
          { who: "B", pl: "Tak, mam dwoje dzieci.", fr: "Oui, j'ai deux enfants." },
          { who: "A", pl: "Ile lat ma twój syn?", fr: "Quel âge a ton fils ?" },
          { who: "B", pl: "Mój syn ma cztery lata.", fr: "Mon fils a quatre ans.",
            target: true, wordBank: ["Mój", "syn", "ma", "cztery", "lata", "lat", "rok"] }
        ]
      }
    ]
  },

  /* ================================ 5 ================================ */
  {
    id: "lesson-22",
    order: 12,
    title: "Les nombres de 11 à 20 — jedenaście do dwadzieścia",
    theme: "nombres",
    mascotIntro:
      "Żubr a appris à compter jusqu'à dix… mais voilà un troupeau de onze bisons ! Il faut continuer !",
    grammarNotes: [
      {
        id: "g-22-1",
        title: "Compter de 11 à 19",
        explanationFr:
          "En polonais, 11 se dit jedenaście (forme spéciale). De 12 à 19, on ajoute -naście à la racine : dwanaście (12), trzynaście (13), czternaście (14), piętnaście (15), szesnaście (16), siedemnaście (17), osiemnaście (18), dziewiętnaście (19).",
        examples: [
          { pl: "Mam piętnaście lat.", fr: "J'ai quinze ans." },
          { pl: "Jest szesnaście stopni.", fr: "Il fait seize degrés." }
        ]
      },
      {
        id: "g-22-2",
        title: "Rok / lata / lat avec 11-20",
        explanationFr:
          "Les nombres 11 à 20 utilisent toujours la forme « lat » (génitif pluriel). Mam jedenaście lat, mam dwadzieścia lat. Seules les dizaines + 2/3/4 reprennent « lata » (ex: dwadzieścia dwa lata).",
        examples: [
          { pl: "Mam osiemnaście lat.", fr: "J'ai dix-huit ans." },
          { pl: "Ma dwanaście lat.", fr: "Il/elle a douze ans." }
        ]
      }
    ],
    vocabulary: [
      { id: "v-22-jedenascie", pl: "jedenaście", fr: "onze (11)", category: "nombre" },
      { id: "v-22-dwanascie", pl: "dwanaście", fr: "douze (12)", category: "nombre" },
      { id: "v-22-trzynascie", pl: "trzynaście", fr: "treize (13)", category: "nombre" },
      { id: "v-22-czternascie", pl: "czternaście", fr: "quatorze (14)", category: "nombre" },
      { id: "v-22-pietnascie", pl: "piętnaście", fr: "quinze (15)", category: "nombre" },
      { id: "v-22-szesnascie", pl: "szesnaście", fr: "seize (16)", category: "nombre" },
      { id: "v-22-siedemnascie", pl: "siedemnaście", fr: "dix-sept (17)", category: "nombre" },
      { id: "v-22-osiemnascie", pl: "osiemnaście", fr: "dix-huit (18)", category: "nombre" },
      { id: "v-22-dziewietnascie", pl: "dziewiętnaście", fr: "dix-neuf (19)", category: "nombre" },
      { id: "v-22-dwadziescia", pl: "dwadzieścia", fr: "vingt (20)", category: "nombre" },
      { id: "v-22-stopni", pl: "stopni", fr: "degrés", category: "mesure",
        example: { pl: "Jest pięć stopni.", fr: "Il fait cinq degrés." } },
      { id: "v-22-zlotych", pl: "złotych", fr: "zlotys (devise polonaise)", category: "argent",
        example: { pl: "To kosztuje dziesięć złotych.", fr: "Ça coûte dix zlotys." } }
    ],
    sentences: [
      { id: "s-22-1", pl: "Mam osiemnaście lat.", fr: "J'ai dix-huit ans.", grammarFocus: "g-22-2", clozeWord: "lat",
        wordBank: ["Mam", "osiemnaście", "lat", "lata", "masz"] },
      { id: "s-22-2", pl: "Ile masz lat?", fr: "Quel âge as-tu ?", grammarFocus: "g-22-2", clozeWord: "lat",
        wordBank: ["Ile", "masz", "lat", "rok"] },
      { id: "s-22-3", pl: "To kosztuje piętnaście złotych.", fr: "Ça coûte quinze zlotys.", grammarFocus: "g-22-1",
        wordBank: ["To", "kosztuje", "piętnaście", "szesnaście", "złotych"] },
      { id: "s-22-4", pl: "Jest dwadzieścia stopni.", fr: "Il fait vingt degrés.", grammarFocus: "g-22-1",
        wordBank: ["Jest", "dwadzieścia", "dwanaście", "stopni"] }
    ],
    dialogues: [
      {
        id: "d-22-1",
        title: "Au café",
        lines: [
          { who: "A", pl: "Dzień dobry! Ile kosztuje kawa?", fr: "Bonjour ! Combien coûte un café ?" },
          { who: "B", pl: "Kawa kosztuje dwanaście złotych.", fr: "Le café coûte douze zlotys." },
          { who: "A", pl: "A ile kosztuje herbata?", fr: "Et combien coûte un thé ?" },
          { who: "B", pl: "Herbata kosztuje jedenaście złotych.", fr: "Le thé coûte onze zlotys.",
            target: true, wordBank: ["Herbata", "kosztuje", "jedenaście", "złotych", "jeden", "złoty"] }
        ]
      }
    ]
  },

  /* ================================ 6 ================================ */
  {
    id: "lesson-23",
    order: 13,
    title: "Les dizaines et grands nombres — od dwudziestu do stu",
    theme: "nombres",
    mascotIntro:
      "Żubr veut savoir combien de personnes vivent à Varsovie. Un, deux… Il faut apprendre à compter plus grand !",
    grammarNotes: [
      {
        id: "g-23-1",
        title: "Les dizaines de 30 à 100",
        explanationFr:
          "trzydzieści (30), czterdzieści (40), pięćdziesiąt (50), sześćdziesiąt (60), siedemdziesiąt (70), osiemdziesiąt (80), dziewięćdziesiąt (90), sto (100). Terminaisons variables : -dzieści pour 30 et 40, -dziesiąt pour 50 à 90.",
        examples: [
          { pl: "Mam czterdzieści lat.", fr: "J'ai quarante ans." },
          { pl: "To kosztuje pięćdziesiąt złotych.", fr: "Ça coûte cinquante zlotys." }
        ]
      },
      {
        id: "g-23-2",
        title: "Nombres composés (21, 35, 47…)",
        explanationFr:
          "On juxtapose la dizaine et le chiffre : dwadzieścia dwa (22), trzydzieści pięć (35). Le dernier chiffre décide entre lata et lat : 22 → dwadzieścia dwa lata, 25 → dwadzieścia pięć lat. Piège : 21, 31, 41… prennent « lat » (dwadzieścia jeden lat). « Rok » ne s'emploie que pour 1 tout seul : jeden rok.",
        examples: [
          { pl: "Mam trzydzieści dwa lata.", fr: "J'ai trente-deux ans." },
          { pl: "Mam sześćdziesiąt pięć lat.", fr: "J'ai soixante-cinq ans." },
          { pl: "Mam dwadzieścia jeden lat.", fr: "J'ai vingt et un ans.", note: "21 → lat, jamais « rok »" }
        ]
      }
    ],
    vocabulary: [
      { id: "v-23-trzydziesci", pl: "trzydzieści", fr: "trente (30)", category: "nombre" },
      { id: "v-23-czterdziesci", pl: "czterdzieści", fr: "quarante (40)", category: "nombre" },
      { id: "v-23-piecdziesiat", pl: "pięćdziesiąt", fr: "cinquante (50)", category: "nombre" },
      { id: "v-23-szescdziesiat", pl: "sześćdziesiąt", fr: "soixante (60)", category: "nombre" },
      { id: "v-23-siedemdziesiat", pl: "siedemdziesiąt", fr: "soixante-dix (70)", category: "nombre" },
      { id: "v-23-osiemdziesiat", pl: "osiemdziesiąt", fr: "quatre-vingts (80)", category: "nombre" },
      { id: "v-23-dziewiecdziesiat", pl: "dziewięćdziesiąt", fr: "quatre-vingt-dix (90)", category: "nombre" },
      { id: "v-23-sto", pl: "sto", fr: "cent (100)", category: "nombre" },
      { id: "v-23-pol", pl: "pół", fr: "demi / moitié", category: "quantité",
        example: { pl: "Pół godziny.", fr: "Une demi-heure." } },
      { id: "v-23-okolo", pl: "około", fr: "environ / à peu près", category: "quantité",
        example: { pl: "Około trzydziestu minut.", fr: "Environ trente minutes." } },
      { id: "v-23-tysiac", pl: "tysiąc", fr: "mille", category: "nombre",
        example: { pl: "To kosztuje tysiąc złotych.", fr: "Ça coûte mille zlotys." } }
    ],
    sentences: [
      { id: "s-23-1", pl: "Mam trzydzieści pięć lat.", fr: "J'ai trente-cinq ans.", grammarFocus: "g-23-2", clozeWord: "lat",
        wordBank: ["Mam", "trzydzieści", "pięć", "cztery", "lat", "lata"] },
      { id: "s-23-2", pl: "To kosztuje czterdzieści złotych.", fr: "Ça coûte quarante zlotys.", grammarFocus: "g-23-1",
        wordBank: ["To", "kosztuje", "czterdzieści", "pięćdziesiąt", "złotych"] },
      { id: "s-23-3", pl: "Mieszka tu około stu osób.", fr: "Environ cent personnes habitent ici.", grammarFocus: "g-23-1", clozeWord: "stu",
        wordBank: ["Mieszka", "tu", "około", "stu", "dziesięciu", "osób"] },
      { id: "s-23-4", pl: "Mam dwadzieścia dwa lata.", fr: "J'ai vingt-deux ans.", grammarFocus: "g-23-2", clozeWord: "lata",
        wordBank: ["Mam", "dwadzieścia", "dwa", "dwie", "lata", "lat"] }
    ],
    dialogues: [
      {
        id: "d-23-1",
        title: "L'âge des parents",
        lines: [
          { who: "A", pl: "Ile lat ma twoja mama?", fr: "Quel âge a ta maman ?" },
          { who: "B", pl: "Mama ma sześćdziesiąt pięć lat.", fr: "Maman a soixante-cinq ans." },
          { who: "A", pl: "A twój tata?", fr: "Et ton papa ?" },
          { who: "B", pl: "Tata ma siedemdziesiąt dwa lata.", fr: "Papa a soixante-douze ans.",
            target: true, wordBank: ["Tata", "ma", "siedemdziesiąt", "dwa", "lata", "lat", "siedemnaście"] }
        ]
      }
    ]
  },

  /* ================================ 7 ================================ */
  {
    id: "lesson-05",
    order: 14,
    title: "Au restaurant — l'accusatif",
    theme: "nourriture",
    mascotIntro:
      "Żubr a faim ! Mais pour commander, il faut « transformer » les mots. Bienvenue dans le monde magique de l'accusatif. 🍽️",
    grammarNotes: [
      {
        id: "g-05-1",
        title: "L'accusatif : le cas du complément d'objet",
        explanationFr:
          "Quand un nom est l'objet direct (ce qu'on veut / mange / voit), il change de forme. Pour les noms féminins en -a → -ę. Ex : kawa → poproszę kawę. Les petits mots qui accompagnent ce nom changent aussi : ta → tę, moja → moją, twoja → twoją (Poproszę tę zupę).",
        examples: [
          { pl: "Poproszę kawę.", fr: "Un café, s'il vous plaît.", note: "kawa → kawę" },
          { pl: "Poproszę herbatę.", fr: "Un thé, s'il vous plaît.", note: "herbata → herbatę" }
        ]
      },
      {
        id: "g-05-2",
        title: "Masculin inanimé : pas de changement",
        explanationFr:
          "Les noms masculins d'objets (inanimés) ne changent PAS à l'accusatif. Ex : chleb (le pain) reste chleb. Ouf.",
        examples: [
          { pl: "Poproszę chleb.", fr: "Du pain, s'il vous plaît.", note: "chleb inchangé" },
          { pl: "Poproszę sok.", fr: "Un jus, s'il vous plaît.", note: "sok inchangé" }
        ]
      }
    ],
    vocabulary: [
      { id: "v-05-poprosze", pl: "poproszę", fr: "je voudrais (pour commander)", category: "restaurant",
        example: { pl: "Poproszę herbatę.", fr: "Un thé, s'il vous plaît. (+ accusatif)" } },
      { id: "v-05-woda", pl: "woda", fr: "l'eau", category: "nourriture" },
      { id: "v-05-kawa", pl: "kawa", fr: "le café", category: "nourriture" },
      { id: "v-05-herbata", pl: "herbata", fr: "le thé", category: "nourriture" },
      { id: "v-05-piwo", pl: "piwo", fr: "la bière", category: "nourriture" },
      { id: "v-05-chleb", pl: "chleb", fr: "le pain", category: "nourriture" },
      { id: "v-05-zupa", pl: "zupa", fr: "la soupe", category: "nourriture" },
      { id: "v-05-pierogi", pl: "pierogi", fr: "les pierogi", category: "nourriture" },
      { id: "v-05-rachunek", pl: "rachunek", fr: "l'addition", category: "restaurant" },
      { id: "v-05-smacznego", pl: "smacznego", fr: "bon appétit", category: "restaurant" }
    ],
    sentences: [
      { id: "s-05-1", pl: "Poproszę kawę.", fr: "Un café, s'il vous plaît.", grammarFocus: "g-05-1", clozeWord: "kawę",
        wordBank: ["Poproszę", "kawę", "kawa", "kawą"] },
      { id: "s-05-2", pl: "Poproszę wodę i chleb.", fr: "De l'eau et du pain, s'il vous plaît.", grammarFocus: "g-05-1", clozeWord: "wodę",
        wordBank: ["Poproszę", "wodę", "i", "chleb", "woda", "wodą"] },
      { id: "s-05-3", pl: "Poproszę rachunek.", fr: "L'addition, s'il vous plaît.", grammarFocus: "g-05-2", clozeWord: "rachunek",
        wordBank: ["Poproszę", "rachunek", "rachunku", "rachunki"] },
      { id: "s-05-4", pl: "Smacznego!", fr: "Bon appétit !", grammarFocus: "g-05-2",
        wordBank: ["Smacznego", "smaczny", "dziękuję"] }
    ],
    dialogues: [
      {
        id: "d-05-1",
        title: "La commande",
        lines: [
          { who: "A", pl: "Dzień dobry, co dla pani?", fr: "Bonjour, que désirez-vous ?" },
          { who: "B", pl: "Poproszę zupę i chleb.", fr: "Une soupe et du pain, s'il vous plaît." },
          { who: "A", pl: "A co do picia?", fr: "Et à boire ?" },
          { who: "B", pl: "Poproszę wodę i herbatę.", fr: "De l'eau et un thé, s'il vous plaît.",
            target: true, wordBank: ["Poproszę", "wodę", "i", "herbatę", "woda", "herbata"] }
        ]
      }
    ]
  },

  /* ================================ 8 ================================ */
  {
    id: "lesson-06",
    order: 21,
    title: "Les verbes du quotidien",
    theme: "verbes",
    mascotIntro:
      "Que fait Żubr de ses journées ? Il mange, il boit, il broute… Apprenons à conjuguer les verbes utiles !",
    grammarNotes: [
      {
        id: "g-06-1",
        title: "Conjuguer (3) : le modèle -ę / -isz",
        explanationFr:
          "Troisième et dernier grand modèle : ja robię, ty robisz, on/ona robi, my robimy, wy robicie, oni robią. « Je » et « ils » ressemblent au modèle de piszę, mais les autres personnes ont un i (ou un y). Lubić (lubię, lubisz), mówić (mówię, mówisz), widzieć (widzę, widzisz), spać (śpię, śpisz) et płacić (płacę, płacisz) suivent ce modèle. Les autres verbes de la leçon suivent les deux premiers : czytać → czytam, pracować → pracuję, pić → piję, pijesz.",
        examples: [
          { pl: "Co robisz?", fr: "Qu'est-ce que tu fais ?" },
          { pl: "Nic nie robię.", fr: "Je ne fais rien.", note: "double négation obligatoire !" }
        ]
      },
      {
        id: "g-06-2",
        title: "La double négation",
        explanationFr:
          "En polonais, la double négation est normale et obligatoire : « nic nie robię » (littéralement « rien ne fais »). On ne s'excuse pas, c'est la règle.",
        examples: [
          { pl: "Nic nie wiem.", fr: "Je ne sais rien." },
          { pl: "Nikt nie je.", fr: "Personne ne mange." }
        ]
      }
    ],
    vocabulary: [
      { id: "v-06-robic", pl: "robić", fr: "faire", category: "verbe",
        example: { pl: "Co robisz?", fr: "Qu'est-ce que tu fais ? (perfectif : zrobić)" } },
      { id: "v-06-miec", pl: "mieć", fr: "avoir", category: "verbe",
        example: { pl: "Mam dwa koty.", fr: "J'ai deux chats. (mam, masz)" } },
      { id: "v-06-chciec", pl: "chcieć", fr: "vouloir", category: "verbe",
        example: { pl: "Chcę spać.", fr: "Je veux dormir. (chcę, chcesz)" } },
      { id: "v-06-jesc", pl: "jeść", fr: "manger", category: "verbe",
        example: { pl: "Jem zupę.", fr: "Je mange de la soupe. (jem, jesz, oni jedzą)" } },
      { id: "v-06-pic", pl: "pić", fr: "boire", category: "verbe",
        example: { pl: "Pijesz kawę?", fr: "Tu bois du café ? (piję, pijesz)" } },
      { id: "v-06-isc", pl: "iść", fr: "aller (à pied)", category: "verbe",
        example: { pl: "Idę do domu.", fr: "Je rentre à la maison. (idę, idziesz)" } },
      { id: "v-06-czytac", pl: "czytać", fr: "lire", category: "verbe",
        example: { pl: "Czytam książkę.", fr: "Je lis un livre. (perfectif : przeczytać)" } },
      { id: "v-06-pracowac", pl: "pracować", fr: "travailler", category: "verbe",
        example: { pl: "Pracuję w domu.", fr: "Je travaille à la maison. (pracuję, pracujesz)" } },
      { id: "v-06-lubic", pl: "lubić", fr: "aimer bien", category: "verbe",
        example: { pl: "Lubię kawę.", fr: "J'aime le café." } },
      { id: "v-06-wiedziec", pl: "wiedzieć", fr: "savoir", category: "verbe",
        example: { pl: "Wiem, gdzie on jest.", fr: "Je sais où il est. (wiem, wiesz, oni wiedzą)" } },
      { id: "v-06-mowic", pl: "mówić", fr: "parler / dire", category: "verbe",
        example: { pl: "Mówisz bardzo szybko.", fr: "Tu parles très vite. (mówię, mówisz)" } },
      { id: "v-06-widziec", pl: "widzieć", fr: "voir", category: "verbe",
        example: { pl: "Nic nie widzę.", fr: "Je ne vois rien. (widzę, widzisz ; perfectif : zobaczyć)" } },
      { id: "v-06-spac", pl: "spać", fr: "dormir", category: "verbe",
        example: { pl: "Dziecko już śpi.", fr: "L'enfant dort déjà. (śpię, śpisz)" } }
    ],
    sentences: [
      { id: "s-06-1", pl: "Co robisz dzisiaj?", fr: "Qu'est-ce que tu fais aujourd'hui ?", grammarFocus: "g-06-1", clozeWord: "robisz",
        wordBank: ["Co", "robisz", "dzisiaj", "robię", "kto"] },
      { id: "s-06-2", pl: "Chcę pić kawę.", fr: "Je veux boire un café.", grammarFocus: "g-06-1",
        wordBank: ["Chcę", "pić", "kawę", "kawa", "chcesz"] },
      { id: "s-06-3", pl: "Nic nie robię.", fr: "Je ne fais rien.", grammarFocus: "g-06-2", clozeWord: "nie",
        wordBank: ["Nic", "nie", "robię", "robisz", "coś"] },
      { id: "s-06-4", pl: "Lubię czytać książki.", fr: "J'aime lire des livres.", grammarFocus: "g-06-1", clozeWord: "Lubię",
        wordBank: ["Lubię", "czytać", "książki", "czytam", "lubisz"] }
    ],
    dialogues: [
      {
        id: "d-06-1",
        title: "Rien à faire",
        lines: [
          { who: "A", pl: "Co robisz dzisiaj?", fr: "Qu'est-ce que tu fais aujourd'hui ?" },
          { who: "B", pl: "Nic nie robię. A ty?", fr: "Je ne fais rien. Et toi ?" },
          { who: "A", pl: "Czytam książkę i piję kawę. Też chcesz kawę?", fr: "Je lis un livre et je bois un café. Tu veux aussi un café ?" },
          { who: "B", pl: "Nie, dziękuję, chcę spać.", fr: "Non merci, je veux dormir.",
            target: true, wordBank: ["Nie", "dziękuję", "chcę", "spać", "śpię", "chce"] }
        ]
      }
    ],
    readings: [
      {
        id: "r-06-1",
        title: "Dzisiaj nie pracuję",
        paragraphs: [
          "Dzisiaj nie pracuję. Piję kawę i czytam książkę. Mój syn chce jeść, a moja córka chce spać.",
          "Mój mąż pije herbatę i nic nie mówi. Pytam: „Co robisz?” On mówi: „Nic nie robię. Bardzo lubię nic nie robić!”"
        ],
        questions: [
          { id: "rq-06-1-1", question: "Que veut la fille ?",
            options: ["Dormir", "Manger", "Lire"], answer: "Dormir" },
          { id: "rq-06-1-2", question: "Que fait le mari ?",
            options: ["Rien, à part boire son thé", "Il lit un livre", "Il prépare le repas"], answer: "Rien, à part boire son thé" }
        ]
      }
    ],
    productions: [
      { id: "p-06-1", prompt: "Traduis : « Nous parlons polonais. »",
        answers: ["Mówimy po polsku.", "My mówimy po polsku."],
        grammarFocus: "g-06-1", hint: "mówić suit robić : -imy" },
      { id: "p-06-2", prompt: "Traduis (un homme ou une femme) : « Je ne mange rien. »",
        answers: ["Nic nie jem.", "Nie jem nic.", "Ja nic nie jem."],
        grammarFocus: "g-06-2", hint: "double négation : nic + nie" }
    ]
  },

  /* ================================ 9 ================================ */
  {
    id: "lesson-07",
    order: 24,
    title: "La maison et le lieu — le locatif",
    theme: "maison",
    mascotIntro:
      "Où est Żubr ? Dans la forêt, dans la maison, dans la cuisine… Le cas « locatif » répond à « où ? ». 🏠",
    grammarNotes: [
      {
        id: "g-07-1",
        title: "Le locatif après « w » (dans) et « na » (sur/à)",
        explanationFr:
          "Pour dire OÙ on est, on utilise « w » ou « na » + le locatif. Féminin : le plus souvent -e, et la consonne change (szkoła → szkole, Polska → Polsce) ; -i après une consonne molle (kuchnia → kuchni) ; -y après c, cz, sz, rz, ż (praca → pracy). Masculin et neutre : -e, là aussi avec une consonne qui change (stół → stole, okno → oknie), ou -u après k, g, ch et les consonnes molles (park → parku, pokój → pokoju). « dom → domu » est une exception à retenir.",
        examples: [
          { pl: "w domu", fr: "à la maison", note: "dom → domu" },
          { pl: "w Polsce", fr: "en Pologne", note: "Polska → Polsce" },
          { pl: "w kuchni", fr: "dans la cuisine", note: "kuchnia → kuchni" },
          { pl: "na stole", fr: "sur la table", note: "stół → stole" }
        ]
      },
      {
        id: "g-07-2",
        title: "gdzie ? — où ?",
        explanationFr:
          "« gdzie » = où. La réponse utilise presque toujours le locatif avec w/na. « Gdzie jesteś? — W domu. »",
        examples: [
          { pl: "Gdzie jesteś?", fr: "Où es-tu ?" },
          { pl: "Jestem w pracy.", fr: "Je suis au travail.", note: "praca → pracy" }
        ]
      }
    ],
    vocabulary: [
      { id: "v-07-dom", pl: "dom", fr: "la maison", category: "maison" },
      { id: "v-07-mieszkanie", pl: "mieszkanie", fr: "l'appartement", category: "maison" },
      { id: "v-07-kuchnia", pl: "kuchnia", fr: "la cuisine", category: "maison" },
      { id: "v-07-lazienka", pl: "łazienka", fr: "la salle de bain", category: "maison" },
      { id: "v-07-pokoj", pl: "pokój", fr: "la pièce / chambre", category: "maison" },
      { id: "v-07-stol", pl: "stół", fr: "la table", category: "maison" },
      { id: "v-07-okno", pl: "okno", fr: "la fenêtre", category: "maison" },
      { id: "v-07-drzwi", pl: "drzwi", fr: "la porte", category: "maison" },
      { id: "v-07-gdzie", pl: "gdzie", fr: "où", category: "question",
        example: { pl: "Gdzie jest kot?", fr: "Où est le chat ?" } },
      { id: "v-07-tutaj", pl: "tutaj", fr: "ici", category: "lieu",
        example: { pl: "Mieszkam tutaj.", fr: "J'habite ici." } }
    ],
    sentences: [
      { id: "s-07-1", pl: "Gdzie jesteś?", fr: "Où es-tu ?", grammarFocus: "g-07-2", clozeWord: "Gdzie",
        wordBank: ["Gdzie", "jesteś", "jestem", "skąd"] },
      { id: "s-07-2", pl: "Jestem w domu.", fr: "Je suis à la maison.", grammarFocus: "g-07-1", clozeWord: "domu",
        wordBank: ["Jestem", "w", "domu", "dom", "na"] },
      { id: "s-07-3", pl: "Mama jest w kuchni.", fr: "Maman est dans la cuisine.", grammarFocus: "g-07-1",
        wordBank: ["Mama", "jest", "w", "kuchni", "kuchnia", "jestem"] },
      { id: "s-07-4", pl: "Mieszkam w Polsce.", fr: "J'habite en Pologne.", grammarFocus: "g-07-1", clozeWord: "Polsce",
        wordBank: ["Mieszkam", "w", "Polsce", "Polska", "mieszka"] }
    ],
    dialogues: [
      {
        id: "d-07-1",
        title: "Où êtes-vous ?",
        lines: [
          { who: "A", pl: "Halo, gdzie jesteś?", fr: "Allô, où es-tu ?" },
          { who: "B", pl: "Jestem w domu, w kuchni.", fr: "Je suis à la maison, dans la cuisine." },
          { who: "A", pl: "A gdzie jest tata?", fr: "Et où est papa ?" },
          { who: "B", pl: "Tata jest w pracy.", fr: "Papa est au travail.",
            target: true, wordBank: ["Tata", "jest", "w", "pracy", "praca", "pracę"] }
        ]
      }
    ],
    readings: [
      {
        id: "r-07-1",
        title: "Kot na stole",
        paragraphs: [
          "Mieszkamy w Krakowie. Nasz dom jest mały, ale kuchnia jest duża. W kuchni jest stół i cztery krzesła.",
          "Mama jest w kuchni i pije kawę. Tata pracuje w pokoju. Kot śpi na stole. Mama mówi: „Tu nie wolno spać!” Ale kot nic nie rozumie."
        ],
        questions: [
          { id: "rq-07-1-1", question: "Où travaille le père ?",
            options: ["Dans une chambre", "Dans la cuisine", "À l'école"], answer: "Dans une chambre" },
          { id: "rq-07-1-2", question: "Où dort le chat ?",
            options: ["Sur la table", "Sur une chaise", "Dans la chambre"], answer: "Sur la table" }
        ]
      }
    ],
    productions: [
      { id: "p-07-1", prompt: "Traduis : « Le livre est sur la table. »",
        answers: ["Książka jest na stole.", "Książka leży na stole.", "Na stole jest książka.", "Ta książka jest na stole."],
        grammarFocus: "g-07-1", hint: "na + locatif : stół → stole" },
      { id: "p-07-2", prompt: "Traduis : « Où est la salle de bains ? »",
        answers: ["Gdzie jest łazienka?", "Gdzie tu jest łazienka?", "Gdzie jest tutaj łazienka?"],
        grammarFocus: "g-07-2", hint: "gdzie jest…" }
    ]
  },

  /* ================================ 10 =============================== */
  {
    id: "lesson-08",
    order: 26,
    title: "Le temps et la routine",
    theme: "temps",
    mascotIntro:
      "Lundi, Żubr broute. Mardi, Żubr broute. La routine, quoi. Apprenons les jours et l'heure !",
    grammarNotes: [
      {
        id: "g-08-1",
        title: "Les jours de la semaine",
        explanationFr:
          "poniedziałek (lundi), wtorek (mardi), środa (mercredi), czwartek (jeudi), piątek (vendredi), sobota (samedi), niedziela (dimanche).",
        examples: [
          { pl: "Dzisiaj jest poniedziałek.", fr: "Aujourd'hui c'est lundi." },
          { pl: "w sobotę", fr: "samedi (le samedi)", note: "accusatif pour un jour précis" }
        ]
      },
      {
        id: "g-08-2",
        title: "Quelle heure est-il ?",
        explanationFr:
          "« Która godzina? » = quelle heure est-il ? Réponse simple : « Jest pierwsza » (il est une heure), « Jest druga » (deux heures)…",
        examples: [
          { pl: "Która godzina?", fr: "Quelle heure est-il ?" },
          { pl: "Jest dziesiąta.", fr: "Il est dix heures." }
        ]
      }
    ],
    vocabulary: [
      { id: "v-08-dzisiaj", pl: "dzisiaj", fr: "aujourd'hui", category: "temps",
        example: { pl: "Dzisiaj nie pracuję.", fr: "Aujourd'hui, je ne travaille pas." } },
      { id: "v-08-jutro", pl: "jutro", fr: "demain", category: "temps",
        example: { pl: "Do jutra!", fr: "À demain ! (do + génitif)" } },
      { id: "v-08-wczoraj", pl: "wczoraj", fr: "hier", category: "temps",
        example: { pl: "Wczoraj był piątek.", fr: "Hier, c'était vendredi." } },
      { id: "v-08-teraz", pl: "teraz", fr: "maintenant", category: "temps",
        example: { pl: "Co teraz robisz?", fr: "Que fais-tu maintenant ?" } },
      { id: "v-08-rano", pl: "rano", fr: "le matin", category: "temps",
        example: { pl: "Rano piję kawę.", fr: "Le matin, je bois un café." } },
      { id: "v-08-wieczorem", pl: "wieczorem", fr: "le soir", category: "temps",
        example: { pl: "Wieczorem czytam.", fr: "Le soir, je lis." } },
      { id: "v-08-poniedzialek", pl: "poniedziałek", fr: "lundi", category: "jour" },
      { id: "v-08-sobota", pl: "sobota", fr: "samedi", category: "jour" },
      { id: "v-08-niedziela", pl: "niedziela", fr: "dimanche", category: "jour" },
      { id: "v-08-godzina", pl: "godzina", fr: "l'heure", category: "temps" },
      { id: "v-08-tydzien", pl: "tydzień", fr: "la semaine", category: "temps",
        example: { pl: "Mam tydzień wolnego.", fr: "J'ai une semaine de congé." } },
      { id: "v-08-zaraz", pl: "zaraz", fr: "tout de suite", category: "temps",
        example: { pl: "Zaraz wracam.", fr: "Je reviens tout de suite." } }
    ],
    sentences: [
      { id: "s-08-1", pl: "Która godzina?", fr: "Quelle heure est-il ?", grammarFocus: "g-08-2", clozeWord: "Która",
        wordBank: ["Która", "godzina", "który", "godzinę"] },
      { id: "s-08-2", pl: "Dzisiaj jest sobota.", fr: "Aujourd'hui c'est samedi.", grammarFocus: "g-08-1", clozeWord: "sobota",
        wordBank: ["Dzisiaj", "jest", "sobota", "wczoraj", "jestem"] },
      { id: "s-08-3", pl: "Jutro pracuję rano.", fr: "Demain je travaille le matin.", grammarFocus: "g-08-1",
        wordBank: ["Jutro", "pracuję", "rano", "wczoraj", "pracuje"] },
      { id: "s-08-4", pl: "Teraz jest dziesiąta.", fr: "Il est dix heures maintenant.", grammarFocus: "g-08-2",
        wordBank: ["Teraz", "jest", "dziesiąta", "dziesięć", "jutro"] }
    ],
    dialogues: [
      {
        id: "d-08-1",
        title: "Déjà si tard ?",
        lines: [
          { who: "A", pl: "Co robisz dzisiaj wieczorem?", fr: "Que fais-tu ce soir ?" },
          { who: "B", pl: "Wieczorem czytam książkę. A ty?", fr: "Ce soir, je lis un livre. Et toi ?" },
          { who: "A", pl: "Ja zaraz idę spać. Która godzina?", fr: "Moi, je vais tout de suite dormir. Quelle heure est-il ?" },
          { who: "B", pl: "Teraz jest dziesiąta.", fr: "Maintenant, il est dix heures.",
            target: true, wordBank: ["Teraz", "jest", "dziesiąta", "dziesięć", "są"] }
        ]
      }
    ],
    readings: [
      {
        id: "r-08-1",
        title: "Moja sobota",
        paragraphs: [
          "Dzisiaj jest sobota. Piję kawę i czytam. Teraz jest dziesiąta, a mój syn jeszcze śpi. W sobotę zawsze śpi bardzo długo!",
          "Wieczorem idziemy na koncert. Jutro jest niedziela i nikt nie pracuje. Ale w poniedziałek muszę być w pracy już rano. Lubię sobotę i niedzielę. A poniedziałek? Nie, dziękuję!"
        ],
        questions: [
          { id: "rq-08-1-1", question: "Que fait le fils à dix heures ?",
            options: ["Il dort encore", "Il lit", "Il boit un café"], answer: "Il dort encore" },
          { id: "rq-08-1-2", question: "Qu'est-ce qui est prévu ce soir ?",
            options: ["Un concert", "Un film", "Du travail"], answer: "Un concert" }
        ]
      }
    ],
    productions: [
      { id: "p-08-1", prompt: "Traduis : « Demain, c'est dimanche. »",
        answers: ["Jutro jest niedziela.", "Jutro niedziela.", "Jutro będzie niedziela."],
        grammarFocus: "g-08-1", hint: "jutro + nom du jour" },
      { id: "p-08-2", prompt: "Traduis : « Il est dix heures. »",
        answers: ["Jest dziesiąta.", "Jest godzina dziesiąta.", "Jest dziesiąta godzina."],
        grammarFocus: "g-08-2", hint: "l'heure est un ordinal au féminin" }
    ]
  },

  /* ================================ 11 =============================== */
  {
    id: "lesson-11",
    order: 28,
    title: "Le calendrier — jours et mois",
    theme: "calendrier",
    mascotIntro:
      "Żubr n'a jamais retenu quel jour on est : « On broute lundi ? Ou en juillet ? » Aide-le à maîtriser le calendrier polonais ! 📅",
    grammarNotes: [
      {
        id: "g-cal-1",
        title: "Les mois et « w + locatif » (en tel mois)",
        explanationFr:
          "Les mois sont tous masculins. Pour dire « en janvier », on utilise « w » + le locatif : styczeń → w styczniu, luty → w lutym, marzec → w marcu. Devant « wrzesień » on écrit « we wrześniu » (we pour faciliter la prononciation).",
        examples: [
          { pl: "w styczniu", fr: "en janvier", note: "styczeń → w styczniu" },
          { pl: "we wrześniu", fr: "en septembre", note: "we + wrzesień → wrześniu" }
        ]
      },
      {
        id: "g-cal-2",
        title: "Dire quel jour : « w + accusatif »",
        explanationFr:
          "Pour « le lundi / mardi… » on dit « w » + le jour à l'accusatif. Les jours masculins ne changent pas (w poniedziałek), les féminins en -a font -ę : środa → w środę, sobota → w sobotę, niedziela → w niedzielę. La date chiffrée complète (le 3 mai…) viendra plus tard.",
        examples: [
          { pl: "w poniedziałek", fr: "lundi (le lundi)", note: "masculin, inchangé" },
          { pl: "w sobotę", fr: "samedi (le samedi)", note: "sobota → sobotę" }
        ]
      }
    ],
    vocabulary: [
      { id: "v-cal-poniedzialek", pl: "poniedziałek", fr: "lundi", category: "jour" },
      { id: "v-cal-wtorek", pl: "wtorek", fr: "mardi", category: "jour" },
      { id: "v-cal-sroda", pl: "środa", fr: "mercredi", category: "jour" },
      { id: "v-cal-czwartek", pl: "czwartek", fr: "jeudi", category: "jour" },
      { id: "v-cal-piatek", pl: "piątek", fr: "vendredi", category: "jour" },
      { id: "v-cal-sobota", pl: "sobota", fr: "samedi", category: "jour" },
      { id: "v-cal-niedziela", pl: "niedziela", fr: "dimanche", category: "jour" },
      { id: "v-cal-styczen", pl: "styczeń", fr: "janvier", category: "mois" },
      { id: "v-cal-luty", pl: "luty", fr: "février", category: "mois" },
      { id: "v-cal-marzec", pl: "marzec", fr: "mars", category: "mois" },
      { id: "v-cal-kwiecien", pl: "kwiecień", fr: "avril", category: "mois" },
      { id: "v-cal-maj", pl: "maj", fr: "mai", category: "mois" },
      { id: "v-cal-czerwiec", pl: "czerwiec", fr: "juin", category: "mois" },
      { id: "v-cal-lipiec", pl: "lipiec", fr: "juillet", category: "mois" },
      { id: "v-cal-sierpien", pl: "sierpień", fr: "août", category: "mois" },
      { id: "v-cal-wrzesien", pl: "wrzesień", fr: "septembre", category: "mois" },
      { id: "v-cal-pazdziernik", pl: "październik", fr: "octobre", category: "mois" },
      { id: "v-cal-listopad", pl: "listopad", fr: "novembre", category: "mois" },
      { id: "v-cal-grudzien", pl: "grudzień", fr: "décembre", category: "mois" },
      { id: "v-cal-miesiac", pl: "miesiąc", fr: "le mois", category: "temps" },
      { id: "v-cal-kalendarz", pl: "kalendarz", fr: "le calendrier", category: "temps" }
    ],
    sentences: [
      { id: "s-cal-1", pl: "Dzisiaj jest środa.", fr: "Aujourd'hui c'est mercredi.", grammarFocus: "g-cal-2", clozeWord: "środa",
        wordBank: ["Dzisiaj", "jest", "środa", "środę", "wczoraj"] },
      { id: "s-cal-2", pl: "Moje urodziny są w maju.", fr: "Mon anniversaire est en mai.", grammarFocus: "g-cal-1", clozeWord: "maju",
        wordBank: ["Moje", "urodziny", "są", "w", "maju", "maj", "moja"] },
      { id: "s-cal-3", pl: "W sobotę idę do sklepu.", fr: "Samedi je vais au magasin.", grammarFocus: "g-cal-2",
        wordBank: ["W", "sobotę", "idę", "do", "sklepu", "sobota", "sklep"] },
      { id: "s-cal-4", pl: "Styczeń jest pierwszym miesiącem.", fr: "Janvier est le premier mois.", grammarFocus: "g-cal-1",
        wordBank: ["Styczeń", "jest", "pierwszym", "miesiącem", "pierwszy", "miesiąc"] }
    ],
    dialogues: [
      {
        id: "d-11-1",
        title: "Un café cette semaine ?",
        lines: [
          { who: "A", pl: "Kiedy masz urodziny?", fr: "C'est quand, ton anniversaire ?" },
          { who: "B", pl: "W maju. A ty?", fr: "En mai. Et toi ?" },
          { who: "A", pl: "W grudniu. A kiedy masz czas na kawę?", fr: "En décembre. Et quand as-tu le temps pour un café ?" },
          { who: "B", pl: "Mam czas w środę.", fr: "J'ai le temps mercredi.",
            target: true, wordBank: ["Mam", "czas", "w", "środę", "środa", "ma"] }
        ]
      }
    ],
    readings: [
      {
        id: "r-11-1",
        title: "Nasz rok",
        paragraphs: [
          "W styczniu i w lutym dużo pracuję. W maju mam urodziny, a moja żona ma urodziny w czerwcu.",
          "W lipcu dzieci nie idą do szkoły. W sierpniu mamy wolny czas i jedziemy do Włoch. Pływamy, czytamy i dużo śpimy.",
          "We wrześniu trzeba iść do pracy i do szkoły. Ja lubię wrzesień, ale dzieci wolą sierpień!"
        ],
        questions: [
          { id: "rq-11-1-1", question: "Quand le narrateur fête-t-il son anniversaire ?",
            options: ["En mai", "En juin", "En août"], answer: "En mai" },
          { id: "rq-11-1-2", question: "Quel mois les enfants préfèrent-ils ?",
            options: ["Août", "Juillet", "Septembre"], answer: "Août" }
        ]
      }
    ],
    productions: [
      { id: "p-11-1", prompt: "Traduis : « Mon anniversaire est en juin. »",
        answers: ["Moje urodziny są w czerwcu.", "Mam urodziny w czerwcu.", "W czerwcu są moje urodziny.", "W czerwcu mam urodziny."],
        grammarFocus: "g-cal-1", hint: "w + locatif : czerwiec → czerwcu" },
      { id: "p-11-2", prompt: "Traduis : « Je travaille le mercredi. »",
        answers: ["Pracuję w środę.", "W środę pracuję.", "Pracuję w środy.", "W środy pracuję.", "Ja pracuję w środę."],
        grammarFocus: "g-cal-2", hint: "w + accusatif : środa → środę" }
    ]
  },

  /* ================================ 12 =============================== */
  {
    id: "lesson-09",
    order: 30,
    title: "Les courses et les quantités — le génitif",
    theme: "courses",
    mascotIntro:
      "Żubr fait ses courses : « Je n'ai pas de foin ! » La négation et les quantités adorent le génitif. 🛒",
    grammarNotes: [
      {
        id: "g-09-1",
        title: "La négation entraîne le génitif : nie ma, nie mam",
        explanationFr:
          "Deux situations, une seule règle. L'absence : « nie ma » (il n'y a pas) + génitif. L'objet d'un verbe nié : ce qui serait à l'accusatif passe au génitif. Mam czas → Nie mam czasu ; Lubię kawę → Nie lubię kawy. Les désinences au singulier : féminin -a → -y, ou -i après k et g (woda → wody, matka → matki) ; masculin -a ou -u, à apprendre avec le mot (chleb → chleba, cukier → cukru) ; neutre -a (mleko → mleka).",
        examples: [
          { pl: "Nie ma chleba.", fr: "Il n'y a pas de pain.", note: "chleb → chleba" },
          { pl: "Nie mam czasu.", fr: "Je n'ai pas le temps.", note: "mam czas, mais nie mam czasu" },
          { pl: "Nie lubię kawy.", fr: "Je n'aime pas le café.", note: "lubię kawę, mais nie lubię kawy" }
        ]
      },
      {
        id: "g-09-2",
        title: "Le génitif après les quantités",
        explanationFr:
          "Après « dużo » (beaucoup), « mało » (peu), « kilo », on met le génitif pluriel/singulier. « Kilo jabłek », « dużo mleka ».",
        examples: [
          { pl: "dużo cukru", fr: "beaucoup de sucre" },
          { pl: "kilogram jabłek", fr: "un kilo de pommes" }
        ]
      }
    ],
    vocabulary: [
      { id: "v-09-sklep", pl: "sklep", fr: "le magasin", category: "courses" },
      { id: "v-09-mleko", pl: "mleko", fr: "le lait", category: "nourriture" },
      { id: "v-09-jajko", pl: "jajko", fr: "l'œuf", category: "nourriture" },
      { id: "v-09-jablko", pl: "jabłko", fr: "la pomme", category: "nourriture" },
      { id: "v-09-ser", pl: "ser", fr: "le fromage", category: "nourriture" },
      { id: "v-09-cukier", pl: "cukier", fr: "le sucre", category: "nourriture" },
      { id: "v-09-duzo", pl: "dużo", fr: "beaucoup", category: "quantité",
        example: { pl: "Mam dużo pracy.", fr: "J'ai beaucoup de travail. (+ génitif)" } },
      { id: "v-09-malo", pl: "mało", fr: "peu", category: "quantité",
        example: { pl: "Mamy mało czasu.", fr: "Nous avons peu de temps. (+ génitif)" } },
      { id: "v-09-ile-kosztuje", pl: "ile kosztuje", fr: "combien ça coûte", category: "courses" },
      { id: "v-09-pieniadze", pl: "pieniądze", fr: "l'argent", category: "courses" }
    ],
    sentences: [
      { id: "s-09-1", pl: "Ile to kosztuje?", fr: "Combien ça coûte ?", grammarFocus: "g-09-2",
        wordBank: ["Ile", "to", "kosztuje", "ilu", "kosztują"] },
      { id: "s-09-2", pl: "Nie ma chleba.", fr: "Il n'y a pas de pain.", grammarFocus: "g-09-1",
        wordBank: ["Nie", "ma", "chleba", "chleb", "mam"] },
      { id: "s-09-3", pl: "Poproszę kilogram jabłek.", fr: "Un kilo de pommes, s'il vous plaît.", grammarFocus: "g-09-2", clozeWord: "jabłek",
        wordBank: ["Poproszę", "kilogram", "jabłek", "jabłka", "kilograma"] },
      { id: "s-09-4", pl: "Kupuję dużo mleka.", fr: "J'achète beaucoup de lait.", grammarFocus: "g-09-2", clozeWord: "mleka",
        wordBank: ["Kupuję", "dużo", "mleka", "mleko", "mały"] }
    ],
    dialogues: [
      {
        id: "d-09-1",
        title: "Au magasin",
        lines: [
          { who: "A", pl: "Dzień dobry, czy jest chleb?", fr: "Bonjour, est-ce qu'il y a du pain ?" },
          { who: "B", pl: "Nie, dzisiaj nie ma chleba.", fr: "Non, aujourd'hui il n'y a pas de pain." },
          { who: "A", pl: "A mleko i ser?", fr: "Et du lait et du fromage ?" },
          { who: "B", pl: "Jest mleko, ale nie ma sera.", fr: "Il y a du lait, mais il n'y a pas de fromage.",
            target: true, wordBank: ["Jest", "mleko", "ale", "nie", "ma", "sera", "ser", "mleka"] }
        ]
      }
    ],
    readings: [
      {
        id: "r-09-1",
        title: "W sklepie",
        paragraphs: [
          "Idę do sklepu, bo w domu nie ma chleba i mleka. W sklepie jest dużo jabłek. Kilogram kosztuje pięć złotych.",
          "Kupuję kilogram jabłek, chleb i ser. Pytam: „Czy jest mleko?” Pani mówi: „Dzisiaj nie ma mleka.”",
          "W domu moja żona pyta: „A gdzie jest cukier?” Nie mam cukru! Muszę iść do sklepu jeszcze raz."
        ],
        questions: [
          { id: "rq-09-1-1", question: "Qu'est-ce que le magasin n'a pas aujourd'hui ?",
            options: ["Du lait", "Du pain", "Du fromage"], answer: "Du lait" },
          { id: "rq-09-1-2", question: "Pourquoi doit-il retourner au magasin ?",
            options: ["Il n'a pas acheté de sucre", "Il n'a pas acheté de pommes", "Il n'a plus d'argent"], answer: "Il n'a pas acheté de sucre" }
        ]
      }
    ],
    productions: [
      { id: "p-09-1", prompt: "Traduis : « Je n'ai pas le temps. »",
        answers: ["Nie mam czasu.", "Ja nie mam czasu."],
        grammarFocus: "g-09-1", hint: "objet d'un verbe nié : génitif, czas → czasu" },
      { id: "p-09-2", prompt: "Traduis : « Il n'y a pas de lait. »",
        answers: ["Nie ma mleka.", "Mleka nie ma."],
        grammarFocus: "g-09-1", hint: "nie ma + génitif" }
    ]
  },

  /* ================================ 13 =============================== */
  {
    id: "lesson-10",
    order: 32,
    title: "Projets et futur — l'aspect verbal",
    theme: "futur",
    mascotIntro:
      "Que fera Żubr demain ? Le polonais a DEUX versions de chaque verbe selon qu'on finit l'action ou pas. Le fameux « aspect ». Courage, c'est LE point qui change tout ! 💪",
    grammarNotes: [
      {
        id: "g-10-1",
        title: "Aspect imperfectif vs perfectif",
        explanationFr:
          "Imperfectif = action en cours / répétée (robić, pić). Perfectif = action achevée, vue comme un tout (zrobić, wypić). Deux verbes pour une idée !",
        examples: [
          { pl: "Piję kawę.", fr: "Je bois un café (en train).", note: "imperfectif" },
          { pl: "Wypiję kawę.", fr: "Je (vais) boire mon café (jusqu'au bout).", note: "perfectif" }
        ]
      },
      {
        id: "g-10-2",
        title: "Le futur avec « będę » (imperfectif)",
        explanationFr:
          "Futur imperfectif : będę + infinitif. będę robić (je ferai), będziesz pić (tu boiras). Le perfectif, lui, se conjugue au présent mais a un sens futur.",
        examples: [
          { pl: "Będę pracować jutro.", fr: "Je travaillerai demain." },
          { pl: "Zrobię to jutro.", fr: "Je le ferai demain.", note: "perfectif = présent, sens futur" }
        ]
      }
    ],
    vocabulary: [
      { id: "v-10-bede", pl: "będę", fr: "je serai / je vais (futur)", category: "verbe",
        example: { pl: "Będę czekać na ciebie.", fr: "Je t'attendrai. (+ infinitif imperfectif)" } },
      { id: "v-10-jutro2", pl: "plan", fr: "le projet / plan", category: "futur" },
      { id: "v-10-wakacje", pl: "wakacje", fr: "les vacances", category: "futur" },
      { id: "v-10-podroz", pl: "podróż", fr: "le voyage", category: "futur" },
      { id: "v-10-kupic", pl: "kupić", fr: "acheter (perfectif)", category: "verbe",
        example: { pl: "Kupię ci lody.", fr: "Je t'achèterai une glace. (imperfectif : kupować)" } },
      { id: "v-10-zrobic", pl: "zrobić", fr: "faire (perfectif)", category: "verbe",
        example: { pl: "Zrobię to jutro.", fr: "Je le ferai demain. (imperfectif : robić)" } },
      { id: "v-10-spotkanie", pl: "spotkanie", fr: "le rendez-vous / la rencontre", category: "futur" },
      { id: "v-10-moze", pl: "może", fr: "peut-être", category: "adverbe",
        example: { pl: "Może masz rację.", fr: "Tu as peut-être raison." } },
      { id: "v-10-napewno", pl: "na pewno", fr: "à coup sûr", category: "adverbe",
        example: { pl: "Na pewno przyjdę.", fr: "Je viendrai, c'est sûr." } },
      { id: "v-10-razem", pl: "razem", fr: "ensemble", category: "adverbe",
        example: { pl: "Mieszkamy razem.", fr: "Nous habitons ensemble." } },
      { id: "v-10-dac", pl: "dać", fr: "donner (une fois)", category: "verbe",
        example: { pl: "Dam ci mój numer.", fr: "Je te donnerai mon numéro. (perfectif de dawać)" } },
      { id: "v-10-wziac", pl: "wziąć", fr: "prendre (une fois)", category: "verbe",
        example: { pl: "Wezmę tylko wodę.", fr: "Je prendrai seulement de l'eau. (perfectif de brać)" } }
    ],
    sentences: [
      { id: "s-10-1", pl: "Jutro będę pracować.", fr: "Demain je travaillerai.", grammarFocus: "g-10-2", clozeWord: "będę",
        wordBank: ["Jutro", "będę", "pracować", "pracuję", "będzie"] },
      { id: "s-10-2", pl: "Zrobię to na pewno.", fr: "Je le ferai à coup sûr.", grammarFocus: "g-10-1",
        wordBank: ["Zrobię", "to", "na", "pewno", "robię", "robiłem"] },
      { id: "s-10-3", pl: "Może pojedziemy razem.", fr: "Peut-être qu'on ira ensemble.", grammarFocus: "g-10-2",
        wordBank: ["Może", "pojedziemy", "razem", "jedziemy", "pojadę"] },
      { id: "s-10-4", pl: "Będę pić mniej kawy.", fr: "Je boirai moins de café.", grammarFocus: "g-10-1", clozeWord: "Będę",
        wordBank: ["Będę", "pić", "mniej", "kawy", "kawę", "piję"] }
    ],
    dialogues: [
      {
        id: "d-10-1",
        title: "Qui s'en occupe ?",
        lines: [
          { who: "A", pl: "Co będziesz robić jutro?", fr: "Que feras-tu demain ?" },
          { who: "B", pl: "Będę pracować w domu.", fr: "Je travaillerai à la maison." },
          { who: "A", pl: "Nie mamy chleba. Kto kupi chleb?", fr: "Nous n'avons pas de pain. Qui achètera du pain ?" },
          { who: "B", pl: "Ja kupię chleb jutro rano.", fr: "Moi, j'achèterai du pain demain matin.",
            target: true, wordBank: ["Ja", "kupię", "chleb", "jutro", "rano", "będę", "kupić"] }
        ]
      }
    ],
    readings: [
      {
        id: "r-10-1",
        title: "Plan na wakacje",
        paragraphs: [
          "Za tydzień mamy wakacje. Pojedziemy do Polski! Mój mąż kupi bilety, a ja zrobię plan.",
          "Rano będziemy pić kawę i czytać. Dzieci będą pływać. Wieczorem będziemy razem gotować.",
          "Mój mąż mówi: „Ja będę tylko spać!” Mówię: „Nie! Ty będziesz mówić po polsku w sklepie, bo tylko ty umiesz.”"
        ],
        questions: [
          { id: "rq-10-1-1", question: "Qui achètera les billets ?",
            options: ["Le mari", "La narratrice", "Les enfants"], answer: "Le mari" },
          { id: "rq-10-1-2", question: "Pourquoi le mari devra-t-il parler polonais ?",
            options: ["Il est le seul à savoir le faire", "Il travaille dans un magasin", "Il veut apprendre avec les enfants"], answer: "Il est le seul à savoir le faire" }
        ]
      }
    ],
    productions: [
      { id: "p-10-1", prompt: "Traduis : « Demain, je lirai un livre. » (action en cours)",
        answers: ["Jutro będę czytać książkę.", "Będę czytać książkę jutro.", "Jutro będę czytał książkę.", "Jutro będę czytała książkę.", "Będę jutro czytać książkę."],
        grammarFocus: "g-10-2", hint: "będę + infinitif imperfectif" },
      { id: "p-10-2", prompt: "Traduis : « J'achèterai du pain. » (action achevée)",
        answers: ["Kupię chleb.", "Ja kupię chleb.", "Kupię chleba."],
        grammarFocus: "g-10-1", hint: "perfectif kupić : kupię" }
    ]
  },

  /* ================================ 14 =============================== */
  {
    id: "lesson-12",
    order: 33,
    title: "Les couleurs et les descriptions — l'adjectif",
    theme: "adjectifs",
    mascotIntro:
      "Żubr est brun, la forêt est verte, son humeur est… variable. Apprenons à décrire le monde : place aux adjectifs et aux couleurs ! 🎨",
    grammarNotes: [
      {
        id: "g-12-1",
        title: "L'adjectif s'accorde en genre (nominatif)",
        explanationFr:
          "L'adjectif prend la terminaison du genre du nom : masculin -y/-i (czerwony), féminin -a (czerwona), neutre -e (czerwone). Il se place normalement AVANT le nom.",
        examples: [
          { pl: "czerwony samochód", fr: "une voiture rouge", note: "masculin → -y" },
          { pl: "zielone jabłko", fr: "une pomme verte", note: "neutre → -e (jabłko)" }
        ]
      },
      {
        id: "g-12-2",
        title: "Demander : jaki / jaka / jakie ?",
        explanationFr:
          "Pour demander « quel / comment est … ? » on accorde aussi : jaki (masc.), jaka (fém.), jakie (neutre). « Jaki to kolor? » = c'est quelle couleur ?",
        examples: [
          { pl: "Jaki to kolor?", fr: "C'est quelle couleur ?" },
          { pl: "Jaka jest pogoda?", fr: "Quel temps fait-il ?" }
        ]
      }
    ],
    vocabulary: [
      { id: "v-12-kolor", pl: "kolor", fr: "la couleur", category: "description" },
      { id: "v-12-czerwony", pl: "czerwony", fr: "rouge", category: "couleur" },
      { id: "v-12-niebieski", pl: "niebieski", fr: "bleu", category: "couleur" },
      { id: "v-12-zielony", pl: "zielony", fr: "vert", category: "couleur" },
      { id: "v-12-zolty", pl: "żółty", fr: "jaune", category: "couleur" },
      { id: "v-12-czarny", pl: "czarny", fr: "noir", category: "couleur" },
      { id: "v-12-bialy", pl: "biały", fr: "blanc", category: "couleur" },
      { id: "v-12-duzy", pl: "duży", fr: "grand", category: "description",
        example: { pl: "Mamy duży ogród.", fr: "Nous avons un grand jardin." } },
      { id: "v-12-maly", pl: "mały", fr: "petit", category: "description",
        example: { pl: "To jest mały problem.", fr: "C'est un petit problème." } },
      { id: "v-12-nowy", pl: "nowy", fr: "nouveau / neuf", category: "description",
        example: { pl: "Mam nowy telefon.", fr: "J'ai un nouveau téléphone." } },
      { id: "v-12-stary", pl: "stary", fr: "vieux", category: "description",
        example: { pl: "To bardzo stary dom.", fr: "C'est une très vieille maison." } },
      { id: "v-12-ladny", pl: "ładny", fr: "joli", category: "description",
        example: { pl: "Jaki ładny pies!", fr: "Quel joli chien !" } },
      { id: "v-12-zimny", pl: "zimny", fr: "froid", category: "description",
        example: { pl: "Ta woda jest zimna.", fr: "Cette eau est froide." } },
      { id: "v-12-goracy", pl: "gorący", fr: "très chaud", category: "description",
        example: { pl: "Uwaga, herbata jest gorąca!", fr: "Attention, le thé est brûlant !" } },
      { id: "v-12-otwarty", pl: "otwarty", fr: "ouvert", category: "description",
        example: { pl: "Sklep jest otwarty.", fr: "Le magasin est ouvert." } },
      { id: "v-12-zamkniety", pl: "zamknięty", fr: "fermé", category: "description",
        example: { pl: "W niedzielę sklep jest zamknięty.", fr: "Le dimanche, le magasin est fermé." } }
    ],
    sentences: [
      { id: "s-12-1", pl: "To jest czerwony samochód.", fr: "C'est une voiture rouge.", grammarFocus: "g-12-1",
        wordBank: ["To", "jest", "czerwony", "samochód", "czerwona", "czerwone"] },
      { id: "s-12-2", pl: "Moja sukienka jest niebieska.", fr: "Ma robe est bleue.", grammarFocus: "g-12-1",
        wordBank: ["Moja", "sukienka", "jest", "niebieska", "niebieski", "mój"] },
      { id: "s-12-3", pl: "Zielone jabłko jest małe.", fr: "La pomme verte est petite.", grammarFocus: "g-12-1",
        wordBank: ["Zielone", "jabłko", "jest", "małe", "zielona", "mała"] },
      { id: "s-12-4", pl: "Jaki to kolor?", fr: "C'est quelle couleur ?", grammarFocus: "g-12-2", clozeWord: "Jaki",
        wordBank: ["Jaki", "to", "kolor", "jaka", "jakie"] }
    ],
    dialogues: [
      {
        id: "d-12-1",
        title: "Quelle voiture ?",
        lines: [
          { who: "A", pl: "Jaki samochód ma twój brat?", fr: "Quelle voiture a ton frère ?" },
          { who: "B", pl: "Brat ma czerwony samochód.", fr: "Mon frère a une voiture rouge." },
          { who: "A", pl: "A twoja siostra?", fr: "Et ta sœur ?" },
          { who: "B", pl: "Siostra ma biały samochód.", fr: "Ma sœur a une voiture blanche.",
            target: true, wordBank: ["Siostra", "ma", "biały", "samochód", "biała", "białe"] }
        ]
      }
    ],
    readings: [
      {
        id: "r-12-1",
        title: "Stary dom",
        paragraphs: [
          "Mój dom jest stary, ale ładny. Kuchnia jest żółta, a pokój dzieci jest niebieski. Stół w kuchni jest nowy i bardzo duży.",
          "Mamy też kota. Kot jest czarny, ale jego łapy są białe.",
          "Nasz samochód jest zielony i bardzo stary. Mój mąż chce kupić nowy, ale ja nie chcę. Lubię stary dom i stary samochód!"
        ],
        questions: [
          { id: "rq-12-1-1", question: "De quelle couleur est la chambre des enfants ?",
            options: ["Bleue", "Jaune", "Verte"], answer: "Bleue" },
          { id: "rq-12-1-2", question: "Que veut acheter le mari ?",
            options: ["Une nouvelle voiture", "Une nouvelle table", "Une nouvelle maison"], answer: "Une nouvelle voiture" }
        ]
      }
    ],
    productions: [
      { id: "p-12-1", prompt: "Traduis : « La maison est grande. »",
        answers: ["Dom jest duży.", "Ten dom jest duży."],
        grammarFocus: "g-12-1", hint: "dom est masculin" },
      { id: "p-12-2", prompt: "Traduis : « C'est quelle couleur ? »",
        answers: ["Jaki to kolor?", "Jaki to jest kolor?", "Co to za kolor?"],
        grammarFocus: "g-12-2", hint: "kolor est masculin" }
    ]
  },

  /* ================================ 15 =============================== */
  {
    id: "lesson-13",
    order: 39,
    title: "Parler d'hier — le passé",
    theme: "passé",
    mascotIntro:
      "Hier, Żubr a brouté, s'est baigné, puis a dormi. Pour raconter tout ça, il faut le passé — et il change selon qu'on est un bison ou une bisonne ! 🕰️",
    grammarNotes: [
      {
        id: "g-13-1",
        title: "Le passé se marque au genre",
        explanationFr:
          "On remplace le -ć de l'infinitif par -ł-, puis on ajoute la terminaison. Elle change selon le genre du sujet. Je : robiłem (homme), robiłam (femme). Tu : robiłeś, robiłaś. Il, elle : robił, robiła, et robiło au neutre. Pareil pour być : byłem / byłam, byłeś / byłaś, był / była / było.",
        examples: [
          { pl: "Byłem w pracy.", fr: "J'étais au travail.", note: "homme → -łem" },
          { pl: "Byłam w domu.", fr: "J'étais à la maison.", note: "femme → -łam" }
        ]
      },
      {
        id: "g-13-2",
        title: "Le pluriel au passé : -li ou -ły ?",
        explanationFr:
          "Dès qu'il y a UN HOMME dans le groupe, on emploie -li : my byliśmy, wy byliście, oni byli. Sans aucun homme (des femmes, des animaux, des objets), on emploie -ły : byłyśmy, byłyście, one były. Attention à mieć : miałem, mais mieli. Pour situer dans le passé : wczoraj (hier), rok temu (il y a un an), potem (ensuite).",
        examples: [
          { pl: "Potem byliśmy w domu.", fr: "Ensuite nous étions à la maison.", note: "au moins un homme : -li-" },
          { pl: "Moje siostry były w Polsce.", fr: "Mes sœurs étaient en Pologne.", note: "que des femmes : -ły" },
          { pl: "Rok temu byłem w Polsce.", fr: "Il y a un an j'étais en Pologne." }
        ]
      }
    ],
    vocabulary: [
      { id: "v-13-bylem", pl: "byłem", fr: "j'étais (homme)", category: "verbe",
        example: { pl: "Byłem wczoraj w kinie.", fr: "J'étais au cinéma hier. (un homme parle)" } },
      { id: "v-13-bylam", pl: "byłam", fr: "j'étais (femme)", category: "verbe",
        example: { pl: "Byłam bardzo zmęczona.", fr: "J'étais très fatiguée. (une femme parle)" } },
      { id: "v-13-byl", pl: "był", fr: "il était", category: "verbe",
        example: { pl: "Film był świetny.", fr: "Le film était super." } },
      { id: "v-13-byla", pl: "była", fr: "elle était", category: "verbe",
        example: { pl: "Pogoda była ładna.", fr: "Il faisait beau." } },
      { id: "v-13-mialem", pl: "miałem", fr: "j'avais (homme)", category: "verbe",
        example: { pl: "Miałem kiedyś psa.", fr: "J'avais un chien autrefois." } },
      { id: "v-13-robilem", pl: "robiłem", fr: "je faisais / j'ai fait (homme)", category: "verbe",
        example: { pl: "Nic nie robiłem.", fr: "Je ne faisais rien." } },
      { id: "v-13-zeszlytydzien", pl: "zeszły tydzień", fr: "la semaine dernière", category: "temps" },
      { id: "v-13-temu", pl: "temu", fr: "il y a (ex. rok temu)", category: "temps",
        example: { pl: "To było dawno temu.", fr: "C'était il y a longtemps." } },
      { id: "v-13-juz", pl: "już", fr: "déjà", category: "temps",
        example: { pl: "Już jestem!", fr: "Me voilà !" } },
      { id: "v-13-potem", pl: "potem", fr: "ensuite", category: "temps",
        example: { pl: "A co potem?", fr: "Et ensuite ?" } },
      { id: "v-13-wycieczka", pl: "wycieczka", fr: "l'excursion", category: "voyage" }
    ],
    sentences: [
      { id: "s-13-1", pl: "Wczoraj byłem w Krakowie.", fr: "Hier j'étais à Cracovie. (un homme parle)", grammarFocus: "g-13-1", clozeWord: "byłem",
        wordBank: ["Wczoraj", "byłem", "w", "Krakowie", "byłam", "Kraków"] },
      { id: "s-13-2", pl: "Ona była w pracy.", fr: "Elle était au travail.", grammarFocus: "g-13-1", clozeWord: "była",
        wordBank: ["Ona", "była", "w", "pracy", "był", "praca"] },
      { id: "s-13-3", pl: "Rok temu byłem w Polsce.", fr: "Il y a un an j'étais en Pologne.", grammarFocus: "g-13-2", clozeWord: "temu",
        wordBank: ["Rok", "temu", "byłem", "w", "Polsce", "była", "Polska"] },
      { id: "s-13-4", pl: "Potem byliśmy w domu.", fr: "Ensuite nous étions à la maison. (au moins un homme dans le groupe)", grammarFocus: "g-13-2",
        wordBank: ["Potem", "byliśmy", "w", "domu", "byłyśmy", "dom"] }
    ],
    dialogues: [
      {
        id: "d-13-1",
        title: "Hier",
        lines: [
          { who: "A", pl: "Gdzie byłeś wczoraj?", fr: "Où étais-tu hier ?" },
          { who: "B", pl: "Byłem w domu. A ty?", fr: "J'étais à la maison. Et toi ?" },
          { who: "A", pl: "Ja byłam w kinie. A twoja żona?", fr: "Moi, j'étais au cinéma. Et ta femme ?" },
          { who: "B", pl: "Moja żona była w Krakowie.", fr: "Ma femme était à Cracovie.",
            target: true, wordBank: ["Moja", "żona", "była", "w", "Krakowie", "był", "byłam"] }
        ]
      }
    ],
    readings: [
      {
        id: "r-13-1",
        title: "Tydzień w Krakowie",
        paragraphs: [
          "Rok temu byliśmy tydzień w Krakowie. Pogoda była ładna, a mój mąż był bardzo zadowolony. Rano piliśmy kawę, a potem dużo chodziliśmy.",
          "Jednego dnia była wycieczka na wieś. Mój syn karmił konie, a córka rozmawiała po polsku. Ja byłam szczęśliwa, bo wszyscy byli bardzo mili.",
          "Potem byliśmy zmęczeni i spaliśmy dziesięć godzin. Teraz jesteśmy w domu, a dzieci pytają codziennie: „Kiedy znowu jedziemy do Polski?”"
        ],
        questions: [
          { id: "rq-13-1-1", question: "Quand étaient-ils à Cracovie ?",
            options: ["Il y a un an", "La semaine dernière", "Il y a un mois"], answer: "Il y a un an" },
          { id: "rq-13-1-2", question: "Qui a nourri les chevaux ?",
            options: ["Le fils", "La fille", "Le mari"], answer: "Le fils" },
          { id: "rq-13-1-3", question: "Combien de temps sont-ils restés à Cracovie ?",
            options: ["Une semaine", "Dix jours", "Un week-end"], answer: "Une semaine" }
        ]
      }
    ],
    productions: [
      { id: "p-13-1", prompt: "Traduis (une femme parle) : « Hier j'étais à la maison. »",
        answers: ["Wczoraj byłam w domu.", "Byłam wczoraj w domu.", "Byłam w domu wczoraj.", "Ja wczoraj byłam w domu."],
        grammarFocus: "g-13-1", hint: "femme : -łam" },
      { id: "p-13-2", prompt: "Traduis : « Mes frères étaient au travail. »",
        answers: ["Moi bracia byli w pracy."],
        grammarFocus: "g-13-2", hint: "des hommes : -li ; mes frères = moi bracia" }
    ]
  },

  /* ================================ 16 =============================== */
  {
    id: "lesson-14",
    order: 41,
    title: "La routine du matin — les verbes réfléchis (się)",
    theme: "routine",
    mascotIntro:
      "Żubr se réveille, se lave (un peu), s'habille (pas besoin) et se dépêche. Le petit mot magique de la routine : « się ». 🌅",
    grammarNotes: [
      {
        id: "g-14-1",
        title: "Les verbes avec « się »",
        explanationFr:
          "Beaucoup de verbes du quotidien s'accompagnent de « się » (équivalent de « se »). « się » ne change JAMAIS de forme : myję się, ubieram się, uczę się.",
        examples: [
          { pl: "Myję się rano.", fr: "Je me lave le matin." },
          { pl: "Uczę się polskiego.", fr: "J'apprends le polonais.", note: "uczyć się + génitif" }
        ]
      },
      {
        id: "g-14-2",
        title: "Où placer « się » ?",
        explanationFr:
          "« się » se met en général juste après le verbe, mais on évite de le laisser en tout début ou toute fin de phrase. Il peut glisser avant le verbe : « Jak się nazywasz? ».",
        examples: [
          { pl: "Jak się nazywasz?", fr: "Comment t'appelles-tu ?" },
          { pl: "Muszę się spieszyć.", fr: "Je dois me dépêcher." }
        ]
      }
    ],
    vocabulary: [
      { id: "v-14-budzicsie", pl: "budzić się", fr: "se réveiller", category: "routine",
        example: { pl: "Budzę się przed budzikiem.", fr: "Je me réveille avant le réveil. (perfectif : obudzić się)" } },
      { id: "v-14-wstawac", pl: "wstawać", fr: "se lever", category: "routine",
        example: { pl: "W niedzielę wstaję późno.", fr: "Le dimanche, je me lève tard. (wstaję, wstajesz ; perfectif : wstać)" } },
      { id: "v-14-mycsie", pl: "myć się", fr: "se laver", category: "routine",
        example: { pl: "Myję się rano i wieczorem.", fr: "Je me lave le matin et le soir. (perfectif : umyć się)" } },
      { id: "v-14-ubieracsie", pl: "ubierać się", fr: "s'habiller", category: "routine",
        example: { pl: "Dziecko ubiera się samo.", fr: "L'enfant s'habille tout seul. (perfectif : ubrać się)" } },
      { id: "v-14-spieszycsie", pl: "spieszyć się", fr: "se dépêcher", category: "routine",
        example: { pl: "Dokąd się tak spieszysz?", fr: "Où vas-tu si vite ? (perfectif : pospieszyć się)" } },
      { id: "v-14-klascsie", pl: "kłaść się", fr: "se coucher", category: "routine",
        example: { pl: "Kładę się o dziesiątej.", fr: "Je me couche à dix heures. (perfectif : położyć się)" } },
      { id: "v-14-uczycsie", pl: "uczyć się", fr: "apprendre / étudier", category: "routine",
        example: { pl: "Uczę się polskiego od roku.", fr: "J'apprends le polonais depuis un an. (+ génitif)" } },
      { id: "v-14-odpoczywac", pl: "odpoczywać", fr: "se reposer", category: "routine",
        example: { pl: "Odpoczywamy nad morzem.", fr: "Nous nous reposons au bord de la mer. (perfectif : odpocząć)" } },
      { id: "v-14-golicsie", pl: "golić się", fr: "se raser", category: "routine",
        example: { pl: "Tata goli się codziennie.", fr: "Papa se rase tous les jours. (perfectif : ogolić się)" } },
      { id: "v-14-czucsie", pl: "czuć się", fr: "se sentir", category: "routine",
        example: { pl: "Jak się czujesz?", fr: "Comment te sens-tu ? (czuję się, czujesz się)" } },
      { id: "v-14-codziennie", pl: "codziennie", fr: "tous les jours", category: "temps",
        example: { pl: "Codziennie uczę się pięć minut.", fr: "J'étudie cinq minutes chaque jour." } }
    ],
    sentences: [
      { id: "s-14-1", pl: "Budzę się o siódmej.", fr: "Je me réveille à sept heures.", grammarFocus: "g-14-1", clozeWord: "się",
        wordBank: ["Budzę", "się", "o", "siódmej", "siedem", "budzi"] },
      { id: "s-14-2", pl: "Uczę się polskiego codziennie.", fr: "J'apprends le polonais tous les jours.", grammarFocus: "g-14-1", clozeWord: "Uczę",
        wordBank: ["Uczę", "się", "polskiego", "codziennie", "polski", "uczy"] },
      { id: "s-14-3", pl: "Jak się nazywasz?", fr: "Comment t'appelles-tu ?", grammarFocus: "g-14-2", clozeWord: "się",
        wordBank: ["Jak", "się", "nazywasz", "nazywam", "nazywa"] },
      { id: "s-14-4", pl: "Muszę się spieszyć.", fr: "Je dois me dépêcher.", grammarFocus: "g-14-2",
        wordBank: ["Muszę", "się", "spieszyć", "mogę", "spieszę"] }
    ],
    dialogues: [
      {
        id: "d-14-1",
        title: "Le matin",
        lines: [
          { who: "A", pl: "O której wstajesz?", fr: "À quelle heure te lèves-tu ?" },
          { who: "B", pl: "Wstaję o szóstej. A ty?", fr: "Je me lève à six heures. Et toi ?" },
          { who: "A", pl: "Ja o siódmej. Długo się ubierasz?", fr: "Moi à sept heures. Tu mets longtemps à t'habiller ?" },
          { who: "B", pl: "Nie, ubieram się bardzo szybko.", fr: "Non, je m'habille très vite.",
            target: true, wordBank: ["Nie", "ubieram", "się", "bardzo", "szybko", "ubiera", "szybki"] }
        ]
      }
    ],
    readings: [
      {
        id: "r-14-1",
        title: "Rano w naszym domu",
        paragraphs: [
          "Budzę się o szóstej, ale wstaję o wpół do siódmej. Myję się szybko i budzę dzieci. Mój syn ubiera się sam, ale nigdy się nie spieszy.",
          "W łazience jest mój mąż. Goli się i śpiewa. Córka czeka i się denerwuje: „Tata zawsze goli się tak długo!”",
          "O ósmej wszyscy się spieszą i nikt nie ma czasu na kawę. Wieczorem kładziemy się o dziesiątej i zawsze mówimy: „Jutro wstaniemy bardzo wcześnie!” Ale rano wszyscy znowu śpią."
        ],
        questions: [
          { id: "rq-14-1-1", question: "À quelle heure la mère se lève-t-elle ?",
            options: ["À six heures et demie", "À six heures", "À huit heures"], answer: "À six heures et demie" },
          { id: "rq-14-1-2", question: "Pourquoi la fille s'énerve-t-elle ?",
            options: ["Son père occupe la salle de bains", "Son frère est trop lent", "Il n'y a plus de café"], answer: "Son père occupe la salle de bains" },
          { id: "rq-14-1-3", question: "Que promet la famille chaque soir ?",
            options: ["De se lever tôt", "De se coucher plus tôt", "De boire moins de café"], answer: "De se lever tôt" }
        ]
      }
    ],
    productions: [
      { id: "p-14-1", prompt: "Traduis : « Je me lave à six heures. »",
        answers: ["Myję się o szóstej.", "Ja myję się o szóstej.", "O szóstej się myję.", "O szóstej myję się."],
        grammarFocus: "g-14-1", hint: "myć się : myję się" },
      { id: "p-14-2", prompt: "Traduis : « Elle apprend le polonais. »",
        answers: ["Ona uczy się polskiego.", "Uczy się polskiego.", "Ona się uczy polskiego.", "Ona uczy się języka polskiego.", "Uczy się języka polskiego."],
        grammarFocus: "g-14-2", hint: "uczyć się + génitif" }
    ]
  },

  /* ================================ 17 =============================== */
  {
    id: "lesson-15",
    order: 42,
    title: "Le corps et la santé — chez le médecin",
    theme: "santé",
    mascotIntro:
      "« Aïe, Żubr a mal à la corne ! » Chez le médecin, il faut savoir dire où on a mal. Apprenons le corps et la santé. 🩺",
    grammarNotes: [
      {
        id: "g-15-1",
        title: "Dire où on a mal : « boli mnie … »",
        explanationFr:
          "La partie du corps est le SUJET (au nominatif) et « mnie » = « me » (accusatif). « Boli mnie głowa » = j'ai mal à la tête. Au pluriel, le verbe devient « bolą » : « Bolą mnie nogi ».",
        examples: [
          { pl: "Boli mnie głowa.", fr: "J'ai mal à la tête.", note: "singulier → boli" },
          { pl: "Bolą mnie nogi.", fr: "J'ai mal aux jambes.", note: "pluriel → bolą" }
        ]
      },
      {
        id: "g-15-2",
        title: "Chez quelqu'un : « u » + génitif",
        explanationFr:
          "Pour « chez le médecin » on utilise « u » + génitif (lekarz → u lekarza). Pour aller quelque part : « do » + génitif (do lekarza, do apteki).",
        examples: [
          { pl: "Idę do lekarza.", fr: "Je vais chez le médecin.", note: "do + génitif" },
          { pl: "Jestem u lekarza.", fr: "Je suis chez le médecin.", note: "u + génitif" }
        ]
      }
    ],
    vocabulary: [
      { id: "v-15-glowa", pl: "głowa", fr: "la tête", category: "corps" },
      { id: "v-15-gardlo", pl: "gardło", fr: "la gorge", category: "corps" },
      { id: "v-15-reka", pl: "ręka", fr: "la main / le bras", category: "corps" },
      { id: "v-15-noga", pl: "noga", fr: "la jambe / le pied", category: "corps" },
      { id: "v-15-brzuch", pl: "brzuch", fr: "le ventre", category: "corps" },
      { id: "v-15-zab", pl: "ząb", fr: "la dent", category: "corps" },
      { id: "v-15-oko", pl: "oko", fr: "l'œil", category: "corps" },
      { id: "v-15-lekarz", pl: "lekarz", fr: "le médecin", category: "santé" },
      { id: "v-15-apteka", pl: "apteka", fr: "la pharmacie", category: "santé" },
      { id: "v-15-chory", pl: "chory", fr: "malade", category: "santé",
        example: { pl: "Mój syn jest chory.", fr: "Mon fils est malade." } },
      { id: "v-15-zdrowy", pl: "zdrowy", fr: "en bonne santé", category: "santé",
        example: { pl: "Jabłka są zdrowe.", fr: "Les pommes sont bonnes pour la santé." } },
      { id: "v-15-lek", pl: "lek", fr: "le médicament", category: "santé" }
    ],
    sentences: [
      { id: "s-15-1", pl: "Boli mnie głowa.", fr: "J'ai mal à la tête.", grammarFocus: "g-15-1", clozeWord: "Boli",
        wordBank: ["Boli", "mnie", "głowa", "mi", "bolą"] },
      { id: "s-15-2", pl: "Bolą mnie nogi.", fr: "J'ai mal aux jambes.", grammarFocus: "g-15-1",
        wordBank: ["Bolą", "mnie", "nogi", "boli", "noga"] },
      { id: "s-15-3", pl: "Idę do lekarza.", fr: "Je vais chez le médecin.", grammarFocus: "g-15-2",
        wordBank: ["Idę", "do", "lekarza", "lekarz", "lekarzem"] },
      { id: "s-15-4", pl: "Gdzie jest apteka?", fr: "Où est la pharmacie ?", grammarFocus: "g-15-2",
        wordBank: ["Gdzie", "jest", "apteka", "aptekę", "są"] }
    ],
    dialogues: [
      {
        id: "d-15-1",
        title: "Chez le médecin",
        lines: [
          { who: "A", pl: "Dzień dobry, co pana boli?", fr: "Bonjour, où avez-vous mal ?" },
          { who: "B", pl: "Boli mnie głowa i gardło.", fr: "J'ai mal à la tête et à la gorge." },
          { who: "A", pl: "A nogi?", fr: "Et les jambes ?" },
          { who: "B", pl: "Tak, nogi też mnie bolą.", fr: "Oui, j'ai aussi mal aux jambes.",
            target: true, wordBank: ["Tak", "nogi", "też", "mnie", "bolą", "boli", "noga"] }
        ]
      }
    ],
    readings: [
      {
        id: "r-15-1",
        title: "Trzy dni w domu",
        paragraphs: [
          "Dzisiaj nie idę do pracy, bo jestem chory. Boli mnie głowa i gardło, bolą mnie też nogi. Rano byłem u lekarza. Lekarz był bardzo miły. Powiedział: „Musi pan odpoczywać trzy dni i pić dużo wody.”",
          "Moja żona była w aptece i kupiła lek. Dzieci zrobiły herbatę i zupę.",
          "Czytam, śpię i jem zupę w łóżku. Teraz nic mnie już nie boli, ale nikt tego nie wie. Dlaczego nic nie mówię? Bo bardzo lubię tak odpoczywać!"
        ],
        questions: [
          { id: "rq-15-1-1", question: "Qu'a conseillé le médecin ?",
            options: ["Trois jours de repos", "De manger de la soupe", "De retourner au travail"], answer: "Trois jours de repos" },
          { id: "rq-15-1-2", question: "Qui est allé à la pharmacie ?",
            options: ["Sa femme", "Ses enfants", "Lui-même"], answer: "Sa femme" },
          { id: "rq-15-1-3", question: "Pourquoi ne dit-il pas qu'il va mieux ?",
            options: ["Il aime bien se reposer ainsi", "Il a encore mal à la gorge", "Il a peur du médecin"], answer: "Il aime bien se reposer ainsi" }
        ]
      }
    ],
    productions: [
      { id: "p-15-1", prompt: "Traduis : « J'ai mal au ventre. »",
        answers: ["Boli mnie brzuch.", "Brzuch mnie boli."],
        grammarFocus: "g-15-1", hint: "boli mnie + nominatif" },
      { id: "p-15-2", prompt: "Traduis : « Je suis chez le médecin. »",
        answers: ["Jestem u lekarza.", "Ja jestem u lekarza."],
        grammarFocus: "g-15-2", hint: "u + génitif" }
    ]
  },

  /* ================================ 18 =============================== */
  {
    id: "lesson-16",
    order: 45,
    title: "En ville — trouver son chemin",
    theme: "ville",
    mascotIntro:
      "Żubr est perdu en ville : la gare, à droite ? tout droit ? Apprenons à demander et indiquer le chemin. 🗺️",
    grammarNotes: [
      {
        id: "g-16-1",
        title: "Aller : iść ou jechać ? idę ou chodzę ?",
        explanationFr:
          "Première question, le moyen. « iść » = aller à pied (idę, idziesz…), « jechać » = aller en véhicule (jadę, jedziesz…). Deuxième question, l'habitude. Idę et jadę décrivent UN trajet, maintenant ou bientôt. Pour ce qu'on fait régulièrement, on change de verbe : chodzę (à pied), jeżdżę (en véhicule). Teraz idę do pracy, mais Codziennie chodzę do pracy.",
        examples: [
          { pl: "Idę do sklepu.", fr: "Je vais au magasin (à pied).", note: "iść → idę" },
          { pl: "Jadę do Warszawy.", fr: "Je vais à Varsovie (en véhicule).", note: "jechać → jadę" },
          { pl: "Codziennie chodzę do szkoły.", fr: "Je vais à l'école tous les jours.", note: "habitude : chodzę" }
        ]
      },
      {
        id: "g-16-2",
        title: "La destination : do ou na ? Et la direction",
        explanationFr:
          "« do » + génitif pour les villes, la plupart des pays et l'intérieur des bâtiments : do Warszawy, do Polski, do sklepu, do szkoły. « na » + accusatif pour les gares et les aéroports, les lieux ouverts et les événements : na dworzec, na lotnisko, na plażę, na koncert. Le bon réflexe est d'apprendre la préposition avec le lieu. Pour la direction : prosto (tout droit), w prawo (à droite), w lewo (à gauche).",
        examples: [
          { pl: "Idę na dworzec.", fr: "Je vais à la gare.", note: "na + accusatif" },
          { pl: "Idę do apteki.", fr: "Je vais à la pharmacie.", note: "do + génitif" },
          { pl: "Skręć w prawo.", fr: "Tourne à droite." }
        ]
      }
    ],
    vocabulary: [
      { id: "v-16-miasto", pl: "miasto", fr: "la ville", category: "ville" },
      { id: "v-16-ulica", pl: "ulica", fr: "la rue", category: "ville" },
      { id: "v-16-dworzec", pl: "dworzec", fr: "la gare", category: "ville" },
      { id: "v-16-przystanek", pl: "przystanek", fr: "l'arrêt", category: "ville" },
      { id: "v-16-most", pl: "most", fr: "le pont", category: "ville" },
      { id: "v-16-skrecic", pl: "skręcić", fr: "tourner", category: "direction",
        example: { pl: "Trzeba skręcić za mostem.", fr: "Il faut tourner après le pont. (imperfectif : skręcać)" } },
      { id: "v-16-prosto", pl: "prosto", fr: "tout droit", category: "direction",
        example: { pl: "Proszę iść prosto.", fr: "Allez tout droit." } },
      { id: "v-16-wprawo", pl: "w prawo", fr: "à droite", category: "direction",
        example: { pl: "Na światłach w prawo.", fr: "Au feu, à droite." } },
      { id: "v-16-wlewo", pl: "w lewo", fr: "à gauche", category: "direction",
        example: { pl: "Proszę skręcić w lewo.", fr: "Tournez à gauche." } },
      { id: "v-16-blisko", pl: "blisko", fr: "près", category: "direction",
        example: { pl: "Mieszkam blisko parku.", fr: "J'habite près du parc. (+ génitif)" } },
      { id: "v-16-daleko", pl: "daleko", fr: "loin", category: "direction",
        example: { pl: "Czy to daleko stąd?", fr: "Est-ce loin d'ici ?" } },
      { id: "v-16-mapa", pl: "mapa", fr: "la carte (géographique)", category: "ville" },
      { id: "v-16-miejsce", pl: "miejsce", fr: "l'endroit / la place", category: "ville",
        example: { pl: "Czy to miejsce jest wolne?", fr: "Est-ce que cette place est libre ?" } }
    ],
    sentences: [
      { id: "s-16-1", pl: "Idę na dworzec.", fr: "Je vais à la gare.", grammarFocus: "g-16-2", clozeWord: "na",
        wordBank: ["Idę", "na", "dworzec", "do", "dworcu"] },
      { id: "s-16-2", pl: "Jadę do Warszawy.", fr: "Je vais à Varsovie (en train).", grammarFocus: "g-16-1", clozeWord: "Jadę",
        wordBank: ["Jadę", "do", "Warszawy", "Warszawa", "na"] },
      { id: "s-16-3", pl: "Skręć w prawo.", fr: "Tourne à droite.", grammarFocus: "g-16-2", clozeWord: "prawo",
        wordBank: ["Skręć", "w", "prawo", "lewy", "na"] },
      { id: "s-16-4", pl: "Przystanek jest blisko.", fr: "L'arrêt est près.", grammarFocus: "g-16-2", clozeWord: "blisko",
        wordBank: ["Przystanek", "jest", "blisko", "daleka", "są"] }
    ],
    dialogues: [
      {
        id: "d-16-1",
        title: "Où vas-tu ?",
        lines: [
          { who: "A", pl: "Dokąd idziesz?", fr: "Où vas-tu ?" },
          { who: "B", pl: "Idę na dworzec. Mam pociąg o piątej.", fr: "Je vais à la gare. J'ai un train à cinq heures." },
          { who: "A", pl: "A dokąd jedziesz?", fr: "Et où vas-tu en train ?" },
          { who: "B", pl: "Jadę do Krakowa na koncert.", fr: "Je vais à Cracovie pour un concert.",
            target: true, wordBank: ["Jadę", "do", "Krakowa", "na", "koncert", "Kraków", "koncercie"] }
        ]
      }
    ],
    readings: [
      {
        id: "r-16-1",
        title: "Gdzie jest dworzec?",
        paragraphs: [
          "Anna jest pierwszy raz w Krakowie. Idzie na dworzec, bo o czwartej jedzie do Warszawy. Pyta: „Przepraszam, gdzie jest dworzec?” Starszy pan mówi: „To blisko. Proszę iść prosto, a potem skręcić w prawo.”",
          "Anna idzie prosto i skręca w lewo. Widzi park i szkołę, ale dworca nie ma. Pyta jeszcze raz. Młoda kobieta mówi: „Dworzec? To teraz daleko! Trzeba wziąć autobus.”",
          "Anna czeka na przystanku i myśli: „Mam mapę w telefonie. Dlaczego nigdy nie patrzę na mapę?”"
        ],
        questions: [
          { id: "rq-16-1-1", question: "Où Anna va-t-elle à quatre heures ?",
            options: ["À Varsovie", "À Cracovie", "Au parc"], answer: "À Varsovie" },
          { id: "rq-16-1-2", question: "Quelle erreur Anna a-t-elle faite ?",
            options: ["Elle a tourné à gauche", "Elle a pris le mauvais bus", "Elle est allée tout droit"], answer: "Elle a tourné à gauche" },
          { id: "rq-16-1-3", question: "Comment va-t-elle finalement à la gare ?",
            options: ["En bus", "À pied", "En taxi"], answer: "En bus" }
        ]
      }
    ],
    productions: [
      { id: "p-16-1", prompt: "Traduis : « Je vais à la gare à pied tous les jours. »",
        answers: ["Codziennie chodzę na dworzec.", "Chodzę codziennie na dworzec.", "Chodzę na dworzec codziennie.", "Codziennie chodzę na dworzec pieszo.", "Codziennie chodzę pieszo na dworzec."],
        grammarFocus: "g-16-1", hint: "une habitude : chodzę, pas idę" },
      { id: "p-16-2", prompt: "Traduis : « Nous allons à l'école (à pied, maintenant). »",
        answers: ["Idziemy do szkoły.", "My idziemy do szkoły.", "Idziemy teraz do szkoły.", "Teraz idziemy do szkoły."],
        grammarFocus: "g-16-2", hint: "un bâtiment : do + génitif" }
    ]
  },

  /* ================================ 19 =============================== */
  {
    id: "lesson-17",
    order: 46,
    title: "Les transports — l'instrumental",
    theme: "instrumental",
    mascotIntro:
      "Żubr voyage : en bus, en train, avec un copain… Le cas « instrumental » sert au moyen de transport ET à dire son métier. 🚋",
    grammarNotes: [
      {
        id: "g-17-1",
        title: "Le moyen de transport : instrumental",
        explanationFr:
          "« comment ? / par quel moyen ? » → instrumental. Masculin/neutre → -em : autobus → autobusem, pociąg → pociągiem, samochód → samochodem. « Jadę autobusem. »",
        examples: [
          { pl: "Jadę autobusem.", fr: "Je vais en bus.", note: "autobus → autobusem" },
          { pl: "Jadę pociągiem.", fr: "Je vais en train.", note: "pociąg → pociągiem" }
        ]
      },
      {
        id: "g-17-2",
        title: "« avec » et le métier : instrumental aussi",
        explanationFr:
          "« z » + instrumental = avec (z kolegą). Et le métier après « być » se met à l'instrumental : « Jestem nauczycielem » (masc. -em), « Jestem lekarką » (fém. -ą).",
        examples: [
          { pl: "Jestem nauczycielem.", fr: "Je suis enseignant.", note: "métier → instrumental" },
          { pl: "Idę z kolegą.", fr: "Je vais avec un copain.", note: "kolega → z kolegą" }
        ]
      }
    ],
    vocabulary: [
      { id: "v-17-autobus", pl: "autobus", fr: "le bus", category: "transport" },
      { id: "v-17-pociag", pl: "pociąg", fr: "le train", category: "transport" },
      { id: "v-17-samochod", pl: "samochód", fr: "la voiture", category: "transport" },
      { id: "v-17-rower", pl: "rower", fr: "le vélo", category: "transport" },
      { id: "v-17-samolot", pl: "samolot", fr: "l'avion", category: "transport" },
      { id: "v-17-nauczyciel", pl: "nauczyciel", fr: "l'enseignant", category: "métier" },
      { id: "v-17-inzynier", pl: "inżynier", fr: "l'ingénieur", category: "métier" },
      { id: "v-17-kierowca", pl: "kierowca", fr: "le chauffeur", category: "métier" },
      { id: "v-17-kolega", pl: "kolega", fr: "le copain / collègue", category: "personne" },
      { id: "v-17-bilet", pl: "bilet", fr: "le billet", category: "transport" },
      { id: "v-17-peron", pl: "peron", fr: "le quai", category: "transport" },
      { id: "v-17-lotnisko", pl: "lotnisko", fr: "l'aéroport", category: "transport" }
    ],
    sentences: [
      { id: "s-17-1", pl: "Jadę autobusem do pracy.", fr: "Je vais au travail en bus.", grammarFocus: "g-17-1",
        wordBank: ["Jadę", "autobusem", "do", "pracy", "autobus", "praca"] },
      { id: "s-17-2", pl: "Jadę do Krakowa pociągiem.", fr: "Je vais à Cracovie en train.", grammarFocus: "g-17-1",
        wordBank: ["Jadę", "do", "Krakowa", "pociągiem", "pociąg", "Kraków"] },
      { id: "s-17-3", pl: "Jestem nauczycielem.", fr: "Je suis enseignant.", grammarFocus: "g-17-2",
        wordBank: ["Jestem", "nauczycielem", "nauczyciel", "nauczyciela"] },
      { id: "s-17-4", pl: "Idę z kolegą.", fr: "Je vais avec un copain.", grammarFocus: "g-17-2",
        wordBank: ["Idę", "z", "kolegą", "kolega", "kolegę"] }
    ],
    dialogues: [
      {
        id: "d-17-1",
        title: "Comment y vas-tu ?",
        lines: [
          { who: "A", pl: "Jedziesz do pracy samochodem?", fr: "Tu vas au travail en voiture ?" },
          { who: "B", pl: "Nie, jadę autobusem. A ty?", fr: "Non, j'y vais en bus. Et toi ?" },
          { who: "A", pl: "Ja jadę rowerem. A twój brat?", fr: "Moi, j'y vais à vélo. Et ton frère ?" },
          { who: "B", pl: "Brat jedzie pociągiem z kolegą.", fr: "Mon frère y va en train avec un copain.",
            target: true, wordBank: ["Brat", "jedzie", "pociągiem", "z", "kolegą", "pociąg", "kolega"] }
        ]
      }
    ],
    readings: [
      {
        id: "r-17-1",
        title: "Rowerem czy samochodem?",
        paragraphs: [
          "Jestem nauczycielką i jeżdżę do szkoły rowerem. To tylko dziesięć minut. Mój mąż jest inżynierem i pracuje daleko od domu. Jeździ pociągiem, bo w pociągu może czytać. Nasz syn chodzi do szkoły z kolegą, a córka jeździ autobusem z koleżanką.",
          "Ale wczoraj syn wziął mój rower i musiałam jechać do pracy samochodem. Na ulicy było bardzo dużo samochodów i jechałam aż czterdzieści minut! Byłam bardzo zła.",
          "Kiedy wreszcie byłam w szkole, dzieci już czekały i pytały: „Dlaczego pani jest tak późno?” Dzisiaj znowu jadę rowerem. A syn? Syn idzie do szkoły pieszo, jak zawsze."
        ],
        questions: [
          { id: "rq-17-1-1", question: "Pourquoi le mari prend-il le train ?",
            options: ["Il peut y lire", "Il n'a pas de voiture", "Il travaille tout près"], answer: "Il peut y lire" },
          { id: "rq-17-1-2", question: "Comment la narratrice est-elle allée à l'école hier ?",
            options: ["En voiture", "À vélo", "En bus"], answer: "En voiture" },
          { id: "rq-17-1-3", question: "Quelle a été la conséquence ?",
            options: ["Elle est arrivée en retard", "Elle a manqué son train", "Elle a perdu son vélo"], answer: "Elle est arrivée en retard" }
        ]
      }
    ],
    productions: [
      { id: "p-17-1", prompt: "Traduis : « Je vais au travail à vélo. »",
        answers: ["Jadę do pracy rowerem.", "Jadę rowerem do pracy.", "Jeżdżę do pracy rowerem.", "Jeżdżę rowerem do pracy.", "Jadę do pracy na rowerze.", "Jeżdżę do pracy na rowerze."],
        grammarFocus: "g-17-1", hint: "moyen de transport à l'instrumental" },
      { id: "p-17-2", prompt: "Traduis : « Elle va au magasin avec sa sœur. »",
        answers: ["Ona idzie do sklepu z siostrą.", "Idzie do sklepu z siostrą.", "Ona idzie z siostrą do sklepu.", "Idzie z siostrą do sklepu.", "Ona idzie do sklepu ze swoją siostrą.", "Idzie do sklepu ze swoją siostrą."],
        grammarFocus: "g-17-2", hint: "z + instrumental : siostrą" }
    ]
  },

  /* ================================ 20 =============================== */
  {
    id: "lesson-18",
    order: 49,
    title: "Au marché et à table — le datif",
    theme: "datif",
    mascotIntro:
      "Żubr adore le marché : « Ce chou me plaît ! » Pour dire « à qui » et « ça me plaît », voici le datif. 🥕",
    grammarNotes: [
      {
        id: "g-18-1",
        title: "« ça me plaît » : podoba mi się / smakuje mi",
        explanationFr:
          "Le datif répond à « à qui ? ». Pronoms : mi (à moi), ci (à toi), mu (à lui), jej (à elle), nam (à nous). « Podoba mi się » = ça me plaît ; « smakuje mi » = c'est bon (au goût) pour moi.",
        examples: [
          { pl: "Podoba mi się Kraków.", fr: "Cracovie me plaît." },
          { pl: "Smakuje mi ta zupa.", fr: "Cette soupe me plaît (est bonne)." }
        ]
      },
      {
        id: "g-18-2",
        title: "Donner, aider : les désinences du datif",
        explanationFr:
          "Dawać (donner), pomagać (aider) et dziękować (remercier) demandent le datif. Masculin : -owi (syn → synowi, sąsiad → sąsiadowi), sauf quelques mots courts en -u (brat → bratu, pan → panu, pies → psu). Féminin : -e, avec une consonne qui change (mama → mamie, siostra → siostrze), ou -i / -y après une consonne molle (babcia → babci). Neutre : -u (dziecko → dziecku). Kolega se termine par -a : il suit donc le féminin (koledze). Au pluriel, c'est toujours -om : dzieciom.",
        examples: [
          { pl: "Daję prezent mamie.", fr: "Je donne un cadeau à maman.", note: "mama → mamie" },
          { pl: "Pomagam synowi.", fr: "J'aide mon fils.", note: "syn → synowi" },
          { pl: "Pomagam koledze.", fr: "J'aide un copain.", note: "kolega → koledze" }
        ]
      }
    ],
    vocabulary: [
      { id: "v-18-targ", pl: "targ", fr: "le marché", category: "courses" },
      { id: "v-18-warzywa", pl: "warzywa", fr: "les légumes", category: "nourriture" },
      { id: "v-18-owoce", pl: "owoce", fr: "les fruits", category: "nourriture" },
      { id: "v-18-pomidor", pl: "pomidor", fr: "la tomate", category: "nourriture" },
      { id: "v-18-marchewka", pl: "marchewka", fr: "la carotte", category: "nourriture" },
      { id: "v-18-cebula", pl: "cebula", fr: "l'oignon", category: "nourriture" },
      { id: "v-18-smaczny", pl: "smaczny", fr: "savoureux / bon", category: "description",
        example: { pl: "Ten ser jest bardzo smaczny.", fr: "Ce fromage est très bon." } },
      { id: "v-18-swiezy", pl: "świeży", fr: "frais", category: "description",
        example: { pl: "Czy ten chleb jest świeży?", fr: "Ce pain est-il frais ?" } },
      { id: "v-18-prezent", pl: "prezent", fr: "le cadeau", category: "objet" },
      { id: "v-18-dawac", pl: "dawać", fr: "donner", category: "verbe",
        example: { pl: "Dziadek daje dzieciom cukierki.", fr: "Papi donne des bonbons aux enfants. (daję, dajesz ; perfectif : dać)" } },
      { id: "v-18-pomagac", pl: "pomagać", fr: "aider", category: "verbe",
        example: { pl: "Często pomagam babci.", fr: "J'aide souvent mamie. (+ datif ; perfectif : pomóc)" } },
      { id: "v-18-podobamisie", pl: "podoba mi się", fr: "ça me plaît", category: "expression",
        example: { pl: "Podoba mi się twój dom.", fr: "Ta maison me plaît." } }
    ],
    sentences: [
      { id: "s-18-1", pl: "Podoba mi się Kraków.", fr: "Cracovie me plaît.", grammarFocus: "g-18-1", clozeWord: "mi",
        wordBank: ["Podoba", "mi", "się", "Kraków", "mnie", "Krakowa"] },
      { id: "s-18-2", pl: "Smakuje mi ta zupa.", fr: "Cette soupe me plaît.", grammarFocus: "g-18-1", clozeWord: "mi",
        wordBank: ["Smakuje", "mi", "ta", "zupa", "mnie", "zupę"] },
      { id: "s-18-3", pl: "Daję prezent mamie.", fr: "Je donne un cadeau à maman.", grammarFocus: "g-18-2", clozeWord: "mamie",
        wordBank: ["Daję", "prezent", "mamie", "mama", "mamę"] },
      { id: "s-18-4", pl: "Pomagam koledze.", fr: "J'aide un copain.", grammarFocus: "g-18-2", clozeWord: "koledze",
        wordBank: ["Pomagam", "koledze", "kolega", "kolegę"] }
    ],
    dialogues: [
      {
        id: "d-18-1",
        title: "Les cadeaux",
        lines: [
          { who: "A", pl: "Masz już prezenty na święta?", fr: "Tu as déjà les cadeaux pour les fêtes ?" },
          { who: "B", pl: "Tak, daję siostrze książkę.", fr: "Oui, je donne un livre à ma sœur." },
          { who: "A", pl: "A co dajesz bratu?", fr: "Et que donnes-tu à ton frère ?" },
          { who: "B", pl: "Daję bratu nowy sweter.", fr: "Je donne un nouveau pull à mon frère.",
            target: true, wordBank: ["Daję", "bratu", "nowy", "sweter", "brata", "nowego"] }
        ]
      }
    ],
    readings: [
      {
        id: "r-18-1",
        title: "Zupa Marka",
        paragraphs: [
          "W sobotę Marek idzie na targ, bo chce zrobić dobry obiad. Kupuje świeże warzywa: pomidory, marchewkę i cebulę. Pan na targu daje Markowi jabłko i pyta: „Smakuje panu?” Marek mówi: „Bardzo mi smakuje! Poproszę dwa kilogramy.”",
          "W domu Marek gotuje zupę. Syn pomaga tacie i kroi marchewkę, a córka daje psu mięso. Żona wraca z pracy i mówi: „Jak tu ładnie! Podoba mi się ten obiad.”",
          "Zupa smakuje żonie i córce, ale synowi nie smakuje. „Nie lubię marchewki”, mówi syn. „To dlaczego kroiłeś marchewkę?”, pyta Marek. „Bo lubię ci pomagać!”"
        ],
        questions: [
          { id: "rq-18-1-1", question: "Que lui donne le vendeur du marché ?",
            options: ["Une pomme", "Une tomate", "Une carotte"], answer: "Une pomme" },
          { id: "rq-18-1-2", question: "Comment le fils aide-t-il son père ?",
            options: ["Il coupe les carottes", "Il nourrit le chien", "Il va au marché"], answer: "Il coupe les carottes" },
          { id: "rq-18-1-3", question: "Pourquoi le fils n'aime-t-il pas la soupe ?",
            options: ["Il n'aime pas les carottes", "Elle est trop chaude", "Il n'y a pas de viande"], answer: "Il n'aime pas les carottes" }
        ]
      }
    ],
    productions: [
      { id: "p-18-1", prompt: "Traduis : « Cette robe me plaît. »",
        answers: ["Podoba mi się ta sukienka.", "Ta sukienka mi się podoba.", "Ta sukienka podoba mi się."],
        grammarFocus: "g-18-1", hint: "podoba mi się + nominatif" },
      { id: "p-18-2", prompt: "Traduis : « J'aide mon frère. »",
        answers: ["Pomagam bratu.", "Ja pomagam bratu.", "Pomagam mojemu bratu.", "Pomagam swojemu bratu."],
        grammarFocus: "g-18-2", hint: "pomagać + datif : brat, mot court en -u" }
    ]
  },

  /* ================================ 21 =============================== */
  {
    id: "lesson-19",
    order: 54,
    title: "Comparer — le comparatif et le superlatif",
    theme: "comparaisons",
    mascotIntro:
      "Żubr est le plus grand, le plus fort, le plus modeste aussi… Apprenons à comparer : plus grand, moins cher, le meilleur ! 🏅",
    grammarNotes: [
      {
        id: "g-19-1",
        title: "Le comparatif : -szy ou bardziej + « niż »",
        explanationFr:
          "Adjectifs courts : + -szy (tani → tańszy, duży → większy). Irréguliers : dobry → lepszy, zły → gorszy. On compare avec « niż » : « większy niż … ».",
        examples: [
          { pl: "Warszawa jest większa niż Kraków.", fr: "Varsovie est plus grande que Cracovie." },
          { pl: "Ten hotel jest tańszy.", fr: "Cet hôtel est moins cher.", note: "tani → tańszy" }
        ]
      },
      {
        id: "g-19-2",
        title: "Le superlatif : naj- + comparatif",
        explanationFr:
          "On ajoute « naj- » devant le comparatif : lepszy → najlepszy, większy → największy, tańszy → najtańszy. « To jest najlepszy hotel. »",
        examples: [
          { pl: "To jest najlepszy hotel.", fr: "C'est le meilleur hôtel." },
          { pl: "To najtańszy bilet.", fr: "C'est le billet le moins cher." }
        ]
      }
    ],
    vocabulary: [
      { id: "v-19-tani", pl: "tani", fr: "bon marché", category: "description",
        example: { pl: "To tani bilet.", fr: "C'est un billet bon marché." } },
      { id: "v-19-drogi", pl: "drogi", fr: "cher", category: "description",
        example: { pl: "Ten hotel jest za drogi.", fr: "Cet hôtel est trop cher." } },
      { id: "v-19-tanszy", pl: "tańszy", fr: "moins cher", category: "comparaison",
        example: { pl: "Czy jest coś tańszego?", fr: "Y a-t-il quelque chose de moins cher ?" } },
      { id: "v-19-drozszy", pl: "droższy", fr: "plus cher", category: "comparaison" },
      { id: "v-19-lepszy", pl: "lepszy", fr: "meilleur", category: "comparaison",
        example: { pl: "Mam lepszy pomysł.", fr: "J'ai une meilleure idée." } },
      { id: "v-19-gorszy", pl: "gorszy", fr: "pire", category: "comparaison",
        example: { pl: "Dzisiaj mam gorszy dzień.", fr: "Aujourd'hui, je suis dans un moins bon jour." } },
      { id: "v-19-wiekszy", pl: "większy", fr: "plus grand", category: "comparaison",
        example: { pl: "Potrzebuję większego rozmiaru.", fr: "J'ai besoin d'une taille au-dessus." } },
      { id: "v-19-mniejszy", pl: "mniejszy", fr: "plus petit", category: "comparaison" },
      { id: "v-19-szybki", pl: "szybki", fr: "rapide", category: "description" },
      { id: "v-19-wolny", pl: "wolny", fr: "lent / libre", category: "description" },
      { id: "v-19-niz", pl: "niż", fr: "que (comparaison)", category: "grammaire",
        example: { pl: "Kot jest mniejszy niż pies.", fr: "Le chat est plus petit que le chien." } },
      { id: "v-19-najlepszy", pl: "najlepszy", fr: "le meilleur", category: "comparaison",
        example: { pl: "Jesteś moim najlepszym przyjacielem.", fr: "Tu es mon meilleur ami." } }
    ],
    sentences: [
      { id: "s-19-1", pl: "Ten hotel jest tańszy.", fr: "Cet hôtel est moins cher.", grammarFocus: "g-19-1",
        wordBank: ["Ten", "hotel", "jest", "tańszy", "tani", "tania"] },
      { id: "s-19-2", pl: "Warszawa jest większa niż Kraków.", fr: "Varsovie est plus grande que Cracovie.", grammarFocus: "g-19-1", clozeWord: "większa",
        wordBank: ["Warszawa", "jest", "większa", "niż", "Kraków", "duża", "większy"] },
      { id: "s-19-3", pl: "To jest najlepszy hotel.", fr: "C'est le meilleur hôtel.", grammarFocus: "g-19-2",
        wordBank: ["To", "jest", "najlepszy", "hotel", "lepszy", "dobry"] },
      { id: "s-19-4", pl: "Pociąg jest szybszy niż autobus.", fr: "Le train est plus rapide que le bus.", grammarFocus: "g-19-1",
        wordBank: ["Pociąg", "jest", "szybszy", "niż", "autobus", "szybki", "szybsza"] }
    ],
    dialogues: [
      {
        id: "d-19-1",
        title: "Quel hôtel ?",
        lines: [
          { who: "A", pl: "Który hotel jest lepszy?", fr: "Quel hôtel est le meilleur ?" },
          { who: "B", pl: "Hotel Polski. Ma większe pokoje.", fr: "L'hôtel Polski. Il a de plus grandes chambres." },
          { who: "A", pl: "Czy jest droższy niż ten?", fr: "Est-il plus cher que celui-ci ?" },
          { who: "B", pl: "Nie, jest tańszy niż ten.", fr: "Non, il est moins cher que celui-ci.",
            target: true, wordBank: ["Nie", "jest", "tańszy", "niż", "ten", "tani", "najtańszy"] }
        ]
      }
    ],
    readings: [
      {
        id: "r-19-1",
        title: "Trzy hotele",
        questionLang: "pl",
        paragraphs: [
          "Szukamy hotelu w Warszawie. Są trzy. Hotel Centrum jest największy i najlepszy, ale też najdroższy. Jedna noc kosztuje siedemset złotych! Hotel Park jest mniejszy i tańszy, ale trochę daleko od centrum. Najtańszy jest Hotel Mini. Ma bardzo małe pokoje i jest blisko dworca.",
          "Mój mąż woli Hotel Mini, bo jest najtańszy. Ja wolę Hotel Park, bo jest spokojniejszy. Syn woli Hotel Centrum, bo tam jest najlepsze śniadanie.",
          "W końcu mąż dzwoni do siostry. Jej mieszkanie w Warszawie nie jest większe niż pokój w hotelu, ale jest w centrum i nic nie kosztuje. To najlepszy plan!"
        ],
        questions: [
          { id: "rq-19-1-1", question: "Który hotel jest najdroższy?",
            options: ["Hotel Centrum", "Hotel Park", "Hotel Mini"], answer: "Hotel Centrum" },
          { id: "rq-19-1-2", question: "Dlaczego żona woli Hotel Park?",
            options: ["Bo jest spokojniejszy", "Bo jest najtańszy", "Bo jest blisko dworca"], answer: "Bo jest spokojniejszy" },
          { id: "rq-19-1-3", question: "Gdzie będą spać?",
            options: ["U siostry męża", "W Hotelu Park", "W Hotelu Mini"], answer: "U siostry męża" }
        ]
      }
    ],
    productions: [
      { id: "p-19-1", prompt: "Traduis : « Le train est plus cher que le bus. »",
        answers: ["Pociąg jest droższy niż autobus.", "Pociąg jest droższy od autobusu."],
        grammarFocus: "g-19-1", hint: "drogi → droższy ; niż" },
      { id: "p-19-2", prompt: "Traduis : « C'est le meilleur film. »",
        answers: ["To najlepszy film.", "To jest najlepszy film."],
        grammarFocus: "g-19-2", hint: "naj- + lepszy" }
    ]
  },

  /* ================================ 22 =============================== */
  {
    id: "lesson-20",
    order: 56,
    title: "La météo et les saisons",
    theme: "météo",
    mascotIntro:
      "Pluie, neige, soleil : Żubr broute par tous les temps. Parlons météo et saisons ! ☀️🌧️❄️",
    grammarNotes: [
      {
        id: "g-20-1",
        title: "Le temps qu'il fait : tournures impersonnelles",
        explanationFr:
          "Pas de sujet : « jest » + adverbe (jest zimno = il fait froid, jest ciepło = il fait chaud). Pour la pluie/neige : « pada deszcz » (il pleut), « pada śnieg » (il neige).",
        examples: [
          { pl: "Dziś jest zimno.", fr: "Aujourd'hui il fait froid." },
          { pl: "Pada deszcz.", fr: "Il pleut." }
        ]
      },
      {
        id: "g-20-2",
        title: "« en été, en hiver… » : les saisons à l'instrumental",
        explanationFr:
          "Pour dire « en telle saison », la saison passe à l'instrumental : wiosna → wiosną, lato → latem, jesień → jesienią, zima → zimą.",
        examples: [
          { pl: "Latem jest gorąco.", fr: "En été il fait chaud.", note: "lato → latem" },
          { pl: "Zimą pada śnieg.", fr: "En hiver il neige.", note: "zima → zimą" }
        ]
      }
    ],
    vocabulary: [
      { id: "v-20-pogoda", pl: "pogoda", fr: "le temps (météo)", category: "météo" },
      { id: "v-20-slonce", pl: "słońce", fr: "le soleil", category: "météo" },
      { id: "v-20-deszcz", pl: "deszcz", fr: "la pluie", category: "météo" },
      { id: "v-20-snieg", pl: "śnieg", fr: "la neige", category: "météo" },
      { id: "v-20-wiatr", pl: "wiatr", fr: "le vent", category: "météo" },
      { id: "v-20-chmura", pl: "chmura", fr: "le nuage", category: "météo" },
      { id: "v-20-wiosna", pl: "wiosna", fr: "le printemps", category: "saison" },
      { id: "v-20-lato", pl: "lato", fr: "l'été", category: "saison" },
      { id: "v-20-jesien", pl: "jesień", fr: "l'automne", category: "saison" },
      { id: "v-20-zima", pl: "zima", fr: "l'hiver", category: "saison" },
      { id: "v-20-cieplo", pl: "ciepło", fr: "chaud (il fait)", category: "météo",
        example: { pl: "Jest mi ciepło.", fr: "J'ai chaud. (datif + ciepło)" } },
      { id: "v-20-zimno", pl: "zimno", fr: "froid (il fait)", category: "météo",
        example: { pl: "Zimno ci?", fr: "Tu as froid ?" } }
    ],
    sentences: [
      { id: "s-20-1", pl: "Dziś jest zimno.", fr: "Aujourd'hui il fait froid.", grammarFocus: "g-20-1",
        wordBank: ["Dziś", "jest", "zimno", "zimny", "zima"] },
      { id: "s-20-2", pl: "Pada deszcz.", fr: "Il pleut.", grammarFocus: "g-20-1", clozeWord: "Pada",
        wordBank: ["Pada", "deszcz", "deszczem", "padać"] },
      { id: "s-20-3", pl: "Latem jest gorąco.", fr: "En été il fait chaud.", grammarFocus: "g-20-2", clozeWord: "Latem",
        wordBank: ["Latem", "jest", "gorąco", "lato", "gorący"] },
      { id: "s-20-4", pl: "Zimą pada śnieg.", fr: "En hiver il neige.", grammarFocus: "g-20-2", clozeWord: "Zimą",
        wordBank: ["Zimą", "pada", "śnieg", "zima", "śniegu"] }
    ],
    dialogues: [
      {
        id: "d-20-1",
        title: "Le temps chez vous",
        lines: [
          { who: "A", pl: "Jaka jest dzisiaj pogoda?", fr: "Quel temps fait-il aujourd'hui ?" },
          { who: "B", pl: "Pada deszcz i jest zimno.", fr: "Il pleut et il fait froid." },
          { who: "A", pl: "A jaka jest pogoda latem?", fr: "Et quel temps fait-il en été ?" },
          { who: "B", pl: "Latem zawsze jest ciepło.", fr: "En été, il fait toujours chaud.",
            target: true, wordBank: ["Latem", "zawsze", "jest", "ciepło", "lato", "ciepły"] }
        ]
      }
    ],
    readings: [
      {
        id: "r-20-1",
        title: "Cztery pory roku",
        questionLang: "pl",
        paragraphs: [
          "Wiosną w Polsce jest ciepło, ale często pada deszcz. Trzeba zawsze mieć parasol. Latem jest gorąco i ludzie jadą nad morze i w góry.",
          "Jesienią jest zimniej i często jest silny wiatr. W parku drzewa są żółte i czerwone. Moja żona najbardziej lubi jesień: długi spacer, a potem gorąca herbata w domu.",
          "Zimą pada śnieg i jest bardzo zimno. Dzieci są wtedy bardzo szczęśliwe, ale ja nie. Rok temu w styczniu było minus piętnaście stopni! Mój samochód nie chciał jechać i musiałem iść do pracy pieszo.",
          "A dzisiaj? Dzisiaj mamy kwiecień. Rano było słońce, o dziesiątej padał deszcz, a teraz pada śnieg! W kwietniu mamy w Polsce trochę zimy i trochę lata. Dlatego zawsze mam parasol, ciepłą czapkę i okulary."
        ],
        questions: [
          { id: "rq-20-1-1", question: "Co trzeba mieć wiosną?",
            options: ["Parasol", "Ciepłą czapkę", "Nowe buty"], answer: "Parasol" },
          { id: "rq-20-1-2", question: "Kiedy żona najbardziej lubi chodzić na spacer?",
            options: ["Jesienią", "Zimą", "Latem"], answer: "Jesienią" },
          { id: "rq-20-1-3", question: "Dlaczego w styczniu on szedł do pracy pieszo?",
            options: ["Bo samochód nie chciał jechać", "Bo była ładna pogoda", "Bo nie było autobusu"], answer: "Bo samochód nie chciał jechać" },
          { id: "rq-20-1-4", question: "Jaka jest dzisiaj pogoda?",
            options: ["Raz słońce, raz deszcz, raz śnieg", "Cały dzień pada deszcz", "Jest bardzo gorąco"], answer: "Raz słońce, raz deszcz, raz śnieg" }
        ]
      }
    ],
    productions: [
      { id: "p-20-1", prompt: "Traduis : « Il fait chaud aujourd'hui. » (doux, agréable)",
        answers: ["Dzisiaj jest ciepło.", "Dziś jest ciepło.", "Jest dzisiaj ciepło.", "Jest dziś ciepło.", "Dzisiaj ciepło."],
        grammarFocus: "g-20-1", hint: "jest + adverbe : ciepło" },
      { id: "p-20-2", prompt: "Traduis : « En hiver, il fait froid. »",
        answers: ["Zimą jest zimno.", "W zimie jest zimno.", "Jest zimno zimą."],
        grammarFocus: "g-20-2", hint: "la saison à l'instrumental" }
    ]
  },

  /* ================================ 23 =============================== */
  {
    id: "lesson-21",
    order: 59,
    title: "Au bureau et projets polis — le conditionnel",
    theme: "conditionnel",
    mascotIntro:
      "Żubr voudrait un café, pourrait aider, préférerait une sieste… Le conditionnel, c'est la politesse à la polonaise. 🎩",
    grammarNotes: [
      {
        id: "g-21-1",
        title: "« je voudrais » : chciałbym / chciałabym",
        explanationFr:
          "Le conditionnel rend une demande polie. Homme : chciałbym (je voudrais), mógłbym (je pourrais), wolałbym (je préférerais). Femme : chciałabym, mogłabym, wolałabym.",
        examples: [
          { pl: "Chciałbym kawę.", fr: "Je voudrais un café.", note: "homme" },
          { pl: "Chciałabym zarezerwować stolik.", fr: "Je voudrais réserver une table.", note: "femme" }
        ]
      },
      {
        id: "g-21-2",
        title: "Demander poliment : « Czy mógłbyś…? »",
        explanationFr:
          "Pour « pourrais-tu…? » : « Czy mógłbyś…? » (à un homme) / « Czy mogłabyś…? » (à une femme). La particule -bym/-byś/-by porte le conditionnel.",
        examples: [
          { pl: "Czy mógłbyś mi pomóc?", fr: "Pourrais-tu m'aider ?" },
          { pl: "Wolałbym jechać pociągiem.", fr: "Je préférerais aller en train." }
        ]
      }
    ],
    vocabulary: [
      { id: "v-21-biuro", pl: "biuro", fr: "le bureau", category: "travail" },
      { id: "v-21-komputer", pl: "komputer", fr: "l'ordinateur", category: "travail" },
      { id: "v-21-email", pl: "e-mail", fr: "l'e-mail", category: "travail" },
      { id: "v-21-telefon", pl: "telefon", fr: "le téléphone", category: "travail" },
      { id: "v-21-projekt", pl: "projekt", fr: "le projet", category: "travail" },
      { id: "v-21-szef", pl: "szef", fr: "le chef / le patron", category: "travail" },
      { id: "v-21-zebranie", pl: "zebranie", fr: "la réunion", category: "travail" },
      { id: "v-21-chcialbym", pl: "chciałbym", fr: "je voudrais (homme)", category: "conditionnel",
        example: { pl: "Chciałbym rozmawiać z szefem.", fr: "Je voudrais parler au chef. (un homme parle)" } },
      { id: "v-21-chcialabym", pl: "chciałabym", fr: "je voudrais (femme)", category: "conditionnel",
        example: { pl: "Chciałabym kiedyś tam pojechać.", fr: "Je voudrais y aller un jour. (une femme parle)" } },
      { id: "v-21-moglbym", pl: "mógłbym", fr: "je pourrais (homme)", category: "conditionnel",
        example: { pl: "Mógłbym prosić o wodę?", fr: "Pourrais-je avoir de l'eau ?" } },
      { id: "v-21-wolalbym", pl: "wolałbym", fr: "je préférerais (homme)", category: "conditionnel",
        example: { pl: "Wolałbym zostać w domu.", fr: "Je préférerais rester à la maison." } },
      { id: "v-21-rezerwacja", pl: "rezerwacja", fr: "la réservation", category: "voyage" }
    ],
    sentences: [
      { id: "s-21-1", pl: "Chciałbym zarezerwować stolik.", fr: "Je voudrais réserver une table. (un homme parle)", grammarFocus: "g-21-1", clozeWord: "Chciałbym",
        wordBank: ["Chciałbym", "zarezerwować", "stolik", "chcę", "stolika"] },
      { id: "s-21-2", pl: "Chciałabym kawę.", fr: "Je voudrais un café. (une femme parle)", grammarFocus: "g-21-1",
        wordBank: ["Chciałabym", "kawę", "kawa", "chce"] },
      { id: "s-21-3", pl: "Czy mógłbyś mi pomóc?", fr: "Pourrais-tu m'aider ? (à un homme)", grammarFocus: "g-21-2",
        wordBank: ["Czy", "mógłbyś", "mi", "pomóc", "mnie", "możesz"] },
      { id: "s-21-4", pl: "Wolałbym jechać pociągiem.", fr: "Je préférerais aller en train. (un homme parle)", grammarFocus: "g-21-2", clozeWord: "Wolałbym",
        wordBank: ["Wolałbym", "jechać", "pociągiem", "pociąg", "jadę"] }
    ],
    dialogues: [
      {
        id: "d-21-1",
        title: "Au guichet",
        lines: [
          { who: "A", pl: "Dzień dobry, w czym mogę pomóc?", fr: "Bonjour, en quoi puis-je vous aider ?" },
          { who: "B", pl: "Dzień dobry. Chciałabym kupić bilet.", fr: "Bonjour. Je voudrais acheter un billet. (une femme parle)" },
          { who: "A", pl: "Na pociąg czy na autobus?", fr: "Pour le train ou pour le bus ?" },
          { who: "B", pl: "Wolałabym jechać pociągiem.", fr: "Je préférerais y aller en train. (une femme parle)",
            target: true, wordBank: ["Wolałabym", "jechać", "pociągiem", "Wolałbym", "pociąg"] }
        ]
      }
    ],
    readings: [
      {
        id: "r-21-1",
        title: "Ważne zebranie",
        questionLang: "pl",
        paragraphs: [
          "Pani Anna pracuje w biurze. Dzisiaj o dziesiątej jest ważne zebranie, bo szef chce rozmawiać o nowym projekcie. Rano szef napisał do niej e-mail: „Czy mogłaby pani zrobić kawę i zarezerwować stolik na obiad?” Anna odpowiedziała: „Tak, ale czy mógłby pan otworzyć duży pokój? Nie mam klucza.”",
          "O dziesiątej wszyscy są w pokoju, ale komputer nie działa. Szef się denerwuje. „Czy ktoś mógłby nam pomóc?”, pyta. Anna mówi: „Mogłabym zadzwonić do Tomka. On dużo wie o komputerach.”",
          "Po kwadransie przychodzi Tomek. Długo patrzy na komputer i pyta: „Czy mógłbym coś powiedzieć? Ten komputer jest dobry. Tylko nikt go nie włączył!” Szef jest cały czerwony. Długo nic nie mówi, a potem mówi cicho: „Dziękuję. Pani Anno, teraz chciałbym kawę.”"
        ],
        questions: [
          { id: "rq-21-1-1", question: "O co szef prosi Annę rano?",
            options: ["O kawę i stolik na obiad", "O klucz do pokoju", "O nowy komputer"], answer: "O kawę i stolik na obiad" },
          { id: "rq-21-1-2", question: "Dlaczego Anna nie może otworzyć pokoju?",
            options: ["Bo nie ma klucza", "Bo nie ma czasu", "Bo nie zna szefa"], answer: "Bo nie ma klucza" },
          { id: "rq-21-1-3", question: "Do kogo dzwoni Anna?",
            options: ["Do Tomka", "Do szefa", "Do hotelu"], answer: "Do Tomka" },
          { id: "rq-21-1-4", question: "Dlaczego komputer nie działał?",
            options: ["Bo nikt go nie włączył", "Bo był za stary", "Bo Tomek go wziął"], answer: "Bo nikt go nie włączył" }
        ]
      }
    ],
    productions: [
      { id: "p-21-1", prompt: "Traduis (une femme parle) : « Je voudrais acheter un billet. »",
        answers: ["Chciałabym kupić bilet.", "Ja chciałabym kupić bilet."],
        grammarFocus: "g-21-1", hint: "femme : chciałabym" },
      { id: "p-21-2", prompt: "Demande à un ami : « Pourrais-tu fermer la fenêtre ? »",
        answers: ["Czy mógłbyś zamknąć okno?", "Mógłbyś zamknąć okno?"],
        grammarFocus: "g-21-2", hint: "à un homme : mógłbyś + infinitif" }
    ]
  },

  /* =====================================================================
     LEÇONS A2 — intercalées via le champ `order` (l'ordre physique du
     tableau n'importe pas : state.js trie par `order`).
     ⚠️ Contenu à faire relire par une personne polonophone.
     ===================================================================== */

  /* ======================= Vêtements ====================== */
  {
    id: "lesson-24",
    order: 15,
    title: "Vêtements et shopping — ubrania",
    theme: "vêtements",
    mascotIntro:
      "Żubr n'a jamais froid grâce à sa fourrure, mais il veut quand même un joli bonnet. Allons faire du shopping ! 🧣",
    grammarNotes: [
      {
        id: "g-24-1",
        title: "Acheter / porter + accusatif",
        explanationFr:
          "Les verbes kupować (acheter) et nosić (porter) prennent l'accusatif. Féminin -a → -ę (sukienka → sukienkę), et l'adjectif suit (nowa → nową). Le masculin d'objet ne change pas (sweter reste sweter).",
        examples: [
          { pl: "Kupuję nową sukienkę.", fr: "J'achète une nouvelle robe.", note: "sukienka → sukienkę" },
          { pl: "Noszę czarny sweter.", fr: "Je porte un pull noir.", note: "masculin inchangé" }
        ]
      },
      {
        id: "g-24-2",
        title: "Essayer et demander la taille",
        explanationFr:
          "« Czy mogę przymierzyć…? » = puis-je essayer… ? « Jaki rozmiar? » = quelle taille ? On répond « Noszę rozmiar M/L ».",
        examples: [
          { pl: "Czy mogę to przymierzyć?", fr: "Puis-je essayer ça ?" },
          { pl: "Jaki rozmiar pan nosi?", fr: "Quelle taille portez-vous ?" }
        ]
      }
    ],
    vocabulary: [
      { id: "v-24-ubranie", pl: "ubranie", fr: "le vêtement", category: "vêtements" },
      { id: "v-24-koszula", pl: "koszula", fr: "la chemise", category: "vêtements" },
      { id: "v-24-spodnie", pl: "spodnie", fr: "le pantalon", category: "vêtements" },
      { id: "v-24-sukienka", pl: "sukienka", fr: "la robe", category: "vêtements" },
      { id: "v-24-buty", pl: "buty", fr: "les chaussures", category: "vêtements" },
      { id: "v-24-kurtka", pl: "kurtka", fr: "la veste / le blouson", category: "vêtements" },
      { id: "v-24-sweter", pl: "sweter", fr: "le pull", category: "vêtements" },
      { id: "v-24-czapka", pl: "czapka", fr: "le bonnet", category: "vêtements" },
      { id: "v-24-rozmiar", pl: "rozmiar", fr: "la taille", category: "vêtements" },
      { id: "v-24-przymierzyc", pl: "przymierzyć", fr: "essayer (un vêtement)", category: "verbe",
        example: { pl: "Chcę przymierzyć ten sweter.", fr: "Je veux essayer ce pull. (+ accusatif)" } },
      { id: "v-24-nosic", pl: "nosić", fr: "porter", category: "verbe",
        example: { pl: "Noszę okulary.", fr: "Je porte des lunettes. (noszę, nosisz)" } },
      { id: "v-24-kupowac", pl: "kupować", fr: "acheter", category: "verbe",
        example: { pl: "Zawsze kupuję tu chleb.", fr: "J'achète toujours mon pain ici. (perfectif : kupić)" } }
    ],
    sentences: [
      { id: "s-24-1", pl: "Kupuję nową sukienkę.", fr: "J'achète une nouvelle robe.", grammarFocus: "g-24-1",
        wordBank: ["Kupuję", "nową", "sukienkę", "nowa", "sukienka"] },
      { id: "s-24-2", pl: "Czy mogę przymierzyć te buty?", fr: "Puis-je essayer ces chaussures ?", grammarFocus: "g-24-2",
        wordBank: ["Czy", "mogę", "przymierzyć", "te", "buty", "muszę", "ten"] },
      { id: "s-24-3", pl: "Noszę czarną kurtkę.", fr: "Je porte une veste noire.", grammarFocus: "g-24-1",
        wordBank: ["Noszę", "czarną", "kurtkę", "czarna", "kurtka"] },
      { id: "s-24-4", pl: "Jaki rozmiar pan nosi?", fr: "Quelle taille portez-vous ?", grammarFocus: "g-24-2",
        wordBank: ["Jaki", "rozmiar", "pan", "nosi", "jaka", "nosisz"] }
    ],
    dialogues: [
      {
        id: "d-24-1",
        title: "Au magasin de vêtements",
        lines: [
          { who: "A", pl: "Dzień dobry! W czym mogę pomóc?", fr: "Bonjour ! Je peux vous aider ?" },
          { who: "B", pl: "Szukam ciepłej kurtki.", fr: "Je cherche une veste chaude." },
          { who: "A", pl: "Jaki rozmiar pan nosi?", fr: "Quelle taille portez-vous ?" },
          { who: "B", pl: "Noszę rozmiar L.", fr: "Je porte du L.",
            target: true, wordBank: ["Noszę", "rozmiar", "L", "duży", "M"] }
        ]
      }
    ]
  },

  /* ======================= Modaux ======================== */
  {
    id: "lesson-25",
    order: 22,
    title: "Devoir, pouvoir, falloir — les modaux",
    theme: "modaux",
    mascotIntro:
      "« Je dois brouter, je peux dormir, il faut se dépêcher… » Żubr adore les verbes modaux : ils suivent presque toujours un infinitif. 💪",
    grammarNotes: [
      {
        id: "g-25-1",
        title: "musieć (devoir) et móc (pouvoir) + infinitif",
        explanationFr:
          "musieć : muszę, musisz, musi… Le « je peux » de móc : mogę, możesz, może… Ces verbes sont suivis d'un infinitif. « Muszę iść », « Czy mogę pomóc? ».",
        examples: [
          { pl: "Muszę iść do pracy.", fr: "Je dois aller au travail." },
          { pl: "Czy mogę tu usiąść?", fr: "Puis-je m'asseoir ici ?" }
        ]
      },
      {
        id: "g-25-2",
        title: "Tournures impersonnelles : trzeba, można, wolno",
        explanationFr:
          "Sans sujet : « trzeba » = il faut, « można » = on peut / c'est permis, « (nie) wolno » = c'est (inter)dit. Toujours + infinitif. « powinienem / powinnam » = je devrais (homme / femme).",
        examples: [
          { pl: "Trzeba kupić chleb.", fr: "Il faut acheter du pain." },
          { pl: "Tu nie wolno palić.", fr: "Ici il est interdit de fumer." }
        ]
      }
    ],
    vocabulary: [
      { id: "v-25-musiec", pl: "musieć", fr: "devoir", category: "modaux",
        example: { pl: "Musisz to zobaczyć!", fr: "Il faut que tu voies ça ! (+ infinitif)" } },
      { id: "v-25-moc", pl: "móc", fr: "pouvoir", category: "modaux",
        example: { pl: "Czy możesz mi pomóc?", fr: "Peux-tu m'aider ? (+ infinitif)" } },
      { id: "v-25-trzeba", pl: "trzeba", fr: "il faut", category: "modaux",
        example: { pl: "Trzeba czekać.", fr: "Il faut attendre." } },
      { id: "v-25-mozna", pl: "można", fr: "on peut / c'est permis", category: "modaux",
        example: { pl: "Czy można tu usiąść?", fr: "Peut-on s'asseoir ici ?" } },
      { id: "v-25-wolno", pl: "wolno", fr: "c'est permis", category: "modaux",
        example: { pl: "Czy wolno tu pływać?", fr: "Est-il permis de nager ici ?" } },
      { id: "v-25-niewolno", pl: "nie wolno", fr: "c'est interdit", category: "modaux",
        example: { pl: "Nie wolno dotykać!", fr: "Interdit de toucher !" } },
      { id: "v-25-powinienem", pl: "powinienem", fr: "je devrais (homme)", category: "modaux",
        example: { pl: "Powinienem więcej spać.", fr: "Je devrais dormir plus. (un homme parle)" } },
      { id: "v-25-powinnam", pl: "powinnam", fr: "je devrais (femme)", category: "modaux",
        example: { pl: "Powinnam już iść.", fr: "Je devrais y aller. (une femme parle)" } },
      { id: "v-25-muszę", pl: "muszę", fr: "je dois", category: "modaux",
        example: { pl: "Muszę kupić chleb.", fr: "Je dois acheter du pain." } },
      { id: "v-25-moge", pl: "mogę", fr: "je peux", category: "modaux",
        example: { pl: "Nie mogę teraz rozmawiać.", fr: "Je ne peux pas parler maintenant." } },
      { id: "v-25-pomoc", pl: "pomóc", fr: "aider (perfectif)", category: "verbe",
        example: { pl: "Chcę pomóc mamie.", fr: "Je veux aider maman. (+ datif ; imperfectif : pomagać)" } },
      { id: "v-25-odpoczac", pl: "odpocząć", fr: "se reposer (perfectif)", category: "verbe",
        example: { pl: "Muszę trochę odpocząć.", fr: "Je dois me reposer un peu. (imperfectif : odpoczywać)" } }
    ],
    sentences: [
      { id: "s-25-1", pl: "Muszę iść do pracy.", fr: "Je dois aller au travail.", grammarFocus: "g-25-1",
        wordBank: ["Muszę", "iść", "do", "pracy", "mogę", "idę"] },
      { id: "s-25-2", pl: "Czy mogę tu usiąść?", fr: "Puis-je m'asseoir ici ?", grammarFocus: "g-25-1", clozeWord: "mogę",
        wordBank: ["Czy", "mogę", "tu", "usiąść", "muszę", "usiądę"] },
      { id: "s-25-3", pl: "Tu nie wolno palić.", fr: "Ici il est interdit de fumer.", grammarFocus: "g-25-2",
        wordBank: ["Tu", "nie", "wolno", "palić", "można", "palę"] },
      { id: "s-25-4", pl: "Trzeba kupić chleb.", fr: "Il faut acheter du pain.", grammarFocus: "g-25-2",
        wordBank: ["Trzeba", "kupić", "chleb", "kupuję", "chlebem"] }
    ],
    dialogues: [
      {
        id: "d-25-1",
        title: "Au bureau",
        lines: [
          { who: "A", pl: "Czy mogę otworzyć okno?", fr: "Puis-je ouvrir la fenêtre ?" },
          { who: "B", pl: "Tak, można.", fr: "Oui, c'est permis." },
          { who: "A", pl: "Dziękuję. Muszę już iść.", fr: "Merci. Je dois déjà y aller." },
          { who: "B", pl: "Powinieneś odpocząć.", fr: "Tu devrais te reposer.",
            target: true, wordBank: ["Powinieneś", "odpocząć", "musisz", "spać"] }
        ]
      }
    ],
    readings: [
      {
        id: "r-25-1",
        title: "Kasia musi pracować",
        paragraphs: [
          "Kasia musi dzisiaj pracować, ale chce spać. Musi też kupić chleb i kawę.",
          "Jej brat chce pomóc. Mówi: „Ja mogę iść do sklepu, a ty możesz odpocząć.”",
          "Kasia mówi: „Dziękuję! Ale trzeba kupić chleb, a nie tylko pierogi!”"
        ],
        questions: [
          { id: "rq-25-1-1", question: "Que propose le frère de Kasia ?",
            options: ["D'aller au magasin", "De travailler à sa place", "De faire du café"], answer: "D'aller au magasin" },
          { id: "rq-25-1-2", question: "Que lui rappelle Kasia ?",
            options: ["Il faut acheter du pain", "Il est interdit de manger des pierogi", "Il faut payer par carte"], answer: "Il faut acheter du pain" }
        ]
      }
    ],
    productions: [
      { id: "p-25-1", prompt: "Traduis : « Je dois travailler. »",
        answers: ["Muszę pracować.", "Ja muszę pracować."],
        grammarFocus: "g-25-1", hint: "muszę + infinitif" },
      { id: "p-25-2", prompt: "Traduis : « On peut payer par carte. »",
        answers: ["Można płacić kartą.", "Można zapłacić kartą.", "Kartą można płacić."],
        grammarFocus: "g-25-2", hint: "tournure impersonnelle : można + infinitif" }
    ]
  },

  /* ======================= Loisirs ======================= */
  {
    id: "lesson-26",
    order: 23,
    title: "Le temps libre et les loisirs — czas wolny",
    theme: "loisirs",
    mascotIntro:
      "Le week-end, Żubr nage dans la rivière et gratte sa guitare (mal). Et toi, que fais-tu de ton temps libre ? 🎸",
    grammarNotes: [
      {
        id: "g-26-1",
        title: "grać w (jeux/sports) vs grać na (instruments)",
        explanationFr:
          "« grać w » + accusatif pour un jeu ou un sport : grać w piłkę, grać w szachy. « grać na » + locatif pour un instrument : grać na gitarze, grać na pianinie.",
        examples: [
          { pl: "Gram w piłkę nożną.", fr: "Je joue au football.", note: "w + accusatif" },
          { pl: "Ona gra na gitarze.", fr: "Elle joue de la guitare.", note: "na + locatif" }
        ]
      },
      {
        id: "g-26-2",
        title: "lubić + infinitif",
        explanationFr:
          "Pour dire ce qu'on aime faire : lubić + infinitif. « Lubię pływać », « Lubię czytać ».",
        examples: [
          { pl: "Lubię pływać w weekend.", fr: "J'aime nager le week-end." },
          { pl: "Lubię tańczyć.", fr: "J'aime danser." }
        ]
      }
    ],
    vocabulary: [
      { id: "v-26-hobby", pl: "hobby", fr: "le hobby", category: "loisirs" },
      { id: "v-26-czaswolny", pl: "czas wolny", fr: "le temps libre", category: "loisirs" },
      { id: "v-26-grac", pl: "grać", fr: "jouer", category: "verbe",
        example: { pl: "Dzieci grają w piłkę.", fr: "Les enfants jouent au ballon." } },
      { id: "v-26-pilkanozna", pl: "piłka nożna", fr: "le football", category: "loisirs" },
      { id: "v-26-plywac", pl: "pływać", fr: "nager", category: "verbe",
        example: { pl: "Pływam dwa razy w tygodniu.", fr: "Je nage deux fois par semaine." } },
      { id: "v-26-biegac", pl: "biegać", fr: "courir", category: "verbe",
        example: { pl: "On biega codziennie rano.", fr: "Il court tous les matins." } },
      { id: "v-26-gitara", pl: "gitara", fr: "la guitare", category: "loisirs" },
      { id: "v-26-muzyka", pl: "muzyka", fr: "la musique", category: "loisirs" },
      { id: "v-26-film", pl: "film", fr: "le film", category: "loisirs" },
      { id: "v-26-tanczyc", pl: "tańczyć", fr: "danser", category: "verbe",
        example: { pl: "Nie umiem tańczyć.", fr: "Je ne sais pas danser. (tańczę, tańczysz)" } },
      { id: "v-26-koncert", pl: "koncert", fr: "le concert", category: "loisirs" },
      { id: "v-26-weekend", pl: "weekend", fr: "le week-end", category: "temps" },
      { id: "v-26-wolec", pl: "woleć", fr: "préférer", category: "verbe",
        example: { pl: "Wolę herbatę niż kawę.", fr: "Je préfère le thé au café. (wolę, wolisz)" } }
    ],
    sentences: [
      { id: "s-26-1", pl: "Gram w piłkę nożną.", fr: "Je joue au football.", grammarFocus: "g-26-1",
        wordBank: ["Gram", "w", "piłkę", "nożną", "na", "gra"] },
      { id: "s-26-2", pl: "Ona gra na gitarze.", fr: "Elle joue de la guitare.", grammarFocus: "g-26-1",
        wordBank: ["Ona", "gra", "na", "gitarze", "w", "pływam"] },
      { id: "s-26-3", pl: "Lubię pływać w weekend.", fr: "J'aime nager le week-end.", grammarFocus: "g-26-2", clozeWord: "pływać",
        wordBank: ["Lubię", "pływać", "w", "weekend", "biegać", "lubisz"] },
      { id: "s-26-4", pl: "Co robisz w czasie wolnym?", fr: "Que fais-tu pendant ton temps libre ?", grammarFocus: "g-26-2",
        wordBank: ["Co", "robisz", "w", "czasie", "wolnym", "robię", "czas"] }
    ],
    dialogues: [
      {
        id: "d-26-1",
        title: "Parler de ses loisirs",
        lines: [
          { who: "A", pl: "Masz jakieś hobby?", fr: "Tu as un hobby ?" },
          { who: "B", pl: "Tak, gram na gitarze.", fr: "Oui, je joue de la guitare." },
          { who: "A", pl: "A uprawiasz jakiś sport?", fr: "Et tu fais un sport ?" },
          { who: "B", pl: "Biegam w każdą sobotę.", fr: "Je cours tous les samedis.",
            target: true, wordBank: ["Biegam", "w", "każdą", "sobotę", "niedzielę"] }
        ]
      }
    ],
    readings: [
      {
        id: "r-26-1",
        title: "Muzyka czy sport?",
        paragraphs: [
          "Lubię muzykę. W czasie wolnym gram na gitarze i tańczę. Mój brat woli sport. Gra w piłkę nożną, biega i pływa.",
          "W sobotę gram koncert. Mój brat też tam jest. Nie lubi tańczyć, ale lubi słuchać, jak gram."
        ],
        questions: [
          { id: "rq-26-1-1", question: "Que préfère le frère ?",
            options: ["Le sport", "La danse", "La guitare"], answer: "Le sport" },
          { id: "rq-26-1-2", question: "Que se passe-t-il samedi ?",
            options: ["Un concert", "Un match de football", "Un film"], answer: "Un concert" }
        ]
      }
    ],
    productions: [
      { id: "p-26-1", prompt: "Traduis : « Il joue de la guitare. »",
        answers: ["Gra na gitarze.", "On gra na gitarze."],
        grammarFocus: "g-26-1", hint: "un instrument : grać na" },
      { id: "p-26-2", prompt: "Traduis : « J'aime danser. »",
        answers: ["Lubię tańczyć.", "Ja lubię tańczyć."],
        grammarFocus: "g-26-2", hint: "lubię + infinitif" }
    ]
  },

  /* ======================= Heure ========================= */
  {
    id: "lesson-27",
    order: 27,
    title: "L'heure précise — która godzina",
    theme: "heure",
    mascotIntro:
      "« Il est sept heures et demie ! » Żubr veut être à l'heure pour le petit-déjeuner. Apprenons à dire l'heure exacte. ⏰",
    grammarNotes: [
      {
        id: "g-27-1",
        title: "L'heure : pełna, wpół do, po, za",
        explanationFr:
          "L'heure est un ORDINAL au féminin, car on sous-entend godzina : pierwsza (1 h), druga, trzecia, czwarta, piąta, szósta, siódma, ósma, dziewiąta, dziesiąta, jedenasta (11 h), dwunasta (12 h). Heure pleine : « Jest piąta » (5 h). Et demie : « wpół do szóstej » = 5 h 30 (littéralement « moitié vers la 6e »). Minutes passées : « pięć po piątej » (5 h 05). Presque : « za pięć szósta » (5 h 55).",
        examples: [
          { pl: "Jest wpół do ósmej.", fr: "Il est sept heures et demie.", note: "la moitié du chemin VERS huit heures" },
          { pl: "Jest już jedenasta.", fr: "Il est déjà onze heures.", note: "jedenaście (11) → jedenasta (11e)" }
        ]
      },
      {
        id: "g-27-2",
        title: "À quelle heure ? o + locatif",
        explanationFr:
          "« O której godzinie? » = à quelle heure ? On répond avec « o » + l'ordinal au locatif, qui se termine toujours par -ej : o pierwszej, o piątej (à 5 h), o jedenastej (à 11 h), o dwunastej (à midi), o wpół do ósmej (à 7 h 30).",
        examples: [
          { pl: "Spotkajmy się o piątej.", fr: "Retrouvons-nous à cinq heures." },
          { pl: "Pociąg jest o wpół do dziewiątej.", fr: "Le train est à huit heures et demie." }
        ]
      }
    ],
    vocabulary: [
      { id: "v-27-godzina", pl: "godzina", fr: "l'heure", category: "temps" },
      { id: "v-27-wpoldo", pl: "wpół do", fr: "et demie (moitié vers)", category: "temps" },
      { id: "v-27-kwadrans", pl: "kwadrans", fr: "le quart d'heure", category: "temps" },
      { id: "v-27-za", pl: "za", fr: "dans / moins (heure)", category: "temps",
        example: { pl: "Wracam za godzinę.", fr: "Je reviens dans une heure. (za + accusatif)" } },
      { id: "v-27-po", pl: "po", fr: "après / passées", category: "temps",
        example: { pl: "Jest dziesięć po drugiej.", fr: "Il est deux heures dix. (po + locatif)" } },
      { id: "v-27-minuta", pl: "minuta", fr: "la minute", category: "temps" },
      { id: "v-27-poludnie", pl: "południe", fr: "midi", category: "temps" },
      { id: "v-27-polnoc", pl: "północ", fr: "minuit", category: "temps" },
      { id: "v-27-spoznicsie", pl: "spóźnić się", fr: "être en retard", category: "verbe",
        example: { pl: "Przepraszam, spóźnię się.", fr: "Désolé, je serai en retard." } },
      { id: "v-27-wczesnie", pl: "wcześnie", fr: "tôt", category: "temps",
        example: { pl: "Wstaję bardzo wcześnie.", fr: "Je me lève très tôt." } },
      { id: "v-27-pozno", pl: "późno", fr: "tard", category: "temps",
        example: { pl: "Już późno, idę spać.", fr: "Il est tard, je vais dormir." } },
      { id: "v-27-punktualnie", pl: "punktualnie", fr: "à l'heure / ponctuellement", category: "temps",
        example: { pl: "Pociąg odjeżdża punktualnie.", fr: "Le train part à l'heure." } }
    ],
    sentences: [
      { id: "s-27-1", pl: "Która jest godzina?", fr: "Quelle heure est-il ?", grammarFocus: "g-27-1", clozeWord: "Która",
        wordBank: ["Która", "jest", "godzina", "który", "godziny"] },
      { id: "s-27-2", pl: "Jest wpół do ósmej.", fr: "Il est sept heures et demie.", grammarFocus: "g-27-1",
        wordBank: ["Jest", "wpół", "do", "ósmej", "piątej", "ósma"] },
      { id: "s-27-3", pl: "Spotkajmy się o piątej.", fr: "Retrouvons-nous à cinq heures.", grammarFocus: "g-27-2", clozeWord: "piątej",
        wordBank: ["Spotkajmy", "się", "o", "piątej", "piąta", "w"] },
      { id: "s-27-4", pl: "Za kwadrans będzie południe.", fr: "Dans un quart d'heure il sera midi.", grammarFocus: "g-27-1",
        wordBank: ["Za", "kwadrans", "będzie", "południe", "północ", "minut"] }
    ],
    dialogues: [
      {
        id: "d-27-1",
        title: "Attraper le train",
        lines: [
          { who: "A", pl: "O której godzinie masz pociąg?", fr: "À quelle heure as-tu ton train ?" },
          { who: "B", pl: "O wpół do dziewiątej.", fr: "À huit heures et demie." },
          { who: "A", pl: "To już za dziesięć minut!", fr: "C'est dans dix minutes !" },
          { who: "B", pl: "Muszę się spieszyć.", fr: "Je dois me dépêcher.",
            target: true, wordBank: ["Muszę", "się", "spieszyć", "spać"] }
        ]
      }
    ],
    readings: [
      {
        id: "r-27-1",
        title: "Pociąg do Krakowa",
        paragraphs: [
          "Marta ma pociąg o wpół do dziewiątej. Teraz jest ósma. Marta pije kawę i mówi: „Mam dużo czasu.”",
          "Jest już kwadrans po ósmej, a Marta jeszcze jest w domu. Jej mąż mówi: „Za piętnaście minut masz pociąg! Musisz się spieszyć!”",
          "Marta idzie bardzo szybko. O wpół do dziewiątej już czeka na pociąg. A pociąg? Dzisiaj nie jest punktualny!"
        ],
        questions: [
          { id: "rq-27-1-1", question: "À quelle heure est le train ?",
            options: ["À huit heures et demie", "À neuf heures et demie", "À huit heures et quart"], answer: "À huit heures et demie" },
          { id: "rq-27-1-2", question: "Qui est en retard, à la fin ?",
            options: ["Le train", "Marta", "Son mari"], answer: "Le train" }
        ]
      }
    ],
    productions: [
      { id: "p-27-1", prompt: "Traduis : « Il est onze heures. »",
        answers: ["Jest jedenasta.", "Jest godzina jedenasta.", "Jest jedenasta godzina."],
        grammarFocus: "g-27-1", hint: "jedenaście → jedenasta" },
      { id: "p-27-2", prompt: "Traduis : « À quelle heure est le train ? »",
        answers: ["O której jest pociąg?", "O której godzinie jest pociąg?", "O której mamy pociąg?"],
        grammarFocus: "g-27-2", hint: "o + locatif : o której" }
    ]
  },

  /* ======================= Dates ========================= */
  {
    id: "lesson-28",
    order: 29,
    title: "Nombres ordinaux et dates — daty",
    theme: "dates",
    mascotIntro:
      "« C'est mon premier hiver ! » se souvient Żubr. Premier, deuxième, troisième… et les dates : voici les nombres ordinaux. 📅",
    grammarNotes: [
      {
        id: "g-28-1",
        title: "Les nombres ordinaux (1er à 12e, puis les dizaines)",
        explanationFr:
          "Ils s'accordent comme des adjectifs : pierwszy, drugi, trzeci, czwarty, piąty, szósty, siódmy, ósmy, dziewiąty, dziesiąty. De 11 à 19, on remplace -naście par -nasty : jedenasty, dwunasty, trzynasty. Puis dwudziesty (20e) et trzydziesty (30e). Dans un nombre composé, les DEUX parties sont ordinales : dwudziesty pierwszy (21e). « pierwszy dzień », « trzecie piętro ».",
        examples: [
          { pl: "To mój pierwszy dzień.", fr: "C'est mon premier jour." },
          { pl: "Ona mieszka na trzecim piętrze.", fr: "Elle habite au troisième étage.", note: "locatif" }
        ]
      },
      {
        id: "g-28-2",
        title: "Les dates : le combien ? (génitif)",
        explanationFr:
          "Le jour de la date se met au génitif : « piątego lipca » (le 5 juillet). Question : « Którego dzisiaj mamy? » (le combien sommes-nous ?).",
        examples: [
          { pl: "Moje urodziny są piątego lipca.", fr: "Mon anniversaire est le 5 juillet." },
          { pl: "Którego dzisiaj mamy?", fr: "Le combien sommes-nous aujourd'hui ?" }
        ]
      }
    ],
    vocabulary: [
      { id: "v-28-pierwszy", pl: "pierwszy", fr: "premier", category: "ordinal" },
      { id: "v-28-drugi", pl: "drugi", fr: "deuxième", category: "ordinal" },
      { id: "v-28-trzeci", pl: "trzeci", fr: "troisième", category: "ordinal" },
      { id: "v-28-czwarty", pl: "czwarty", fr: "quatrième", category: "ordinal" },
      { id: "v-28-piaty", pl: "piąty", fr: "cinquième", category: "ordinal" },
      { id: "v-28-szosty", pl: "szósty", fr: "sixième", category: "ordinal" },
      { id: "v-28-siodmy", pl: "siódmy", fr: "septième", category: "ordinal" },
      { id: "v-28-osmy", pl: "ósmy", fr: "huitième", category: "ordinal" },
      { id: "v-28-dziewiaty", pl: "dziewiąty", fr: "neuvième", category: "ordinal" },
      { id: "v-28-dziesiaty", pl: "dziesiąty", fr: "dixième", category: "ordinal" },
      { id: "v-28-data", pl: "data", fr: "la date", category: "temps" },
      { id: "v-28-pietro", pl: "piętro", fr: "l'étage", category: "maison" }
    ],
    sentences: [
      { id: "s-28-1", pl: "To jest mój pierwszy dzień w pracy.", fr: "C'est mon premier jour au travail.", grammarFocus: "g-28-1",
        wordBank: ["To", "jest", "mój", "pierwszy", "dzień", "w", "pracy", "pierwsza", "moja"] },
      { id: "s-28-2", pl: "Ona mieszka na trzecim piętrze.", fr: "Elle habite au troisième étage.", grammarFocus: "g-28-1", clozeWord: "trzecim",
        wordBank: ["Ona", "mieszka", "na", "trzecim", "piętrze", "trzeci", "trzecia"] },
      { id: "s-28-3", pl: "Moje urodziny są piątego lipca.", fr: "Mon anniversaire est le 5 juillet.", grammarFocus: "g-28-2", clozeWord: "piątego",
        wordBank: ["Moje", "urodziny", "są", "piątego", "lipca", "piąty", "lipiec"] },
      { id: "s-28-4", pl: "Którego dzisiaj mamy?", fr: "Le combien sommes-nous aujourd'hui ?", grammarFocus: "g-28-2",
        wordBank: ["Którego", "dzisiaj", "mamy", "który", "mam"] }
    ],
    dialogues: [
      {
        id: "d-28-1",
        title: "Quelle est la date ?",
        lines: [
          { who: "A", pl: "Którego dzisiaj mamy?", fr: "Le combien sommes-nous ?" },
          { who: "B", pl: "Dzisiaj jest dziesiąty marca.", fr: "Aujourd'hui c'est le 10 mars." },
          { who: "A", pl: "A kiedy masz urodziny?", fr: "Et quand est ton anniversaire ?" },
          { who: "B", pl: "Moje urodziny są drugiego maja.", fr: "Mon anniversaire est le 2 mai.",
            target: true, wordBank: ["Moje", "urodziny", "są", "drugiego", "maja", "drugi"] }
        ]
      }
    ],
    readings: [
      {
        id: "r-28-1",
        title: "Pierwszy dzień szkoły",
        paragraphs: [
          "Dzisiaj jest pierwszy września. Zosia ma siedem lat i idzie do szkoły pierwszy raz. Jej klasa jest na drugim piętrze.",
          "Jej brat Kuba ma dziesięć lat. To jest już jego czwarty rok w szkole. Jego klasa jest na trzecim piętrze.",
          "Zosia pyta: „A kiedy jest ostatni dzień szkoły?” Mama mówi: „Dwudziestego piątego czerwca.” Zosia mówi: „To bardzo długo!”"
        ],
        questions: [
          { id: "rq-28-1-1", question: "À quel étage est la classe de Zosia ?",
            options: ["Au deuxième", "Au premier", "Au troisième"], answer: "Au deuxième" },
          { id: "rq-28-1-2", question: "Quand l'école se termine-t-elle ?",
            options: ["Le 25 juin", "Le 1er septembre", "Le 25 juillet"], answer: "Le 25 juin" }
        ]
      }
    ],
    productions: [
      { id: "p-28-1", prompt: "Traduis : « Il est midi » en disant « douzième heure ».",
        answers: ["Jest dwunasta.", "Jest godzina dwunasta.", "Jest dwunasta godzina."],
        grammarFocus: "g-28-1", hint: "dwunasty, au féminin" },
      { id: "p-28-2", prompt: "Traduis : « Mon anniversaire est le 1er mai. »",
        answers: ["Moje urodziny są pierwszego maja.", "Mam urodziny pierwszego maja.", "Pierwszego maja są moje urodziny.", "Pierwszego maja mam urodziny."],
        grammarFocus: "g-28-2", hint: "la date au génitif" }
    ]
  },

  /* ======================= Cuisine ======================= */
  {
    id: "lesson-29",
    order: 31,
    title: "Cuisiner et manger — w kuchni",
    theme: "cuisine",
    mascotIntro:
      "Żubr ne cuisine pas vraiment (il broute), mais il adore regarder. Mettons la table et préparons un bon repas ! 🍲",
    grammarNotes: [
      {
        id: "g-29-1",
        title: "Les repas : na + accusatif",
        explanationFr:
          "Pour dire « au petit-déjeuner / au déjeuner / au dîner » : « na » + accusatif. « Co jesz na śniadanie? », « na obiad », « na kolację » (kolacja → kolację).",
        examples: [
          { pl: "Co jesz na śniadanie?", fr: "Que manges-tu au petit-déjeuner ?" },
          { pl: "Na obiad jem zupę.", fr: "Au déjeuner je mange de la soupe." }
        ]
      },
      {
        id: "g-29-2",
        title: "dla et potrzebować + génitif",
        explanationFr:
          "« pour quelqu'un » = « dla » + génitif. « Gotuję dla rodziny » (rodzina → rodziny), « dla dzieci ». Même cas après « potrzebować » (avoir besoin de) : nóż → potrzebuję noża, cebula → potrzebuję cebuli, pomidory → potrzebuję pomidorów.",
        examples: [
          { pl: "Gotuję obiad dla rodziny.", fr: "Je cuisine le déjeuner pour la famille." },
          { pl: "To jest prezent dla mamy.", fr: "C'est un cadeau pour maman." },
          { pl: "Potrzebuję noża.", fr: "J'ai besoin d'un couteau.", note: "nóż → noża" }
        ]
      }
    ],
    vocabulary: [
      { id: "v-29-gotowac", pl: "gotować", fr: "cuisiner", category: "cuisine",
        example: { pl: "Dzisiaj ja gotuję.", fr: "Aujourd'hui, c'est moi qui cuisine. (gotuję, gotujesz)" } },
      { id: "v-29-przepis", pl: "przepis", fr: "la recette", category: "cuisine" },
      { id: "v-29-skladniki", pl: "składniki", fr: "les ingrédients", category: "cuisine" },
      { id: "v-29-talerz", pl: "talerz", fr: "l'assiette", category: "cuisine" },
      { id: "v-29-noz", pl: "nóż", fr: "le couteau", category: "cuisine" },
      { id: "v-29-widelec", pl: "widelec", fr: "la fourchette", category: "cuisine" },
      { id: "v-29-lyzka", pl: "łyżka", fr: "la cuillère", category: "cuisine" },
      { id: "v-29-sniadanie", pl: "śniadanie", fr: "le petit-déjeuner", category: "cuisine" },
      { id: "v-29-obiad", pl: "obiad", fr: "le déjeuner", category: "cuisine" },
      { id: "v-29-kolacja", pl: "kolacja", fr: "le dîner", category: "cuisine" },
      { id: "v-29-piec", pl: "piec", fr: "cuire (au four)", category: "verbe",
        example: { pl: "Babcia piecze ciasto.", fr: "Mamie fait un gâteau au four. (piekę, pieczesz)" } },
      { id: "v-29-kroic", pl: "kroić", fr: "couper", category: "verbe",
        example: { pl: "Kroję cebulę i płaczę.", fr: "Je coupe l'oignon et je pleure. (kroję, kroisz)" } },
      { id: "v-29-mieso", pl: "mięso", fr: "la viande", category: "nourriture",
        example: { pl: "Nie jem mięsa.", fr: "Je ne mange pas de viande. (négation : mięso → mięsa)" } },
      { id: "v-29-maslo", pl: "masło", fr: "le beurre", category: "nourriture",
        example: { pl: "Jem chleb z masłem.", fr: "Je mange du pain avec du beurre." } }
    ],
    sentences: [
      { id: "s-29-1", pl: "Co jesz na śniadanie?", fr: "Que manges-tu au petit-déjeuner ?", grammarFocus: "g-29-1",
        wordBank: ["Co", "jesz", "na", "śniadanie", "obiad", "je"] },
      { id: "s-29-2", pl: "Gotuję obiad dla rodziny.", fr: "Je cuisine le déjeuner pour la famille.", grammarFocus: "g-29-2",
        wordBank: ["Gotuję", "obiad", "dla", "rodziny", "rodzina", "rodzinę"] },
      { id: "s-29-3", pl: "Ten przepis jest bardzo prosty.", fr: "Cette recette est très simple.", grammarFocus: "g-29-1",
        wordBank: ["Ten", "przepis", "jest", "bardzo", "prosty", "prosta", "ta"] },
      { id: "s-29-4", pl: "Potrzebuję noża i widelca.", fr: "J'ai besoin d'un couteau et d'une fourchette.", grammarFocus: "g-29-2", clozeWord: "noża",
        wordBank: ["Potrzebuję", "noża", "i", "widelca", "nóż", "widelec", "potrzebuje"] }
    ],
    dialogues: [
      {
        id: "d-29-1",
        title: "En cuisine",
        lines: [
          { who: "A", pl: "Co robisz?", fr: "Qu'est-ce que tu fais ?" },
          { who: "B", pl: "Gotuję zupę pomidorową.", fr: "Je prépare une soupe de tomates." },
          { who: "A", pl: "Jakie składniki są potrzebne?", fr: "Quels ingrédients faut-il ?" },
          { who: "B", pl: "Potrzebuję pomidorów i cebuli.", fr: "J'ai besoin de tomates et d'un oignon.",
            target: true, wordBank: ["Potrzebuję", "pomidorów", "i", "cebuli", "pomidory", "cebulę"] }
        ]
      }
    ],
    readings: [
      {
        id: "r-29-1",
        title: "Obiad dla rodziny",
        paragraphs: [
          "W niedzielę babcia gotuje obiad dla rodziny. Na obiad jest zupa pomidorowa i mięso. Babcia potrzebuje pomidorów, cebuli i masła.",
          "Dziadek kroi cebulę i płacze. Mama piecze ciasto dla dzieci. Dzieci nie lubią cebuli, ale bardzo lubią ciasto.",
          "Pies czeka w kuchni. On też lubi mięso, ale nikt nie gotuje obiadu dla psa!"
        ],
        questions: [
          { id: "rq-29-1-1", question: "Qui fait le gâteau ?",
            options: ["La mère", "La grand-mère", "Le grand-père"], answer: "La mère" },
          { id: "rq-29-1-2", question: "Pourquoi le grand-père pleure-t-il ?",
            options: ["Parce qu'il coupe un oignon", "Parce qu'il n'y a pas de viande", "Parce qu'il n'aime pas la soupe"], answer: "Parce qu'il coupe un oignon" }
        ]
      }
    ],
    productions: [
      { id: "p-29-1", prompt: "Traduis : « Au petit-déjeuner, je mange du pain. »",
        answers: ["Na śniadanie jem chleb.", "Jem chleb na śniadanie.", "Na śniadanie ja jem chleb."],
        grammarFocus: "g-29-1", hint: "na + accusatif" },
      { id: "p-29-2", prompt: "Traduis : « C'est pour maman. »",
        answers: ["To dla mamy.", "To jest dla mamy."],
        grammarFocus: "g-29-2", hint: "dla + génitif : mama → mamy" }
    ]
  },

  /* ======================= Pluriel ======================= */
  {
    id: "lesson-30",
    order: 34,
    title: "Le pluriel des noms — liczba mnoga",
    theme: "pluriel",
    mascotIntro:
      "Un bison, c'est bien. Un troupeau de bisons, c'est mieux ! Apprenons à mettre les noms au pluriel. 🦬🦬🦬",
    grammarNotes: [
      {
        id: "g-30-1",
        title: "Le pluriel des choses (non-personnel)",
        explanationFr:
          "Féminin -a → -y/-i (książka → książki, kobieta → kobiety). Neutre -o → -a (okno → okna, miasto → miasta). Masculin d'objet → -y/-i/-e (dom → domy, kot → koty).",
        examples: [
          { pl: "To są moje książki.", fr: "Ce sont mes livres.", note: "książka → książki" },
          { pl: "Te miasta są duże.", fr: "Ces villes sont grandes.", note: "miasto → miasta" }
        ]
      },
      {
        id: "g-30-2",
        title: "Le pluriel masculin personnel (à part !)",
        explanationFr:
          "Quand il s'agit d'hommes, le pluriel est spécial : mężczyzna → mężczyźni, student → studenci, Polak → Polacy. Człowiek → ludzie (les gens) est irrégulier. Attention, « dzieci » (les enfants, de dziecko) est irrégulier aussi mais n'en fait PAS partie : il s'accorde comme les choses et les femmes (te dzieci, małe dzieci).",
        examples: [
          { pl: "Mężczyźni czytają gazety.", fr: "Les hommes lisent les journaux." },
          { pl: "W parku są ludzie.", fr: "Il y a des gens dans le parc." }
        ]
      }
    ],
    vocabulary: [
      { id: "v-30-koty", pl: "koty", fr: "les chats", category: "pluriel" },
      { id: "v-30-psy", pl: "psy", fr: "les chiens", category: "pluriel" },
      { id: "v-30-domy", pl: "domy", fr: "les maisons", category: "pluriel" },
      { id: "v-30-okna", pl: "okna", fr: "les fenêtres", category: "pluriel" },
      { id: "v-30-ksiazki", pl: "książki", fr: "les livres", category: "pluriel" },
      { id: "v-30-kobiety", pl: "kobiety", fr: "les femmes", category: "pluriel" },
      { id: "v-30-mezczyzni", pl: "mężczyźni", fr: "les hommes", category: "pluriel" },
      { id: "v-30-dzieci", pl: "dzieci", fr: "les enfants", category: "pluriel" },
      { id: "v-30-ludzie", pl: "ludzie", fr: "les gens", category: "pluriel" },
      { id: "v-30-samochody", pl: "samochody", fr: "les voitures", category: "pluriel" },
      { id: "v-30-miasta", pl: "miasta", fr: "les villes", category: "pluriel" },
      { id: "v-30-gazety", pl: "gazety", fr: "les journaux", category: "pluriel" }
    ],
    sentences: [
      { id: "s-30-1", pl: "To są moje książki.", fr: "Ce sont mes livres.", grammarFocus: "g-30-1",
        wordBank: ["To", "są", "moje", "książki", "książka", "moja"] },
      { id: "s-30-2", pl: "W parku są psy i koty.", fr: "Dans le parc il y a des chiens et des chats.", grammarFocus: "g-30-1", clozeWord: "koty",
        wordBank: ["W", "parku", "są", "psy", "i", "koty", "pies", "kot"] },
      { id: "s-30-3", pl: "Te miasta są bardzo duże.", fr: "Ces villes sont très grandes.", grammarFocus: "g-30-1",
        wordBank: ["Te", "miasta", "są", "bardzo", "duże", "miasto", "duża"] },
      { id: "s-30-4", pl: "Mężczyźni czytają gazety.", fr: "Les hommes lisent les journaux.", grammarFocus: "g-30-2",
        wordBank: ["Mężczyźni", "czytają", "gazety", "mężczyzna", "gazeta"] }
    ],
    dialogues: [
      {
        id: "d-30-1",
        title: "Décrire une photo",
        lines: [
          { who: "A", pl: "Co widzisz na zdjęciu?", fr: "Que vois-tu sur la photo ?" },
          { who: "B", pl: "Widzę dwa duże domy.", fr: "Je vois deux grandes maisons." },
          { who: "A", pl: "A co jeszcze?", fr: "Et quoi d'autre ?" },
          { who: "B", pl: "Tam są trzy samochody.", fr: "Il y a trois voitures là.",
            target: true, wordBank: ["Tam", "są", "trzy", "samochody", "samochód"] }
        ]
      }
    ],
    readings: [
      {
        id: "r-30-1",
        title: "Moje miasto",
        paragraphs: [
          "To jest moje miasto. Są tu stare domy, duże sklepy i dwa parki.",
          "W parku zawsze są ludzie. Mężczyźni czytają gazety, kobiety piją kawę, a dzieci grają w piłkę. Są tam też psy i koty. Psy biegają, a koty śpią.",
          "W niedzielę sklepy są zamknięte. Co robią ludzie? Wszyscy idą do parku!"
        ],
        questions: [
          { id: "rq-30-1-1", question: "Que font les hommes au parc ?",
            options: ["Ils lisent le journal", "Ils jouent au ballon", "Ils boivent un café"], answer: "Ils lisent le journal" },
          { id: "rq-30-1-2", question: "Pourquoi tout le monde va-t-il au parc le dimanche ?",
            options: ["Les magasins sont fermés", "Il y a un concert", "Le café y est gratuit"], answer: "Les magasins sont fermés" }
        ]
      }
    ],
    productions: [
      { id: "p-30-1", prompt: "Traduis : « Ces livres sont nouveaux. »",
        answers: ["Te książki są nowe."],
        grammarFocus: "g-30-1", hint: "te książki, puis l'adjectif en -e" },
      { id: "p-30-2", prompt: "Traduis : « Les enfants lisent. »",
        answers: ["Dzieci czytają."],
        grammarFocus: "g-30-1", hint: "dziecko → dzieci" }
    ]
  },

  /* ================== Adjectif décliné =================== */
  {
    id: "lesson-31",
    order: 36,
    title: "L'adjectif décliné et au pluriel",
    theme: "adjectifs",
    mascotIntro:
      "Une grande forêt verte, de longs jours d'été… Żubr veut tout décrire précisément. L'adjectif s'accorde partout ! 🌲",
    grammarNotes: [
      {
        id: "g-31-1",
        title: "L'adjectif à l'accusatif",
        explanationFr:
          "Quand le nom est complément d'objet, l'adjectif suit. Féminin -a → -ą (nowa → nową), s'accordant avec le nom (sukienkę). Masculin d'objet inchangé (nowy sweter).",
        examples: [
          { pl: "Mam nową czerwoną sukienkę.", fr: "J'ai une nouvelle robe rouge.", note: "accusatif fém." },
          { pl: "Czytam ciekawą książkę.", fr: "Je lis un livre intéressant." }
        ]
      },
      {
        id: "g-31-2",
        title: "L'adjectif au pluriel",
        explanationFr:
          "Pour les choses et les femmes : terminaison -e (małe domy, ciekawe książki, młode kobiety). Pour un groupe d'hommes : -i/-y (mili panowie).",
        examples: [
          { pl: "To są ciekawe książki.", fr: "Ce sont des livres intéressants." },
          { pl: "Lubię trudne pytania.", fr: "J'aime les questions difficiles." }
        ]
      }
    ],
    vocabulary: [
      { id: "v-31-ciekawy", pl: "ciekawy", fr: "intéressant", category: "description",
        example: { pl: "To ciekawy film.", fr: "C'est un film intéressant." } },
      { id: "v-31-nudny", pl: "nudny", fr: "ennuyeux", category: "description",
        example: { pl: "Ten serial jest nudny.", fr: "Cette série est ennuyeuse." } },
      { id: "v-31-trudny", pl: "trudny", fr: "difficile", category: "description",
        example: { pl: "Polski nie jest trudny!", fr: "Le polonais n'est pas difficile !" } },
      { id: "v-31-latwy", pl: "łatwy", fr: "facile", category: "description",
        example: { pl: "To łatwe pytanie.", fr: "C'est une question facile." } },
      { id: "v-31-wysoki", pl: "wysoki", fr: "haut / grand", category: "description" },
      { id: "v-31-niski", pl: "niski", fr: "bas / petit", category: "description" },
      { id: "v-31-mlody", pl: "młody", fr: "jeune", category: "description",
        example: { pl: "Ona jest jeszcze młoda.", fr: "Elle est encore jeune." } },
      { id: "v-31-wazny", pl: "ważny", fr: "important", category: "description",
        example: { pl: "Mam ważne spotkanie.", fr: "J'ai un rendez-vous important." } },
      { id: "v-31-dlugi", pl: "długi", fr: "long", category: "description",
        example: { pl: "To była długa podróż.", fr: "C'était un long voyage." } },
      { id: "v-31-krotki", pl: "krótki", fr: "court", category: "description",
        example: { pl: "Luty jest krótki.", fr: "Février est court." } },
      { id: "v-31-pytanie", pl: "pytanie", fr: "la question", category: "objet" },
      { id: "v-31-historia", pl: "historia", fr: "l'histoire", category: "objet" }
    ],
    sentences: [
      { id: "s-31-1", pl: "Mam nową czerwoną sukienkę.", fr: "J'ai une nouvelle robe rouge.", grammarFocus: "g-31-1",
        wordBank: ["Mam", "nową", "czerwoną", "sukienkę", "nowa", "czerwona"] },
      { id: "s-31-2", pl: "To są ciekawe książki.", fr: "Ce sont des livres intéressants.", grammarFocus: "g-31-2",
        wordBank: ["To", "są", "ciekawe", "książki", "ciekawa", "ciekawy"] },
      { id: "s-31-3", pl: "Lubię trudne pytania.", fr: "J'aime les questions difficiles.", grammarFocus: "g-31-2", clozeWord: "trudne",
        wordBank: ["Lubię", "trudne", "pytania", "trudny", "pytanie"] },
      { id: "s-31-4", pl: "Czytam bardzo ciekawą książkę.", fr: "Je lis un livre très intéressant.", grammarFocus: "g-31-1",
        wordBank: ["Czytam", "bardzo", "ciekawą", "książkę", "ciekawa", "książka"] }
    ],
    dialogues: [
      {
        id: "d-31-1",
        title: "De quoi parle ton livre ?",
        lines: [
          { who: "A", pl: "Jaką książkę czytasz?", fr: "Quel livre lis-tu ?" },
          { who: "B", pl: "Czytam bardzo ciekawą książkę.", fr: "Je lis un livre très intéressant." },
          { who: "A", pl: "O czym ona jest?", fr: "De quoi parle-t-il ?" },
          { who: "B", pl: "To jest długa historia.", fr: "C'est une longue histoire.",
            target: true, wordBank: ["To", "jest", "długa", "historia", "długi"] }
        ]
      }
    ],
    readings: [
      {
        id: "r-31-1",
        title: "Trudne pytania",
        paragraphs: [
          "Moja córka Hania ma sześć lat i lubi trudne pytania. Rano pyta: „Dlaczego koty dużo śpią?” Wieczorem pyta: „Dlaczego ludzie nie mają ogona?” To są ważne pytania, ale ja nic nie wiem!",
          "Dlatego mam teraz nową książkę dla dzieci. Są tam krótkie i łatwe historie o zwierzętach. Czytamy tę książkę razem. Hania lubi ciekawe historie, a ja lubię długie wieczory w domu.",
          "Dzisiaj Hania ma tylko jedno krótkie pytanie: „Dlaczego mama już śpi?”"
        ],
        questions: [
          { id: "rq-31-1-1", question: "Comment sont les questions de Hania ?",
            options: ["Difficiles", "Ennuyeuses", "Longues"], answer: "Difficiles" },
          { id: "rq-31-1-2", question: "À quoi sert le nouveau livre ?",
            options: ["À trouver des réponses", "À apprendre le polonais", "À faire ses devoirs"], answer: "À trouver des réponses" },
          { id: "rq-31-1-3", question: "Que se passe-t-il à la fin ?",
            options: ["La mère s'endort", "Hania s'endort", "Elles vont voir des chats"], answer: "La mère s'endort" }
        ]
      }
    ],
    productions: [
      { id: "p-31-1", prompt: "Traduis : « J'ai une nouvelle voiture. »",
        answers: ["Mam nowy samochód.", "Ja mam nowy samochód."],
        grammarFocus: "g-31-1", hint: "samochód, objet masculin : rien ne change" },
      { id: "p-31-2", prompt: "Traduis : « Ce sont de vieilles maisons. »",
        answers: ["To są stare domy.", "To stare domy."],
        grammarFocus: "g-31-2", hint: "pluriel non personnel : -e" }
    ]
  },

  /* ======================= Sentiments ==================== */
  {
    id: "lesson-32",
    order: 38,
    title: "Les sentiments et le caractère — uczucia",
    theme: "sentiments",
    mascotIntro:
      "Heureux, fatigué, un peu inquiet avant l'hiver… Żubr a plein d'émotions. Apprenons à dire comment on se sent. 😊",
    grammarNotes: [
      {
        id: "g-32-1",
        title: "être + adjectif d'état (accord en genre)",
        explanationFr:
          "Avec « być » l'adjectif s'accorde : homme « Jestem szczęśliwy / zmęczony », femme « Jestem szczęśliwa / zmęczona ».",
        examples: [
          { pl: "Jestem bardzo szczęśliwy.", fr: "Je suis très heureux.", note: "homme" },
          { pl: "Ona jest dzisiaj smutna.", fr: "Elle est triste aujourd'hui.", note: "femme" }
        ]
      },
      {
        id: "g-32-2",
        title: "Les verbes d'émotion en « się »",
        explanationFr:
          "cieszyć się (se réjouir), martwić się (s'inquiéter), denerwować się (s'énerver), bać się + génitif (avoir peur de). « Boję się psów », « Cieszę się ».",
        examples: [
          { pl: "Cieszę się, że jesteś.", fr: "Je suis content que tu sois là." },
          { pl: "Boję się psów.", fr: "J'ai peur des chiens.", note: "bać się + génitif" }
        ]
      }
    ],
    vocabulary: [
      { id: "v-32-szczesliwy", pl: "szczęśliwy", fr: "heureux", category: "sentiment",
        example: { pl: "Oni są szczęśliwi.", fr: "Ils sont heureux." } },
      { id: "v-32-smutny", pl: "smutny", fr: "triste", category: "sentiment",
        example: { pl: "Dlaczego jesteś smutny?", fr: "Pourquoi es-tu triste ?" } },
      { id: "v-32-zmeczony", pl: "zmęczony", fr: "fatigué", category: "sentiment",
        example: { pl: "Jestem trochę zmęczony.", fr: "Je suis un peu fatigué." } },
      { id: "v-32-zly", pl: "zły", fr: "fâché / méchant", category: "sentiment",
        example: { pl: "Mama jest na mnie zła.", fr: "Maman est fâchée contre moi. (na + accusatif)" } },
      { id: "v-32-zadowolony", pl: "zadowolony", fr: "content / satisfait", category: "sentiment",
        example: { pl: "Jestem zadowolony z pracy.", fr: "Je suis content de mon travail. (z + génitif)" } },
      { id: "v-32-spokojny", pl: "spokojny", fr: "calme", category: "sentiment",
        example: { pl: "To spokojna ulica.", fr: "C'est une rue calme." } },
      { id: "v-32-mily", pl: "miły", fr: "gentil / agréable", category: "caractère",
        example: { pl: "Nasz sąsiad jest miły.", fr: "Notre voisin est gentil." } },
      { id: "v-32-wesoly", pl: "wesoły", fr: "joyeux", category: "caractère",
        example: { pl: "On zawsze jest wesoły.", fr: "Il est toujours joyeux." } },
      { id: "v-32-cieszycsie", pl: "cieszyć się", fr: "se réjouir", category: "verbe",
        example: { pl: "Cieszę się z prezentu.", fr: "Je suis content du cadeau. (z + génitif)" } },
      { id: "v-32-bacsie", pl: "bać się", fr: "avoir peur", category: "verbe",
        example: { pl: "Ona boi się pająków.", fr: "Elle a peur des araignées. (+ génitif)" } },
      { id: "v-32-martwicsie", pl: "martwić się", fr: "s'inquiéter", category: "verbe",
        example: { pl: "Mama martwi się o mnie.", fr: "Maman s'inquiète pour moi. (o + accusatif)" } },
      { id: "v-32-denerwowacsie", pl: "denerwować się", fr: "s'énerver", category: "verbe",
        example: { pl: "Nie denerwuj się!", fr: "Ne t'énerve pas !" } }
    ],
    sentences: [
      { id: "s-32-1", pl: "Jestem bardzo szczęśliwy.", fr: "Je suis très heureux.", grammarFocus: "g-32-1",
        wordBank: ["Jestem", "bardzo", "szczęśliwy", "szczęśliwa", "jesteś"] },
      { id: "s-32-2", pl: "Ona jest dzisiaj smutna.", fr: "Elle est triste aujourd'hui.", grammarFocus: "g-32-1", clozeWord: "smutna",
        wordBank: ["Ona", "jest", "dzisiaj", "smutna", "smutny", "smutne"] },
      { id: "s-32-3", pl: "Cieszę się, że jesteś.", fr: "Je suis content que tu sois là.", grammarFocus: "g-32-2",
        wordBank: ["Cieszę", "się", "że", "jesteś", "cieszyć", "jestem"] },
      { id: "s-32-4", pl: "Boję się psów.", fr: "J'ai peur des chiens.", grammarFocus: "g-32-2", clozeWord: "psów",
        wordBank: ["Boję", "się", "psów", "koty", "psy"] }
    ],
    dialogues: [
      {
        id: "d-32-1",
        title: "Comment ça va ?",
        lines: [
          { who: "A", pl: "Jak się dzisiaj czujesz?", fr: "Comment te sens-tu aujourd'hui ?" },
          { who: "B", pl: "Jestem trochę zmęczony.", fr: "Je suis un peu fatigué." },
          { who: "A", pl: "Dlaczego?", fr: "Pourquoi ?" },
          { who: "B", pl: "Martwię się o egzamin.", fr: "Je m'inquiète pour l'examen.",
            target: true, wordBank: ["Martwię", "się", "o", "egzamin", "cieszę"] }
        ]
      }
    ],
    readings: [
      {
        id: "r-32-1",
        title: "Nowa szkoła",
        paragraphs: [
          "Dzisiaj dzieci idą do nowej szkoły. Kuba jest wesoły i bardzo się cieszy. Zosia jest smutna, bo nikogo tam nie zna.",
          "Mama jest spokojna, ale tata bardzo się martwi. Pyta: „Masz książki? Masz śniadanie? Nie boisz się?” Zosia mówi: „Teraz już się boję!”",
          "O drugiej dzieci są w domu. Zosia jest zmęczona, ale szczęśliwa. Ma już dobrą koleżankę! A tata? Tata cały dzień denerwuje się w pracy i nic nie je."
        ],
        questions: [
          { id: "rq-32-1-1", question: "Pourquoi Zosia est-elle triste le matin ?",
            options: ["Elle ne connaît personne", "Elle n'a pas ses livres", "Elle est fatiguée"], answer: "Elle ne connaît personne" },
          { id: "rq-32-1-2", question: "Comment est Zosia à deux heures ?",
            options: ["Fatiguée mais heureuse", "Triste et fâchée", "Calme mais malade"], answer: "Fatiguée mais heureuse" },
          { id: "rq-32-1-3", question: "Qui s'inquiète le plus ?",
            options: ["Le père", "La mère", "Kuba"], answer: "Le père" }
        ]
      }
    ],
    productions: [
      { id: "p-32-1", prompt: "Traduis (une femme parle) : « Je suis fatiguée. »",
        answers: ["Jestem zmęczona.", "Ja jestem zmęczona."],
        grammarFocus: "g-32-1", hint: "zmęczony au féminin" },
      { id: "p-32-2", prompt: "Traduis (à un ami) : « De quoi as-tu peur ? »",
        answers: ["Czego się boisz?", "Czego ty się boisz?"],
        grammarFocus: "g-32-2", hint: "bać się + génitif : czego" }
    ]
  },

  /* ======================= Apparence ===================== */
  {
    id: "lesson-33",
    order: 43,
    title: "Décrire les gens — l'apparence",
    theme: "apparence",
    mascotIntro:
      "Grand, poilu, avec deux belles cornes : c'est Żubr ! Apprenons à décrire l'apparence des gens. 👀",
    grammarNotes: [
      {
        id: "g-33-1",
        title: "mieć + partie du corps (accord de l'adjectif)",
        explanationFr:
          "Pour décrire, on utilise « mieć » + adjectif + nom au pluriel : « Ma długie włosy » (des cheveux longs), « Ma niebieskie oczy » (des yeux bleus).",
        examples: [
          { pl: "Ona ma długie włosy.", fr: "Elle a les cheveux longs." },
          { pl: "On ma niebieskie oczy.", fr: "Il a les yeux bleus." }
        ]
      },
      {
        id: "g-33-2",
        title: "wyglądać — avoir l'air",
        explanationFr:
          "« Jak on wygląda? » = à quoi ressemble-t-il ? On décrit avec « jest » + adjectif : wysoki, niski, szczupły, przystojny. Pour dire « avoir l'air », on emploie wyglądać na + accusatif : Wyglądasz na zmęczonego (à un homme), na zmęczoną (à une femme).",
        examples: [
          { pl: "Jak wygląda twoja siostra?", fr: "À quoi ressemble ta sœur ?" },
          { pl: "Mój brat jest wysoki i szczupły.", fr: "Mon frère est grand et mince." }
        ]
      }
    ],
    vocabulary: [
      { id: "v-33-wygladac", pl: "wyglądać", fr: "avoir l'air / ressembler", category: "apparence",
        example: { pl: "Świetnie wyglądasz!", fr: "Tu as l'air en pleine forme !" } },
      { id: "v-33-wlosy", pl: "włosy", fr: "les cheveux", category: "apparence" },
      { id: "v-33-oczy", pl: "oczy", fr: "les yeux", category: "apparence" },
      { id: "v-33-wysoki", pl: "wysoki", fr: "grand (taille)", category: "apparence" },
      { id: "v-33-niski", pl: "niski", fr: "petit (taille)", category: "apparence" },
      { id: "v-33-szczuply", pl: "szczupły", fr: "mince", category: "apparence" },
      { id: "v-33-przystojny", pl: "przystojny", fr: "beau (homme)", category: "apparence" },
      { id: "v-33-ladna", pl: "ładna", fr: "jolie", category: "apparence" },
      { id: "v-33-broda", pl: "broda", fr: "la barbe", category: "apparence" },
      { id: "v-33-okulary", pl: "okulary", fr: "les lunettes", category: "apparence" },
      { id: "v-33-blond", pl: "blond", fr: "blond", category: "apparence" },
      { id: "v-33-siwy", pl: "siwy", fr: "gris (cheveux)", category: "apparence" }
    ],
    sentences: [
      { id: "s-33-1", pl: "Ona ma długie włosy.", fr: "Elle a les cheveux longs.", grammarFocus: "g-33-1",
        wordBank: ["Ona", "ma", "długie", "włosy", "krótkie", "długa"] },
      { id: "s-33-2", pl: "Mój brat jest wysoki i szczupły.", fr: "Mon frère est grand et mince.", grammarFocus: "g-33-2",
        wordBank: ["Mój", "brat", "jest", "wysoki", "i", "szczupły", "wysoka", "szczupła"] },
      { id: "s-33-3", pl: "On nosi okulary.", fr: "Il porte des lunettes.", grammarFocus: "g-33-1",
        wordBank: ["On", "nosi", "okulary", "noszę", "okularów"] },
      { id: "s-33-4", pl: "Jak on wygląda?", fr: "À quoi ressemble-t-il ?", grammarFocus: "g-33-2",
        wordBank: ["Jak", "on", "wygląda", "wyglądasz", "jaki"] }
    ],
    dialogues: [
      {
        id: "d-33-1",
        title: "Reconnaître quelqu'un",
        lines: [
          { who: "A", pl: "Jak wygląda twoja siostra?", fr: "À quoi ressemble ta sœur ?" },
          { who: "B", pl: "Jest wysoka i ma blond włosy.", fr: "Elle est grande et a les cheveux blonds." },
          { who: "A", pl: "A oczy?", fr: "Et ses yeux ?" },
          { who: "B", pl: "Ma niebieskie oczy.", fr: "Elle a les yeux bleus.",
            target: true, wordBank: ["Ma", "niebieskie", "oczy", "zielone"] }
        ]
      }
    ],
    readings: [
      {
        id: "r-33-1",
        title: "Stare zdjęcie",
        paragraphs: [
          "To jest stare zdjęcie mojej rodziny. Wysoki mężczyzna to mój tata. Jest szczupły, ma czarne włosy i brodę. Moja mama jest niska i bardzo ładna. Ma długie blond włosy i niebieskie oczy.",
          "Dziadek ma siwe włosy. Wygląda na smutnego, ale to bardzo wesoły człowiek. Gdzie są jego okulary?",
          "Na zdjęciu jest też mała dziewczynka. Ma długie włosy i duże okulary dziadka. To ja! Teraz mam czterdzieści lat i krótkie włosy. Mam też okulary, ale już nie dziadka."
        ],
        questions: [
          { id: "rq-33-1-1", question: "Comment est le père sur la photo ?",
            options: ["Grand, avec une barbe", "Petit, avec des lunettes", "Grand, aux cheveux gris"], answer: "Grand, avec une barbe" },
          { id: "rq-33-1-2", question: "Où sont les lunettes du grand-père ?",
            options: ["Sur le nez de la petite fille", "Dans la main de la mère", "Sur la table"], answer: "Sur le nez de la petite fille" },
          { id: "rq-33-1-3", question: "Qu'est-ce qui a changé chez la narratrice ?",
            options: ["Elle a les cheveux courts", "Elle ne porte plus de lunettes", "Elle a les cheveux gris"], answer: "Elle a les cheveux courts" }
        ]
      }
    ],
    productions: [
      { id: "p-33-1", prompt: "Traduis : « Il a les yeux bleus. »",
        answers: ["Ma niebieskie oczy.", "On ma niebieskie oczy."],
        grammarFocus: "g-33-1", hint: "adjectif au pluriel : -e" },
      { id: "p-33-2", prompt: "Traduis (à une femme, tutoiement) : « Tu as l'air fatiguée. »",
        answers: ["Wyglądasz na zmęczoną.", "Ty wyglądasz na zmęczoną."],
        grammarFocus: "g-33-2", hint: "wyglądać na + accusatif : zmęczoną" }
    ]
  },

  /* ======================= Impératif ===================== */
  {
    id: "lesson-34",
    order: 44,
    title: "Ordres et conseils — l'impératif",
    theme: "impératif",
    mascotIntro:
      "« Viens ! Prends ! Écoute ! » Żubr donne (gentiment) des ordres. Voici l'impératif, très utile au quotidien. ✋",
    grammarNotes: [
      {
        id: "g-34-1",
        title: "L'impératif (tu)",
        explanationFr:
          "On le forme souvent sur le radical du présent : robić → rób!, pisać → pisz!, słuchać → słuchaj!. Perfectif pour une action précise : zrobić → zrób!, wziąć → weź!. Irréguliers utiles : chodź! (viens), bądź! (sois).",
        examples: [
          { pl: "Chodź tutaj!", fr: "Viens ici !" },
          { pl: "Weź parasol, pada deszcz.", fr: "Prends un parapluie, il pleut." }
        ]
      },
      {
        id: "g-34-2",
        title: "Interdire et adoucir",
        explanationFr:
          "Défense : « nie » + impératif imperfectif : « Nie martw się! » (ne t'inquiète pas). Pour être poli, on ajoute « proszę » : « Zamknij okno, proszę ».",
        examples: [
          { pl: "Nie martw się!", fr: "Ne t'inquiète pas !" },
          { pl: "Zamknij okno, proszę.", fr: "Ferme la fenêtre, s'il te plaît." }
        ]
      }
    ],
    vocabulary: [
      { id: "v-34-chodz", pl: "chodź", fr: "viens", category: "impératif",
        example: { pl: "Chodź ze mną.", fr: "Viens avec moi." } },
      { id: "v-34-wez", pl: "weź", fr: "prends", category: "impératif",
        example: { pl: "Weź kurtkę, jest zimno.", fr: "Prends une veste, il fait froid." } },
      { id: "v-34-poczekaj", pl: "poczekaj", fr: "attends", category: "impératif",
        example: { pl: "Poczekaj na mnie!", fr: "Attends-moi ! (na + accusatif)" } },
      { id: "v-34-sluchaj", pl: "słuchaj", fr: "écoute", category: "impératif",
        example: { pl: "Słuchaj, mam pomysł.", fr: "Écoute, j'ai une idée." } },
      { id: "v-34-powiedz", pl: "powiedz", fr: "dis", category: "impératif",
        example: { pl: "Powiedz mi, co się stało.", fr: "Dis-moi ce qui s'est passé." } },
      { id: "v-34-otworz", pl: "otwórz", fr: "ouvre", category: "impératif",
        example: { pl: "Otwórz drzwi, proszę.", fr: "Ouvre la porte, s'il te plaît." } },
      { id: "v-34-zamknij", pl: "zamknij", fr: "ferme", category: "impératif",
        example: { pl: "Zamknij oczy.", fr: "Ferme les yeux." } },
      { id: "v-34-pomoz", pl: "pomóż", fr: "aide", category: "impératif",
        example: { pl: "Pomóż mi, proszę.", fr: "Aide-moi, s'il te plaît. (+ datif)" } },
      { id: "v-34-pospieszsie", pl: "pospiesz się", fr: "dépêche-toi", category: "impératif",
        example: { pl: "Pospiesz się, autobus jedzie!", fr: "Dépêche-toi, le bus arrive !" } },
      { id: "v-34-uwazaj", pl: "uważaj", fr: "fais attention", category: "impératif",
        example: { pl: "Uważaj na psa!", fr: "Attention au chien !" } },
      { id: "v-34-zrob", pl: "zrób", fr: "fais (une fois)", category: "impératif",
        example: { pl: "Zrób to dla mnie.", fr: "Fais-le pour moi." } },
      { id: "v-34-parasol", pl: "parasol", fr: "le parapluie", category: "objet" }
    ],
    sentences: [
      { id: "s-34-1", pl: "Chodź tutaj!", fr: "Viens ici !", grammarFocus: "g-34-1",
        wordBank: ["Chodź", "tutaj", "idę", "tam"] },
      { id: "s-34-2", pl: "Zamknij okno, proszę.", fr: "Ferme la fenêtre, s'il te plaît.", grammarFocus: "g-34-2",
        wordBank: ["Zamknij", "okno", "proszę", "otwórz", "oknem"] },
      { id: "s-34-3", pl: "Nie martw się!", fr: "Ne t'inquiète pas !", grammarFocus: "g-34-2",
        wordBank: ["Nie", "martw", "się", "martwię", "martwić"] },
      { id: "s-34-4", pl: "Weź parasol, pada deszcz.", fr: "Prends un parapluie, il pleut.", grammarFocus: "g-34-1", clozeWord: "Weź",
        wordBank: ["Weź", "parasol", "pada", "deszcz", "chodź", "deszczu"] }
    ],
    dialogues: [
      {
        id: "d-34-1",
        title: "En retard !",
        lines: [
          { who: "A", pl: "Spóźnimy się na pociąg!", fr: "On va rater le train !" },
          { who: "B", pl: "Pospiesz się!", fr: "Dépêche-toi !" },
          { who: "A", pl: "Gdzie są bilety?", fr: "Où sont les billets ?" },
          { who: "B", pl: "Weź bilety ze stołu.", fr: "Prends les billets sur la table.",
            target: true, wordBank: ["Weź", "bilety", "ze", "stołu", "stół"] }
        ]
      }
    ],
    readings: [
      {
        id: "r-34-1",
        title: "List na stole",
        paragraphs: [
          "Mama jedzie na weekend do Krakowa. Na stole jest list dla taty.",
          "„Słuchaj! Kup chleb i mleko. Zrób zupę dla dzieci, ale nie kupuj pizzy! Zamknij okno, bo pada deszcz. Karm psa rano i wieczorem. I uważaj: w niedzielę o piątej weź samochód i czekaj na dworcu!”",
          "Tata czyta list i mówi: „To łatwe!” Ale w niedzielę wieczorem nie ma zupy, dzieci jedzą pizzę, a pies też je pizzę. Nagle dzwoni mama: „Jestem na dworcu. Gdzie jesteś? Weź samochód i pospiesz się!”"
        ],
        questions: [
          { id: "rq-34-1-1", question: "Pourquoi faut-il fermer la fenêtre ?",
            options: ["Il pleut", "Il fait nuit", "Le chien peut sortir"], answer: "Il pleut" },
          { id: "rq-34-1-2", question: "Que mangent les enfants dimanche soir ?",
            options: ["De la pizza", "De la soupe", "Du pain"], answer: "De la pizza" },
          { id: "rq-34-1-3", question: "Pourquoi la mère téléphone-t-elle ?",
            options: ["Personne n'est venu la chercher", "Son train est en retard", "Elle a oublié sa lettre"], answer: "Personne n'est venu la chercher" }
        ]
      }
    ],
    productions: [
      { id: "p-34-1", prompt: "Traduis (à un ami) : « Ouvre la fenêtre ! »",
        answers: ["Otwórz okno!"],
        grammarFocus: "g-34-1", hint: "otworzyć → otwórz" },
      { id: "p-34-2", prompt: "Traduis (à un ami) : « N'attends pas ! »",
        answers: ["Nie czekaj!"],
        grammarFocus: "g-34-2", hint: "interdire : nie + imperfectif" }
    ]
  },

  /* ======================= Voyage ======================== */
  {
    id: "lesson-35",
    order: 47,
    title: "Voyage et hébergement — podróże",
    theme: "voyage",
    mascotIntro:
      "Żubr rêve de voir la mer. Valise bouclée, réservation faite : en route pour l'aventure ! 🧳",
    grammarNotes: [
      {
        id: "g-35-1",
        title: "Réserver et demander",
        explanationFr:
          "« Chcę zarezerwować pokój » = je veux réserver une chambre. « Mamy rezerwację na dwie noce » (na + accusatif pour la durée).",
        examples: [
          { pl: "Chcę zarezerwować pokój.", fr: "Je veux réserver une chambre." },
          { pl: "Mamy rezerwację na dwie noce.", fr: "Nous avons une réservation pour deux nuits." }
        ]
      },
      {
        id: "g-35-2",
        title: "zwiedzać — visiter (tourisme)",
        explanationFr:
          "« zwiedzać » (visiter un lieu) + accusatif : zwiedzać miasto, zwiedzać muzeum. À ne pas confondre avec « odwiedzać » (rendre visite à une personne).",
        examples: [
          { pl: "Lubię zwiedzać stare miasta.", fr: "J'aime visiter les vieilles villes." },
          { pl: "Jutro zwiedzamy muzeum.", fr: "Demain nous visitons le musée." }
        ]
      }
    ],
    vocabulary: [
      { id: "v-35-hotel", pl: "hotel", fr: "l'hôtel", category: "voyage" },
      { id: "v-35-rezerwacja", pl: "rezerwacja", fr: "la réservation", category: "voyage" },
      { id: "v-35-walizka", pl: "walizka", fr: "la valise", category: "voyage" },
      { id: "v-35-paszport", pl: "paszport", fr: "le passeport", category: "voyage" },
      { id: "v-35-nocleg", pl: "nocleg", fr: "l'hébergement / la nuitée", category: "voyage" },
      { id: "v-35-recepcja", pl: "recepcja", fr: "la réception", category: "voyage" },
      { id: "v-35-klucz", pl: "klucz", fr: "la clé", category: "voyage" },
      { id: "v-35-bagaz", pl: "bagaż", fr: "le bagage", category: "voyage" },
      { id: "v-35-zwiedzac", pl: "zwiedzać", fr: "visiter (un lieu)", category: "verbe",
        example: { pl: "Zwiedzamy zamek.", fr: "Nous visitons le château. (perfectif : zwiedzić ; + accusatif)" } },
      { id: "v-35-pamiatka", pl: "pamiątka", fr: "le souvenir (objet)", category: "voyage" },
      { id: "v-35-plaza", pl: "plaża", fr: "la plage", category: "voyage" },
      { id: "v-35-noc", pl: "noc", fr: "la nuit", category: "temps" }
    ],
    sentences: [
      { id: "s-35-1", pl: "Chcę zarezerwować pokój.", fr: "Je veux réserver une chambre.", grammarFocus: "g-35-1",
        wordBank: ["Chcę", "zarezerwować", "pokój", "rezerwacja", "pokoju"] },
      { id: "s-35-2", pl: "Gdzie jest moja walizka?", fr: "Où est ma valise ?", grammarFocus: "g-35-2",
        wordBank: ["Gdzie", "jest", "moja", "walizka", "mój", "walizkę"] },
      { id: "s-35-3", pl: "Mamy rezerwację na dwie noce.", fr: "Nous avons une réservation pour deux nuits.", grammarFocus: "g-35-1", clozeWord: "noce",
        wordBank: ["Mamy", "rezerwację", "na", "dwie", "noce", "dwa", "nocy"] },
      { id: "s-35-4", pl: "Lubię zwiedzać stare miasta.", fr: "J'aime visiter les vieilles villes.", grammarFocus: "g-35-2",
        wordBank: ["Lubię", "zwiedzać", "stare", "miasta", "miasto", "zwiedzam"] }
    ],
    dialogues: [
      {
        id: "d-35-1",
        title: "À la réception",
        lines: [
          { who: "A", pl: "Dzień dobry, mam rezerwację.", fr: "Bonjour, j'ai une réservation." },
          { who: "B", pl: "Na jakie nazwisko?", fr: "À quel nom ?" },
          { who: "A", pl: "Na nazwisko Kowalski.", fr: "Au nom de Kowalski." },
          { who: "B", pl: "Oto klucz do pokoju.", fr: "Voici la clé de la chambre.",
            target: true, wordBank: ["Oto", "klucz", "do", "pokoju", "pokój"] }
        ]
      }
    ],
    readings: [
      {
        id: "r-35-1",
        title: "Rezerwacja na dwie noce",
        paragraphs: [
          "Paweł i Magda jadą na weekend do Gdańska. Mają rezerwację w hotelu blisko plaży. W recepcji Paweł mówi: „Dzień dobry, mamy rezerwację na dwie noce. Na nazwisko Zieliński.” Pani długo szuka i mówi: „Przepraszam, nie ma tu tego nazwiska.”",
          "Paweł się denerwuje, ale Magda bierze telefon i czyta: „Hotel Morski, ulica Długa pięć.” Pani w recepcji mówi: „To jest hotel Bałtyk! Hotel Morski jest po lewej.”",
          "Potem wszystko jest już dobrze. Mają klucz i ładny pokój. Magda idzie zwiedzać miasto i kupuje małą pamiątkę. Paweł robi zdjęcie hotelu. „Dlaczego?”, pyta Magda. „Bo teraz już wiem, jak wygląda nasz hotel!”"
        ],
        questions: [
          { id: "rq-35-1-1", question: "Pour combien de nuits ont-ils réservé ?",
            options: ["Deux", "Cinq", "Une"], answer: "Deux" },
          { id: "rq-35-1-2", question: "Pourquoi la réservation est-elle introuvable ?",
            options: ["Ils se sont trompés d'hôtel", "Ils se sont trompés de date", "Ils n'ont pas payé"], answer: "Ils se sont trompés d'hôtel" },
          { id: "rq-35-1-3", question: "Pourquoi Paweł photographie-t-il l'hôtel ?",
            options: ["Pour le reconnaître", "Pour l'envoyer à sa mère", "Parce que Magda le demande"], answer: "Pour le reconnaître" }
        ]
      }
    ],
    productions: [
      { id: "p-35-1", prompt: "Traduis (à la réception) : « J'ai une réservation. »",
        answers: ["Mam rezerwację.", "Ja mam rezerwację."],
        grammarFocus: "g-35-1", hint: "rezerwacja à l'accusatif" },
      { id: "p-35-2", prompt: "Traduis : « Nous visitons le musée. » (musée = muzeum)",
        answers: ["Zwiedzamy muzeum.", "My zwiedzamy muzeum."],
        grammarFocus: "g-35-2", hint: "zwiedzać suit le modèle -am / -asz" }
    ]
  },

  /* ======================= Téléphone ===================== */
  {
    id: "lesson-36",
    order: 48,
    title: "Au téléphone et en ligne — telefon i internet",
    theme: "communication",
    mascotIntro:
      "Żubr n'a pas de pouce pour taper, mais il adore les appels vidéo. Apprenons à communiquer par téléphone et en ligne ! 📱",
    grammarNotes: [
      {
        id: "g-36-1",
        title: "dzwonić do + génitif",
        explanationFr:
          "« Téléphoner à quelqu'un » = « dzwonić do » + génitif. « Dzwonię do mamy », « Zadzwonię do ciebie » (ty → ciebie).",
        examples: [
          { pl: "Zadzwonię do ciebie wieczorem.", fr: "Je t'appellerai ce soir." },
          { pl: "Dzwonię do lekarza.", fr: "J'appelle le médecin." }
        ]
      },
      {
        id: "g-36-2",
        title: "Envoyer, écrire, se connecter",
        explanationFr:
          "wysłać wiadomość (envoyer un message), napisać e-mail (écrire un mail). En négation, l'objet passe au génitif : « Nie pamiętam hasła » (hasło → hasła).",
        examples: [
          { pl: "Wysłałem ci wiadomość.", fr: "Je t'ai envoyé un message." },
          { pl: "Nie pamiętam hasła.", fr: "Je ne me souviens pas du mot de passe." }
        ]
      }
    ],
    vocabulary: [
      { id: "v-36-dzwonic", pl: "dzwonić", fr: "téléphoner", category: "communication",
        example: { pl: "Kto dzwoni?", fr: "Qui appelle ? (dzwonić do + génitif)" } },
      { id: "v-36-zadzwonic", pl: "zadzwonić", fr: "appeler (une fois)", category: "communication",
        example: { pl: "Zadzwonię po pracy.", fr: "J'appellerai après le travail. (imperfectif : dzwonić)" } },
      { id: "v-36-wiadomosc", pl: "wiadomość", fr: "le message", category: "communication" },
      { id: "v-36-rozmowa", pl: "rozmowa", fr: "la conversation", category: "communication" },
      { id: "v-36-internet", pl: "internet", fr: "internet", category: "communication" },
      { id: "v-36-strona", pl: "strona internetowa", fr: "le site web", category: "communication" },
      { id: "v-36-haslo", pl: "hasło", fr: "le mot de passe", category: "communication" },
      { id: "v-36-aplikacja", pl: "aplikacja", fr: "l'application", category: "communication" },
      { id: "v-36-wyslac", pl: "wysłać", fr: "envoyer", category: "verbe",
        example: { pl: "Muszę wysłać paczkę.", fr: "Je dois envoyer un colis. (imperfectif : wysyłać)" } },
      { id: "v-36-odebrac", pl: "odebrać", fr: "décrocher / répondre", category: "verbe",
        example: { pl: "Nie mogę teraz odebrać.", fr: "Je ne peux pas répondre maintenant. (imperfectif : odbierać)" } },
      { id: "v-36-numer", pl: "numer", fr: "le numéro", category: "communication" },
      { id: "v-36-polaczenie", pl: "połączenie", fr: "la connexion / l'appel", category: "communication" },
      { id: "v-36-slyszec", pl: "słyszeć", fr: "entendre", category: "verbe",
        example: { pl: "Halo? Nie słyszę cię.", fr: "Allô ? Je ne t'entends pas. (słyszę, słyszysz)" } }
    ],
    sentences: [
      { id: "s-36-1", pl: "Zadzwonię do ciebie wieczorem.", fr: "Je t'appellerai ce soir.", grammarFocus: "g-36-1", clozeWord: "ciebie",
        wordBank: ["Zadzwonię", "do", "ciebie", "wieczorem", "ty", "tobie"] },
      { id: "s-36-2", pl: "Wysłałem ci wiadomość.", fr: "Je t'ai envoyé un message. (un homme parle)", grammarFocus: "g-36-2", clozeWord: "Wysłałem",
        wordBank: ["Wysłałem", "ci", "wiadomość", "cię", "wysyłam"] },
      { id: "s-36-3", pl: "Nie pamiętam hasła.", fr: "Je ne me souviens pas du mot de passe.", grammarFocus: "g-36-2", clozeWord: "hasła",
        wordBank: ["Nie", "pamiętam", "hasła", "hasło", "pamięta"] },
      { id: "s-36-4", pl: "Jaki masz numer telefonu?", fr: "Quel est ton numéro de téléphone ?", grammarFocus: "g-36-1",
        wordBank: ["Jaki", "masz", "numer", "telefonu", "telefon", "jaka"] }
    ],
    dialogues: [
      {
        id: "d-36-1",
        title: "Un appel difficile",
        lines: [
          { who: "A", pl: "Halo? Kto mówi?", fr: "Allô ? Qui est-ce ?" },
          { who: "B", pl: "Cześć, tu Marek.", fr: "Salut, c'est Marek." },
          { who: "A", pl: "Nie słyszę cię dobrze.", fr: "Je ne t'entends pas bien." },
          { who: "B", pl: "Zadzwonię do ciebie później.", fr: "Je te rappellerai plus tard.",
            target: true, wordBank: ["Zadzwonię", "do", "ciebie", "później", "teraz"] }
        ]
      }
    ],
    readings: [
      {
        id: "r-36-1",
        title: "Babcia ma nowy telefon",
        paragraphs: [
          "Moja babcia ma osiemdziesiąt lat i od tygodnia ma nowy telefon. Wczoraj zadzwoniła do mnie: „Nie pamiętam hasła i nie mogę otworzyć strony internetowej!” Powiedziałem: „Hasło to imię kota.” Babcia zapytała: „Mojego kota czy twojego?” „Twojego!”, powiedziałem.",
          "Dzisiaj wysłałem wiadomość do babci, ale nie było odpowiedzi. Zadzwoniłem pięć razy i babcia nie odebrała. Bardzo się martwiłem. Wziąłem samochód i pojechałem do babci. Byłem tam po dziesięciu minutach.",
          "Babcia była w kuchni. Piła kawę, jadła ciasto i rozmawiała przez internet z koleżanką z Ameryki. Powiedziała: „Cicho! Mam bardzo ważną rozmowę. Zadzwoń do mnie jutro!”"
        ],
        questions: [
          { id: "rq-36-1-1", question: "Quel est le mot de passe de la grand-mère ?",
            options: ["Le nom d'un chat", "Son numéro de téléphone", "Son âge"], answer: "Le nom d'un chat" },
          { id: "rq-36-1-2", question: "Pourquoi le narrateur va-t-il chez elle ?",
            options: ["Elle ne répond pas", "Elle est malade", "Son téléphone est cassé"], answer: "Elle ne répond pas" },
          { id: "rq-36-1-3", question: "Que faisait la grand-mère ?",
            options: ["Elle parlait avec une amie en ligne", "Elle dormait dans la cuisine", "Elle cherchait son chat"], answer: "Elle parlait avec une amie en ligne" }
        ]
      }
    ],
    productions: [
      { id: "p-36-1", prompt: "Traduis : « J'appelle maman. »",
        answers: ["Dzwonię do mamy.", "Ja dzwonię do mamy."],
        grammarFocus: "g-36-1", hint: "dzwonić do + génitif" },
      { id: "p-36-2", prompt: "Traduis : « Je n'ai pas ton numéro. »",
        answers: ["Nie mam twojego numeru.", "Ja nie mam twojego numeru."],
        grammarFocus: "g-36-2", hint: "négation → génitif : twojego numeru" }
    ]
  },

  /* ======================= Fêtes ========================= */
  {
    id: "lesson-37",
    order: 50,
    title: "Fêtes et traditions — święta",
    theme: "fêtes",
    mascotIntro:
      "Gâteau, cadeaux, vœux : Żubr adore faire la fête (surtout le gâteau). Apprenons à souhaiter et à célébrer ! 🎂",
    grammarNotes: [
      {
        id: "g-37-1",
        title: "Souhaiter : życzyć + datif + génitif",
        explanationFr:
          "« Życzę ci… » = je te souhaite… La personne est au datif (ci, wam), la chose souhaitée au génitif : « Życzę ci zdrowia i szczęścia ». Le classique : « Wszystkiego najlepszego! ».",
        examples: [
          { pl: "Wszystkiego najlepszego!", fr: "Tous mes vœux ! / Joyeux anniversaire !" },
          { pl: "Życzę ci zdrowia i szczęścia.", fr: "Je te souhaite santé et bonheur." }
        ]
      },
      {
        id: "g-37-2",
        title: "Remercier : dziękować za + accusatif",
        explanationFr:
          "« Merci pour… » = « dziękuję za » + accusatif. « Dziękuję za prezent », « Dziękuję za zaproszenie ».",
        examples: [
          { pl: "Dziękuję za prezent.", fr: "Merci pour le cadeau." },
          { pl: "Dziękuję za zaproszenie.", fr: "Merci pour l'invitation." }
        ]
      }
    ],
    vocabulary: [
      { id: "v-37-swieto", pl: "święto", fr: "la fête / le jour férié", category: "fêtes" },
      { id: "v-37-urodziny", pl: "urodziny", fr: "l'anniversaire", category: "fêtes" },
      { id: "v-37-bozenarodzenie", pl: "Boże Narodzenie", fr: "Noël", category: "fêtes" },
      { id: "v-37-wielkanoc", pl: "Wielkanoc", fr: "Pâques", category: "fêtes" },
      { id: "v-37-zyczenia", pl: "życzenia", fr: "les vœux", category: "fêtes" },
      { id: "v-37-tort", pl: "tort", fr: "le gâteau (d'anniversaire)", category: "fêtes" },
      { id: "v-37-swietowac", pl: "świętować", fr: "fêter", category: "verbe",
        example: { pl: "Świętujemy do rana!", fr: "On fait la fête jusqu'au matin !" } },
      { id: "v-37-zaprosic", pl: "zaprosić", fr: "inviter", category: "verbe",
        example: { pl: "Chcę cię zaprosić na obiad.", fr: "Je veux t'inviter à déjeuner. (na + accusatif ; imperfectif : zapraszać)" } },
      { id: "v-37-zaproszenie", pl: "zaproszenie", fr: "l'invitation", category: "fêtes" },
      { id: "v-37-choinka", pl: "choinka", fr: "le sapin de Noël", category: "fêtes" },
      { id: "v-37-zdrowie", pl: "zdrowie", fr: "la santé", category: "fêtes" },
      { id: "v-37-szczescie", pl: "szczęście", fr: "le bonheur / la chance", category: "fêtes" }
    ],
    sentences: [
      { id: "s-37-1", pl: "Wszystkiego najlepszego!", fr: "Tous mes vœux !", grammarFocus: "g-37-1",
        wordBank: ["Wszystkiego", "najlepszego", "najlepszy", "wszystko"] },
      { id: "s-37-2", pl: "Życzę ci zdrowia i szczęścia.", fr: "Je te souhaite santé et bonheur.", grammarFocus: "g-37-1",
        wordBank: ["Życzę", "ci", "zdrowia", "i", "szczęścia", "zdrowie", "cię"] },
      { id: "s-37-3", pl: "W grudniu świętujemy Boże Narodzenie.", fr: "En décembre nous fêtons Noël.", grammarFocus: "g-37-2",
        wordBank: ["W", "grudniu", "świętujemy", "Boże", "Narodzenie", "grudzień", "świętuje"] },
      { id: "s-37-4", pl: "Dziękuję za prezent.", fr: "Merci pour le cadeau.", grammarFocus: "g-37-2", clozeWord: "za",
        wordBank: ["Dziękuję", "za", "prezent", "na", "prezentu"] }
    ],
    dialogues: [
      {
        id: "d-37-1",
        title: "Joyeux anniversaire !",
        lines: [
          { who: "A", pl: "Wszystkiego najlepszego z okazji urodzin!", fr: "Joyeux anniversaire !" },
          { who: "B", pl: "Dziękuję bardzo!", fr: "Merci beaucoup !" },
          { who: "A", pl: "Mam dla ciebie prezent.", fr: "J'ai un cadeau pour toi." },
          { who: "B", pl: "Życzę ci dużo szczęścia.", fr: "Je te souhaite beaucoup de bonheur.",
            target: true, wordBank: ["Życzę", "ci", "dużo", "szczęścia", "tobie"] }
        ]
      }
    ],
    readings: [
      {
        id: "r-37-1",
        title: "Urodziny dziadka",
        paragraphs: [
          "W sobotę dziadek miał urodziny. Ma już osiemdziesiąt lat! Zaprosiliśmy całą rodzinę. Babcia zrobiła duży tort, a dzieci napisały zaproszenia.",
          "O czwartej wszyscy byli w domu i powiedzieliśmy razem: „Wszystkiego najlepszego!” Życzyliśmy dziadkowi zdrowia i szczęścia. Dziadek dziękował za prezenty: za książkę, za ciepły sweter i za nowe okulary. Potem jedliśmy tort i dużo rozmawialiśmy.",
          "Ale najbardziej podobał mu się prezent od małej Zosi. To był rysunek: dziadek i duża choinka. Dziadek zapytał: „Dlaczego choinka? Dzisiaj nie jest Boże Narodzenie!” Zosia powiedziała: „Wiem, ale w Boże Narodzenie też jest tort i też są prezenty!”"
        ],
        questions: [
          { id: "rq-37-1-1", question: "Qui a fait le gâteau ?",
            options: ["La grand-mère", "Zosia", "Les enfants"], answer: "La grand-mère" },
          { id: "rq-37-1-2", question: "Quel cadeau le grand-père a-t-il préféré ?",
            options: ["Le dessin", "Le pull", "Les lunettes"], answer: "Le dessin" },
          { id: "rq-37-1-3", question: "Pourquoi Zosia a-t-elle dessiné un sapin ?",
            options: ["À Noël aussi il y a un gâteau et des cadeaux", "L'anniversaire est en décembre", "Son grand-père aime la forêt"], answer: "À Noël aussi il y a un gâteau et des cadeaux" }
        ]
      }
    ],
    productions: [
      { id: "p-37-1", prompt: "Traduis (à un ami) : « Je te souhaite du bonheur. »",
        answers: ["Życzę ci szczęścia.", "Szczęścia ci życzę."],
        grammarFocus: "g-37-1", hint: "życzyć + datif + génitif" },
      { id: "p-37-2", prompt: "Traduis : « Merci pour l'invitation. »",
        answers: ["Dziękuję za zaproszenie.", "Dzięki za zaproszenie."],
        grammarFocus: "g-37-2", hint: "dziękować za + accusatif" }
    ]
  },

  /* ======================= Pronoms ======================= */
  {
    id: "lesson-38",
    order: 52,
    title: "Les pronoms déclinés — mnie, cię, go, ją",
    theme: "pronoms",
    mascotIntro:
      "« Tu me vois ? Je te vois ! » Pour ne pas répéter les noms, on utilise des pronoms — qui changent de forme selon le cas. 🔁",
    grammarNotes: [
      {
        id: "g-38-1",
        title: "Les pronoms à l'accusatif (COD)",
        explanationFr:
          "me/te/le/la… : mnie (me), cię/ciebie (te), go (le), ją (la), nas (nous), was (vous), ich/je (les). « Znam go », « Widzę ją ».",
        examples: [
          { pl: "Znam go dobrze.", fr: "Je le connais bien." },
          { pl: "Czy ją widzisz?", fr: "La vois-tu ?" }
        ]
      },
      {
        id: "g-38-2",
        title: "Les pronoms au datif (à qui)",
        explanationFr:
          "à moi/toi/lui… : mi (me), ci (te), mu (lui), jej (à elle), nam (nous), wam (vous), im (leur). « Daj mi to », « Pomogę wam ».",
        examples: [
          { pl: "Daj mi to.", fr: "Donne-moi ça." },
          { pl: "Pomogę wam jutro.", fr: "Je vous aiderai demain." }
        ]
      }
    ],
    vocabulary: [
      { id: "v-38-mnie", pl: "mnie", fr: "me / moi (accusatif)", category: "pronom",
        example: { pl: "Kochasz mnie?", fr: "Tu m'aimes ?" } },
      { id: "v-38-cie", pl: "cię", fr: "te (accusatif)", category: "pronom",
        example: { pl: "Nie słyszę cię.", fr: "Je ne t'entends pas." } },
      { id: "v-38-go", pl: "go", fr: "le (accusatif)", category: "pronom",
        example: { pl: "Nie znam go.", fr: "Je ne le connais pas." } },
      { id: "v-38-ja", pl: "ją", fr: "la (accusatif)", category: "pronom",
        example: { pl: "Widzę ją codziennie.", fr: "Je la vois tous les jours." } },
      { id: "v-38-nas", pl: "nas", fr: "nous (accusatif)", category: "pronom",
        example: { pl: "Oni nas zapraszają.", fr: "Ils nous invitent." } },
      { id: "v-38-was", pl: "was", fr: "vous (accusatif)", category: "pronom",
        example: { pl: "Lubię was.", fr: "Je vous aime bien." } },
      { id: "v-38-mi", pl: "mi", fr: "me / à moi (datif)", category: "pronom",
        example: { pl: "Pomożesz mi?", fr: "Tu m'aides ?" } },
      { id: "v-38-ci", pl: "ci", fr: "te / à toi (datif)", category: "pronom",
        example: { pl: "Dam ci klucz.", fr: "Je te donnerai la clé." } },
      { id: "v-38-mu", pl: "mu", fr: "lui / à lui (datif)", category: "pronom",
        example: { pl: "Dziękuję mu za pomoc.", fr: "Je le remercie pour son aide." } },
      { id: "v-38-jej", pl: "jej", fr: "à elle (datif)", category: "pronom",
        example: { pl: "Kupię jej kwiaty.", fr: "Je lui achèterai des fleurs. (à elle)" } },
      { id: "v-38-nam", pl: "nam", fr: "nous / à nous (datif)", category: "pronom",
        example: { pl: "Powiedz nam wszystko.", fr: "Dis-nous tout." } },
      { id: "v-38-im", pl: "im", fr: "leur / à eux (datif)", category: "pronom",
        example: { pl: "Pomagamy im.", fr: "Nous les aidons." } }
    ],
    sentences: [
      { id: "s-38-1", pl: "Znam go dobrze.", fr: "Je le connais bien.", grammarFocus: "g-38-1", clozeWord: "go",
        wordBank: ["Znam", "go", "dobrze", "ją", "jemu"] },
      { id: "s-38-2", pl: "Czy ją widzisz?", fr: "La vois-tu ?", grammarFocus: "g-38-1", clozeWord: "ją",
        wordBank: ["Czy", "ją", "widzisz", "go", "jej"] },
      { id: "s-38-3", pl: "Daj mi to.", fr: "Donne-moi ça.", grammarFocus: "g-38-2", clozeWord: "mi",
        wordBank: ["Daj", "mi", "to", "ci", "mnie"] },
      { id: "s-38-4", pl: "Pomogę wam jutro.", fr: "Je vous aiderai demain.", grammarFocus: "g-38-2", clozeWord: "wam",
        wordBank: ["Pomogę", "wam", "jutro", "nam", "was"] }
    ],
    dialogues: [
      {
        id: "d-38-1",
        title: "Où est Anna ?",
        lines: [
          { who: "A", pl: "Gdzie jest Anna? Szukam jej.", fr: "Où est Anna ? Je la cherche." },
          { who: "B", pl: "Widziałem ją w parku.", fr: "Je l'ai vue dans le parc." },
          { who: "A", pl: "Możesz do niej zadzwonić?", fr: "Tu peux l'appeler ?" },
          { who: "B", pl: "Tak, zadzwonię do niej teraz.", fr: "Oui, je l'appelle tout de suite.",
            target: true, wordBank: ["Tak", "zadzwonię", "do", "niej", "teraz", "nich"] }
        ]
      }
    ],
    readings: [
      {
        id: "r-38-1",
        title: "Kot od Magdy",
        questionLang: "pl",
        paragraphs: [
          "Mam dobrą koleżankę. To Magda. Znam ją od dziesięciu lat i bardzo ją lubię. Tydzień temu Magda dała mi małego kota. Powiedziała: „Nie mogę go mieć, bo mój pies go nie lubi. Weź go, proszę!”",
          "Wzięłam go do domu i dałam mu mleko. Dzieci były bardzo szczęśliwe i głaskały go cały dzień. Ale mój mąż powiedział im: „Nie chcę kota. Nie lubię kotów!”",
          "Wczoraj wieczorem zobaczyłam męża w kuchni. Dawał kotu ser i mówił mu: „Lubię cię, ale nie mów im tego!” Kot nic nie powiedział. Ja też nic im nie powiem."
        ],
        questions: [
          { id: "rq-38-1-1", question: "Dlaczego Magda nie może mieć kota?",
            options: ["Bo jej pies go nie lubi", "Bo jej mąż nie lubi kotów", "Bo nie ma czasu"], answer: "Bo jej pies go nie lubi" },
          { id: "rq-38-1-2", question: "Co mąż dał kotu?",
            options: ["Ser", "Mleko", "Nic"], answer: "Ser" },
          { id: "rq-38-1-3", question: "Co mąż naprawdę myśli o kocie?",
            options: ["Lubi go", "Boi się go", "Nie chce go widzieć"], answer: "Lubi go" }
        ]
      }
    ],
    productions: [
      { id: "p-38-1", prompt: "Traduis (à un ami) : « Je t'aime bien. » (avec lubić)",
        answers: ["Lubię cię.", "Ja cię lubię.", "Bardzo cię lubię."],
        grammarFocus: "g-38-1", hint: "ty à l'accusatif : cię" },
      { id: "p-38-2", prompt: "Traduis : « Je l'aide. » (lui, un ami)",
        answers: ["Pomagam mu.", "Ja mu pomagam."],
        grammarFocus: "g-38-2", hint: "pomagać + datif ; « on » devient mu" }
    ]
  },

  /* ======================= Nature ======================== */
  {
    id: "lesson-39",
    order: 57,
    title: "La nature et les animaux — przyroda",
    theme: "nature",
    mascotIntro:
      "La forêt, c'est la maison de Żubr ! Arbres, lacs, oiseaux… et bien sûr, le roi des lieux : le bison. 🌳🦬",
    grammarNotes: [
      {
        id: "g-39-1",
        title: "Où l'on est : w + locatif, nad + instrumental",
        explanationFr:
          "« w » + locatif : « w lesie » (dans la forêt), « w górach » (à la montagne, pluriel). « nad » (au bord de, au-dessus de) + instrumental : « nad jeziorem » (au bord du lac), « nad morzem » (à la mer).",
        examples: [
          { pl: "Nad jeziorem rosną wysokie drzewa.", fr: "De grands arbres poussent au bord du lac." },
          { pl: "W lesie mieszkają dzikie zwierzęta.", fr: "Des animaux sauvages vivent dans la forêt." }
        ]
      },
      {
        id: "g-39-2",
        title: "Où l'on va : nad / w + accusatif",
        explanationFr:
          "Direction : « nad morze » (à la mer), « w góry » (à la montagne). Le lieu prend l'accusatif quand on s'y rend.",
        examples: [
          { pl: "Latem jeżdżę nad morze.", fr: "En été je vais à la mer." },
          { pl: "Jadę w góry.", fr: "Je vais à la montagne." }
        ]
      }
    ],
    vocabulary: [
      { id: "v-39-przyroda", pl: "przyroda", fr: "la nature", category: "nature" },
      { id: "v-39-las", pl: "las", fr: "la forêt", category: "nature" },
      { id: "v-39-jezioro", pl: "jezioro", fr: "le lac", category: "nature" },
      { id: "v-39-gora", pl: "góra", fr: "la montagne", category: "nature" },
      { id: "v-39-rzeka", pl: "rzeka", fr: "la rivière", category: "nature" },
      { id: "v-39-morze", pl: "morze", fr: "la mer", category: "nature" },
      { id: "v-39-drzewo", pl: "drzewo", fr: "l'arbre", category: "nature" },
      { id: "v-39-kwiat", pl: "kwiat", fr: "la fleur", category: "nature" },
      { id: "v-39-ptak", pl: "ptak", fr: "l'oiseau", category: "animaux" },
      { id: "v-39-ryba", pl: "ryba", fr: "le poisson", category: "animaux" },
      { id: "v-39-niedzwiedz", pl: "niedźwiedź", fr: "l'ours", category: "animaux" },
      { id: "v-39-zubr", pl: "żubr", fr: "le bison", category: "animaux" }
    ],
    sentences: [
      { id: "s-39-1", pl: "W lesie mieszkają dzikie zwierzęta.", fr: "Des animaux sauvages vivent dans la forêt.", grammarFocus: "g-39-1", clozeWord: "lesie",
        wordBank: ["W", "lesie", "mieszkają", "dzikie", "zwierzęta", "lasie", "las"] },
      { id: "s-39-2", pl: "Latem jeżdżę nad morze.", fr: "En été je vais à la mer.", grammarFocus: "g-39-2", clozeWord: "morze",
        wordBank: ["Latem", "jeżdżę", "nad", "morze", "morzem", "lato"] },
      { id: "s-39-3", pl: "Żubr to symbol Polski.", fr: "Le bison est un symbole de la Pologne.", grammarFocus: "g-39-1", clozeWord: "Polski",
        wordBank: ["Żubr", "to", "symbol", "Polski", "Polska", "żubra"] },
      { id: "s-39-4", pl: "Nad jeziorem rosną wysokie drzewa.", fr: "De grands arbres poussent au bord du lac.", grammarFocus: "g-39-1",
        wordBank: ["Nad", "jeziorem", "rosną", "wysokie", "drzewa", "jezioro", "jeziora"] }
    ],
    dialogues: [
      {
        id: "d-39-1",
        title: "Projets de vacances",
        lines: [
          { who: "A", pl: "Dokąd jedziesz na wakacje?", fr: "Où pars-tu en vacances ?" },
          { who: "B", pl: "Jadę w góry.", fr: "Je vais à la montagne." },
          { who: "A", pl: "Co tam będziesz robić?", fr: "Qu'est-ce que tu vas y faire ?" },
          { who: "B", pl: "Będę chodzić po lesie.", fr: "Je vais me promener en forêt.",
            target: true, wordBank: ["Będę", "chodzić", "po", "lesie", "lasie"] }
        ]
      }
    ],
    readings: [
      {
        id: "r-39-1",
        title: "Nad jeziorem i w górach",
        questionLang: "pl",
        paragraphs: [
          "Latem zawsze jeździmy nad jezioro. Mamy tam mały dom w lesie. Rano słyszymy ptaki. Ja piję kawę nad wodą i patrzę na wysokie drzewa, a mój mąż łowi ryby, ale ryb jest tam bardzo mało. Wieczorem siedzimy przed domem i długo rozmawiamy.",
          "Rok temu pojechaliśmy w góry. Codziennie chodziliśmy pięć godzin i wieczorem bolały nas nogi. Pewnego dnia nad rzeką zobaczyliśmy niedźwiedzia! Był daleko, ale syn bardzo się bał. Nikt nic nie mówił. Niedźwiedź wypił trochę wody i poszedł do lasu.",
          "W tym roku dzieci chcą jechać nad morze, bo w morzu nie ma niedźwiedzi. Mąż też jest zadowolony, bo w morzu jest dużo ryb. A ja? Ja mogę pić kawę nad jeziorem, w górach i nad morzem!"
        ],
        questions: [
          { id: "rq-39-1-1", question: "Gdzie jest ich mały dom?",
            options: ["Nad jeziorem", "W górach", "Nad morzem"], answer: "Nad jeziorem" },
          { id: "rq-39-1-2", question: "Co zrobił niedźwiedź?",
            options: ["Wypił wodę i poszedł do lasu", "Zjadł ryby w rzece", "Biegł za dziećmi"], answer: "Wypił wodę i poszedł do lasu" },
          { id: "rq-39-1-3", question: "Dlaczego dzieci chcą jechać nad morze?",
            options: ["Bo nie ma tam niedźwiedzi", "Bo bardzo lubią ryby", "Bo bolą je nogi"], answer: "Bo nie ma tam niedźwiedzi" },
          { id: "rq-39-1-4", question: "Co mama lubi robić na wakacjach?",
            options: ["Pić kawę i patrzeć na przyrodę", "Łowić ryby", "Chodzić po górach"], answer: "Pić kawę i patrzeć na przyrodę" }
        ]
      }
    ],
    productions: [
      { id: "p-39-1", prompt: "Traduis : « Nous sommes au bord du lac. »",
        answers: ["Jesteśmy nad jeziorem.", "My jesteśmy nad jeziorem."],
        grammarFocus: "g-39-1", hint: "on y est : nad + instrumental" },
      { id: "p-39-2", prompt: "Traduis : « Je vais à la mer (en voiture). »",
        answers: ["Jadę nad morze.", "Ja jadę nad morze.", "Jadę samochodem nad morze.", "Jadę nad morze samochodem."],
        grammarFocus: "g-39-2", hint: "on y va : nad + accusatif" }
    ]
  },

  /* ======================= Récit ========================= */
  {
    id: "lesson-40",
    order: 65,
    title: "Raconter une histoire — récit au passé",
    theme: "récit",
    mascotIntro:
      "« D'abord j'ai brouté, ensuite j'ai dormi, et finalement… encore brouté. » Żubr raconte sa journée. À toi de relier les événements ! 📖",
    grammarNotes: [
      {
        id: "g-40-1",
        title: "Les connecteurs du récit",
        explanationFr:
          "Pour enchaîner : najpierw (d'abord), potem (ensuite), później (plus tard), nagle (soudain), w końcu (finalement), dlatego (c'est pourquoi).",
        examples: [
          { pl: "Najpierw zjadłem śniadanie.", fr: "D'abord j'ai mangé le petit-déjeuner." },
          { pl: "W końcu wróciłem do domu.", fr: "Finalement je suis rentré à la maison." }
        ]
      },
      {
        id: "g-40-2",
        title: "Enchaîner le passé",
        explanationFr:
          "On combine les verbes au passé (accord en genre) avec ces connecteurs pour raconter une suite d'actions. « Potem poszedłem… nagle zaczął padać deszcz… ».",
        examples: [
          { pl: "Potem poszedłem do pracy.", fr: "Ensuite je suis allé au travail." },
          { pl: "Nagle zaczął padać deszcz.", fr: "Soudain il s'est mis à pleuvoir." }
        ]
      }
    ],
    vocabulary: [
      { id: "v-40-najpierw", pl: "najpierw", fr: "d'abord", category: "connecteur",
        example: { pl: "Najpierw praca, potem zabawa.", fr: "D'abord le travail, ensuite l'amusement." } },
      { id: "v-40-potem", pl: "potem", fr: "ensuite", category: "connecteur" },
      { id: "v-40-pozniej", pl: "później", fr: "plus tard", category: "connecteur",
        example: { pl: "Porozmawiamy później.", fr: "Nous parlerons plus tard." } },
      { id: "v-40-wkoncu", pl: "w końcu", fr: "finalement", category: "connecteur",
        example: { pl: "W końcu zrozumiałem.", fr: "J'ai fini par comprendre." } },
      { id: "v-40-nagle", pl: "nagle", fr: "soudain", category: "connecteur",
        example: { pl: "Nagle zgasło światło.", fr: "Soudain, la lumière s'est éteinte." } },
      { id: "v-40-dlatego", pl: "dlatego", fr: "c'est pourquoi", category: "connecteur",
        example: { pl: "Pada, dlatego zostaję w domu.", fr: "Il pleut, c'est pourquoi je reste à la maison." } },
      { id: "v-40-wtedy", pl: "wtedy", fr: "alors / à ce moment-là", category: "connecteur",
        example: { pl: "Wtedy miałem dziesięć lat.", fr: "À cette époque, j'avais dix ans." } },
      { id: "v-40-kiedys", pl: "kiedyś", fr: "un jour / autrefois", category: "connecteur",
        example: { pl: "Kiedyś paliłem.", fr: "Autrefois, je fumais." } },
      { id: "v-40-zawsze", pl: "zawsze", fr: "toujours", category: "temps",
        example: { pl: "Zawsze mówisz to samo.", fr: "Tu dis toujours la même chose." } },
      { id: "v-40-nigdy", pl: "nigdy", fr: "jamais", category: "temps",
        example: { pl: "Nigdy nie piję kawy.", fr: "Je ne bois jamais de café. (nigdy + nie)" } },
      { id: "v-40-opowiadac", pl: "opowiadać", fr: "raconter", category: "verbe",
        example: { pl: "Dziadek opowiada bajki.", fr: "Papi raconte des histoires. (perfectif : opowiedzieć)" } },
      { id: "v-40-historia", pl: "historia", fr: "l'histoire", category: "récit" },
      { id: "v-40-zycie", pl: "życie", fr: "la vie", category: "récit",
        example: { pl: "Całe życie mieszkał na wsi.", fr: "Il a habité toute sa vie à la campagne." } }
    ],
    sentences: [
      { id: "s-40-1", pl: "Najpierw zjadłem śniadanie.", fr: "D'abord j'ai mangé le petit-déjeuner.", grammarFocus: "g-40-1", clozeWord: "Najpierw",
        wordBank: ["Najpierw", "zjadłem", "śniadanie", "potem", "jem"] },
      { id: "s-40-2", pl: "Potem poszedłem do pracy.", fr: "Ensuite je suis allé au travail.", grammarFocus: "g-40-2",
        wordBank: ["Potem", "poszedłem", "do", "pracy", "najpierw", "idę"] },
      { id: "s-40-3", pl: "Nagle zaczął padać deszcz.", fr: "Soudain il s'est mis à pleuvoir.", grammarFocus: "g-40-2",
        wordBank: ["Nagle", "zaczął", "padać", "deszcz", "zaczęła", "deszczu"] },
      { id: "s-40-4", pl: "W końcu wróciłem do domu.", fr: "Finalement je suis rentré à la maison.", grammarFocus: "g-40-1", clozeWord: "końcu",
        wordBank: ["W", "końcu", "wróciłem", "do", "domu", "później", "dom"] }
    ],
    dialogues: [
      {
        id: "d-40-1",
        title: "Raconte-moi ta journée",
        lines: [
          { who: "A", pl: "Jak minął twój dzień?", fr: "Comment s'est passée ta journée ?" },
          { who: "B", pl: "Najpierw byłem w pracy.", fr: "D'abord j'étais au travail." },
          { who: "A", pl: "A potem?", fr: "Et ensuite ?" },
          { who: "B", pl: "Potem spotkałem się z przyjaciółmi.", fr: "Ensuite j'ai retrouvé des amis." },
          { who: "A", pl: "I co dalej?", fr: "Et après ?" },
          { who: "B", pl: "W końcu wróciłem do domu.", fr: "Finalement je suis rentré à la maison.",
            target: true, wordBank: ["W", "końcu", "wróciłem", "do", "domu", "potem"] }
        ]
      }
    ],
    readings: [
      {
        id: "r-40-1",
        title: "Prezent dla babci",
        questionLang: "pl",
        paragraphs: [
          "Kiedyś dziadek mieszkał na wsi, daleko od miasta. Pewnego dnia chciał pojechać do Krakowa, żeby kupić babci prezent. Najpierw długo czekał na autobus, ale autobusu nie było. Dlatego poszedł na dworzec pieszo.",
          "W pociągu rozmawiał ze starszą panią. Potem pani wyszła, a dziadek zobaczył jej walizkę. Wziął walizkę i szybko pobiegł za panią. Nagle pociąg odjechał! Dziadek stał na dworcu w małym mieście i nie wiedział, co robić. Był sam, bez biletu i bez mapy.",
          "Pani bardzo mu dziękowała. Zaprosiła go na obiad i dała mu piękną starą książkę. Później jej syn pojechał z dziadkiem do domu samochodem.",
          "W końcu dziadek nie zobaczył Krakowa i nic nie kupił. Wieczorem opowiedział babci całą historię i dał jej książkę. Babcia przeczytała ją trzy razy i powiedziała, że to najlepszy prezent w jej życiu. Dziadek zawsze opowiada nam tę historię w Boże Narodzenie."
        ],
        questions: [
          { id: "rq-40-1-1", question: "Dlaczego dziadek chciał pojechać do Krakowa?",
            options: ["Żeby kupić prezent", "Żeby zobaczyć zamek", "Żeby spotkać starszą panią"], answer: "Żeby kupić prezent" },
          { id: "rq-40-1-2", question: "Dlaczego dziadek wyszedł z pociągu?",
            options: ["Bo chciał oddać walizkę", "Bo był już w Krakowie", "Bo nie miał biletu"], answer: "Bo chciał oddać walizkę" },
          { id: "rq-40-1-3", question: "Jak dziadek wrócił do domu?",
            options: ["Samochodem", "Pociągiem", "Autobusem"], answer: "Samochodem" },
          { id: "rq-40-1-4", question: "Co w końcu dostała babcia?",
            options: ["Starą książkę", "Nową walizkę", "Bilet do Krakowa"], answer: "Starą książkę" }
        ]
      }
    ],
    productions: [
      { id: "p-40-1", prompt: "Traduis (un homme parle) : « D'abord j'ai mangé, puis j'ai travaillé. »",
        answers: ["Najpierw jadłem, potem pracowałem.", "Najpierw zjadłem, potem pracowałem.", "Najpierw jadłem, a potem pracowałem.", "Najpierw zjadłem, a potem pracowałem.", "Najpierw zjadłem, później pracowałem.", "Najpierw jadłem, później pracowałem."],
        grammarFocus: "g-40-1", hint: "najpierw… potem…" },
      { id: "p-40-2", prompt: "Traduis (une femme parle) : « Finalement, je suis rentrée. »",
        answers: ["W końcu wróciłam.", "W końcu wróciłam do domu.", "Wreszcie wróciłam.", "Wreszcie wróciłam do domu."],
        grammarFocus: "g-40-2", hint: "événement achevé : wrócić au féminin" }
    ]
  },

  /* =====================================================================
     LEÇONS B1 — intercalées via `order`, comme le bloc A2 ci-dessus.
     ⚠️ Contenu à faire relire par une personne polonophone.
     Référence de calibrage : "Z językiem polskim każdego dnia" (Mandziej,
     2020), niveau annoncé "A2 z elementami B1" — cf. plan.
     ===================================================================== */

  /* ======================= Adjectif (cas) ================= */
  {
    id: "lesson-43",
    order: 37,
    title: "L'adjectif décliné à tous les cas",
    theme: "adjectifs",
    mascotIntro:
      "Żubr veut décrire son voisin sympathique, sa décision difficile, son ami curieux — dans tous les cas, pas seulement au nominatif et à l'accusatif. 🧩",
    grammarNotes: [
      {
        id: "g-43-1",
        title: "L'adjectif au génitif",
        explanationFr:
          "Après « nie ma » et les verbes qui demandent le génitif (szukać, potrzebować) : féminin -a → -ej (miła → miłej), masculin/neutre -y/-i/-e → -ego (miły → miłego, gotowe → gotowego). Ten et mój suivent le même modèle : ten / to → tego, ta → tej (Szukam tego adresu) ; mój / moje → mojego, moja → mojej (Szukam mojej książki). Jego, jej et ich restent invariables.",
        examples: [
          { pl: "Szukam miłego sąsiada.", fr: "Je cherche un voisin sympathique.", note: "génitif masc." },
          { pl: "Nie mam gotowego rozwiązania.", fr: "Je n'ai pas de solution toute prête." }
        ]
      },
      {
        id: "g-43-2",
        title: "L'adjectif à l'instrumental et au locatif",
        explanationFr:
          "Instrumental (après z « avec », nad, pod, przed) : -ym/-im (masc./neutre), -ą (fém.). Locatif (après o, w, na) : -ym/-im (masc./neutre), -ej (fém.). « Rozmawiam z miłym sąsiadem », « Myślę o trudnej decyzji ».",
        examples: [
          { pl: "Rozmawiam z zajętym kolegą.", fr: "Je parle avec un collègue occupé.", note: "instrumental" },
          { pl: "Myślę o trudnej decyzji.", fr: "Je pense à une décision difficile.", note: "locatif" }
        ]
      }
    ],
    vocabulary: [
      { id: "v-43-sasiad", pl: "sąsiad", fr: "le voisin", category: "personne" },
      { id: "v-43-rozwiazanie", pl: "rozwiązanie", fr: "la solution", category: "objet" },
      { id: "v-43-decyzja", pl: "decyzja", fr: "la décision", category: "objet" },
      { id: "v-43-problem", pl: "problem", fr: "le problème", category: "objet" },
      { id: "v-43-zajety", pl: "zajęty", fr: "occupé", category: "description",
        example: { pl: "Przepraszam, jestem zajęty.", fr: "Désolé, je suis occupé." } },
      { id: "v-43-pewny", pl: "pewny", fr: "sûr / certain", category: "description",
        example: { pl: "Jesteś pewny?", fr: "Tu es sûr ?" } },
      { id: "v-43-gotowy", pl: "gotowy", fr: "prêt", category: "description",
        example: { pl: "Obiad jest gotowy.", fr: "Le déjeuner est prêt." } },
      { id: "v-43-znany", pl: "znany", fr: "connu / célèbre", category: "description",
        example: { pl: "To znany aktor.", fr: "C'est un acteur connu." } },
      { id: "v-43-szukac", pl: "szukać", fr: "chercher (+ génitif)", category: "verbe",
        example: { pl: "Szukam kluczy.", fr: "Je cherche mes clés. (+ génitif)" } },
      { id: "v-43-potrzebowac", pl: "potrzebować", fr: "avoir besoin de (+ génitif)", category: "verbe",
        example: { pl: "Potrzebuję pomocy.", fr: "J'ai besoin d'aide. (+ génitif)" } },
      { id: "v-43-rozmawiac", pl: "rozmawiać", fr: "discuter / parler avec", category: "verbe",
        example: { pl: "Rozmawiam z siostrą.", fr: "Je parle avec ma sœur. (z + instrumental)" } },
      { id: "v-43-rzecz", pl: "rzecz", fr: "la chose", category: "objet",
        example: { pl: "To bardzo ważna rzecz.", fr: "C'est une chose très importante." } }
    ],
    sentences: [
      { id: "s-43-1", pl: "Szukam miłego sąsiada.", fr: "Je cherche un voisin sympathique.", grammarFocus: "g-43-1", clozeWord: "miłego",
        wordBank: ["Szukam", "miłego", "sąsiada", "miły", "sąsiad"] },
      { id: "s-43-2", pl: "Nie mam gotowego rozwiązania.", fr: "Je n'ai pas de solution toute prête.", grammarFocus: "g-43-1", clozeWord: "gotowego",
        wordBank: ["Nie", "mam", "gotowego", "rozwiązania", "gotowe", "rozwiązanie"] },
      { id: "s-43-3", pl: "Rozmawiam z zajętym kolegą.", fr: "Je parle avec un collègue occupé.", grammarFocus: "g-43-2", clozeWord: "zajętym",
        wordBank: ["Rozmawiam", "z", "zajętym", "kolegą", "zajęty", "kolega"] },
      { id: "s-43-4", pl: "Myślę o trudnej decyzji.", fr: "Je pense à une décision difficile.", grammarFocus: "g-43-2",
        wordBank: ["Myślę", "o", "trudnej", "decyzji", "trudna", "decyzja"] }
    ],
    dialogues: [
      {
        id: "d-43-1",
        title: "La nouvelle voisine",
        lines: [
          { who: "A", pl: "Z kim rozmawiasz?", fr: "Avec qui parles-tu ?" },
          { who: "B", pl: "Z nową sąsiadką. Jest bardzo miła.", fr: "Avec une nouvelle voisine. Elle est très sympathique." },
          { who: "A", pl: "Czego ona szuka?", fr: "Que cherche-t-elle ?" },
          { who: "B", pl: "Ona szuka małego mieszkania.", fr: "Elle cherche un petit appartement.",
            target: true, wordBank: ["Ona", "szuka", "małego", "mieszkania", "małe", "małej"] }
        ]
      }
    ],
    readings: [
      {
        id: "r-43-1",
        title: "Szukam mieszkania",
        paragraphs: [
          "Szukam nowego mieszkania. Moje mieszkanie jest za małe i nie mam spokojnego pokoju do pracy.",
          "Rozmawiam z miłym sąsiadem. Pan Nowak zna całe miasto. Mówi o ładnym mieszkaniu blisko parku. Nie ma tam dużej kuchni, ale jest nowa łazienka i duży pokój.",
          "Jest tylko jeden problem: to mieszkanie kosztuje bardzo dużo. Cały tydzień myślę o tej trudnej decyzji. Moja siostra mówi: „Nie szukaj idealnego mieszkania, bo idealnego mieszkania nie ma!”"
        ],
        questions: [
          { id: "rq-43-1-1", question: "Pourquoi cherche-t-il un nouvel appartement ?",
            options: ["Le sien est trop petit", "Le sien est trop cher", "Son voisin est désagréable"], answer: "Le sien est trop petit" },
          { id: "rq-43-1-2", question: "Qui lui parle de l'appartement près du parc ?",
            options: ["Un voisin", "Sa sœur", "Un collègue"], answer: "Un voisin" },
          { id: "rq-43-1-3", question: "Quel est le problème de cet appartement ?",
            options: ["Il coûte très cher", "Il n'a pas de salle de bains", "Il est loin du parc"], answer: "Il coûte très cher" }
        ]
      }
    ],
    productions: [
      { id: "p-43-1", prompt: "Traduis : « Je n'ai pas de nouvel ordinateur. »",
        answers: ["Nie mam nowego komputera.", "Ja nie mam nowego komputera."],
        grammarFocus: "g-43-1", hint: "négation → génitif : -ego, komputera" },
      { id: "p-43-2", prompt: "Traduis : « Il parle avec une nouvelle voisine. »",
        answers: ["Rozmawia z nową sąsiadką.", "On rozmawia z nową sąsiadką."],
        grammarFocus: "g-43-2", hint: "z + instrumental : -ą, sąsiadka" }
    ]
  },

  /* ==================== Aspect approfondi ================== */
  {
    id: "lesson-41",
    order: 40,
    title: "Aspect approfondi : perfectif et imperfectif à l'usage",
    theme: "aspect",
    mascotIntro:
      "Żubr sait déjà qu'il existe deux verbes pour une même action. Il est temps de vraiment s'en servir — au passé, au futur, sans « będę ». 🔁",
    grammarNotes: [
      {
        id: "g-41-1",
        title: "Le futur perfectif, sans « będę »",
        explanationFr:
          "Le perfectif se conjugue comme le présent mais désigne un futur ponctuel et achevé : przeczytam (je lirai), napiszę (j'écrirai), skończę (je finirai). Jamais de « będę » avec un verbe perfectif.",
        examples: [
          { pl: "Przeczytam tę książkę do piątku.", fr: "Je lirai ce livre avant vendredi.", note: "perfectif" },
          { pl: "Napiszę ci wiadomość, jak tylko skończę.", fr: "Je t'écrirai un message dès que j'aurai fini." }
        ]
      },
      {
        id: "g-41-2",
        title: "Paires aspectuelles courantes",
        explanationFr:
          "Le perfectif se forme souvent avec un préfixe : pisać/napisać (écrire), iść/pójść (aller à pied), jechać/pojechać (aller en véhicule). Quelques paires changent complètement de verbe : widzieć/zobaczyć (voir), mówić/powiedzieć (dire). Le perfectif marque un résultat ponctuel, pas une habitude. Pour une habitude, « aller » a même un verbe à part : chodzić (à pied), jeździć (en véhicule).",
        examples: [
          { pl: "Codziennie chodzę do pracy o ósmej, ale dziś pójdę wcześniej.", fr: "Chaque jour je vais au travail à huit heures, mais aujourd'hui j'irai plus tôt.", note: "l'habitude (chodzę), puis une seule fois (pójdę)" },
          { pl: "Wczoraj zobaczyłem coś dziwnego.", fr: "Hier j'ai vu quelque chose de bizarre.", note: "perfectif, passé ponctuel" }
        ]
      }
    ],
    vocabulary: [
      { id: "v-41-przeczytac", pl: "przeczytać", fr: "lire (perfectif)", category: "verbe",
        example: { pl: "Muszę przeczytać ten list.", fr: "Je dois lire cette lettre jusqu'au bout. (imperfectif : czytać)" } },
      { id: "v-41-napisac", pl: "napisać", fr: "écrire (perfectif)", category: "verbe",
        example: { pl: "Napiszę do ciebie jutro.", fr: "Je t'écrirai demain. (imperfectif : pisać)" } },
      { id: "v-41-zobaczyc", pl: "zobaczyć", fr: "voir (perfectif)", category: "verbe",
        example: { pl: "Chcę zobaczyć Kraków.", fr: "Je veux voir Cracovie. (imperfectif : widzieć)" } },
      { id: "v-41-powiedziec", pl: "powiedzieć", fr: "dire (perfectif)", category: "verbe",
        example: { pl: "Powiedz mi prawdę.", fr: "Dis-moi la vérité. (imperfectif : mówić ; + datif)" } },
      { id: "v-41-pojsc", pl: "pójść", fr: "aller à pied (perfectif)", category: "verbe",
        example: { pl: "Pójdziemy do kina?", fr: "On ira au cinéma ? (imperfectif : iść)" } },
      { id: "v-41-pojechac", pl: "pojechać", fr: "aller en véhicule (perfectif)", category: "verbe",
        example: { pl: "Pojadę tam pociągiem.", fr: "J'irai là-bas en train. (imperfectif : jechać)" } },
      { id: "v-41-skonczyc", pl: "skończyć", fr: "finir / terminer (perfectif)", category: "verbe",
        example: { pl: "Skończyłem pracę o piątej.", fr: "J'ai fini le travail à cinq heures. (imperfectif : kończyć)" } },
      { id: "v-41-zaczac", pl: "zacząć", fr: "commencer (perfectif)", category: "verbe",
        example: { pl: "Możemy już zacząć?", fr: "On peut commencer ? (imperfectif : zaczynać)" } },
      { id: "v-41-czasami", pl: "czasami", fr: "parfois", category: "adverbe",
        example: { pl: "Czasami gotuję po polsku.", fr: "Parfois, je cuisine à la polonaise." } },
      { id: "v-41-znowu", pl: "znowu", fr: "encore une fois / à nouveau", category: "adverbe",
        example: { pl: "Znowu pada!", fr: "Il pleut encore !" } },
      { id: "v-41-wreszcie", pl: "wreszcie", fr: "enfin", category: "adverbe",
        example: { pl: "Wreszcie jesteś!", fr: "Te voilà enfin !" } }
    ],
    sentences: [
      { id: "s-41-1", pl: "Codziennie chodzę do pracy o ósmej, ale dziś pójdę wcześniej.", fr: "Chaque jour je vais au travail à huit heures, mais aujourd'hui j'irai plus tôt.", grammarFocus: "g-41-2", clozeWord: "chodzę",
        wordBank: ["Codziennie", "chodzę", "do", "pracy", "o", "ósmej", "ale", "dziś", "pójdę", "wcześniej", "idę", "chodzić"] },
      { id: "s-41-2", pl: "Przeczytam tę książkę do piątku.", fr: "Je lirai ce livre avant vendredi.", grammarFocus: "g-41-1",
        wordBank: ["Przeczytam", "tę", "książkę", "do", "piątku", "czytam", "ta"] },
      { id: "s-41-3", pl: "Wczoraj zobaczyłem coś dziwnego.", fr: "Hier j'ai vu quelque chose de bizarre. (un homme parle ; perfectif)", grammarFocus: "g-41-2",
        wordBank: ["Wczoraj", "zobaczyłem", "coś", "dziwnego", "widzę", "zobaczę"] },
      { id: "s-41-4", pl: "Napiszę ci wiadomość, jak tylko skończę.", fr: "Je t'écrirai un message dès que j'aurai fini.", grammarFocus: "g-41-1", clozeWord: "Napiszę",
        wordBank: ["Napiszę", "ci", "wiadomość", "jak", "tylko", "skończę", "piszę", "napisałem"] }
    ],
    dialogues: [
      {
        id: "d-41-1",
        title: "La lettre à mamie",
        lines: [
          { who: "A", pl: "Co robisz?", fr: "Qu'est-ce que tu fais ?" },
          { who: "B", pl: "Piszę list do babci.", fr: "J'écris une lettre à mamie." },
          { who: "A", pl: "Długo piszesz! Kiedy skończysz?", fr: "Tu écris depuis longtemps ! Quand finiras-tu ?" },
          { who: "B", pl: "Skończę ten list wieczorem.", fr: "Je finirai cette lettre ce soir.",
            target: true, wordBank: ["Skończę", "ten", "list", "wieczorem", "skończyć", "będę"] }
        ]
      }
    ],
    readings: [
      {
        id: "r-41-1",
        title: "Mój plan na wieczór",
        paragraphs: [
          "Codziennie chodzę do pracy o ósmej. Piszę listy, czytam i rozmawiam. Wieczorem jestem zmęczony i nic nie robię.",
          "Ale dzisiaj mam plan! Skończę pracę o piątej i pójdę do parku. Potem napiszę list do babci i przeczytam ciekawą książkę.",
          "Moja żona mówi: „Zawsze masz plan, a potem śpisz!” To prawda. Wczoraj zacząłem czytać o ósmej, przeczytałem dwie strony i spałem do rana. Ale dzisiaj na pewno przeczytam trzy strony!"
        ],
        questions: [
          { id: "rq-41-1-1", question: "Que fera-t-il juste après le travail ?",
            options: ["Il ira au parc", "Il écrira à sa grand-mère", "Il lira un livre"], answer: "Il ira au parc" },
          { id: "rq-41-1-2", question: "Que s'est-il passé hier ?",
            options: ["Il s'est endormi après deux pages", "Il a fini son livre", "Il a travaillé jusqu'au matin"], answer: "Il s'est endormi après deux pages" },
          { id: "rq-41-1-3", question: "Que pense sa femme de ses plans ?",
            options: ["Elle n'y croit pas", "Elle les trouve ennuyeux", "Elle veut l'accompagner"], answer: "Elle n'y croit pas" }
        ]
      }
    ],
    productions: [
      { id: "p-41-1", prompt: "Transforme au perfectif : tu es en train d'écrire une lettre (« Piszę list. ») → dis que tu l'AURAS TERMINÉE ce soir.",
        answers: ["Napiszę list wieczorem.", "Napiszę ten list wieczorem.", "Wieczorem napiszę list.", "Wieczorem napiszę ten list.", "Dziś wieczorem napiszę list.", "Dzisiaj wieczorem napiszę list.", "Napiszę list dziś wieczorem.", "Napiszę list dzisiaj wieczorem."], grammarFocus: "g-41-1", hint: "napisać = perfectif de pisać" },
      { id: "p-41-2", prompt: "Transforme au passé perfectif : « Codziennie chodzę do szkoły. » → dis qu'hier tu es allé(e) à l'école TARD (późno).",
        answers: ["Wczoraj poszedłem do szkoły późno.", "Wczoraj poszłam do szkoły późno.", "Wczoraj późno poszedłem do szkoły.", "Wczoraj późno poszłam do szkoły.", "Wczoraj poszedłem późno do szkoły.", "Wczoraj poszłam późno do szkoły.", "Poszedłem wczoraj późno do szkoły.", "Poszłam wczoraj późno do szkoły."], grammarFocus: "g-41-2", hint: "pójść = perfectif de iść" },
      { id: "p-41-3", prompt: "Dis, sans « będę » : « Je le finirai demain. »",
        answers: ["Skończę to jutro.", "Jutro to skończę.", "Jutro skończę to.", "Skończę jutro."], grammarFocus: "g-41-1" }
    ]
  },

  /* ========================= Vocatif ======================= */
  {
    id: "lesson-42",
    order: 51,
    title: "Le vocatif : s'adresser à quelqu'un",
    theme: "vocatif",
    mascotIntro:
      "« Mamo! Tato! Kochanie! » — pour interpeller quelqu'un directement, le polonais a un cas à part : le vocatif. Żubr t'apprend à appeler ses amis ! 📣",
    grammarNotes: [
      {
        id: "g-42-1",
        title: "Le vocatif des noms et prénoms féminins",
        explanationFr:
          "Pour appeler quelqu'un, on utilise le vocatif. Les noms féminins en -a prennent -o : mama → mamo!, Anna → Anno! Les mots tendres à consonne molle prennent -u : babcia → babciu!, Kasia → Kasiu! Le titre « Pani » ne change pas.",
        examples: [
          { pl: "Mamo, gdzie jesteś?", fr: "Maman, où es-tu ?" },
          { pl: "Anno, chodź tutaj!", fr: "Anna, viens ici !" }
        ]
      },
      {
        id: "g-42-2",
        title: "Le vocatif masculin et les formules de politesse",
        explanationFr:
          "Les prénoms masculins prennent -u ou -e selon la consonne finale : Tomek → Tomku!, Piotr → Piotrze!. « Pan » devient « Panie! » (Panie Piotrze! = Monsieur Piotr !).",
        examples: [
          { pl: "Panie Piotrze, ma Pan chwilę?", fr: "Monsieur Piotr, avez-vous un instant ?" },
          { pl: "Tomku, wszystkiego najlepszego!", fr: "Tomek, tous mes vœux !" }
        ]
      }
    ],
    vocabulary: [
      { id: "v-42-mamo", pl: "mamo", fr: "maman ! (en l'appelant)", category: "vocatif" },
      { id: "v-42-tato", pl: "tato", fr: "papa ! (en l'appelant)", category: "vocatif" },
      { id: "v-42-kochanie", pl: "kochanie", fr: "mon/ma chéri(e) (en l'appelant)", category: "vocatif" },
      { id: "v-42-anno", pl: "Anno", fr: "Anna ! (vocatif du prénom)", category: "vocatif" },
      { id: "v-42-panie", pl: "Panie", fr: "Monsieur ! (vocatif de Pan)", category: "vocatif" },
      { id: "v-42-pani", pl: "Pani", fr: "Madame ! (vocatif de Pani, invariable)", category: "vocatif" },
      { id: "v-42-przyjacielu", pl: "przyjacielu", fr: "mon ami ! (vocatif de przyjaciel)", category: "vocatif" },
      { id: "v-42-kolego", pl: "kolego", fr: "collègue / copain ! (vocatif de kolega)", category: "vocatif" },
      { id: "v-42-boze", pl: "Boże", fr: "mon Dieu ! (vocatif irrégulier de Bóg, très courant)", category: "vocatif" },
      { id: "v-42-chwila", pl: "chwila", fr: "l'instant / le moment", category: "objet" },
      { id: "v-42-przyjaciel", pl: "przyjaciel", fr: "l'ami", category: "personne" }
    ],
    sentences: [
      { id: "s-42-1", pl: "Mamo, gdzie jesteś?", fr: "Maman, où es-tu ?", grammarFocus: "g-42-1", clozeWord: "Mamo",
        wordBank: ["Mamo", "gdzie", "jesteś", "mama", "jestem"] },
      { id: "s-42-2", pl: "Anno, chodź tutaj!", fr: "Anna, viens ici !", grammarFocus: "g-42-1", clozeWord: "Anno",
        wordBank: ["Anno", "chodź", "tutaj", "Anna", "idę"] },
      { id: "s-42-3", pl: "Panie Piotrze, ma Pan chwilę?", fr: "Monsieur Piotr, avez-vous un instant ?", grammarFocus: "g-42-2",
        wordBank: ["Panie", "Piotrze", "ma", "Pan", "chwilę", "Pani", "chwila"] },
      { id: "s-42-4", pl: "Tomku, wszystkiego najlepszego!", fr: "Tomek, tous mes vœux !", grammarFocus: "g-42-2", clozeWord: "Tomku",
        wordBank: ["Tomku", "wszystkiego", "najlepszego", "Tomek", "najlepszy"] }
    ],
    dialogues: [
      {
        id: "d-42-1",
        title: "Salutation formelle",
        lines: [
          { who: "A", pl: "Panie Piotrze, dzień dobry!", fr: "Monsieur Piotr, bonjour !" },
          { who: "B", pl: "Dzień dobry! Co słychać?", fr: "Bonjour ! Quoi de neuf ?" },
          { who: "A", pl: "Wszystko dobrze, dziękuję. A u Pana?", fr: "Tout va bien, merci. Et vous ?" },
          { who: "B", pl: "Też dobrze, dziękuję Panu.", fr: "Bien aussi, merci Monsieur.",
            target: true, wordBank: ["Też", "dobrze", "dziękuję", "Panu", "Panie", "Pana"] }
        ]
      }
    ],
    readings: [
      {
        id: "r-42-1",
        title: "Obiad u babci",
        questionLang: "pl",
        paragraphs: [
          "W niedzielę cała rodzina jest u babci. Mała Zosia pyta: „Babciu, kiedy będzie obiad?” „Zaraz, kochanie! Poczekaj chwilę.” Tomek jest w kuchni i szuka ciasta. „Tomku, nie jedz teraz ciasta!”, mówi mama. „Mamo, ja tylko patrzę!”",
          "Nagle ktoś dzwoni do drzwi. To sąsiad, pan Piotr. „Panie Piotrze, dzień dobry! Zapraszamy na obiad.” „Dziękuję, ale mam tylko chwilę. Szukam mojego kota.” „Boże, znowu?”, pyta babcia.",
          "Zosia idzie do pokoju. Dziadek śpi, a na dziadku śpi duży czarny kot. „Przyjacielu, idziemy do domu”, mówi pan Piotr. Ale kot woli czekać na obiad."
        ],
        questions: [
          { id: "rq-42-1-1", question: "Co robi Tomek w kuchni?",
            options: ["Szuka ciasta", "Gotuje obiad", "Szuka kota"], answer: "Szuka ciasta" },
          { id: "rq-42-1-2", question: "Dlaczego pan Piotr dzwoni do drzwi?",
            options: ["Bo szuka kota", "Bo chce zjeść obiad", "Bo dziadek ma urodziny"], answer: "Bo szuka kota" },
          { id: "rq-42-1-3", question: "Gdzie śpi kot?",
            options: ["Na dziadku", "Na stole w kuchni", "W domu pana Piotra"], answer: "Na dziadku" }
        ]
      }
    ],
    productions: [
      { id: "p-42-1", prompt: "Appelle ta grand-mère : « Mamie, où es-tu ? »",
        answers: ["Babciu, gdzie jesteś?"],
        grammarFocus: "g-42-1", hint: "babcia, mot tendre à consonne molle : -u" },
      { id: "p-42-2", prompt: "Appelle ton ami Tomek : « Tomek, viens ici ! »",
        answers: ["Tomku, chodź tutaj!", "Tomku, chodź tu!"],
        grammarFocus: "g-42-2", hint: "vocatif masculin de Tomek : -u" }
    ]
  },

  /* ================== Pronoms déclinés (cas) ================ */
  {
    id: "lesson-44",
    order: 53,
    title: "Les pronoms déclinés à tous les cas",
    theme: "pronoms",
    mascotIntro:
      "« Chez moi, sans toi, avec lui, à propos d'elle » — après une préposition, les pronoms prennent encore d'autres formes. On fait le tour des cas ! 🔗",
    grammarNotes: [
      {
        id: "g-44-1",
        title: "Les pronoms au génitif : u, bez, od + pronom",
        explanationFr:
          "Après u (chez), bez (sans), od (de, depuis) : u mnie (chez moi), bez ciebie (sans toi), od niego (de lui). Après une préposition, il/elle/eux prennent une forme en -n- (niego, niej, nich).",
        examples: [
          { pl: "Zostanę u niej na obiad.", fr: "Je resterai chez elle pour le déjeuner.", note: "génitif" },
          { pl: "Nie mogę żyć bez ciebie.", fr: "Je ne peux pas vivre sans toi." }
        ]
      },
      {
        id: "g-44-2",
        title: "Les pronoms à l'instrumental et au locatif : z, o + pronom",
        explanationFr:
          "Avec (z) : ze mną, z tobą, z nim, z nią (instrumental). À propos de (o) : o mnie, o tobie, o nim, o niej (locatif).",
        examples: [
          { pl: "Chcę iść z tobą.", fr: "Je veux aller avec toi.", note: "instrumental" },
          { pl: "Myślę o nim cały czas.", fr: "Je pense à lui tout le temps.", note: "locatif" }
        ]
      }
    ],
    vocabulary: [
      { id: "v-44-mna", pl: "mną", fr: "moi (instrumental, après « z »)", category: "pronom",
        example: { pl: "Idziesz ze mną?", fr: "Tu viens avec moi ?" } },
      { id: "v-44-toba", pl: "tobą", fr: "toi (instrumental)", category: "pronom",
        example: { pl: "Lubię z tobą rozmawiać.", fr: "J'aime parler avec toi." } },
      { id: "v-44-nim", pl: "nim", fr: "lui (instrumental/locatif)", category: "pronom",
        example: { pl: "Mieszkam z nim.", fr: "J'habite avec lui." } },
      { id: "v-44-nia", pl: "nią", fr: "elle (instrumental)", category: "pronom",
        example: { pl: "Byłem z nią w kinie.", fr: "J'étais au cinéma avec elle." } },
      { id: "v-44-niego", pl: "niego", fr: "lui (génitif, après préposition)", category: "pronom",
        example: { pl: "To jest dla niego.", fr: "C'est pour lui." } },
      { id: "v-44-niej", pl: "niej", fr: "elle (génitif/locatif, après préposition)", category: "pronom",
        example: { pl: "Dzwonię do niej.", fr: "Je l'appelle. (elle)" } },
      { id: "v-44-nami", pl: "nami", fr: "nous (instrumental)", category: "pronom",
        example: { pl: "Chodź z nami!", fr: "Viens avec nous !" } },
      { id: "v-44-wami", pl: "wami", fr: "vous (instrumental)", category: "pronom",
        example: { pl: "Jadę z wami.", fr: "Je pars avec vous." } },
      { id: "v-44-nich", pl: "nich", fr: "eux/elles (génitif/locatif, après préposition)", category: "pronom",
        example: { pl: "Myślę o nich.", fr: "Je pense à eux." } },
      { id: "v-44-ciebie", pl: "ciebie", fr: "toi (génitif, forme longue)", category: "pronom",
        example: { pl: "To list do ciebie.", fr: "C'est une lettre pour toi." } },
      { id: "v-44-bez", pl: "bez", fr: "sans (+ génitif)", category: "préposition",
        example: { pl: "Piję kawę bez cukru.", fr: "Je bois mon café sans sucre. (+ génitif)" } },
      { id: "v-44-u", pl: "u", fr: "chez (+ génitif)", category: "préposition",
        example: { pl: "Jesteśmy u babci.", fr: "Nous sommes chez mamie. (+ génitif)" } }
    ],
    sentences: [
      { id: "s-44-1", pl: "Zostanę u niej na obiad.", fr: "Je resterai chez elle pour le déjeuner.", grammarFocus: "g-44-1", clozeWord: "niej",
        wordBank: ["Zostanę", "u", "niej", "na", "obiad", "ona", "nią"] },
      { id: "s-44-2", pl: "Nie mogę żyć bez ciebie.", fr: "Je ne peux pas vivre sans toi.", grammarFocus: "g-44-1",
        wordBank: ["Nie", "mogę", "żyć", "bez", "ciebie", "ty", "tobą"] },
      { id: "s-44-3", pl: "Chcę iść z tobą.", fr: "Je veux aller avec toi.", grammarFocus: "g-44-2", clozeWord: "tobą",
        wordBank: ["Chcę", "iść", "z", "tobą", "ciebie", "ty"] },
      { id: "s-44-4", pl: "Myślę o nim cały czas.", fr: "Je pense à lui tout le temps.", grammarFocus: "g-44-2", clozeWord: "nim",
        wordBank: ["Myślę", "o", "nim", "cały", "czas", "on", "niego"] }
    ],
    dialogues: [
      {
        id: "d-44-1",
        title: "Qui vient avec nous ?",
        lines: [
          { who: "A", pl: "Idziesz do kina z Tomkiem?", fr: "Tu vas au cinéma avec Tomek ?" },
          { who: "B", pl: "Nie, idę bez niego.", fr: "Non, j'y vais sans lui." },
          { who: "A", pl: "A czy Anna też idzie?", fr: "Et est-ce qu'Anna vient aussi ?" },
          { who: "B", pl: "Tak, ona idzie z nami.", fr: "Oui, elle vient avec nous.",
            target: true, wordBank: ["Tak", "ona", "idzie", "z", "nami", "nas", "nią"] }
        ]
      }
    ],
    readings: [
      {
        id: "r-44-1",
        title: "Dlaczego pyta o mnie?",
        questionLang: "pl",
        paragraphs: [
          "W sobotę byłam u Ani. Lubię być u niej, bo zawsze dobrze mi się z nią rozmawia. Piłyśmy kawę i rozmawiałyśmy o pracy i o dzieciach.",
          "Nagle zadzwonił Marek. Ania rozmawiała z nim długo, a potem powiedziała mi: „Marek pyta o ciebie. Chce iść z nami do kina.” Pomyślałam: „Dlaczego pyta o mnie? Ja nigdy o nim nie myślę!”",
          "Wieczorem poszliśmy razem na film. Marek był bardzo miły, ale mówił mało. Po filmie dał mi książkę i powiedział: „To dla ciebie. To jest twoja książka. Była u mnie cały rok!”"
        ],
        questions: [
          { id: "rq-44-1-1", question: "Gdzie one piły kawę?",
            options: ["U Ani", "U Marka", "W kinie"], answer: "U Ani" },
          { id: "rq-44-1-2", question: "Z kim Ania rozmawiała przez telefon?",
            options: ["Z Markiem", "Z mężem", "Z dziećmi"], answer: "Z Markiem" },
          { id: "rq-44-1-3", question: "Dlaczego Marek pytał o koleżankę Ani?",
            options: ["Bo miał jej książkę", "Bo szukał pracy", "Bo nie miał biletu"], answer: "Bo miał jej książkę" }
        ]
      }
    ],
    productions: [
      { id: "p-44-1", prompt: "Traduis : « C'est un cadeau pour elle. »",
        answers: ["To prezent dla niej.", "To jest prezent dla niej."],
        grammarFocus: "g-44-1", hint: "dla + génitif : niej" },
      { id: "p-44-2", prompt: "Traduis (à un ami) : « Je pense à toi. »",
        answers: ["Myślę o tobie.", "Ja myślę o tobie."],
        grammarFocus: "g-44-2", hint: "myśleć o + locatif" }
    ]
  },

  /* ================== Subordonnées relatives ================ */
  {
    id: "lesson-45",
    order: 60,
    title: "Subordonnées relatives : który / która / które",
    theme: "relatives",
    mascotIntro:
      "« Znam osobę, KTÓRA mówi po polsku. » Żubr relie enfin deux phrases en une seule grâce au pronom relatif ! 🔗",
    grammarNotes: [
      {
        id: "g-45-1",
        title: "Który/która/które : accord avec le nom",
        explanationFr:
          "« który » (masc.), « która » (fém.), « które » (neutre/pluriel) s'accordent avec le nom qu'ils remplacent, pas avec le sujet de la phrase. « Kobieta, KTÓRA śpiewa » (la femme qui chante).",
        examples: [
          { pl: "To jest kobieta, która śpiewa.", fr: "C'est la femme qui chante." },
          { pl: "Znam mężczyznę, który tam stoi.", fr: "Je connais l'homme qui se tient là." }
        ]
      },
      {
        id: "g-45-2",
        title: "Który se décline selon sa fonction dans la relative",
        explanationFr:
          "« który » prend le cas exigé par son rôle DANS la relative, pas dans la phrase principale : sujet → który/która, complément d'objet → którą (fém.), którego (masculin animé : un homme, un animal) mais który pour une chose masculine (serial, który oglądam), avec préposition → le cas demandé par la préposition.",
        examples: [
          { pl: "To jest serial, który oglądam.", fr: "C'est la série que je regarde.", note: "accusatif d'une chose masculine : inchangé" },
          { pl: "To jest dom, w którym mieszkam.", fr: "C'est la maison dans laquelle j'habite.", note: "locatif" }
        ]
      }
    ],
    vocabulary: [
      { id: "v-45-ktory", pl: "który", fr: "qui / que (masc., sujet)", category: "pronom",
        example: { pl: "Mam brata, który gra na gitarze.", fr: "J'ai un frère qui joue de la guitare." } },
      { id: "v-45-ktora", pl: "która", fr: "qui / que (fém., sujet)", category: "pronom",
        example: { pl: "To pani, która tu pracuje.", fr: "C'est la dame qui travaille ici." } },
      { id: "v-45-ktore", pl: "które", fr: "qui / que (neutre/pluriel, sujet)", category: "pronom",
        example: { pl: "To dziecko, które się śmieje, to mój syn.", fr: "L'enfant qui rit, c'est mon fils." } },
      { id: "v-45-ktorego", pl: "którego", fr: "que (masc./neutre, complément)", category: "pronom",
        example: { pl: "To kolega, którego dobrze znam.", fr: "C'est un copain que je connais bien." } },
      { id: "v-45-ktora-comp", pl: "którą", fr: "que (fém., complément)", category: "pronom",
        example: { pl: "Zupa, którą gotujesz, ładnie pachnie.", fr: "La soupe que tu prépares sent bon." } },
      { id: "v-45-ktorym", pl: "którym", fr: "lequel (locatif/instrumental, masc./neutre)", category: "pronom",
        example: { pl: "Pociąg, którym jadę, jest pusty.", fr: "Le train que je prends est vide." } },
      { id: "v-45-mezczyzna", pl: "mężczyzna", fr: "l'homme", category: "personne" },
      { id: "v-45-kobieta", pl: "kobieta", fr: "la femme", category: "personne" },
      { id: "v-45-serial", pl: "serial", fr: "la série (TV)", category: "objet" },
      { id: "v-45-ogladac", pl: "oglądać", fr: "regarder", category: "verbe",
        example: { pl: "Oglądamy mecz.", fr: "Nous regardons un match. (+ accusatif ; perfectif : obejrzeć)" } },
      { id: "v-45-stac", pl: "stać", fr: "se tenir (debout)", category: "verbe",
        example: { pl: "Stoję przed domem.", fr: "Je suis devant la maison. (stoję, stoisz)" } },
      { id: "v-45-spiewac", pl: "śpiewać", fr: "chanter", category: "verbe",
        example: { pl: "Ona pięknie śpiewa.", fr: "Elle chante merveilleusement. (perfectif : zaśpiewać)" } }
    ],
    sentences: [
      { id: "s-45-1", pl: "To jest kobieta, która śpiewa.", fr: "C'est la femme qui chante.", grammarFocus: "g-45-1", clozeWord: "która",
        wordBank: ["To", "jest", "kobieta", "która", "śpiewa", "który", "które"] },
      { id: "s-45-2", pl: "Znam mężczyznę, który tam stoi.", fr: "Je connais l'homme qui se tient là.", grammarFocus: "g-45-1", clozeWord: "który",
        wordBank: ["Znam", "mężczyznę", "który", "tam", "stoi", "która", "mężczyzna"] },
      { id: "s-45-3", pl: "To jest serial, który oglądam.", fr: "C'est la série que je regarde.", grammarFocus: "g-45-2", clozeWord: "który",
        wordBank: ["To", "jest", "serial", "który", "oglądam", "którego", "która"] },
      { id: "s-45-4", pl: "To jest dom, w którym mieszkam.", fr: "C'est la maison dans laquelle j'habite.", grammarFocus: "g-45-2", clozeWord: "którym",
        wordBank: ["To", "jest", "dom", "w", "którym", "mieszkam", "której", "który"] }
    ],
    dialogues: [
      {
        id: "d-45-1",
        title: "Qui est-ce ?",
        lines: [
          { who: "A", pl: "Kto to jest?", fr: "Qui est-ce ?" },
          { who: "B", pl: "To kolega, z którym pracuję.", fr: "C'est le collègue avec qui je travaille." },
          { who: "A", pl: "A ta kobieta?", fr: "Et cette femme ?" },
          { who: "B", pl: "To sąsiadka, którą bardzo lubię.", fr: "C'est une voisine que j'aime beaucoup.",
            target: true, wordBank: ["To", "sąsiadka", "którą", "bardzo", "lubię", "która", "której"] }
        ]
      }
    ],
    readings: [
      {
        id: "r-45-1",
        title: "Mój sąsiad",
        questionLang: "pl",
        paragraphs: [
          "Mam sąsiada, który nazywa się Marek. To człowiek, którego wszyscy lubią, bo zawsze jest uśmiechnięty. Marek wstaje bardzo wcześnie, bo ma psa, który budzi go o piątej.",
          "W domu, w którym mieszkamy, mieszka też pani Zofia. To starsza kobieta, która ma siedem kotów. Koty, które lubią muzykę, siedzą wieczorem przy oknie i słuchają, jak Marek gra na gitarze.",
          "W piątek oglądamy razem serial, który zaczęliśmy rok temu. Marek gotuje zupę, którą wszyscy lubią, a pani Zofia piecze ciasto. Moja żona robi herbatę, którą kupiła w Krakowie. Potem śpiewamy stare piosenki, które pani Zofia zna od babci. Serial jest bardzo nudny, ale nikt tego nie mówi. Dlaczego? Bo ważny nie jest serial, tylko ludzie, z którymi go oglądamy!"
        ],
        questions: [
          { id: "rq-45-1", question: "Dlaczego Marek wstaje tak wcześnie?",
            options: ["Bo budzi go pies", "Bo gra na gitarze", "Bo idzie na zebranie"], answer: "Bo budzi go pies" },
          { id: "rq-45-2", question: "Co robią wieczorem koty pani Zofii?",
            options: ["Słuchają muzyki", "Oglądają serial", "Szukają psa"], answer: "Słuchają muzyki" },
          { id: "rq-45-3", question: "Co robi Marek w piątek?",
            options: ["Gotuje zupę", "Piecze ciasto", "Idzie na koncert"], answer: "Gotuje zupę" },
          { id: "rq-45-4", question: "Co jest najważniejsze w piątek wieczorem?",
            options: ["Ludzie, którzy są razem", "Serial, który jest ciekawy", "Ciasto pani Zofii"], answer: "Ludzie, którzy są razem" }
        ]
      }
    ],
    productions: [
      { id: "p-45-1", prompt: "Traduis : « C'est un ami qui habite à Cracovie. » (ami = kolega)",
        answers: ["To kolega, który mieszka w Krakowie.", "To jest kolega, który mieszka w Krakowie."],
        grammarFocus: "g-45-1", hint: "który s'accorde avec kolega" },
      { id: "p-45-2", prompt: "Traduis : « C'est le livre que je lis. »",
        answers: ["To książka, którą czytam.", "To jest książka, którą czytam.", "To ta książka, którą czytam.", "To jest ta książka, którą czytam."],
        grammarFocus: "g-45-2", hint: "objet féminin : którą" }
    ]
  },

  /* ==================== Complétives et opinion ============== */
  {
    id: "lesson-46",
    order: 61,
    title: "Donner son avis : complétives en « że »",
    theme: "opinion",
    mascotIntro:
      "« Myślę, że… », « Uważam, że… » — Żubr a un avis sur tout, et il sait enfin comment le dire correctement ! 🗣️",
    grammarNotes: [
      {
        id: "g-46-1",
        title: "Les complétives avec « że »",
        explanationFr:
          "« że » (que) introduit une proposition complétive après des verbes d'opinion : myślę, że… (je pense que…), wiem, że… (je sais que…). La virgule avant « że » est obligatoire.",
        examples: [
          { pl: "Myślę, że to dobry plan.", fr: "Je pense que c'est un bon plan." },
          { pl: "Wiem, że masz rację.", fr: "Je sais que tu as raison." }
        ]
      },
      {
        id: "g-46-2",
        title: "Donner et nuancer son opinion",
        explanationFr:
          "« Moim zdaniem » (à mon avis), « uważam, że » (je considère que), « zgadzam się / nie zgadzam się » (je suis / ne suis pas d'accord).",
        examples: [
          { pl: "Moim zdaniem to świetny film.", fr: "À mon avis, c'est un excellent film." },
          { pl: "Nie zgadzam się z tobą.", fr: "Je ne suis pas d'accord avec toi." }
        ]
      }
    ],
    vocabulary: [
      { id: "v-46-myslec", pl: "myśleć", fr: "penser", category: "verbe",
        example: { pl: "O czym myślisz?", fr: "À quoi penses-tu ? (o + locatif)" } },
      { id: "v-46-sadzic", pl: "sądzić", fr: "croire / juger", category: "verbe",
        example: { pl: "Co o tym sądzisz?", fr: "Qu'en penses-tu ?" } },
      { id: "v-46-uwazac", pl: "uważać", fr: "considérer / estimer", category: "verbe",
        example: { pl: "Uważam, że to błąd.", fr: "Je considère que c'est une erreur." } },
      { id: "v-46-zgadzac", pl: "zgadzać się", fr: "être d'accord", category: "verbe",
        example: { pl: "Zgadzasz się ze mną?", fr: "Tu es d'accord avec moi ? (z + instrumental)" } },
      { id: "v-46-dyskutowac", pl: "dyskutować", fr: "discuter / débattre", category: "verbe",
        example: { pl: "Dyskutujemy o polityce.", fr: "Nous discutons de politique. (o + locatif)" } },
      { id: "v-46-moim-zdaniem", pl: "moim zdaniem", fr: "à mon avis", category: "opinion" },
      { id: "v-46-zdanie", pl: "zdanie", fr: "la phrase / l'avis", category: "opinion" },
      { id: "v-46-opinia", pl: "opinia", fr: "l'opinion", category: "opinion" },
      { id: "v-46-racja", pl: "racja", fr: "la raison / le bon droit", category: "opinion" },
      { id: "v-46-chyba", pl: "chyba", fr: "je crois / peut-être", category: "adverbe",
        example: { pl: "Chyba masz rację.", fr: "Tu as sans doute raison." } },
      { id: "v-46-ze", pl: "że", fr: "que (conjonction)", category: "grammaire",
        example: { pl: "Cieszę się, że tu jestem.", fr: "Je suis content d'être ici." } },
      { id: "v-46-pomysl", pl: "pomysł", fr: "l'idée", category: "opinion",
        example: { pl: "Masz jakiś pomysł?", fr: "Tu as une idée ?" } }
    ],
    sentences: [
      { id: "s-46-1", pl: "Myślę, że to dobry plan.", fr: "Je pense que c'est un bon plan.", grammarFocus: "g-46-1",
        wordBank: ["Myślę", "że", "to", "dobry", "plan", "żeby", "dobra"] },
      { id: "s-46-2", pl: "Wiem, że masz rację.", fr: "Je sais que tu as raison.", grammarFocus: "g-46-1", clozeWord: "że",
        wordBank: ["Wiem", "że", "masz", "rację", "racja", "czy"] },
      { id: "s-46-3", pl: "Moim zdaniem to świetny film.", fr: "À mon avis, c'est un excellent film.", grammarFocus: "g-46-2",
        wordBank: ["Moim", "zdaniem", "to", "świetny", "film", "zdanie", "świetna"] },
      { id: "s-46-4", pl: "Nie zgadzam się z tobą.", fr: "Je ne suis pas d'accord avec toi.", grammarFocus: "g-46-2",
        wordBank: ["Nie", "zgadzam", "się", "z", "tobą", "tobie", "zgadza"] }
    ],
    dialogues: [
      {
        id: "d-46-1",
        title: "Un petit débat",
        lines: [
          { who: "A", pl: "Moim zdaniem ten serial jest nudny.", fr: "À mon avis, cette série est ennuyeuse." },
          { who: "B", pl: "Nie zgadzam się z tobą, jest świetny!", fr: "Je ne suis pas d'accord avec toi, elle est excellente !" },
          { who: "A", pl: "Może masz rację.", fr: "Peut-être que tu as raison." },
          { who: "B", pl: "Myślę, że powinniśmy obejrzeć jeszcze jeden odcinek.", fr: "Je pense qu'on devrait regarder encore un épisode.",
            target: true, wordBank: ["Myślę", "że", "powinniśmy", "obejrzeć", "jeszcze", "jeden", "odcinek", "sądzę"] }
        ]
      }
    ],
    readings: [
      {
        id: "r-46-1",
        title: "Czy kupimy psa?",
        questionLang: "pl",
        paragraphs: [
          "Rodzina Nowaków chce mieć psa, ale każdy ma inne zdanie. Zosia uważa, że pies musi być duży, bo z dużym psem można biegać. Jej brat Kuba nie zgadza się z nią. Myśli, że mały pies jest lepszy, bo ich mieszkanie jest małe.",
          "Mama sądzi, że to nie jest dobry pomysł. „Moim zdaniem pies to dużo pracy”, mówi. „Kto będzie z nim chodził na spacer o szóstej rano?” Mówi też, że pies kosztuje dużo pieniędzy. Nikt nie odpowiada.",
          "Tata długo słucha i w końcu mówi: „Myślę, że wszyscy macie trochę racji. Może najpierw weźmiemy psa babci na dwa tygodnie?” Wszyscy się zgadzają.",
          "Po dwóch tygodniach dzieci są bardzo zmęczone. Uważają, że pies babci jest miły, ale wstaje za wcześnie. A mama? Mama codziennie chodzi z nim do parku i mówi, że to był najlepszy pomysł taty. Teraz to ona chce mieć psa!"
        ],
        questions: [
          { id: "rq-46-1-1", question: "Dlaczego Kuba woli małego psa?",
            options: ["Bo mieszkanie jest małe", "Bo boi się dużych psów", "Bo mały pies mniej je"], answer: "Bo mieszkanie jest małe" },
          { id: "rq-46-1-2", question: "Co mama myśli na początku?",
            options: ["Że pies to dużo pracy", "Że pies musi być duży", "Że dzieci boją się psów"], answer: "Że pies to dużo pracy" },
          { id: "rq-46-1-3", question: "Jaki pomysł ma tata?",
            options: ["Wziąć psa babci na dwa tygodnie", "Kupić dwa małe psy", "Dać psa babci"], answer: "Wziąć psa babci na dwa tygodnie" },
          { id: "rq-46-1-4", question: "Kto na końcu najbardziej chce mieć psa?",
            options: ["Mama", "Zosia", "Kuba"], answer: "Mama" }
        ]
      }
    ],
    productions: [
      { id: "p-46-1", prompt: "Donne ton avis : à ton avis, le café est délicieux.",
        answers: ["Moim zdaniem kawa jest smaczna.", "Uważam, że kawa jest smaczna.", "Myślę, że kawa jest dobra.", "Moim zdaniem kawa jest pyszna.", "Moim zdaniem ta kawa jest pyszna.", "Moim zdaniem ta kawa jest smaczna.", "Uważam, że kawa jest pyszna.", "Myślę, że kawa jest smaczna.", "Myślę, że kawa jest pyszna.", "Według mnie kawa jest pyszna.", "Według mnie kawa jest smaczna."], grammarFocus: "g-46-2", hint: "moim zdaniem / uważam, że…" },
      { id: "p-46-2", prompt: "Dis que tu es d'accord avec quelqu'un : « Je suis d'accord avec toi. »",
        answers: ["Zgadzam się z tobą.", "Ja się z tobą zgadzam.", "Z tobą się zgadzam."], grammarFocus: "g-46-2" },
      { id: "p-46-3", prompt: "Complète : « Je sais que tu as raison. »",
        answers: ["Wiem, że masz rację.", "Ja wiem, że masz rację."], grammarFocus: "g-46-1" }
    ]
  },

  /* ======================= Cause et but ===================== */
  {
    id: "lesson-47",
    order: 62,
    title: "Cause et but : ponieważ, bo, żeby",
    theme: "cause",
    mascotIntro:
      "« Ponieważ jest zimno… » Żubr explique enfin POURQUOI il fait les choses, et POUR QUOI il les fait. 🎯",
    grammarNotes: [
      {
        id: "g-47-1",
        title: "Exprimer la cause : bo, ponieważ",
        explanationFr:
          "« bo » (car, familier) et « ponieważ » (parce que, plus formel) introduisent une cause, placées après la conséquence.",
        examples: [
          { pl: "Nie idę, bo jestem chory.", fr: "Je n'y vais pas car je suis malade." },
          { pl: "Zostałem w domu, ponieważ padał deszcz.", fr: "Je suis resté à la maison parce qu'il pleuvait." }
        ]
      },
      {
        id: "g-47-2",
        title: "Exprimer le but : żeby",
        explanationFr:
          "« żeby » (pour que / afin de) introduit un but. Même sujet dans les deux propositions : żeby + infinitif. Sujets différents : żeby prend la terminaison de la personne (żebym, żebyś, żebyśmy…) et le verbe se met à la forme du PASSÉ, même si le sens est futur : żebyś usłyszał.",
        examples: [
          { pl: "Pracuję, żeby zarobić pieniądze.", fr: "Je travaille pour gagner de l'argent.", note: "même sujet : żeby + infinitif" },
          { pl: "Mówię głośno, żebyś mnie usłyszał.", fr: "Je parle fort pour que tu m'entendes.", note: "sujets différents" }
        ]
      }
    ],
    vocabulary: [
      { id: "v-47-bo", pl: "bo", fr: "car (familier)", category: "connecteur",
        example: { pl: "Śpię, bo jestem zmęczony.", fr: "Je dors parce que je suis fatigué." } },
      { id: "v-47-poniewaz", pl: "ponieważ", fr: "parce que", category: "connecteur",
        example: { pl: "Nie przyszedł, ponieważ był chory.", fr: "Il n'est pas venu parce qu'il était malade." } },
      { id: "v-47-dlatego-ze", pl: "dlatego że", fr: "parce que (formel)", category: "connecteur",
        example: { pl: "Spóźniłem się, dlatego że nie było autobusu.", fr: "Je suis en retard parce qu'il n'y avait pas de bus." } },
      { id: "v-47-zeby", pl: "żeby", fr: "pour que / afin de", category: "connecteur",
        example: { pl: "Dzwonię, żeby zapytać o cenę.", fr: "J'appelle pour demander le prix." } },
      { id: "v-47-zarobic", pl: "zarobić", fr: "gagner (de l'argent)", category: "verbe",
        example: { pl: "Chcę dobrze zarobić.", fr: "Je veux bien gagner ma vie. (imperfectif : zarabiać)" } },
      { id: "v-47-usłyszec", pl: "usłyszeć", fr: "entendre (perfectif)", category: "verbe",
        example: { pl: "Usłyszałem dziwny głos.", fr: "J'ai entendu une voix étrange. (imperfectif : słyszeć)" } },
      { id: "v-47-padac", pl: "padać", fr: "tomber (pluie/neige)", category: "verbe",
        example: { pl: "Pada od rana.", fr: "Il pleut depuis ce matin." } },
      { id: "v-47-glosno", pl: "głośno", fr: "fort / à voix haute", category: "adverbe",
        example: { pl: "Mów głośno i wyraźnie.", fr: "Parle fort et distinctement." } },
      { id: "v-47-cicho", pl: "cicho", fr: "doucement / silencieusement", category: "adverbe",
        example: { pl: "Cicho, dziecko śpi!", fr: "Chut, l'enfant dort !" } },
      { id: "v-47-powod", pl: "powód", fr: "la raison / la cause", category: "objet" },
      { id: "v-47-cel", pl: "cel", fr: "le but", category: "objet" }
    ],
    sentences: [
      { id: "s-47-1", pl: "Nie idę, bo jestem chory.", fr: "Je n'y vais pas car je suis malade.", grammarFocus: "g-47-1", clozeWord: "bo", clozeAccept: ["ponieważ"],
        wordBank: ["Nie", "idę", "bo", "jestem", "chory", "chociaż", "żeby"] },
      { id: "s-47-2", pl: "Zostałem w domu, ponieważ padał deszcz.", fr: "Je suis resté à la maison parce qu'il pleuvait.", grammarFocus: "g-47-1", clozeWord: "ponieważ", clozeAccept: ["bo"],
        wordBank: ["Zostałem", "w", "domu", "ponieważ", "padał", "deszcz", "chociaż", "dom"] },
      { id: "s-47-3", pl: "Pracuję, żeby zarobić pieniądze.", fr: "Je travaille pour gagner de l'argent.", grammarFocus: "g-47-2", clozeWord: "żeby", clozeAccept: ["by", "aby"],
        wordBank: ["Pracuję", "żeby", "zarobić", "pieniądze", "żebym", "zarobię"] },
      { id: "s-47-4", pl: "Mówię głośno, żebyś mnie usłyszał.", fr: "Je parle fort pour que tu m'entendes.", grammarFocus: "g-47-2", clozeWord: "żebyś",
        wordBank: ["Mówię", "głośno", "żebyś", "mnie", "usłyszał", "żebym", "usłyszysz"] }
    ],
    dialogues: [
      {
        id: "d-47-1",
        title: "Pourquoi le polonais ?",
        lines: [
          { who: "A", pl: "Dlaczego uczysz się polskiego?", fr: "Pourquoi apprends-tu le polonais ?" },
          { who: "B", pl: "Bo moja żona jest z Polski.", fr: "Parce que ma femme vient de Pologne." },
          { who: "A", pl: "A dlaczego mówisz tak wolno?", fr: "Et pourquoi parles-tu si lentement ?" },
          { who: "B", pl: "Mówię wolno, żebyś mnie zrozumiał.", fr: "Je parle lentement pour que tu me comprennes. (à un homme)",
            target: true, wordBank: ["Mówię", "wolno", "żebyś", "mnie", "zrozumiał", "żeby", "zrozumieć"] }
        ]
      }
    ],
    readings: [
      {
        id: "r-47-1",
        title: "Jeszcze trochę zupy?",
        questionLang: "pl",
        paragraphs: [
          "Od roku uczę się polskiego, ponieważ moja żona jest z Polski i chcę rozmawiać z jej rodziną. Jej rodzice mówią tylko po polsku. Kiedyś jadłem u nich bardzo dużo, bo nie umiałem powiedzieć „nie, dziękuję”.",
          "Codziennie uczę się piętnaście minut, żeby dobrze pamiętać nowe słowa. W samochodzie słucham radia, żeby lepiej rozumieć. Nie rozumiem wszystkiego, ponieważ ludzie w radiu mówią bardzo szybko. Wieczorem czytam krótkie historie dla dzieci, bo są łatwe i ciekawe. Żona mówi do mnie wolno, żebym ją rozumiał.",
          "Miesiąc temu byliśmy u jej rodziców na obiedzie. Mama żony mówiła głośno, żebym dobrze ją słyszał. W końcu powiedziałem: „Dziękuję, zupa jest bardzo smaczna, ale nie mogę już jeść, bo boli mnie brzuch.” Mama żony była bardzo szczęśliwa, bo powiedziałem to po polsku. Była tak szczęśliwa, że dała mi jeszcze jeden talerz zupy! Muszę znaleźć lepszy powód."
        ],
        questions: [
          { id: "rq-47-1-1", question: "Dlaczego on uczy się polskiego?",
            options: ["Żeby rozmawiać z rodziną żony", "Żeby pracować w Polsce", "Żeby czytać polskie gazety"], answer: "Żeby rozmawiać z rodziną żony" },
          { id: "rq-47-1-2", question: "Dlaczego kiedyś tak dużo jadł?",
            options: ["Bo nie umiał powiedzieć „nie”", "Bo zupa była za mała", "Bo żona nie lubi gotować"], answer: "Bo nie umiał powiedzieć „nie”" },
          { id: "rq-47-1-3", question: "Dlaczego słucha radia w samochodzie?",
            options: ["Żeby lepiej rozumieć", "Żeby nie spać", "Bo żona śpiewa w radiu"], answer: "Żeby lepiej rozumieć" },
          { id: "rq-47-1-4", question: "Co zrobiła na końcu mama żony?",
            options: ["Dała mu jeszcze zupy", "Dała mu lek", "Powiedziała, że źle mówi"], answer: "Dała mu jeszcze zupy" }
        ]
      }
    ],
    productions: [
      { id: "p-47-1", prompt: "Explique pourquoi tu restes à la maison (cause : il fait froid, « zimno »).",
        answers: ["Zostaję w domu, bo jest zimno.", "Zostaję w domu, ponieważ jest zimno.", "Zostaję w domu, bo jest dziś zimno.", "Jestem w domu, bo jest zimno.", "Zostaję w domu, dlatego że jest zimno.", "Zostaję w domu, ponieważ na dworze jest zimno.", "Zostaję w domu, bo na dworze jest zimno."], grammarFocus: "g-47-1" },
      { id: "p-47-2", prompt: "Exprime un but : « J'apprends le polonais pour parler avec ma famille. »",
        answers: ["Uczę się polskiego, żeby rozmawiać z rodziną.", "Uczę się polskiego, żeby rozmawiać z moją rodziną.", "Uczę się polskiego, żeby rozmawiać ze swoją rodziną.", "Uczę się polskiego, żeby móc rozmawiać z rodziną.", "Uczę się polskiego, by rozmawiać z rodziną.", "Uczę się języka polskiego, żeby rozmawiać z rodziną."], grammarFocus: "g-47-2", hint: "żeby + infinitif si le sujet est le même" },
      { id: "p-47-3", prompt: "Dis : « Je ne viens pas car je suis occupé. »",
        answers: ["Nie przychodzę, bo jestem zajęty.", "Nie przyjdę, bo jestem zajęty.", "Nie przychodzę, bo jestem zajęta.", "Nie przyjdę, bo jestem zajęta.", "Nie przyjdę, ponieważ jestem zajęty.", "Nie przyjdę, ponieważ jestem zajęta.", "Nie przychodzę, ponieważ jestem zajęty.", "Nie przychodzę, ponieważ jestem zajęta."], grammarFocus: "g-47-1" }
    ]
  },

  /* =================== Concession et opposition ============= */
  {
    id: "lesson-48",
    order: 63,
    title: "Concession et opposition : mimo że, chociaż, jednak",
    theme: "concession",
    mascotIntro:
      "« Chociaż pada deszcz, idę na spacer. » Żubr sort quand même sous la pluie — grâce à la concession ! ☔",
    grammarNotes: [
      {
        id: "g-48-1",
        title: "Chociaż / mimo że : bien que",
        explanationFr:
          "« chociaż » et « mimo że » (bien que, malgré le fait que) introduisent une opposition : l'action a lieu MALGRÉ la circonstance.",
        examples: [
          { pl: "Chociaż jestem zmęczony, idę na siłownię.", fr: "Bien que je sois fatigué, je vais à la salle de sport." },
          { pl: "Mimo że pada deszcz, wychodzę na spacer.", fr: "Malgré la pluie, je sors me promener." }
        ]
      },
      {
        id: "g-48-2",
        title: "Jednak / ale : mais pourtant",
        explanationFr:
          "« jednak » (pourtant, cependant) nuance ou contredit ce qui précède, souvent en milieu ou fin de phrase. « ale » (mais) est plus neutre et se place en tête de la seconde proposition.",
        examples: [
          { pl: "To jest drogie, jednak warto.", fr: "C'est cher, pourtant ça vaut le coup." },
          { pl: "Chcę iść, ale jestem chory.", fr: "Je veux y aller, mais je suis malade." }
        ]
      }
    ],
    vocabulary: [
      { id: "v-48-chociaz", pl: "chociaż", fr: "bien que / même si", category: "connecteur",
        example: { pl: "Lubię go, chociaż jest dziwny.", fr: "Je l'aime bien, bien qu'il soit bizarre." } },
      { id: "v-48-mimo-ze", pl: "mimo że", fr: "bien que / malgré le fait que", category: "connecteur",
        example: { pl: "Mimo że mam mało czasu, pomogę ci.", fr: "Bien que j'aie peu de temps, je t'aiderai." } },
      { id: "v-48-jednak", pl: "jednak", fr: "pourtant / cependant", category: "connecteur",
        example: { pl: "Jednak przyszedłeś!", fr: "Tu es venu, finalement !" } },
      { id: "v-48-ale", pl: "ale", fr: "mais", category: "connecteur",
        example: { pl: "Mały, ale silny.", fr: "Petit, mais fort." } },
      { id: "v-48-silownia", pl: "siłownia", fr: "la salle de sport", category: "loisirs" },
      { id: "v-48-warto", pl: "warto", fr: "ça vaut le coup", category: "expression",
        example: { pl: "Warto było czekać.", fr: "Ça valait la peine d'attendre." } },
      { id: "v-48-wychodzic", pl: "wychodzić", fr: "sortir", category: "verbe",
        example: { pl: "Wychodzę z domu o ósmej.", fr: "Je sors de chez moi à huit heures. (z + génitif ; perfectif : wyjść)" } },
      { id: "v-48-spacer", pl: "spacer", fr: "la promenade", category: "loisirs" },
      { id: "v-48-silny", pl: "silny", fr: "fort", category: "description",
        example: { pl: "Wiatr jest dzisiaj silny.", fr: "Le vent est fort aujourd'hui." } },
      { id: "v-48-slaby", pl: "słaby", fr: "faible", category: "description",
        example: { pl: "Ta kawa jest za słaba.", fr: "Ce café est trop léger." } }
    ],
    sentences: [
      { id: "s-48-1", pl: "Chociaż jestem zmęczony, idę na siłownię.", fr: "Bien que je sois fatigué, je vais à la salle de sport.", grammarFocus: "g-48-1", clozeWord: "Chociaż", clozeAccept: ["Choć"],
        wordBank: ["Chociaż", "jestem", "zmęczony", "idę", "na", "siłownię", "jednak", "siłownia"] },
      { id: "s-48-2", pl: "Mimo że pada deszcz, wychodzę na spacer.", fr: "Malgré la pluie, je sors me promener.", grammarFocus: "g-48-1", clozeWord: "Mimo",
        wordBank: ["Mimo", "że", "pada", "deszcz", "wychodzę", "na", "spacer", "ale", "spacerem"] },
      { id: "s-48-3", pl: "To jest drogie, jednak warto.", fr: "C'est cher, pourtant ça vaut le coup.", grammarFocus: "g-48-2", clozeWord: "jednak",
        wordBank: ["To", "jest", "drogie", "jednak", "warto", "chociaż", "drogi"] },
      { id: "s-48-4", pl: "Chcę iść, ale jestem chory.", fr: "Je veux y aller, mais je suis malade.", grammarFocus: "g-48-2", clozeWord: "ale",
        wordBank: ["Chcę", "iść", "ale", "jestem", "chory", "chociaż", "idę"] }
    ],
    dialogues: [
      {
        id: "d-48-1",
        title: "Malgré la pluie",
        lines: [
          { who: "A", pl: "Idziesz dzisiaj na siłownię?", fr: "Tu vas à la salle de sport aujourd'hui ?" },
          { who: "B", pl: "Tak, chociaż jestem zmęczona.", fr: "Oui, bien que je sois fatiguée." },
          { who: "A", pl: "Ale pada deszcz!", fr: "Mais il pleut !" },
          { who: "B", pl: "Mimo że pada deszcz, chcę iść.", fr: "Bien qu'il pleuve, je veux y aller.",
            target: true, wordBank: ["Mimo", "że", "pada", "deszcz", "chcę", "iść", "bo", "chce"] }
        ]
      }
    ],
    readings: [
      {
        id: "r-48-1",
        title: "Adam i siłownia",
        questionLang: "pl",
        paragraphs: [
          "W styczniu mój brat Adam kupił kartę na siłownię. Była bardzo droga, jednak Adam był zadowolony. „Teraz będę silny!”, mówił. Chociaż nie lubi sportu, w pierwszym tygodniu chodził tam codziennie.",
          "W drugim tygodniu było gorzej. W poniedziałek poszedł na siłownię, mimo że bolały go nogi. W środę został w domu, bo padał śnieg. W piątek pogoda była ładna, ale Adam był zmęczony.",
          "W lutym Adam już nie chodził na siłownię, jednak nie chciał tego powiedzieć żonie. Codziennie wychodził z domu, szedł do kawiarni, pił kawę i czytał gazety. Wieczorem żona pytała: „Jak było?”, a on odpowiadał: „Trudno, ale dobrze!”",
          "Pewnego dnia zobaczył w kawiarni żonę! Jadła duże ciasto, chociaż rano powiedziała, że idzie pływać. Adam nic nie powiedział i też kupił ciasto. Teraz w każdą sobotę chodzą razem na długi spacer. To nic nie kosztuje, a jednak warto!"
        ],
        questions: [
          { id: "rq-48-1-1", question: "Ile razy Adam był na siłowni w pierwszym tygodniu?",
            options: ["Był tam codziennie", "Był tam tylko raz", "Nie był tam ani razu"], answer: "Był tam codziennie" },
          { id: "rq-48-1-2", question: "Dlaczego w środę Adam został w domu?",
            options: ["Bo padał śnieg", "Bo bolały go nogi", "Bo nie miał karty"], answer: "Bo padał śnieg" },
          { id: "rq-48-1-3", question: "Gdzie Adam chodził w lutym?",
            options: ["Do kawiarni", "Na siłownię", "Do żony do pracy"], answer: "Do kawiarni" },
          { id: "rq-48-1-4", question: "Co Adam i jego żona robią teraz w sobotę?",
            options: ["Chodzą na spacer", "Pływają", "Chodzą na siłownię"], answer: "Chodzą na spacer" }
        ]
      }
    ],
    productions: [
      { id: "p-48-1", prompt: "Exprime une concession : « Bien qu'il fasse froid, je sors. »",
        answers: ["Chociaż jest zimno, wychodzę.", "Mimo że jest zimno, wychodzę.", "Wychodzę, chociaż jest zimno.", "Wychodzę, mimo że jest zimno.", "Choć jest zimno, wychodzę."], grammarFocus: "g-48-1" },
      { id: "p-48-2", prompt: "Dis : « C'est difficile, pourtant j'aime ça. »",
        answers: ["To jest trudne, jednak to lubię.", "Jest trudne, jednak lubię to.", "To jest trudne, jednak lubię to.", "To trudne, jednak to lubię.", "To trudne, ale to lubię.", "To jest trudne, ale to lubię.", "To jest trudne, ale lubię to."], grammarFocus: "g-48-2", hint: "jednak se place après la première proposition" }
    ]
  },

  /* ===================== Discours indirect =================== */
  {
    id: "lesson-49",
    order: 64,
    title: "Discours indirect : rapporter les paroles de quelqu'un",
    theme: "discours indirect",
    mascotIntro:
      "« Powiedział, że… » Żubr rapporte enfin ce que ses amis lui ont dit, sans les citer mot pour mot ! 💬",
    grammarNotes: [
      {
        id: "g-49-1",
        title: "Rapporter des paroles : powiedział, że…",
        explanationFr:
          "Discours direct « Jestem zajęty » → discours indirect « Powiedział, że jest zajęty » (il a dit qu'il était occupé). On garde le TEMPS d'origine, mais on change la personne.",
        examples: [
          { pl: "Powiedział, że jest zajęty.", fr: "Il a dit qu'il était occupé.", note: "discours direct : « Jestem zajęty »" },
          { pl: "Powiedziała, że przyjdzie później.", fr: "Elle a dit qu'elle viendrait plus tard." }
        ]
      },
      {
        id: "g-49-2",
        title: "Rapporter une question : zapytał, czy…",
        explanationFr:
          "Une question directe (oui/non) devient « czy » (si) au discours indirect. Avec un mot interrogatif (kiedy, gdzie, co…), on le garde tel quel.",
        examples: [
          { pl: "Zapytał, czy przyjdę.", fr: "Il a demandé si je viendrais.", note: "discours direct : « Czy przyjdziesz? »" },
          { pl: "Zapytała, gdzie jestem.", fr: "Elle a demandé où j'étais." }
        ]
      }
    ],
    vocabulary: [
      { id: "v-49-zapytac", pl: "zapytać", fr: "demander / poser une question (perfectif)", category: "verbe",
        example: { pl: "Zapytaj mamę.", fr: "Demande à maman. (+ accusatif ; imperfectif : pytać)" } },
      { id: "v-49-odpowiedziec", pl: "odpowiedzieć", fr: "répondre", category: "verbe",
        example: { pl: "Nie umiem odpowiedzieć na to pytanie.", fr: "Je ne sais pas répondre à cette question. (na + accusatif)" } },
      { id: "v-49-czy", pl: "czy", fr: "si (dans une question rapportée)", category: "grammaire",
        example: { pl: "Nie wiem, czy to prawda.", fr: "Je ne sais pas si c'est vrai." } },
      { id: "v-49-cytat", pl: "cytat", fr: "la citation", category: "objet" },
      { id: "v-49-slowa", pl: "słowa", fr: "les mots / les paroles", category: "objet" },
      { id: "v-49-twierdzic", pl: "twierdzić", fr: "affirmer / prétendre", category: "verbe",
        example: { pl: "On twierdzi, że nic nie wie.", fr: "Il affirme qu'il ne sait rien." } },
      { id: "v-49-zaprzeczyc", pl: "zaprzeczyć", fr: "nier / démentir", category: "verbe",
        example: { pl: "Minister zaprzeczył plotkom.", fr: "Le ministre a démenti les rumeurs. (+ datif)" } },
      { id: "v-49-kiedy", pl: "kiedy", fr: "quand", category: "grammaire",
        example: { pl: "Kiedy wracasz?", fr: "Quand reviens-tu ?" } },
      { id: "v-49-prawda", pl: "prawda", fr: "la vérité", category: "objet" },
      { id: "v-49-klamac", pl: "kłamać", fr: "mentir", category: "verbe",
        example: { pl: "Nie kłam!", fr: "Ne mens pas ! (kłamię, kłamiesz)" } }
    ],
    sentences: [
      { id: "s-49-1", pl: "Powiedział, że jest zajęty.", fr: "Il a dit qu'il était occupé.", grammarFocus: "g-49-1", clozeWord: "jest",
        wordBank: ["Powiedział", "że", "jest", "zajęty", "powiedziała", "żeby"] },
      { id: "s-49-2", pl: "Powiedziała, że przyjdzie później.", fr: "Elle a dit qu'elle viendrait plus tard.", grammarFocus: "g-49-1", clozeWord: "przyjdzie",
        wordBank: ["Powiedziała", "że", "przyjdzie", "później", "powiedział", "przyjść"] },
      { id: "s-49-3", pl: "Zapytał, czy przyjdę.", fr: "Il a demandé si je viendrais.", grammarFocus: "g-49-2", clozeWord: "czy",
        wordBank: ["Zapytał", "czy", "przyjdę", "zapytała", "że"] },
      { id: "s-49-4", pl: "Zapytała, gdzie jestem.", fr: "Elle a demandé où j'étais.", grammarFocus: "g-49-2", clozeWord: "gdzie",
        wordBank: ["Zapytała", "gdzie", "jestem", "zapytał", "że"] }
    ],
    dialogues: [
      {
        id: "d-49-1",
        title: "Il a dit quoi ?",
        lines: [
          { who: "A", pl: "Co powiedział Marek?", fr: "Qu'a dit Marek ?" },
          { who: "B", pl: "Powiedział, że jest bardzo zajęty.", fr: "Il a dit qu'il était très occupé." },
          { who: "A", pl: "A czy zapytał o mnie?", fr: "Et a-t-il demandé de mes nouvelles ?" },
          { who: "B", pl: "Tak, zapytał, kiedy przyjedziesz.", fr: "Oui, il a demandé quand tu arriverais.",
            target: true, wordBank: ["Tak", "zapytał", "kiedy", "przyjedziesz", "powiedział"] }
        ]
      }
    ],
    readings: [
      {
        id: "r-49-1",
        title: "Kilka książek",
        questionLang: "pl",
        paragraphs: [
          "Ania zadzwoniła do mnie wczoraj wieczorem. Powiedziała, że ma nowe mieszkanie i że jest bardzo zmęczona. Zapytała, czy mogę jej pomóc w sobotę. Odpowiedziałem, że oczywiście mogę. Zapytałem też, czy ma dużo rzeczy. Powiedziała, że ma tylko kilka książek.",
          "W sobotę byłem u Ani o dziewiątej. W pokoju było chyba tysiąc książek! „Powiedziałaś, że masz tylko kilka książek”, powiedziałem. Ania zaprzeczyła. Twierdziła, że powiedziała prawdę: kilka książek w kuchni i trochę więcej w pokoju.",
          "Zapytałem, gdzie są Marek i Tomek. Odpowiedziała, że Marek jest chory, a Tomek nie wie, kiedy przyjdzie. Pracowałem sam do wieczora. Kilka razy chciałem iść do domu, ale nie umiałem tego powiedzieć.",
          "Potem zadzwoniłem do Marka i zapytałem, jak się czuje. Marek powiedział, że jest w kinie i że film jest świetny! A Ania? Ania zapytała, czy mam czas także w niedzielę."
        ],
        questions: [
          { id: "rq-49-1", question: "Dlaczego Ania zadzwoniła?",
            options: ["Bo potrzebowała pomocy", "Bo szukała mieszkania", "Bo Marek był chory"], answer: "Bo potrzebowała pomocy" },
          { id: "rq-49-2", question: "Co Ania powiedziała o swoich rzeczach?",
            options: ["Że ma tylko kilka książek", "Że ma tysiąc książek", "Że nie ma nic"], answer: "Że ma tylko kilka książek" },
          { id: "rq-49-3", question: "Gdzie naprawdę był Marek?",
            options: ["W kinie", "W łóżku", "U lekarza"], answer: "W kinie" },
          { id: "rq-49-4", question: "O co Ania zapytała na końcu?",
            options: ["Czy on ma czas w niedzielę", "Czy on lubi książki", "Czy Tomek jest chory"], answer: "Czy on ma czas w niedzielę" }
        ]
      }
    ],
    productions: [
      { id: "p-49-1", prompt: "Rapporte cette phrase de Tomek : « Jestem chory. » → « Tomek a dit qu'il était malade. »",
        answers: ["Tomek powiedział, że jest chory."], grammarFocus: "g-49-1" },
      { id: "p-49-2", prompt: "Rapporte cette question : « Czy masz czas? » → « Il a demandé si j'avais du temps. »",
        answers: ["Zapytał, czy mam czas.", "On zapytał, czy mam czas.", "Spytał, czy mam czas.", "Zapytał mnie, czy mam czas."], grammarFocus: "g-49-2" }
    ]
  },

  /* ================ Compréhension de texte ================= */
  {
    id: "lesson-50",
    order: 66,
    title: "Compréhension d'un texte suivi",
    theme: "récit suivi",
    mascotIntro:
      "Une nouvelle étape : un vrai petit texte à lire, du début à la fin, comme un(e) vrai(e) polonophone. Bravo d'être arrivé jusque là ! 🏆",
    grammarNotes: [
      {
        id: "g-50-1",
        title: "Repérer les connecteurs pour suivre un récit",
        explanationFr:
          "Un texte suivi enchaîne les idées avec des connecteurs déjà vus : najpierw, potem, ponieważ, mimo że… Les repérer aide à suivre la logique sans tout traduire mot à mot.",
        examples: [
          { pl: "Najpierw szukałem spokoju, potem zobaczyłem księżyc.", fr: "D'abord je cherchais la tranquillité, ensuite j'ai vu la lune." },
          { pl: "Mimo że było ciemno, nie bałem się.", fr: "Bien qu'il fasse sombre, je n'avais pas peur." }
        ]
      },
      {
        id: "g-50-2",
        title: "Deviner le sens d'un mot inconnu par le contexte",
        explanationFr:
          "Pas besoin de connaître chaque mot : le contexte (verbe, connecteur, sujet) donne souvent le sens général. C'est la compétence clé de la lecture — comprendre l'essentiel, pas tout traduire.",
        examples: [
          { pl: "Zgubiłem się w lesie, lecz wreszcie znalazłem drogę.", fr: "Je me suis perdu dans la forêt, mais j'ai enfin trouvé le chemin." },
          { pl: "Byłem przestraszony, jednak szedłem dalej.", fr: "J'étais effrayé, pourtant je continuais à marcher." }
        ]
      }
    ],
    vocabulary: [
      { id: "v-50-zgubic", pl: "zgubić się", fr: "se perdre", category: "récit",
        example: { pl: "Łatwo się tu zgubić.", fr: "Il est facile de se perdre ici. (imperfectif : gubić się)" } },
      { id: "v-50-znalezc", pl: "znaleźć", fr: "trouver (perfectif)", category: "verbe",
        example: { pl: "Nie mogę znaleźć kluczy.", fr: "Je ne trouve pas mes clés. (znajdę, znajdziesz)" } },
      { id: "v-50-droga", pl: "droga", fr: "le chemin / la route", category: "objet" },
      { id: "v-50-przestraszony", pl: "przestraszony", fr: "effrayé", category: "description",
        example: { pl: "Kot jest przestraszony.", fr: "Le chat est effrayé." } },
      { id: "v-50-spokoj", pl: "spokój", fr: "la tranquillité / le calme", category: "objet" },
      { id: "v-50-cisza", pl: "cisza", fr: "le silence (le calme)", category: "objet" },
      { id: "v-50-wracac", pl: "wracać", fr: "revenir / rentrer", category: "verbe",
        example: { pl: "Wracam do domu o szóstej.", fr: "Je rentre à la maison à six heures. (perfectif : wrócić)" } },
      { id: "v-50-ksiezyc", pl: "księżyc", fr: "la lune", category: "nature" },
      { id: "v-50-ciemno", pl: "ciemno", fr: "sombre / il fait noir", category: "description",
        example: { pl: "Zimą szybko robi się ciemno.", fr: "En hiver, il fait vite nuit." } },
      { id: "v-50-gwiazda", pl: "gwiazda", fr: "l'étoile", category: "nature" }
    ],
    sentences: [
      { id: "s-50-1", pl: "Zgubiłem się w lesie, lecz wreszcie znalazłem drogę.", fr: "Je me suis perdu dans la forêt, mais j'ai enfin trouvé le chemin.", grammarFocus: "g-50-2",
        wordBank: ["Zgubiłem", "się", "w", "lesie", "lecz", "wreszcie", "znalazłem", "drogę", "las", "droga"] },
      { id: "s-50-2", pl: "Najpierw szukałem spokoju, potem zobaczyłem księżyc.", fr: "D'abord je cherchais la tranquillité, ensuite j'ai vu la lune.", grammarFocus: "g-50-1", clozeWord: "potem",
        wordBank: ["Najpierw", "szukałem", "spokoju", "potem", "zobaczyłem", "księżyc", "spokój", "szukam"] },
      { id: "s-50-3", pl: "Mimo że było ciemno, nie bałem się.", fr: "Bien qu'il fasse sombre, je n'avais pas peur.", grammarFocus: "g-50-1", clozeWord: "Mimo",
        wordBank: ["Mimo", "że", "było", "ciemno", "nie", "bałem", "się", "była", "boję"] },
      { id: "s-50-4", pl: "Byłem przestraszony, jednak szedłem dalej.", fr: "J'étais effrayé, pourtant je continuais à marcher.", grammarFocus: "g-50-2", clozeWord: "jednak",
        wordBank: ["Byłem", "przestraszony", "jednak", "szedłem", "dalej", "przestraszona", "idę"] }
    ],
    dialogues: [
      {
        id: "d-50-1",
        title: "Retour de la forêt",
        lines: [
          { who: "A", pl: "Dlaczego wracasz tak późno?", fr: "Pourquoi rentres-tu si tard ?" },
          { who: "B", pl: "Zgubiłem się w lesie.", fr: "Je me suis perdu dans la forêt." },
          { who: "A", pl: "Nie bałeś się?", fr: "Tu n'as pas eu peur ?" },
          { who: "B", pl: "Nie, bo widziałem księżyc i gwiazdy.", fr: "Non, parce que je voyais la lune et les étoiles.",
            target: true, wordBank: ["Nie", "bo", "widziałem", "księżyc", "i", "gwiazdy", "gwiazda", "widzę"] }
        ]
      }
    ],
    readings: [
      {
        id: "r-50-1",
        title: "Noc w lesie",
        questionLang: "pl",
        paragraphs: [
          "Pewnego wieczoru Żubr poszedł do lasu, ponieważ szukał spokoju. W mieście było za głośno. Najpierw szedł wzdłuż rzeki, potem skręcił w małą drogę między drzewami. Było tam tak pięknie, że nie patrzył na mapę.",
          "Po godzinie zobaczył, że się zgubił. Mimo że było już ciemno, nie bał się, bo widział księżyc i gwiazdy. Nagle coś usłyszał. „Kto tam?”, zapytał głośno. Nikt nie odpowiedział. To był tylko wiatr.",
          "Szedł dalej i w końcu zobaczył mały dom. Mieszkała tam stara sowa, która znała cały las. Zapytała, czego szuka. „Najpierw szukałem spokoju, a teraz szukam drogi do domu”, odpowiedział Żubr. „Spokój już znalazłeś, chociaż o tym nie wiesz”, powiedziała sowa. „A droga jest za moim domem.”",
          "Żubr wrócił do miasta o północy. Był zmęczony, ale szczęśliwy. W mieście było głośno, jak zawsze, jednak teraz to nie był już dla niego problem."
        ],
        questions: [
          { id: "rq-50-1", question: "Dlaczego Żubr poszedł do lasu?",
            options: ["Bo szukał spokoju", "Bo szukał sowy", "Bo chciał zobaczyć gwiazdy"], answer: "Bo szukał spokoju" },
          { id: "rq-50-2", question: "Dlaczego Żubr się zgubił?",
            options: ["Bo nie patrzył na mapę", "Bo padał deszcz", "Bo sowa źle pokazała drogę"], answer: "Bo nie patrzył na mapę" },
          { id: "rq-50-3", question: "Co usłyszał Żubr?",
            options: ["Wiatr", "Sowę", "Samochód"], answer: "Wiatr" },
          { id: "rq-50-4", question: "Jak czuł się Żubr, kiedy wrócił do miasta?",
            options: ["Był zmęczony, ale szczęśliwy", "Był smutny i zły", "Był chory"], answer: "Był zmęczony, ale szczęśliwy" }
        ]
      }
    ],
    productions: [
      { id: "p-50-1", prompt: "Traduis (un homme parle) : « Je me suis perdu en ville. »",
        answers: ["Zgubiłem się w mieście.", "Ja zgubiłem się w mieście.", "Ja się zgubiłem w mieście."],
        grammarFocus: "g-50-2", hint: "zgubić się ; w + locatif : mieście" },
      { id: "p-50-2", prompt: "Traduis : « Bien qu'il fasse froid, je sors. »",
        answers: ["Mimo że jest zimno, wychodzę.", "Chociaż jest zimno, wychodzę.", "Wychodzę, mimo że jest zimno.", "Wychodzę, chociaż jest zimno."],
        grammarFocus: "g-50-1", hint: "mimo że + indicatif" }
    ]
  },

  /* ================= Animaux de compagnie ================== */
  {
    id: "lesson-52",
    order: 25,
    title: "Zwierzęta domowe — les animaux de compagnie",
    theme: "animaux domestiques",
    mascotIntro:
      "Żubr n'a pas d'animal de compagnie (il EST l'animal), mais il adore les présentations. Chien, chat, hamster : on apprend à dire qui vit chez toi. 🐕🐈",
    grammarNotes: [
      {
        id: "g-52-1",
        title: "L'accusatif des animés masculins : pies → psa",
        explanationFr:
          "Un nom masculin qui désigne un être vivant prend à l'accusatif la forme du génitif : pies → psa, kot → kota, chomik → chomika, królik → królika. Les féminins en -a font -ę (rybka → rybkę) et les neutres ne changent pas (zwierzę → zwierzę).",
        examples: [
          { pl: "Mam psa i kota.", fr: "J'ai un chien et un chat.", note: "psa, kota : accusatif animé" },
          { pl: "Widzę małego chomika.", fr: "Je vois un petit hamster.", note: "l'adjectif suit : małego" }
        ]
      },
      {
        id: "g-52-2",
        title: "lubić et karmić se construisent aussi avec l'accusatif",
        explanationFr:
          "Comme « mieć », les verbes « lubić » (aimer) et « karmić » (nourrir) demandent l'accusatif. Au pluriel, l'accusatif des animaux est identique au nominatif : psy, koty, rybki.",
        examples: [
          { pl: "Lubię zwierzęta domowe.", fr: "J'aime les animaux domestiques." },
          { pl: "Codziennie karmię rybki.", fr: "Je nourris les poissons chaque jour." }
        ]
      }
    ],
    vocabulary: [
      { id: "v-52-pies", pl: "pies", fr: "le chien", category: "animaux domestiques",
        example: { pl: "Mój pies ma czarny ogon.", fr: "Mon chien a la queue noire." } },
      { id: "v-52-kot", pl: "kot", fr: "le chat", category: "animaux domestiques" },
      { id: "v-52-chomik", pl: "chomik", fr: "le hamster", category: "animaux domestiques" },
      { id: "v-52-krolik", pl: "królik", fr: "le lapin", category: "animaux domestiques" },
      { id: "v-52-rybka", pl: "rybka", fr: "le poisson d'aquarium", category: "animaux domestiques" },
      { id: "v-52-papuga", pl: "papuga", fr: "le perroquet", category: "animaux domestiques" },
      { id: "v-52-zolw", pl: "żółw", fr: "la tortue", category: "animaux domestiques" },
      { id: "v-52-zwierze", pl: "zwierzę", fr: "l'animal", category: "animaux domestiques" },
      { id: "v-52-ogon", pl: "ogon", fr: "la queue", category: "animaux domestiques" },
      { id: "v-52-lapa", pl: "łapa", fr: "la patte", category: "animaux domestiques" },
      { id: "v-52-karmic", pl: "karmić", fr: "nourrir", category: "verbe",
        example: { pl: "Karmię psa dwa razy dziennie.", fr: "Je nourris le chien deux fois par jour." } },
      { id: "v-52-glaskac", pl: "głaskać", fr: "caresser", category: "verbe",
        example: { pl: "Mogę pogłaskać psa?", fr: "Je peux caresser le chien ? (pogłaskać : perfectif)" } }
    ],
    sentences: [
      { id: "s-52-1", pl: "Mam psa i kota.", fr: "J'ai un chien et un chat.", grammarFocus: "g-52-1", clozeWord: "psa",
        wordBank: ["Mam", "psa", "i", "kota", "pies", "kot"] },
      { id: "s-52-2", pl: "Lubię zwierzęta domowe.", fr: "J'aime les animaux domestiques.", grammarFocus: "g-52-2",
        wordBank: ["Lubię", "zwierzęta", "domowe", "zwierzę", "lubi"] },
      { id: "s-52-3", pl: "Codziennie karmię rybki.", fr: "Je nourris les poissons chaque jour.", grammarFocus: "g-52-2", clozeWord: "rybki",
        wordBank: ["Codziennie", "karmię", "rybki", "rybka", "karmi"] },
      { id: "s-52-4", pl: "Widzę małego chomika.", fr: "Je vois un petit hamster.", grammarFocus: "g-52-1",
        wordBank: ["Widzę", "małego", "chomika", "chomik", "mały"] }
    ],
    dialogues: [
      {
        id: "d-52-1",
        title: "Masz jakieś zwierzę?",
        lines: [
          { who: "A", pl: "Masz jakieś zwierzę w domu?", fr: "Tu as un animal à la maison ?" },
          { who: "B", pl: "Tak, mam kota i królika.", fr: "Oui, j'ai un chat et un lapin." },
          { who: "A", pl: "Czy lubisz też psy?", fr: "Aimes-tu aussi les chiens ?" },
          { who: "B", pl: "Tak, bardzo lubię psy.", fr: "Oui, j'aime beaucoup les chiens.",
            target: true, wordBank: ["Tak", "bardzo", "lubię", "psy", "pies"] }
        ]
      }
    ],
    readings: [
      {
        id: "r-52-1",
        title: "Za dużo zwierząt",
        paragraphs: [
          "Mam psa i dwa koty. Mój pies jest duży, a koty są małe. Rano karmię psa i koty.",
          "Moja córka ma chomika, ale chce mieć też królika. Mówię: „Nie, to za dużo!” A mój mąż mówi: „Ja chcę papugę!”"
        ],
        questions: [
          { id: "rq-52-1-1", question: "Quel animal la fille voudrait-elle en plus ?",
            options: ["Un lapin", "Un hamster", "Un chat"], answer: "Un lapin" },
          { id: "rq-52-1-2", question: "Qui voudrait un perroquet ?",
            options: ["Le mari", "La fille", "Le fils"], answer: "Le mari" }
        ]
      }
    ],
    productions: [
      { id: "p-52-1", prompt: "Traduis : « J'ai un chien. »",
        answers: ["Mam psa.", "Ja mam psa."],
        grammarFocus: "g-52-1", hint: "pies, être vivant masculin → psa" },
      { id: "p-52-2", prompt: "Traduis : « Elle aime les chats. »",
        answers: ["Lubi koty.", "Ona lubi koty."],
        grammarFocus: "g-52-2", hint: "lubić + accusatif pluriel" }
    ]
  },

  /* ==================== Animaux de la ferme ================= */
  {
    id: "lesson-53",
    order: 35,
    title: "Na wsi — les animaux de la ferme",
    theme: "ferme",
    mascotIntro:
      "Direction la campagne polonaise ! Vaches, chevaux, poules… et l'occasion parfaite de compter des animaux, ce qui en polonais réserve une surprise. 🐄🐓",
    grammarNotes: [
      {
        id: "g-53-1",
        title: "Le pluriel des noms d'animaux",
        explanationFr:
          "Les animaux ne sont pas des personnes : leur pluriel se forme comme celui des objets. Féminins en -a → -y / -i : krowa → krowy, koza → kozy, kura → kury. Masculins → -y / -i / -e : kogut → koguty, koń → konie.",
        examples: [
          { pl: "Na wsi są krowy i konie.", fr: "À la campagne il y a des vaches et des chevaux." },
          { pl: "Kury chodzą po podwórku.", fr: "Les poules se promènent dans la cour." }
        ]
      },
      {
        id: "g-53-2",
        title: "Compter : dwa konie, dwie krowy, pięć krów",
        explanationFr:
          "« Deux » a deux formes : dwa au masculin et au neutre (dwa konie), dwie au féminin (dwie krowy). Après 2, 3 et 4, le nom reste au nominatif pluriel : trzy kozy. À partir de 5, il passe au génitif pluriel, et le verbe au singulier : jest pięć krów. Ce génitif pluriel se forme ainsi : les féminins et les neutres perdent leur voyelle finale (krowa → krów, kura → kur, koza → kóz) ; la plupart des masculins prennent -ów (kot → kotów, pies → psów) ; les masculins à consonne molle prennent -i ou -y (koń → koni).",
        examples: [
          { pl: "Mamy dwa konie i pięć krów.", fr: "Nous avons deux chevaux et cinq vaches.", note: "konie (nominatif) mais krów (génitif)" },
          { pl: "Widzę dwie kozy.", fr: "Je vois deux chèvres.", note: "koza est féminin : dwie" },
          { pl: "W stodole jest sześć kur.", fr: "Il y a six poules dans la grange.", note: "jest, au singulier" }
        ]
      }
    ],
    vocabulary: [
      { id: "v-53-krowa", pl: "krowa", fr: "la vache", category: "ferme" },
      { id: "v-53-kon", pl: "koń", fr: "le cheval", category: "ferme",
        example: { pl: "Mamy dwa konie.", fr: "Nous avons deux chevaux." } },
      { id: "v-53-swinia", pl: "świnia", fr: "le cochon", category: "ferme" },
      { id: "v-53-owca", pl: "owca", fr: "le mouton", category: "ferme" },
      { id: "v-53-koza", pl: "koza", fr: "la chèvre", category: "ferme" },
      { id: "v-53-kura", pl: "kura", fr: "la poule", category: "ferme" },
      { id: "v-53-kogut", pl: "kogut", fr: "le coq", category: "ferme" },
      { id: "v-53-kaczka", pl: "kaczka", fr: "le canard", category: "ferme" },
      { id: "v-53-ges", pl: "gęś", fr: "l'oie", category: "ferme" },
      { id: "v-53-stodola", pl: "stodoła", fr: "la grange", category: "ferme" },
      { id: "v-53-wies", pl: "wieś", fr: "le village / la campagne", category: "ferme" },
      { id: "v-53-podworko", pl: "podwórko", fr: "la cour", category: "ferme" }
    ],
    sentences: [
      { id: "s-53-1", pl: "Na wsi są krowy i konie.", fr: "À la campagne il y a des vaches et des chevaux.", grammarFocus: "g-53-1",
        wordBank: ["Na", "wsi", "są", "krowy", "i", "konie", "krowa", "koń"] },
      { id: "s-53-2", pl: "Mamy dwa konie i pięć krów.", fr: "Nous avons deux chevaux et cinq vaches.", grammarFocus: "g-53-2", clozeWord: "krów",
        wordBank: ["Mamy", "dwa", "konie", "i", "pięć", "krów", "krowy", "dwie"] },
      { id: "s-53-3", pl: "Kury chodzą po podwórku.", fr: "Les poules se promènent dans la cour.", grammarFocus: "g-53-1", clozeWord: "Kury",
        wordBank: ["Kury", "chodzą", "po", "podwórku", "podwórko", "kura"] },
      { id: "s-53-4", pl: "W stodole jest sześć kur.", fr: "Il y a six poules dans la grange.", grammarFocus: "g-53-2", clozeWord: "kur",
        wordBank: ["W", "stodole", "jest", "sześć", "kur", "kury", "są"] }
    ],
    dialogues: [
      {
        id: "d-53-1",
        title: "Weekend na wsi",
        lines: [
          { who: "A", pl: "Co robisz w weekend?", fr: "Que fais-tu ce week-end ?" },
          { who: "B", pl: "Jadę na wieś do dziadków.", fr: "Je vais à la campagne chez mes grands-parents." },
          { who: "A", pl: "Czy oni mają zwierzęta?", fr: "Ont-ils des animaux ?" },
          { who: "B", pl: "Tak, mają kury i dwa konie.", fr: "Oui, ils ont des poules et deux chevaux.",
            target: true, wordBank: ["Tak", "mają", "kury", "i", "dwa", "konie", "koń"] }
        ]
      }
    ],
    readings: [
      {
        id: "r-53-1",
        title: "U dziadków na wsi",
        paragraphs: [
          "Moi dziadkowie mieszkają na wsi. Mają cztery krowy, dwa konie i dziesięć kur. Mają też koguta.",
          "Kogut śpiewa o piątej rano. Dziadek lubi koguta, ale ja nie. W weekend chcę długo spać!",
          "Rano babcia karmi kury, a dziadek idzie do stodoły, bo tam są krowy. Ja karmię konie. One bardzo lubią jabłka."
        ],
        questions: [
          { id: "rq-53-1-1", question: "Combien de chevaux ont les grands-parents ?",
            options: ["Deux", "Quatre", "Dix"], answer: "Deux" },
          { id: "rq-53-1-2", question: "Pourquoi le narrateur n'aime-t-il pas le coq ?",
            options: ["Il chante trop tôt", "Il mange les pommes", "Il fait peur aux poules"], answer: "Il chante trop tôt" }
        ]
      }
    ],
    productions: [
      { id: "p-53-1", prompt: "Traduis : « Nous avons deux vaches. »",
        answers: ["Mamy dwie krowy.", "My mamy dwie krowy."],
        grammarFocus: "g-53-2", hint: "krowa est féminin : dwie" },
      { id: "p-53-2", prompt: "Traduis : « J'ai cinq chats. »",
        answers: ["Mam pięć kotów.", "Ja mam pięć kotów."],
        grammarFocus: "g-53-2", hint: "à partir de 5 : génitif pluriel" }
    ]
  },

  /* ==================== Animaux du monde =================== */
  {
    id: "lesson-54",
    order: 55,
    title: "Zwierzęta świata — les animaux du monde",
    theme: "monde animal",
    mascotIntro:
      "Żubr est le plus imposant d'Europe… mais que vaut-il face à un éléphant ? On compare, on classe, on exagère un peu. 🦁🐘",
    grammarNotes: [
      {
        id: "g-54-1",
        title: "Comparer les animaux : większy niż, wyższy od",
        explanationFr:
          "Le comparatif se forme en -szy / -ejszy, souvent avec une consonne modifiée : duży → większy, mały → mniejszy, wysoki → wyższy, szybki → szybszy. On compare avec « niż + nominatif » ou « od + génitif ».",
        examples: [
          { pl: "Słoń jest większy niż lew.", fr: "L'éléphant est plus grand que le lion." },
          { pl: "Żyrafa jest wyższa od słonia.", fr: "La girafe est plus haute que l'éléphant.", note: "od + génitif : słonia" }
        ]
      },
      {
        id: "g-54-2",
        title: "Classer un animal : być + instrumental",
        explanationFr:
          "Pour dire ce QU'EST un animal (sa catégorie), le complément de « być » passe à l'instrumental : drapieżnik → drapieżnikiem, zwierzę → zwierzęciem. Avec un adjectif, lui aussi se décline : najszybszym zwierzęciem.",
        examples: [
          { pl: "Lew jest drapieżnikiem.", fr: "Le lion est un prédateur." },
          { pl: "Gepard jest najszybszym zwierzęciem na świecie.", fr: "Le guépard est l'animal le plus rapide du monde." }
        ]
      }
    ],
    vocabulary: [
      { id: "v-54-lew", pl: "lew", fr: "le lion", category: "monde animal" },
      { id: "v-54-tygrys", pl: "tygrys", fr: "le tigre", category: "monde animal" },
      { id: "v-54-slon", pl: "słoń", fr: "l'éléphant", category: "monde animal" },
      { id: "v-54-zyrafa", pl: "żyrafa", fr: "la girafe", category: "monde animal" },
      { id: "v-54-malpa", pl: "małpa", fr: "le singe", category: "monde animal" },
      { id: "v-54-wielblad", pl: "wielbłąd", fr: "le chameau", category: "monde animal" },
      { id: "v-54-krokodyl", pl: "krokodyl", fr: "le crocodile", category: "monde animal" },
      { id: "v-54-waz", pl: "wąż", fr: "le serpent", category: "monde animal" },
      { id: "v-54-rekin", pl: "rekin", fr: "le requin", category: "monde animal" },
      { id: "v-54-pingwin", pl: "pingwin", fr: "le pingouin", category: "monde animal" },
      { id: "v-54-gepard", pl: "gepard", fr: "le guépard", category: "monde animal",
        example: { pl: "Gepard biega bardzo szybko.", fr: "Le guépard court très vite." } },
      { id: "v-54-drapieznik", pl: "drapieżnik", fr: "le prédateur", category: "monde animal" },
      { id: "v-54-swiat", pl: "świat", fr: "le monde", category: "nature",
        example: { pl: "Chcę zobaczyć cały świat.", fr: "Je veux voir le monde entier." } }
    ],
    sentences: [
      { id: "s-54-1", pl: "Słoń jest większy niż lew.", fr: "L'éléphant est plus grand que le lion.", grammarFocus: "g-54-1",
        wordBank: ["Słoń", "jest", "większy", "niż", "lew", "mniejszy", "duży"] },
      { id: "s-54-2", pl: "Lew jest drapieżnikiem.", fr: "Le lion est un prédateur.", grammarFocus: "g-54-2",
        wordBank: ["Lew", "jest", "drapieżnikiem", "drapieżnik", "drapieżnika"] },
      { id: "s-54-3", pl: "Żyrafa jest wyższa od słonia.", fr: "La girafe est plus haute que l'éléphant.", grammarFocus: "g-54-1", clozeWord: "słonia",
        wordBank: ["Żyrafa", "jest", "wyższa", "od", "słonia", "słoń", "wyższy"] },
      { id: "s-54-4", pl: "Gepard jest najszybszym zwierzęciem na świecie.", fr: "Le guépard est l'animal le plus rapide du monde.", grammarFocus: "g-54-2",
        wordBank: ["Gepard", "jest", "najszybszym", "zwierzęciem", "na", "świecie", "szybszym", "zwierzę"] }
    ],
    dialogues: [
      {
        id: "d-54-1",
        title: "W zoo",
        lines: [
          { who: "A", pl: "Które zwierzę lubisz najbardziej?", fr: "Quel animal préfères-tu ?" },
          { who: "B", pl: "Bardzo lubię żyrafy, bo są wysokie.", fr: "J'aime beaucoup les girafes, parce qu'elles sont hautes." },
          { who: "A", pl: "A które zwierzę jest najgroźniejsze?", fr: "Et quel animal est le plus dangereux ?" },
          { who: "B", pl: "Krokodyl jest najgroźniejszy.", fr: "Le crocodile est le plus dangereux.",
            target: true, wordBank: ["Krokodyl", "jest", "najgroźniejszy", "groźny"] }
        ]
      }
    ],
    readings: [
      {
        id: "r-54-1",
        title: "Niedziela w zoo",
        questionLang: "pl",
        paragraphs: [
          "W niedzielę byliśmy w zoo. Najpierw zobaczyliśmy słonie. „Słoń jest większy niż nasz samochód!”, powiedziała córka. Potem długo patrzyła na żyrafy, bo żyrafa jest wyższa od naszego domu.",
          "Syn wolał drapieżniki i długo czekał na geparda. Powiedział mi: „Gepard jest najszybszym zwierzęciem na świecie!” Ale gepard spał, lew też spał, a tygrysa nie było. Syn był trochę smutny.",
          "Najlepsze były małpy. Jedna mała małpa wzięła mój bilet i go zjadła! Dzieci były bardzo zadowolone. Wieczorem wszyscy byliśmy bardzo zmęczeni. W domu zapytałem: „Które zwierzę jest najlepsze na świecie?” Powiedziały razem: „Nasz pies!”"
        ],
        questions: [
          { id: "rq-54-1-1", question: "Co robił gepard?",
            options: ["Spał", "Biegał", "Jadł mięso"], answer: "Spał" },
          { id: "rq-54-1-2", question: "Co zrobiła mała małpa?",
            options: ["Zjadła bilet", "Wzięła telefon", "Spała na drzewie"], answer: "Zjadła bilet" },
          { id: "rq-54-1-3", question: "Jakie zwierzę dzieci lubią najbardziej?",
            options: ["Psa", "Małpę", "Żyrafę"], answer: "Psa" }
        ]
      }
    ],
    productions: [
      { id: "p-54-1", prompt: "Traduis : « Le tigre est plus grand que le chat. »",
        answers: ["Tygrys jest większy niż kot.", "Tygrys jest większy od kota."],
        grammarFocus: "g-54-1", hint: "większy niż + nominatif, ou od + génitif" },
      { id: "p-54-2", prompt: "Traduis : « Le requin est un prédateur. »",
        answers: ["Rekin jest drapieżnikiem.", "Rekin to drapieżnik."],
        grammarFocus: "g-54-2", hint: "być + instrumental" }
    ]
  },

  /* =================== Animaux de la forêt ================= */
  {
    id: "lesson-55",
    order: 58,
    title: "W lesie — les animaux de la forêt",
    theme: "forêt",
    mascotIntro:
      "Retour chez Żubr : la forêt polonaise. Loups, renards, chevreuils — et les diminutifs, cette manie polonaise de tout rendre attendrissant. 🌲🦌",
    grammarNotes: [
      {
        id: "g-55-1",
        title: "Génitif pluriel après une négation ou une quantité",
        explanationFr:
          "Après « nie ma » et après les mots de quantité (dużo, mało, kilka), le nom passe au génitif pluriel : wilk → wilków, lis → lisów, sarna → saren, jeż → jeży, mysz → myszy.",
        examples: [
          { pl: "W tym lesie nie ma wilków.", fr: "Il n'y a pas de loups dans cette forêt." },
          { pl: "Nad rzeką jest dużo saren.", fr: "Il y a beaucoup de chevreuils au bord de la rivière." }
        ]
      },
      {
        id: "g-55-2",
        title: "Les diminutifs affectueux en -ek / -ka",
        explanationFr:
          "Le polonais adore les diminutifs : lis → lisek, zając → zajączek, sowa → sówka, kot → kotek. Ils n'indiquent pas seulement la petite taille, mais surtout la tendresse — on les emploie constamment dans la vie quotidienne.",
        examples: [
          { pl: "Mały zajączek biegnie przez las.", fr: "Un petit levraut court à travers la forêt." },
          { pl: "Lisek śpi pod drzewem.", fr: "Le petit renard dort sous l'arbre." }
        ]
      }
    ],
    vocabulary: [
      { id: "v-55-wilk", pl: "wilk", fr: "le loup", category: "forêt" },
      { id: "v-55-lis", pl: "lis", fr: "le renard", category: "forêt",
        example: { pl: "Lisek śpi pod drzewem.", fr: "Le petit renard dort sous l'arbre." } },
      { id: "v-55-sarna", pl: "sarna", fr: "le chevreuil", category: "forêt" },
      { id: "v-55-jelen", pl: "jeleń", fr: "le cerf", category: "forêt" },
      { id: "v-55-dzik", pl: "dzik", fr: "le sanglier", category: "forêt" },
      { id: "v-55-zajac", pl: "zając", fr: "le lièvre", category: "forêt" },
      { id: "v-55-wiewiorka", pl: "wiewiórka", fr: "l'écureuil", category: "forêt" },
      { id: "v-55-sowa", pl: "sowa", fr: "la chouette", category: "forêt" },
      { id: "v-55-jez", pl: "jeż", fr: "le hérisson", category: "forêt" },
      { id: "v-55-mysz", pl: "mysz", fr: "la souris", category: "forêt" },
      { id: "v-55-gniazdo", pl: "gniazdo", fr: "le nid", category: "forêt" },
      { id: "v-55-slad", pl: "ślad", fr: "la trace / l'empreinte", category: "forêt" }
    ],
    sentences: [
      { id: "s-55-1", pl: "W tym lesie nie ma wilków.", fr: "Il n'y a pas de loups dans cette forêt.", grammarFocus: "g-55-1",
        wordBank: ["W", "tym", "lesie", "nie", "ma", "wilków", "wilki", "las"] },
      { id: "s-55-2", pl: "Nad rzeką jest dużo saren.", fr: "Il y a beaucoup de chevreuils au bord de la rivière.", grammarFocus: "g-55-1", clozeWord: "saren",
        wordBank: ["Nad", "rzeką", "jest", "dużo", "saren", "sarny", "rzeka"] },
      { id: "s-55-3", pl: "Mały zajączek biegnie przez las.", fr: "Un petit levraut court à travers la forêt.", grammarFocus: "g-55-2",
        wordBank: ["Mały", "zajączek", "biegnie", "przez", "las", "zając", "lasem"] },
      { id: "s-55-4", pl: "Lisek śpi pod drzewem.", fr: "Le petit renard dort sous l'arbre.", grammarFocus: "g-55-2", clozeWord: "Lisek",
        wordBank: ["Lisek", "śpi", "pod", "drzewem", "lis", "drzewo"] }
    ],
    dialogues: [
      {
        id: "d-55-1",
        title: "Spacer po lesie",
        lines: [
          { who: "A", pl: "Widziałeś jakieś zwierzęta w lesie?", fr: "As-tu vu des animaux dans la forêt ?" },
          { who: "B", pl: "Tak, widziałem sarnę i wiewiórkę.", fr: "Oui, j'ai vu un chevreuil et un écureuil." },
          { who: "A", pl: "A czy są tam wilki?", fr: "Et y a-t-il des loups là-bas ?" },
          { who: "B", pl: "Nie, tutaj nie ma wilków.", fr: "Non, il n'y a pas de loups ici.",
            target: true, wordBank: ["Nie", "tutaj", "nie", "ma", "wilków", "wilki"] }
        ]
      }
    ],
    readings: [
      {
        id: "r-55-1",
        title: "Ślady w lesie",
        questionLang: "pl",
        paragraphs: [
          "Wczoraj byliśmy w lesie z dziadkiem. Dziadek zna tam wszystkie zwierzęta. Powiedział nam: „W tym lesie nie ma już wilków, ale jest dużo saren, kilka jeleni i kilka dzików.” Szliśmy wolno i nie rozmawialiśmy, bo zwierzęta bardzo dobrze słyszą.",
          "Najpierw zobaczyliśmy wiewiórkę na drzewie. Siedziała bardzo wysoko i jadła. Potem Kuba zobaczył ślady. „To jest wilk!”, powiedział. Dziadek długo patrzył na ślady. „Nie, to jest pies. Pan Nowak codziennie chodzi tu z psem.” Kuba był trochę smutny.",
          "Pod dużym drzewem spał mały jeż. Zosia chciała wziąć go do domu. „Nie wolno”, powiedział dziadek. „Las to jego dom.” Zosia dała mu jabłko. Wieczorem zapytała: „Dziadku, czy jeże lubią jabłka?” „Nie bardzo”, powiedział dziadek, „ale sarny lubią jabłka. Dzisiaj jakaś sarna będzie bardzo szczęśliwa!”"
        ],
        questions: [
          { id: "rq-55-1-1", question: "Jakich zwierząt nie ma w tym lesie?",
            options: ["Wilków", "Saren", "Dzików"], answer: "Wilków" },
          { id: "rq-55-1-2", question: "Dlaczego nikt nie rozmawiał?",
            options: ["Bo zwierzęta dobrze słyszą", "Bo dziadek spał", "Bo wszyscy byli zmęczeni"], answer: "Bo zwierzęta dobrze słyszą" },
          { id: "rq-55-1-3", question: "Jakie zwierzę zrobiło te ślady?",
            options: ["Pies pana Nowaka", "Wilk", "Sarna"], answer: "Pies pana Nowaka" },
          { id: "rq-55-1-4", question: "Co Zosia dała jeżowi?",
            options: ["Jabłko", "Mleko", "Nowy dom"], answer: "Jabłko" }
        ]
      }
    ],
    productions: [
      { id: "p-55-1", prompt: "Traduis : « Il n'y a pas de poissons ici. »",
        answers: ["Tu nie ma ryb.", "Tutaj nie ma ryb.", "Nie ma tu ryb.", "Nie ma tutaj ryb."],
        grammarFocus: "g-55-1", hint: "nie ma + génitif pluriel : ryba → ryb" },
      { id: "p-55-2", prompt: "Donne le diminutif : « un petit chat » en un seul mot.",
        answers: ["Kotek", "Koteczek"],
        grammarFocus: "g-55-2", hint: "kot + -ek" }
    ]
  },

  /* ============= Voyages et imprévus (nouveau sentier) ====== */
  {
    id: "lesson-56",
    order: 67,
    title: "Podróże i awarie — Les transports et les imprévus de voyage",
    theme: "voyage avancé",
    mascotIntro:
      "Nouveau sentier, nouveau défi : les voyages avec leurs petits imprévus. Trains en retard, correspondances ratées — même Żubr y est passé ! 🚂",
    grammarNotes: [
      {
        id: "g-56-1",
        title: "Verbes de mouvement en véhicule : przyjechać, odjechać, przejechać, dojechać",
        explanationFr:
          "Le préfixe change le sens du verbe de mouvement jechać (aller en véhicule) : przy- (arriver), od- (partir), prze- (traverser/parcourir), do- (arriver à destination).",
        examples: [
          { pl: "Pociąg przyjechał z dwugodzinnym opóźnieniem.", fr: "Le train est arrivé avec deux heures de retard." },
          { pl: "Autobus odjechał, zanim zdążyliśmy wsiąść.", fr: "Le bus est parti avant que nous ayons eu le temps de monter." }
        ]
      },
      {
        id: "g-56-2",
        title: "Verbes de mouvement à pied : wejść, wyjść, podejść, przejść",
        explanationFr:
          "Même principe avec iść (aller à pied) : we- (entrer), wy- (sortir), pod- (s'approcher), prze- (traverser). Ces préfixes se combinent avec les mêmes prépositions que jechać.",
        examples: [
          { pl: "Musieliśmy wejść do innego wagonu po awarii.", fr: "Nous avons dû monter dans un autre wagon après une panne." },
          { pl: "Podeszliśmy do kasy, żeby zapytać o pociąg.", fr: "Nous nous sommes approchés du guichet pour demander au sujet du train." }
        ]
      }
    ],
    vocabulary: [
      { id: "v-56-opoznienie", pl: "opóźnienie", fr: "le retard", category: "transport",
        example: { pl: "Przepraszamy za opóźnienie.", fr: "Nous nous excusons pour le retard. (za + accusatif)" } },
      { id: "v-56-awaria", pl: "awaria", fr: "la panne", category: "transport",
        example: { pl: "Mamy awarię prądu.", fr: "Nous avons une panne de courant." } },
      { id: "v-56-przesiadka", pl: "przesiadka", fr: "la correspondance", category: "transport",
        example: { pl: "Mam tylko dziesięć minut na przesiadkę.", fr: "Je n'ai que dix minutes pour ma correspondance." } },
      { id: "v-56-zgubic-bagaz", pl: "zgubić bagaż", fr: "perdre ses bagages", category: "voyage",
        example: { pl: "Boję się zgubić bagaż.", fr: "J'ai peur de perdre mes bagages." } },
      { id: "v-56-odwolac", pl: "odwołać", fr: "annuler", category: "verbe",
        example: { pl: "Musieli odwołać nasz lot.", fr: "Ils ont dû annuler notre vol. (imperfectif : odwoływać)" } },
      { id: "v-56-tory", pl: "tory", fr: "les voies ferrées", category: "transport",
        example: { pl: "Nie wolno chodzić po torach.", fr: "Il est interdit de marcher sur les voies." } },
      { id: "v-56-peron", pl: "peron", fr: "le quai", category: "transport",
        example: { pl: "Pociąg stoi na drugim peronie.", fr: "Le train est au quai numéro deux." } },
      { id: "v-56-dworzec", pl: "dworzec", fr: "la gare", category: "voyage",
        example: { pl: "Czekam na ciebie na dworcu.", fr: "Je t'attends à la gare." } },
      { id: "v-56-wagon", pl: "wagon", fr: "le wagon", category: "transport",
        example: { pl: "Nasze miejsca są w ostatnim wagonie.", fr: "Nos places sont dans le dernier wagon." } },
      { id: "v-56-taksowka", pl: "taksówka", fr: "le taxi", category: "transport",
        example: { pl: "Weźmy taksówkę, bo już późno.", fr: "Prenons un taxi, il est déjà tard." } }
    ],
    sentences: [
      { id: "s-56-1", pl: "Pociąg przyjechał z dwugodzinnym opóźnieniem.", fr: "Le train est arrivé avec deux heures de retard.", grammarFocus: "g-56-1", clozeWord: "przyjechał",
        wordBank: ["Pociąg", "przyjechał", "z", "dwugodzinnym", "opóźnieniem", "odjechał", "opóźnienie", "przyjechała"] },
      { id: "s-56-2", pl: "Musieliśmy wejść do innego wagonu po awarii.", fr: "Nous avons dû monter dans un autre wagon après une panne.", grammarFocus: "g-56-2", clozeWord: "wejść",
        wordBank: ["Musieliśmy", "wejść", "do", "innego", "wagonu", "po", "awarii", "wyjść", "wagon", "innym"] },
      { id: "s-56-3", pl: "Autobus odjechał, zanim zdążyliśmy na przesiadkę.", fr: "Le bus est parti avant que nous n'ayons eu le temps pour la correspondance.", grammarFocus: "g-56-1", clozeWord: "odjechał",
        wordBank: ["Autobus", "odjechał", "zanim", "zdążyliśmy", "na", "przesiadkę", "przyjechał", "przesiadka", "zdążyć"] },
      { id: "s-56-4", pl: "Wyszliśmy z dworca i poszliśmy szukać taksówki.", fr: "Nous sommes sortis de la gare et sommes allés chercher un taxi.", grammarFocus: "g-56-2",
        wordBank: ["Wyszliśmy", "z", "dworca", "i", "poszliśmy", "szukać", "taksówki", "weszliśmy", "dworzec", "taksówkę"] }
    ],
    dialogues: [
      {
        id: "d-56-1",
        title: "Une correspondance ratée",
        lines: [
          { who: "A", pl: "Przepraszam, czy pociąg do Gdańska już odjechał?", fr: "Excusez-moi, le train pour Gdańsk est-il déjà parti ?" },
          { who: "B", pl: "Niestety tak, pięć minut temu.", fr: "Malheureusement oui, il y a cinq minutes." },
          { who: "A", pl: "To przez awarię! Mój pociąg przyjechał z opóźnieniem.", fr: "C'est à cause de la panne ! Mon train est arrivé en retard." },
          { who: "B", pl: "Następny odjeżdża za godzinę z trzeciego peronu.", fr: "Le prochain part dans une heure du quai numéro trois.",
            target: true, wordBank: ["Następny", "odjeżdża", "za", "godzinę", "z", "trzeciego", "peronu", "odjechał", "trzecim", "peron", "godzina"] }
        ]
      }
    ],
    readings: [
      {
        id: "r-56-1",
        title: "Podróż z przygodami",
        questionLang: "pl",
        paragraphs: [
          "W zeszły piątek Marta chciała pojechać z Krakowa do Gdańska. Kupiła bilet przez internet, spakowała małą walizkę i wyszła z domu godzinę wcześniej. Myślała, że wszystko będzie proste. Niestety, tym razem bardzo się myliła.",
          "Pociąg wyjechał z Krakowa punktualnie, ale po godzinie nagle stanął w polu. Konduktor powiedział, że to awaria i że trzeba poczekać. Pasażerowie rozmawiali, jedli kanapki i patrzyli przez okno na krowy. Po czterdziestu minutach pociąg w końcu ruszył.",
          "Kiedy Marta dojechała do Warszawy, pociąg do Gdańska już odjechał. Podeszła do kasy i zapytała, co może zrobić. Pani w kasie była bardzo miła: zmieniła jej bilet za darmo i powiedziała, że następny pociąg odjeżdża za dwie godziny z czwartego peronu.",
          "Marta przeszła przez ulicę i weszła do małej kawiarni. Przy stoliku obok siedział starszy pan, który też czekał na ten sam pociąg. Zaczęli rozmawiać. Okazało się, że pan Jan był kiedyś maszynistą i znał setki historii o pociągach.",
          "Do Gdańska dojechali dopiero wieczorem, ale podróż minęła bardzo szybko. Marta nie zgubiła bagażu, nie zmarzła i poznała kogoś ciekawego. Teraz mówi, że najlepsze podróże to te z małym opóźnieniem."
        ],
        questions: [
          { id: "rq-56-1-1", question: "Dlaczego pociąg stanął w polu?",
            options: ["Z powodu awarii", "Z powodu śniegu", "Bo krowa stała na torach"], answer: "Z powodu awarii" },
          { id: "rq-56-1-2", question: "Co się stało w Warszawie?",
            options: ["Marta spóźniła się na pociąg do Gdańska", "Marta zgubiła walizkę", "Marta wróciła do Krakowa"], answer: "Marta spóźniła się na pociąg do Gdańska" },
          { id: "rq-56-1-3", question: "Ile Marta zapłaciła za zmianę biletu?",
            options: ["Nic", "Czterdzieści złotych", "Tyle, ile za nowy bilet"], answer: "Nic" },
          { id: "rq-56-1-4", question: "Kim był kiedyś pan Jan?",
            options: ["Maszynistą", "Konduktorem", "Właścicielem kawiarni"], answer: "Maszynistą" },
          { id: "rq-56-1-5", question: "Co Marta myśli teraz o tej podróży?",
            options: ["Że była dobra mimo opóźnienia", "Że była nudna", "Że już nigdy nie pojedzie pociągiem"], answer: "Że była dobra mimo opóźnienia" }
        ]
      }
    ],
    productions: [
      { id: "p-56-1", prompt: "Traduis : « Le train est arrivé en retard. »",
        answers: ["Pociąg przyjechał z opóźnieniem.", "Pociąg przyjechał spóźniony.", "Pociąg się spóźnił.", "Pociąg spóźnił się."],
        grammarFocus: "g-56-1", hint: "przy- + jechać ; z + instrumental" },
      { id: "p-56-2", prompt: "Traduis (un homme parle) : « Je suis sorti de la gare. »",
        answers: ["Wyszedłem z dworca.", "Ja wyszedłem z dworca."],
        grammarFocus: "g-56-2", hint: "wy- + iść au passé : wyszedłem" },
      { id: "p-56-3", prompt: "Traduis : « Le bus est déjà parti. »",
        answers: ["Autobus już odjechał.", "Autobus odjechał już."],
        grammarFocus: "g-56-1", hint: "od- + jechać" }
    ]
  },

  /* ============================ L'entretien d'embauche ====== */
  {
    id: "lesson-57",
    order: 68,
    title: "Rozmowa o pracę — L'entretien d'embauche et le projet professionnel",
    theme: "entretien d'embauche",
    mascotIntro:
      "Au travail, on soigne sa politesse. Prépare-toi pour un entretien d'embauche en polonais — Żubr croit en toi ! 💼",
    grammarNotes: [
      {
        id: "g-57-1",
        title: "Le conditionnel hypothétique : gdyby + passé + to...",
        explanationFr:
          "Gdybym/gdybyś/gdyby/gdybyśmy/gdybyście/gdyby + verbe au passé introduit une condition hypothétique, souvent suivie de to (« alors »). C'est la version « si... alors » du conditionnel déjà vu avec chciałbym.",
        examples: [
          { pl: "Gdybym miał więcej doświadczenia, dostałbym to stanowisko.", fr: "Si j'avais plus d'expérience, j'obtiendrais ce poste." },
          { pl: "Gdyby zaproponowali lepsze wynagrodzenie, zostałabym dłużej.", fr: "S'ils proposaient un meilleur salaire, je resterais plus longtemps." }
        ]
      },
      {
        id: "g-57-2",
        title: "La politesse professionnelle : chciałbym, mógłbym",
        explanationFr:
          "Les formes chciałbym/chciałabym (je voudrais) et mógłbym/mogłabym (je pourrais), déjà connues dans un cadre familier, s'emploient aussi au travail pour atténuer une demande — bien plus poli que le présent direct.",
        examples: [
          { pl: "Chciałbym opowiedzieć o moich umiejętnościach.", fr: "Je voudrais parler de mes compétences." },
          { pl: "Czy mógłbym zadać pytanie o rozwój w tej firmie?", fr: "Pourrais-je poser une question sur l'évolution dans cette entreprise ?" }
        ]
      }
    ],
    vocabulary: [
      { id: "v-57-doswiadczenie", pl: "doświadczenie zawodowe", fr: "l'expérience professionnelle", category: "travail",
        example: { pl: "Mam pięć lat doświadczenia zawodowego.", fr: "J'ai cinq ans d'expérience professionnelle." } },
      { id: "v-57-umiejetnosci", pl: "umiejętności", fr: "les compétences", category: "travail",
        example: { pl: "Jakie są pana najważniejsze umiejętności?", fr: "Quelles sont vos principales compétences ?" } },
      { id: "v-57-wyzwanie", pl: "wyzwanie", fr: "le défi", category: "travail",
        example: { pl: "Nowa praca to dla mnie wyzwanie.", fr: "Ce nouveau travail est un défi pour moi." } },
      { id: "v-57-wynagrodzenie", pl: "wynagrodzenie", fr: "le salaire", category: "travail",
        example: { pl: "Wynagrodzenie zależy od doświadczenia.", fr: "Le salaire dépend de l'expérience." } },
      { id: "v-57-stanowisko", pl: "stanowisko", fr: "le poste", category: "travail",
        example: { pl: "Szukam stanowiska w dużej firmie.", fr: "Je cherche un poste dans une grande entreprise." } },
      { id: "v-57-rozwijac-sie", pl: "rozwijać się", fr: "se développer", category: "verbe",
        example: { pl: "Chcę się dalej rozwijać.", fr: "Je veux continuer à progresser. (perfectif : rozwinąć się)" } },
      { id: "v-57-rozmowa-o-prace", pl: "rozmowa o pracę", fr: "l'entretien d'embauche", category: "travail",
        example: { pl: "Jutro mam rozmowę o pracę.", fr: "Demain, j'ai un entretien d'embauche." } },
      { id: "v-57-pracodawca", pl: "pracodawca", fr: "l'employeur", category: "travail",
        example: { pl: "Mój pracodawca jest wymagający.", fr: "Mon employeur est exigeant." } }
    ],
    sentences: [
      { id: "s-57-1", pl: "Gdybym miał więcej doświadczenia, dostałbym to stanowisko.", fr: "Si j'avais plus d'expérience, j'obtiendrais ce poste.", grammarFocus: "g-57-1", clozeWord: "Gdybym",
        wordBank: ["Gdybym", "miał", "więcej", "doświadczenia", "dostałbym", "to", "stanowisko", "mam", "dostanę", "gdyby", "doświadczenie"] },
      { id: "s-57-2", pl: "Gdyby zaproponowali lepsze wynagrodzenie, zostałabym dłużej.", fr: "S'ils proposaient un meilleur salaire, je resterais plus longtemps.", grammarFocus: "g-57-1", clozeWord: "Gdyby",
        wordBank: ["Gdyby", "zaproponowali", "lepsze", "wynagrodzenie", "zostałabym", "dłużej", "zaproponują", "zostanę", "lepszego"] },
      { id: "s-57-3", pl: "Chciałbym opowiedzieć o moich umiejętnościach i wyzwaniach.", fr: "Je voudrais parler de mes compétences et de mes défis. (un homme parle)", grammarFocus: "g-57-2", clozeWord: "Chciałbym",
        wordBank: ["Chciałbym", "opowiedzieć", "o", "moich", "umiejętnościach", "i", "wyzwaniach", "chcę", "umiejętności", "wyzwania"] },
      { id: "s-57-4", pl: "Czy mógłbym zadać pytanie o rozwój w tej firmie?", fr: "Pourrais-je poser une question sur l'évolution dans cette entreprise ? (un homme parle)", grammarFocus: "g-57-2",
        wordBank: ["Czy", "mógłbym", "zadać", "pytanie", "o", "rozwój", "w", "tej", "firmie", "mogę", "pytania", "tę", "firma"] }
    ],
    dialogues: [
      {
        id: "d-57-1",
        title: "L'entretien",
        lines: [
          { who: "A", pl: "Dlaczego chciałaby pani u nas pracować?", fr: "Pourquoi voudriez-vous travailler chez nous ?" },
          { who: "B", pl: "Chciałabym się rozwijać, a państwa firma daje duże możliwości.", fr: "Je voudrais progresser, et votre entreprise offre de grandes possibilités." },
          { who: "A", pl: "A co by pani zrobiła, gdyby klient był niezadowolony?", fr: "Et que feriez-vous si un client était mécontent ?" },
          { who: "B", pl: "Gdyby klient był niezadowolony, spokojnie bym go wysłuchała.", fr: "Si un client était mécontent, je l'écouterais calmement.",
            target: true, wordBank: ["Gdyby", "klient", "był", "niezadowolony", "spokojnie", "bym", "go", "wysłuchała", "jest", "gdybym", "jego", "wysłucham"] }
        ]
      }
    ],
    readings: [
      {
        id: "r-57-1",
        title: "Pierwsza rozmowa o pracę",
        questionLang: "pl",
        paragraphs: [
          "Tomek skończył studia w czerwcu i od razu zaczął szukać pracy. Wysłał ponad dwadzieścia listów, ale przez miesiąc nikt nie odpowiedział. Już myślał, że nie ma szans, kiedy zadzwoniła do niego pani z małej firmy komputerowej w Poznaniu.",
          "Przed rozmową Tomek był bardzo zdenerwowany. Jego siostra, która pracuje w dziale kadr, dała mu trzy rady. Po pierwsze, trzeba przeczytać wszystko o firmie. Po drugie, warto przygotować własne pytania. Po trzecie, nie należy kłamać na temat swojego doświadczenia.",
          "Rozmowa trwała czterdzieści minut. Dyrektorka zapytała, co by zrobił, gdyby nie umiał rozwiązać jakiegoś problemu. Tomek odpowiedział szczerze, że najpierw poszukałby odpowiedzi sam, a potem poprosiłby o pomoc kolegów. Dyrektorka uśmiechnęła się i coś zapisała.",
          "Na końcu Tomek zapytał, czy mógłby pracować dwa dni w tygodniu z domu. Trochę się bał tego pytania, ale dyrektorka powiedziała, że to żaden problem. Wynagrodzenie nie było wysokie, za to firma płaciła za kursy angielskiego.",
          "Po tygodniu Tomek dostał to stanowisko. Później dowiedział się, że inni kandydaci mieli większe doświadczenie. Dlaczego więc wybrano jego? Dyrektorka wyjaśniła, że tylko on jeden powiedział: nie wiem, ale chciałbym się nauczyć."
        ],
        questions: [
          { id: "rq-57-1-1", question: "Jak długo Tomek czekał na pierwszą odpowiedź?",
            options: ["Około miesiąca", "Tydzień", "Pół roku"], answer: "Około miesiąca" },
          { id: "rq-57-1-2", question: "Jaką radę dała mu siostra?",
            options: ["Przygotować własne pytania", "Mówić jak najmniej", "Prosić o wysokie wynagrodzenie"], answer: "Przygotować własne pytania" },
          { id: "rq-57-1-3", question: "Co by zrobił Tomek, gdyby nie umiał rozwiązać problemu?",
            options: ["Najpierw szukałby odpowiedzi sam", "Od razu zadzwoniłby do dyrektorki", "Zmieniłby pracę"], answer: "Najpierw szukałby odpowiedzi sam" },
          { id: "rq-57-1-4", question: "O co zapytał na końcu rozmowy?",
            options: ["O pracę z domu", "O wakacje", "O samochód służbowy"], answer: "O pracę z domu" },
          { id: "rq-57-1-5", question: "Dlaczego Tomek dostał tę pracę?",
            options: ["Bo był szczery i chciał się uczyć", "Bo miał największe doświadczenie", "Bo znał dyrektorkę"], answer: "Bo był szczery i chciał się uczyć" }
        ]
      }
    ],
    productions: [
      { id: "p-57-1", prompt: "Traduis (un homme parle) : « Si j'avais le temps, j'apprendrais le polonais. »",
        answers: ["Gdybym miał czas, uczyłbym się polskiego.", "Gdybym miał czas, to uczyłbym się polskiego.", "Gdybym miał czas, uczyłbym się języka polskiego.", "Uczyłbym się polskiego, gdybym miał czas."],
        grammarFocus: "g-57-1", hint: "gdybym + passé ; uczyć się + génitif" },
      { id: "p-57-2", prompt: "Demande poliment (un homme parle) : « Pourrais-je poser une question ? »",
        answers: ["Czy mógłbym zadać pytanie?", "Mógłbym zadać pytanie?", "Czy mógłbym o coś zapytać?", "Czy mógłbym zadać jedno pytanie?"],
        grammarFocus: "g-57-2", hint: "mógłbym + infinitif" },
      { id: "p-57-3", prompt: "Traduis (une femme parle) : « Je voudrais travailler dans cette entreprise. »",
        answers: ["Chciałabym pracować w tej firmie.", "Ja chciałabym pracować w tej firmie."],
        grammarFocus: "g-57-2", hint: "chciałabym + infinitif ; w + locatif" }
    ]
  },

  /* =================== Mode de vie sain et objectifs ======== */
  {
    id: "lesson-58",
    order: 69,
    title: "Zdrowy styl życia i cele — Mode de vie sain et formulation de buts",
    theme: "bien-être",
    mascotIntro:
      "Prendre soin de soi, aussi en polonais : sommeil, alimentation, bonnes habitudes. Żubr recommande vivement de dormir ses huit heures. 🛌",
    grammarNotes: [
      {
        id: "g-58-1",
        title: "Żeby + sujets différents : żebym, żebyś, żeby, żebyśmy, żebyście",
        explanationFr:
          "żeby (pour que) s'accorde avec la personne de la subordonnée quand le sujet change par rapport à la principale : żebym (je), żebyś (tu), żeby (il/elle), żebyśmy (nous), żebyście (vous). Le verbe qui suit se met à la forme du PASSÉ : żebym miał, żebyśmy mieli. Si le sujet est le même, on garde żeby + infinitif : ćwiczę, żeby mieć więcej energii.",
        examples: [
          { pl: "Trener motywuje mnie, żebym ćwiczył codziennie.", fr: "L'entraîneur me motive pour que je fasse de l'exercice tous les jours." },
          { pl: "Rodzice gotują zdrowo, żebyśmy mieli lepsze nawyki.", fr: "Les parents cuisinent sain pour que nous ayons de meilleures habitudes." }
        ]
      },
      {
        id: "g-58-2",
        title: "Nécessité et conseil nuancé : warto, powinienem/powinnam, należy",
        explanationFr:
          "warto (ça vaut la peine de) + infinitif exprime un conseil positif ; powinienem/powinnam (je devrais) exprime une recommandation personnelle ; należy + infinitif est plus impersonnel et formel (« il convient de »).",
        examples: [
          { pl: "Warto spać osiem godzin, żeby zapobiegać stresowi.", fr: "Ça vaut la peine de dormir huit heures pour prévenir le stress." },
          { pl: "Powinieneś zrobić badania, jeśli źle się czujesz.", fr: "Tu devrais faire des examens si tu te sens mal." }
        ]
      }
    ],
    vocabulary: [
      { id: "v-58-odzywianie", pl: "odżywianie", fr: "l'alimentation", category: "zdrowie",
        example: { pl: "Zdrowe odżywianie nie musi być drogie.", fr: "Une alimentation saine n'est pas forcément chère." } },
      { id: "v-58-stres", pl: "stres", fr: "le stress", category: "zdrowie",
        example: { pl: "Sport pomaga na stres.", fr: "Le sport aide contre le stress." } },
      { id: "v-58-badania", pl: "badania", fr: "les examens médicaux", category: "zdrowie",
        example: { pl: "Raz w roku robię badania.", fr: "Je fais des examens médicaux une fois par an." } },
      { id: "v-58-nawyk", pl: "nawyk", fr: "l'habitude", category: "zdrowie",
        example: { pl: "To zły nawyk.", fr: "C'est une mauvaise habitude." } },
      { id: "v-58-samopoczucie", pl: "samopoczucie", fr: "l'état de bien-être", category: "zdrowie",
        example: { pl: "Spacer poprawia samopoczucie.", fr: "La marche améliore le bien-être." } },
      { id: "v-58-zapobiegac", pl: "zapobiegać", fr: "prévenir", category: "verbe",
        example: { pl: "Ruch zapobiega chorobom.", fr: "L'exercice prévient les maladies. (+ datif)" } },
      { id: "v-58-sen", pl: "sen", fr: "le sommeil", category: "zdrowie",
        example: { pl: "Sen jest ważniejszy niż telefon.", fr: "Le sommeil est plus important que le téléphone." } },
      { id: "v-58-cel", pl: "cel", fr: "le but / l'objectif", category: "zdrowie",
        example: { pl: "Mój cel to biegać dwa razy w tygodniu.", fr: "Mon objectif est de courir deux fois par semaine." } }
    ],
    sentences: [
      { id: "s-58-1", pl: "Trener motywuje mnie, żebym ćwiczył codziennie.", fr: "L'entraîneur me motive pour que je fasse de l'exercice tous les jours.", grammarFocus: "g-58-1", clozeWord: "żebym",
        wordBank: ["Trener", "motywuje", "mnie", "żebym", "ćwiczył", "codziennie", "żebyś", "ćwiczę", "mną"] },
      { id: "s-58-2", pl: "Rodzice gotują zdrowo, żebyśmy mieli lepsze nawyki.", fr: "Les parents cuisinent sain pour que nous ayons de meilleures habitudes.", grammarFocus: "g-58-1", clozeWord: "żebyśmy",
        wordBank: ["Rodzice", "gotują", "zdrowo", "żebyśmy", "mieli", "lepsze", "nawyki", "żebym", "mamy", "lepszych"] },
      { id: "s-58-3", pl: "Warto spać osiem godzin, żeby zapobiegać stresowi.", fr: "Ça vaut la peine de dormir huit heures pour prévenir le stress.", grammarFocus: "g-58-2", clozeWord: "Warto",
        wordBank: ["Warto", "spać", "osiem", "godzin", "żeby", "zapobiegać", "stresowi", "stres", "śpię", "żebym"] },
      { id: "s-58-4", pl: "Powinieneś zrobić badania, jeśli źle się czujesz.", fr: "Tu devrais faire des examens médicaux si tu te sens mal. (à un homme)", grammarFocus: "g-58-2",
        wordBank: ["Powinieneś", "zrobić", "badania", "jeśli", "źle", "się", "czujesz", "powinnaś", "zrobisz", "czuje"] }
    ],
    dialogues: [
      {
        id: "d-58-1",
        title: "Chez le médecin",
        lines: [
          { who: "A", pl: "Dzień dobry. Jestem ciągle zmęczony i źle śpię.", fr: "Bonjour. Je suis tout le temps fatigué et je dors mal." },
          { who: "B", pl: "Ile godzin pan śpi?", fr: "Combien d'heures dormez-vous ?" },
          { who: "A", pl: "Pięć, czasami sześć. Dużo pracuję.", fr: "Cinq, parfois six. Je travaille beaucoup." },
          { who: "B", pl: "Powinien pan więcej spać i zrobić badania.", fr: "Vous devriez dormir davantage et faire des examens.",
            target: true, wordBank: ["Powinien", "pan", "więcej", "spać", "i", "zrobić", "badania", "powinna", "śpi", "dużo", "robi"] }
        ]
      }
    ],
    readings: [
      {
        id: "r-58-1",
        title: "Małe kroki, duże zmiany",
        questionLang: "pl",
        paragraphs: [
          "Co roku pierwszego stycznia miliony ludzi obiecują sobie, że zmienią swoje życie. Chcą schudnąć, biegać i zdrowo jeść. Niestety, w lutym większość z nich wraca do starych nawyków. Dlaczego tak się dzieje?",
          "Lekarze mówią, że najczęstszy błąd to zbyt wielki cel. Jeżeli ktoś nigdy nie biegał, nie powinien od razu planować maratonu. Lepiej zacząć od piętnastu minut spaceru dziennie. Taki mały cel jest może nudny, ale przynajmniej możliwy do osiągnięcia.",
          "Druga ważna sprawa to sen. Dorosły człowiek powinien spać od siedmiu do dziewięciu godzin. Kiedy śpimy za krótko, jesteśmy głodni, źli i łatwo chorujemy. Warto więc wyłączyć telefon godzinę przed snem, żeby głowa mogła odpocząć.",
          "Trzecia rada dotyczy jedzenia. Nie trzeba kupować drogich produktów. Wystarczy jeść więcej warzyw, pić wodę zamiast słodkich napojów i gotować w domu przynajmniej dwa albo trzy razy w tygodniu. Dobrze jest też jeść powoli i bez telewizora.",
          "Na koniec coś, o czym często zapominamy: inni ludzie. Badania pokazują, że osoby, które ćwiczą z przyjaciółmi, rzadziej rezygnują. Poproś więc sąsiada, żeby poszedł z tobą na spacer. Zrobicie razem coś dobrego dla zdrowia i przy okazji porozmawiacie."
        ],
        questions: [
          { id: "rq-58-1-1", question: "Co się dzieje w lutym?",
            options: ["Większość ludzi wraca do starych nawyków", "Ludzie zaczynają biegać", "Wszyscy są zdrowi"], answer: "Większość ludzi wraca do starych nawyków" },
          { id: "rq-58-1-2", question: "Jaki jest najczęstszy błąd według lekarzy?",
            options: ["Zbyt wielki cel", "Zbyt długi sen", "Zbyt mało pieniędzy"], answer: "Zbyt wielki cel" },
          { id: "rq-58-1-3", question: "Co warto zrobić godzinę przed snem?",
            options: ["Wyłączyć telefon", "Zjeść kolację", "Pójść pobiegać"], answer: "Wyłączyć telefon" },
          { id: "rq-58-1-4", question: "Co tekst mówi o zdrowym jedzeniu?",
            options: ["Nie musi być drogie", "Jest bardzo skomplikowane", "Trzeba jeść przed telewizorem"], answer: "Nie musi być drogie" },
          { id: "rq-58-1-5", question: "Dlaczego dobrze jest ćwiczyć z przyjaciółmi?",
            options: ["Bo rzadziej rezygnujemy", "Bo wtedy mniej śpimy", "Bo to nic nie kosztuje"], answer: "Bo rzadziej rezygnujemy" }
        ]
      }
    ],
    productions: [
      { id: "p-58-1", prompt: "Traduis (à un homme, tutoiement) : « Tu devrais dormir plus. »",
        answers: ["Powinieneś więcej spać.", "Powinieneś spać więcej.", "Powinieneś dłużej spać.", "Powinieneś spać dłużej."],
        grammarFocus: "g-58-2", hint: "powinieneś + infinitif" },
      { id: "p-58-2", prompt: "Traduis : « Ça vaut la peine de boire de l'eau. »",
        answers: ["Warto pić wodę."],
        grammarFocus: "g-58-2", hint: "warto + infinitif" },
      { id: "p-58-3", prompt: "Traduis : « Maman veut que je mange des légumes. » (un homme parle)",
        answers: ["Mama chce, żebym jadł warzywa.", "Mama chce, żebym ja jadł warzywa.", "Moja mama chce, żebym jadł warzywa."],
        grammarFocus: "g-58-1", hint: "deux sujets différents : żebym + forme du passé" }
    ]
  },

  /* ==================== Culture et critique de film ========= */
  {
    id: "lesson-59",
    order: 70,
    title: "Kultura i recenzja filmu — Critique de film et argumentation",
    theme: "critique de film",
    mascotIntro:
      "Direction le cinéma polonais ! Apprends à donner ton avis sur un film, entre enthousiasme et nuance. 🎬",
    grammarNotes: [
      {
        id: "g-59-1",
        title: "L'aspect au passé dans la critique : imperfectif (trame) vs perfectif (événement clé)",
        explanationFr:
          "Dans une critique, l'imperfectif décrit la trame en cours (opowiadał, grała) tandis que le perfectif marque l'événement résolu et marquant (zapłakali, popełnił). Alterner les deux est la clé d'un récit fluide.",
        examples: [
          { pl: "Reżyser opowiadał historię miłości, a widzowie zapłakali na koniec.", fr: "Le réalisateur racontait une histoire d'amour, et les spectateurs ont fondu en larmes à la fin." },
          { pl: "Główna aktorka grała świetnie, ale scenarzysta popełnił jeden błąd.", fr: "L'actrice principale jouait très bien, mais le scénariste a fait une erreur." }
        ]
      },
      {
        id: "g-59-2",
        title: "Connecteurs d'argumentation : z jednej strony... z drugiej strony, według mnie, mimo że",
        explanationFr:
          "Ces connecteurs structurent une opinion nuancée : z jednej strony... z drugiej strony (d'un côté... de l'autre), według mnie (selon moi), mimo że (bien que) — déjà vu pour la concession, ici appliqué à la critique culturelle.",
        examples: [
          { pl: "Z jednej strony fabuła była ciekawa, z drugiej strony zakończenie mnie zawiodło.", fr: "D'un côté l'intrigue était intéressante, de l'autre la fin m'a déçu." },
          { pl: "Według mnie warto zobaczyć ten film, mimo że jest długi.", fr: "Selon moi, ça vaut la peine de voir ce film, bien qu'il soit long." }
        ]
      }
    ],
    vocabulary: [
      { id: "v-59-rezyser", pl: "reżyser", fr: "le réalisateur", category: "kultura",
        example: { pl: "Ten reżyser jest znany na całym świecie.", fr: "Ce réalisateur est connu dans le monde entier." } },
      { id: "v-59-fabula", pl: "fabuła", fr: "l'intrigue", category: "kultura",
        example: { pl: "Fabuła jest prosta, ale ciekawa.", fr: "L'intrigue est simple mais intéressante." } },
      { id: "v-59-gra-aktorska", pl: "gra aktorska", fr: "le jeu d'acteur", category: "kultura",
        example: { pl: "Gra aktorska była świetna.", fr: "Le jeu d'acteur était excellent." } },
      { id: "v-59-scenariusz", pl: "scenariusz", fr: "le scénario", category: "kultura",
        example: { pl: "Kto napisał scenariusz?", fr: "Qui a écrit le scénario ?" } },
      { id: "v-59-warto-zobaczyc", pl: "warto zobaczyć", fr: "ça vaut la peine de voir", category: "kultura",
        example: { pl: "Ten film naprawdę warto zobaczyć.", fr: "Ce film vaut vraiment la peine d'être vu." } },
      { id: "v-59-wzruszajacy", pl: "wzruszający", fr: "émouvant", category: "description",
        example: { pl: "To był bardzo wzruszający moment.", fr: "C'était un moment très émouvant." } },
      { id: "v-59-recenzja", pl: "recenzja", fr: "la critique (de film)", category: "kultura",
        example: { pl: "Czytam recenzję, zanim kupię bilet.", fr: "Je lis la critique avant d'acheter un billet." } },
      { id: "v-59-nagrodzony", pl: "nagrodzony", fr: "récompensé", category: "description",
        example: { pl: "Film został nagrodzony Oscarem.", fr: "Le film a été récompensé par un Oscar. (+ instrumental)" } }
    ],
    sentences: [
      { id: "s-59-1", pl: "Reżyser opowiadał historię miłości, a widzowie zapłakali na koniec.", fr: "Le réalisateur racontait une histoire d'amour, et les spectateurs ont fondu en larmes à la fin.", grammarFocus: "g-59-1",
        wordBank: ["Reżyser", "opowiadał", "historię", "miłości", "a", "widzowie", "zapłakali", "na", "koniec", "opowiedział", "miłość", "widzów"] },
      { id: "s-59-2", pl: "Główna aktorka grała świetnie, ale scenarzysta popełnił jeden błąd.", fr: "L'actrice principale jouait très bien, mais le scénariste a fait une erreur.", grammarFocus: "g-59-1", clozeWord: "popełnił",
        wordBank: ["Główna", "aktorka", "grała", "świetnie", "ale", "scenarzysta", "popełnił", "jeden", "błąd", "grał", "popełniał", "główny"] },
      { id: "s-59-3", pl: "Z jednej strony fabuła była ciekawa, z drugiej strony zakończenie mnie zawiodło.", fr: "D'un côté l'intrigue était intéressante, de l'autre la fin m'a déçu.", grammarFocus: "g-59-2", clozeWord: "drugiej",
        wordBank: ["Z", "jednej", "strony", "fabuła", "była", "ciekawa", "z", "drugiej", "strony", "zakończenie", "mnie", "zawiodło", "drugą", "byłą", "mi"] },
      { id: "s-59-4", pl: "Według mnie warto zobaczyć ten film, mimo że jest długi.", fr: "Selon moi, ça vaut la peine de voir ce film, bien qu'il soit long.", grammarFocus: "g-59-2", clozeWord: "Według",
        wordBank: ["Według", "mnie", "warto", "zobaczyć", "ten", "film", "mimo", "że", "jest", "długi", "mną", "zobaczy", "długo"] }
    ],
    dialogues: [
      {
        id: "d-59-1",
        title: "En sortant du cinéma",
        lines: [
          { who: "A", pl: "I co, podobał ci się film?", fr: "Alors, le film t'a plu ?" },
          { who: "B", pl: "Z jednej strony tak, bo aktorzy grali świetnie.", fr: "D'un côté oui, parce que les acteurs jouaient très bien." },
          { who: "A", pl: "A z drugiej strony?", fr: "Et de l'autre ?" },
          { who: "B", pl: "Z drugiej strony fabuła była za długa i trochę nudna.", fr: "De l'autre, l'intrigue était trop longue et un peu ennuyeuse.",
            target: true, wordBank: ["Z", "drugiej", "strony", "fabuła", "była", "za", "długa", "i", "trochę", "nudna", "jednej", "długi", "nudny", "był"] }
        ]
      }
    ],
    readings: [
      {
        id: "r-59-1",
        title: "Zimna wojna — recenzja",
        questionLang: "pl",
        paragraphs: [
          "„Zimna wojna” to czarno-biały film z dwa tysiące osiemnastego roku. Wyreżyserował go Paweł Pawlikowski, ten sam reżyser, który kilka lat wcześniej dostał Oscara za „Idę”. Film opowiada historię trudnej miłości, która trwa piętnaście lat.",
          "Akcja zaczyna się po wojnie. Wiktor, pianista, szuka na wsi młodych ludzi do zespołu ludowego. Tam poznaje Zulę, dziewczynę z pięknym głosem i ciemną przeszłością. Zakochują się w sobie, ale żyją w kraju, w którym nie wszystko wolno.",
          "Wiktor ucieka na Zachód, a Zula zostaje. Później spotykają się jeszcze wiele razy: w Berlinie, w Paryżu, w Jugosławii. Razem nie potrafią żyć, ale osobno też nie. Według mnie właśnie to jest w tym filmie najbardziej wzruszające.",
          "Z jednej strony film jest krótki, bo trwa tylko półtorej godziny. Z drugiej strony każda scena jest ważna i nic nie jest przypadkowe. Joanna Kulig gra i śpiewa wspaniale. Jedna piosenka ludowa wraca w filmie kilka razy, za każdym razem w innym stylu.",
          "Czy film ma wady? Niektórzy widzowie mówią, że historia skacze zbyt szybko z roku na rok. Mimo że częściowo się z nimi zgadzam, uważam, że naprawdę warto go zobaczyć. Najlepiej z napisami, żeby posłuchać polskiego języka."
        ],
        questions: [
          { id: "rq-59-1-1", question: "Jaki jest ten film?",
            options: ["Czarno-biały", "Kolorowy i bardzo długi", "Animowany"], answer: "Czarno-biały" },
          { id: "rq-59-1-2", question: "Gdzie Wiktor poznaje Zulę?",
            options: ["Na wsi, kiedy szuka ludzi do zespołu", "W Paryżu, na koncercie", "W Berlinie, w pracy"], answer: "Na wsi, kiedy szuka ludzi do zespołu" },
          { id: "rq-59-1-3", question: "Co jest najbardziej wzruszające według autora?",
            options: ["To, że nie umieją żyć ani razem, ani osobno", "Śmierć rodziców Zuli", "Powrót Wiktora do pracy"], answer: "To, że nie umieją żyć ani razem, ani osobno" },
          { id: "rq-59-1-4", question: "Co wraca w filmie kilka razy?",
            options: ["Piosenka ludowa", "List od matki", "Stary samochód"], answer: "Piosenka ludowa" },
          { id: "rq-59-1-5", question: "Co autor myśli o filmie?",
            options: ["Warto go zobaczyć mimo małych wad", "Jest za długi i nudny", "Lepiej przeczytać książkę"], answer: "Warto go zobaczyć mimo małych wad" }
        ]
      }
    ],
    productions: [
      { id: "p-59-1", prompt: "Traduis : « Selon moi, le film était trop long. »",
        answers: ["Według mnie film był za długi.", "Według mnie ten film był za długi.", "Według mnie film był zbyt długi.", "Według mnie ten film był zbyt długi."],
        grammarFocus: "g-59-2", hint: "według + génitif du pronom : mnie" },
      { id: "p-59-2", prompt: "Traduis : « L'actrice jouait très bien. »",
        answers: ["Aktorka grała bardzo dobrze.", "Aktorka bardzo dobrze grała.", "Aktorka grała świetnie.", "Aktorka świetnie grała."],
        grammarFocus: "g-59-1", hint: "la trame : l'imperfectif grać" },
      { id: "p-59-3", prompt: "Traduis : « Ça vaut la peine de voir ce film, bien qu'il soit long. »",
        answers: ["Warto zobaczyć ten film, mimo że jest długi.", "Warto zobaczyć ten film, chociaż jest długi.", "Ten film warto zobaczyć, mimo że jest długi.", "Ten film warto zobaczyć, chociaż jest długi.", "Warto obejrzeć ten film, mimo że jest długi."],
        grammarFocus: "g-59-2", hint: "warto + infinitif, puis mimo że" }
    ]
  },

  /* ========== Géographie de la Pologne ======= */
  {
    id: "lesson-62",
    order: 71,
    title: "Geografia Polski — Géographie de la Pologne",
    theme: "géographie",
    mascotIntro:
      "En route pour un tour de Pologne ! Découvre ses fleuves, ses montagnes et ses régions. 🗺️",
    grammarNotes: [
      {
        id: "g-62-1",
        title: "Points cardinaux et frontières : na północy/południu/wschodzie/zachodzie, graniczyć z",
        explanationFr:
          "Pour situer un lieu, on utilise na + locatif avec les points cardinaux : na północy (au nord), na południu (au sud), na wschodzie (à l'est), na zachodzie (à l'ouest). Pour dire qu'un pays est frontalier d'un autre, on retrouve graniczyć z + instrumental, déjà vu pour « avec ».",
        examples: [
          { pl: "Kraków leży na południu Polski.", fr: "Cracovie se trouve dans le sud de la Pologne." },
          { pl: "Polska graniczy z Niemcami na zachodzie.", fr: "La Pologne est frontalière de l'Allemagne à l'ouest." }
        ]
      },
      {
        id: "g-62-2",
        title: "Superlatif appliqué à la géographie : najdłuższy, najwyższy, największy",
        explanationFr:
          "Rappel du superlatif (naj- + comparatif, déjà vu) : najdłuższa rzeka (le plus long fleuve), najwyższa góra (la plus haute montagne), największe miasto (la plus grande ville). L'adjectif s'accorde toujours avec le nom qu'il décrit.",
        examples: [
          { pl: "Wisła jest najdłuższą rzeką w Polsce.", fr: "La Vistule est le plus long fleuve de Pologne." },
          { pl: "Warszawa jest największym miastem w kraju.", fr: "Varsovie est la plus grande ville du pays." }
        ]
      }
    ],
    vocabulary: [
      { id: "v-62-granica", pl: "granica", fr: "la frontière", category: "géographie",
        example: { pl: "Mieszkamy blisko granicy.", fr: "Nous habitons près de la frontière." } },
      { id: "v-62-rzeka", pl: "rzeka", fr: "le fleuve, la rivière", category: "géographie",
        example: { pl: "Ta rzeka płynie przez Kraków.", fr: "Cette rivière traverse Cracovie." } },
      { id: "v-62-gora", pl: "góra", fr: "la montagne", category: "géographie",
        example: { pl: "Rysy to najwyższa góra w Polsce.", fr: "Le Rysy est la plus haute montagne de Pologne." } },
      { id: "v-62-wybrzeze", pl: "wybrzeże", fr: "le littoral, la côte", category: "géographie",
        example: { pl: "Latem na wybrzeżu jest dużo turystów.", fr: "En été, il y a beaucoup de touristes sur le littoral." } },
      { id: "v-62-stolica", pl: "stolica", fr: "la capitale", category: "géographie",
        example: { pl: "Stolicą Polski jest Warszawa.", fr: "La capitale de la Pologne est Varsovie." } },
      { id: "v-62-region", pl: "region", fr: "la région", category: "géographie",
        example: { pl: "Każdy region ma swoją kuchnię.", fr: "Chaque région a sa cuisine." } },
      { id: "v-62-nizina", pl: "nizina", fr: "la plaine", category: "géographie",
        example: { pl: "Mazowsze to wielka nizina.", fr: "La Mazovie est une grande plaine." } },
      { id: "v-62-pojezierze", pl: "pojezierze", fr: "la région des lacs", category: "géographie",
        example: { pl: "Pojezierze Mazurskie jest idealne na żagle.", fr: "La région des lacs de Mazurie est idéale pour la voile." } },
      { id: "v-62-gesto-zaludniony", pl: "gęsto zaludniony", fr: "densément peuplé", category: "description",
        example: { pl: "Śląsk jest gęsto zaludniony.", fr: "La Silésie est densément peuplée." } }
    ],
    sentences: [
      { id: "s-62-1", pl: "Wisła jest najdłuższą rzeką w Polsce.", fr: "La Vistule est le plus long fleuve de Pologne.", grammarFocus: "g-62-2",
        wordBank: ["Wisła", "jest", "najdłuższą", "rzeką", "w", "Polsce", "najdłuższa", "rzeka", "dłuższą"] },
      { id: "s-62-2", pl: "Polska graniczy z Niemcami na zachodzie.", fr: "La Pologne est frontalière de l'Allemagne à l'ouest.", grammarFocus: "g-62-1", clozeWord: "Niemcami",
        wordBank: ["Polska", "graniczy", "z", "Niemcami", "na", "zachodzie", "Niemcy", "Niemiec", "zachód"] },
      { id: "s-62-3", pl: "Tatry są najwyższymi górami w Polsce.", fr: "Les Tatras sont les montagnes les plus hautes de Pologne.", grammarFocus: "g-62-2",
        wordBank: ["Tatry", "są", "najwyższymi", "górami", "w", "Polsce", "najwyższe", "góry", "wysokimi"] },
      { id: "s-62-4", pl: "Na północy kraju leży wybrzeże Bałtyku.", fr: "Dans le nord du pays se trouve le littoral de la Baltique.", grammarFocus: "g-62-1", clozeWord: "północy",
        wordBank: ["Na", "północy", "kraju", "leży", "wybrzeże", "Bałtyku", "północ", "kraj", "Bałtyk"] }
    ],
    dialogues: [
      {
        id: "d-62-1",
        title: "Où partir en vacances ?",
        lines: [
          { who: "A", pl: "Gdzie jedziesz na wakacje: w góry czy nad morze?", fr: "Où pars-tu en vacances : à la montagne ou à la mer ?" },
          { who: "B", pl: "Jadę w Tatry, na południe Polski.", fr: "Je vais dans les Tatras, dans le sud de la Pologne." },
          { who: "A", pl: "Czy to najwyższe góry w Polsce?", fr: "Ce sont les plus hautes montagnes de Pologne ?" },
          { who: "B", pl: "Tak, i leżą na granicy ze Słowacją.", fr: "Oui, et elles se trouvent à la frontière avec la Slovaquie.",
            target: true, wordBank: ["Tak", "i", "leżą", "na", "granicy", "ze", "Słowacją", "Słowacja", "granica", "leży", "do"] }
        ]
      }
    ],
    readings: [
      {
        id: "r-62-1",
        title: "Od gór do morza",
        questionLang: "pl",
        paragraphs: [
          "Polska leży w środkowej Europie i ma siedmiu sąsiadów. Na zachodzie graniczy z Niemcami, na południu z Czechami i Słowacją, na wschodzie z Ukrainą i Białorusią, a na północnym wschodzie z Litwą i Rosją. Na północy kraj kończy się nad Bałtykiem.",
          "Większość kraju to niziny. Może właśnie dlatego sama nazwa Polski pochodzi od słowa pole. Góry są tylko na południu. Najwyższe z nich to Tatry, a ich najwyższy polski szczyt, Rysy, ma prawie dwa i pół tysiąca metrów.",
          "Najdłuższa rzeka, Wisła, płynie z południa na północ. Zaczyna się w górach, mija Kraków, Warszawę i Toruń, a potem wpada do morza niedaleko Gdańska. Ma ponad tysiąc kilometrów i często mówi się o niej: królowa polskich rzek.",
          "Na północnym wschodzie znajdują się Mazury, czyli kraina tysiąca jezior. W rzeczywistości jest ich ponad dwa tysiące. Latem ludzie pływają tam na żaglówkach, łowią ryby i śpią pod namiotem. Zimą jeziora często zamarzają.",
          "Warto też pojechać na wschód, do Białowieży. To jeden z ostatnich pierwotnych lasów w Europie i dom żubrów. Te wielkie zwierzęta prawie zniknęły sto lat temu, ale dzięki ludziom wróciły do lasu. Dzisiaj są jednym z symboli Polski."
        ],
        questions: [
          { id: "rq-62-1-1", question: "Ilu sąsiadów ma Polska?",
            options: ["Siedmiu", "Pięciu", "Dziewięciu"], answer: "Siedmiu" },
          { id: "rq-62-1-2", question: "Od jakiego słowa pochodzi nazwa Polski?",
            options: ["Od słowa pole", "Od słowa góra", "Od słowa morze"], answer: "Od słowa pole" },
          { id: "rq-62-1-3", question: "W którym kierunku płynie Wisła?",
            options: ["Z południa na północ", "Z północy na południe", "Ze wschodu na zachód"], answer: "Z południa na północ" },
          { id: "rq-62-1-4", question: "Co ludzie robią latem na Mazurach?",
            options: ["Pływają na żaglówkach", "Jeżdżą na nartach", "Szukają żubrów"], answer: "Pływają na żaglówkach" },
          { id: "rq-62-1-5", question: "Co się stało z żubrami?",
            options: ["Prawie zniknęły, ale wróciły", "Zniknęły na zawsze", "Przeniosły się w góry"], answer: "Prawie zniknęły, ale wróciły" }
        ]
      }
    ],
    productions: [
      { id: "p-62-1", prompt: "Traduis : « Varsovie est la plus grande ville de Pologne. »",
        answers: ["Warszawa jest największym miastem w Polsce.", "Warszawa to największe miasto w Polsce.", "Warszawa jest największym miastem Polski.", "Warszawa to największe miasto Polski."],
        grammarFocus: "g-62-2", hint: "jest + instrumental, ou to + nominatif" },
      { id: "p-62-2", prompt: "Traduis : « Gdańsk se trouve dans le nord de la Pologne. »",
        answers: ["Gdańsk leży na północy Polski.", "Gdańsk jest na północy Polski.", "Gdańsk znajduje się na północy Polski."],
        grammarFocus: "g-62-1", hint: "na + locatif : północ → północy" },
      { id: "p-62-3", prompt: "Traduis : « La Pologne est frontalière de l'Ukraine. »",
        answers: ["Polska graniczy z Ukrainą."],
        grammarFocus: "g-62-1", hint: "graniczyć z + instrumental" }
    ]
  },

  /* ========== Histoire de la Pologne ======= */
  {
    id: "lesson-63",
    order: 72,
    title: "Krótka historia Polski — Petite histoire de la Pologne",
    theme: "histoire",
    mascotIntro:
      "Remontons le temps : quelques grandes dates de l'histoire polonaise, racontées simplement. 📜",
    grammarNotes: [
      {
        id: "g-63-1",
        title: "Connecteurs chronologiques d'un récit historique : najpierw, potem, w końcu",
        explanationFr:
          "Rappel des connecteurs de récit déjà vus : najpierw (d'abord), potem (ensuite), w końcu (finalement). Ils structurent une chronologie sans avoir besoin de dates précises déclinées.",
        examples: [
          { pl: "Najpierw Polska była podzielona między trzy mocarstwa.", fr: "D'abord, la Pologne a été partagée entre trois puissances." },
          { pl: "Potem, po pierwszej wojnie światowej, kraj odzyskał niepodległość.", fr: "Ensuite, après la Première Guerre mondiale, le pays a recouvré son indépendance." }
        ]
      },
      {
        id: "g-63-2",
        title: "Prépositions de temps historique : podczas + génitif, po + locatif",
        explanationFr:
          "podczas (pendant) gouverne le génitif, comme dla ou u déjà connus : podczas wojny. po (après) gouverne le locatif : po wojnie, po upadku. Elles permettent de situer un événement dans une période historique.",
        examples: [
          { pl: "Podczas drugiej wojny światowej Polska bardzo ucierpiała.", fr: "Pendant la Seconde Guerre mondiale, la Pologne a beaucoup souffert." },
          { pl: "Po wojnie kraj musiał się odbudować.", fr: "Après la guerre, le pays a dû se reconstruire." }
        ]
      }
    ],
    vocabulary: [
      { id: "v-63-wiek", pl: "wiek", fr: "le siècle", category: "histoire",
        example: { pl: "To było w dziewiętnastym wieku.", fr: "C'était au dix-neuvième siècle." } },
      { id: "v-63-powstanie", pl: "powstanie", fr: "le soulèvement, l'insurrection", category: "histoire",
        example: { pl: "Powstanie trwało sześćdziesiąt trzy dni.", fr: "L'insurrection a duré soixante-trois jours." } },
      { id: "v-63-niepodleglosc", pl: "niepodległość", fr: "l'indépendance", category: "histoire",
        example: { pl: "Polska odzyskała niepodległość w listopadzie.", fr: "La Pologne a recouvré son indépendance en novembre." } },
      { id: "v-63-wojna", pl: "wojna", fr: "la guerre", category: "histoire",
        example: { pl: "Dziadek nie lubi mówić o wojnie.", fr: "Grand-père n'aime pas parler de la guerre." } },
      { id: "v-63-mocarstwo", pl: "mocarstwo", fr: "la puissance (état)", category: "histoire",
        example: { pl: "Rosja była wtedy mocarstwem.", fr: "La Russie était alors une puissance." } },
      { id: "v-63-podzielony", pl: "podzielony", fr: "partagé, divisé", category: "description",
        example: { pl: "Kraj był podzielony na trzy części.", fr: "Le pays était divisé en trois parties." } },
      { id: "v-63-odzyskac", pl: "odzyskać", fr: "recouvrer, récupérer", category: "histoire",
        example: { pl: "Chcę odzyskać moje pieniądze.", fr: "Je veux récupérer mon argent. (+ accusatif)" } },
      { id: "v-63-upadek", pl: "upadek", fr: "la chute", category: "histoire",
        example: { pl: "Pamiętam upadek muru w Berlinie.", fr: "Je me souviens de la chute du mur de Berlin." } },
      { id: "v-63-wstapic-do", pl: "wstąpić do", fr: "adhérer à", category: "histoire",
        example: { pl: "Mój brat chce wstąpić do wojska.", fr: "Mon frère veut entrer dans l'armée. (+ génitif)" } }
    ],
    sentences: [
      { id: "s-63-1", pl: "Najpierw Polska była podzielona między trzy mocarstwa.", fr: "D'abord, la Pologne a été partagée entre trois puissances.", grammarFocus: "g-63-1", clozeWord: "Najpierw",
        wordBank: ["Najpierw", "Polska", "była", "podzielona", "między", "trzy", "mocarstwa", "podzielony", "mocarstw", "potem"] },
      { id: "s-63-2", pl: "Potem, po pierwszej wojnie światowej, kraj odzyskał niepodległość.", fr: "Ensuite, après la Première Guerre mondiale, le pays a recouvré son indépendance.", grammarFocus: "g-63-1", clozeWord: "Potem",
        wordBank: ["Potem", "po", "pierwszej", "wojnie", "światowej", "kraj", "odzyskał", "niepodległość", "wojna", "pierwszą", "odzyskała"] },
      { id: "s-63-3", pl: "Podczas drugiej wojny światowej Polska bardzo ucierpiała.", fr: "Pendant la Seconde Guerre mondiale, la Pologne a beaucoup souffert.", grammarFocus: "g-63-2", clozeWord: "Podczas",
        wordBank: ["Podczas", "drugiej", "wojny", "światowej", "Polska", "bardzo", "ucierpiała", "druga", "wojna", "ucierpiał"] },
      { id: "s-63-4", pl: "W końcu, po upadku komunizmu, kraj wstąpił do Unii Europejskiej.", fr: "Finalement, après la chute du communisme, le pays a rejoint l'Union européenne.", grammarFocus: "g-63-2", clozeWord: "upadku",
        wordBank: ["W", "końcu", "po", "upadku", "komunizmu", "kraj", "wstąpił", "do", "Unii", "Europejskiej", "upadek", "komunizm", "Unia", "wstąpiła"] }
    ],
    dialogues: [
      {
        id: "d-63-1",
        title: "Au musée",
        lines: [
          { who: "A", pl: "Od kiedy Polska jest niepodległa?", fr: "Depuis quand la Pologne est-elle indépendante ?" },
          { who: "B", pl: "Od tysiąc dziewięćset osiemnastego roku.", fr: "Depuis 1918." },
          { who: "A", pl: "A co było wcześniej?", fr: "Et qu'y avait-il avant ?" },
          { who: "B", pl: "Przez ponad sto lat Polski nie było na mapie.", fr: "Pendant plus de cent ans, la Pologne n'était pas sur la carte.",
            target: true, wordBank: ["Przez", "ponad", "sto", "lat", "Polski", "nie", "było", "na", "mapie", "Polska", "była", "mapa", "rok"] }
        ]
      }
    ],
    readings: [
      {
        id: "r-63-1",
        title: "Tysiąc lat w pięciu minutach",
        questionLang: "pl",
        paragraphs: [
          "Historia Polski zaczyna się w dziesiątym wieku. W dziewięćset sześćdziesiątym szóstym roku książę Mieszko przyjął chrzest i jego kraj wszedł do chrześcijańskiej Europy. Jego syn, Bolesław Chrobry, został pierwszym królem Polski.",
          "W szesnastym wieku Polska razem z Litwą była jednym z największych państw w Europie. Przez wiele lat żyli tam obok siebie Polacy, Litwini, Żydzi, Niemcy i Ukraińcy. Ten okres nazywa się złotym wiekiem. Potem jednak przyszły wojny i kraj był coraz słabszy.",
          "Pod koniec osiemnastego wieku trzy mocarstwa, czyli Rosja, Prusy i Austria, podzieliły Polskę między siebie. Państwo zniknęło z mapy na sto dwadzieścia trzy lata. Polacy organizowali powstania, ale przede wszystkim dalej mówili, pisali i śpiewali po polsku.",
          "Po pierwszej wojnie światowej, jedenastego listopada tysiąc dziewięćset osiemnastego roku, kraj odzyskał niepodległość. Wolność trwała tylko dwadzieścia lat. Podczas drugiej wojny światowej zginęło prawie sześć milionów obywateli Polski, a Warszawa została zniszczona.",
          "Po wojnie w Polsce rządzili komuniści. W latach osiemdziesiątych powstała Solidarność, wielki ruch robotników. W osiemdziesiątym dziewiątym roku odbyły się częściowo wolne wybory i komunizm upadł. Piętnaście lat później Polska wstąpiła do Unii Europejskiej, a dziś należy do jej największych krajów."
        ],
        questions: [
          { id: "rq-63-1-1", question: "Kto był pierwszym królem Polski?",
            options: ["Bolesław Chrobry", "Mieszko", "Książę Litwy"], answer: "Bolesław Chrobry" },
          { id: "rq-63-1-2", question: "Który wiek nazywa się złotym?",
            options: ["Szesnasty", "Dziesiąty", "Osiemnasty"], answer: "Szesnasty" },
          { id: "rq-63-1-3", question: "Jak długo Polski nie było na mapie?",
            options: ["Sto dwadzieścia trzy lata", "Dwadzieścia lat", "Trzysta lat"], answer: "Sto dwadzieścia trzy lata" },
          { id: "rq-63-1-4", question: "Kiedy Polska odzyskała niepodległość?",
            options: ["Po pierwszej wojnie światowej", "Podczas drugiej wojny światowej", "W osiemnastym wieku"], answer: "Po pierwszej wojnie światowej" },
          { id: "rq-63-1-5", question: "Czym była Solidarność?",
            options: ["Wielkim ruchem robotników", "Partią komunistyczną", "Umową z Litwą"], answer: "Wielkim ruchem robotników" }
        ]
      }
    ],
    productions: [
      { id: "p-63-1", prompt: "Traduis : « Pendant la guerre, ils habitaient à Varsovie. »",
        answers: ["Podczas wojny mieszkali w Warszawie.", "Podczas wojny oni mieszkali w Warszawie.", "W czasie wojny mieszkali w Warszawie.", "Mieszkali w Warszawie podczas wojny."],
        grammarFocus: "g-63-2", hint: "podczas + génitif" },
      { id: "p-63-2", prompt: "Traduis : « Après la guerre, le pays était pauvre. » (pauvre = biedny)",
        answers: ["Po wojnie kraj był biedny.", "Kraj był biedny po wojnie."],
        grammarFocus: "g-63-2", hint: "po + locatif : wojna → wojnie" },
      { id: "p-63-3", prompt: "Traduis : « Finalement, la Pologne a recouvré son indépendance. »",
        answers: ["W końcu Polska odzyskała niepodległość.", "Polska w końcu odzyskała niepodległość.", "Wreszcie Polska odzyskała niepodległość."],
        grammarFocus: "g-63-1", hint: "w końcu, puis odzyskać au féminin" }
    ]
  },

  /* ========== Politique et institutions ======= */
  {
    id: "lesson-64",
    order: 73,
    title: "Polityka i instytucje — Politique et institutions",
    theme: "politique",
    mascotIntro:
      "Comment fonctionne la Pologne ? Président, Sejm, élections : le vocabulaire de la vie civique. 🏛️",
    grammarNotes: [
      {
        id: "g-64-1",
        title: "Exprimer une opinion civique : uważam, że / moim zdaniem",
        explanationFr:
          "Rappel des complétives en że et de l'opinion nuancée : uważam, że... (je pense que...), moim zdaniem... (selon moi...). Utile pour parler d'institutions sans prendre parti.",
        examples: [
          { pl: "Uważam, że każdy obywatel powinien głosować.", fr: "Je pense que chaque citoyen devrait voter." },
          { pl: "Moim zdaniem wybory są bardzo ważne dla demokracji.", fr: "Selon moi, les élections sont très importantes pour la démocratie." }
        ]
      },
      {
        id: "g-64-2",
        title: "Cause et but appliqués à la vie civique : ponieważ, żeby",
        explanationFr:
          "Rappel de la cause (ponieważ) et du but (żeby) pour expliquer une démarche citoyenne, de façon factuelle et neutre.",
        examples: [
          { pl: "Wielu ludzi głosuje, ponieważ chce mieć wpływ na przyszłość kraju.", fr: "Beaucoup de gens votent parce qu'ils veulent avoir une influence sur l'avenir du pays." },
          { pl: "Rząd wprowadza nowe prawo, żeby pomóc obywatelom.", fr: "Le gouvernement introduit une nouvelle loi pour aider les citoyens." }
        ]
      }
    ],
    vocabulary: [
      { id: "v-64-prezydent", pl: "prezydent", fr: "le président", category: "politique",
        example: { pl: "Prezydent mieszka w Warszawie.", fr: "Le président habite à Varsovie." } },
      { id: "v-64-premier", pl: "premier", fr: "le premier ministre", category: "politique",
        example: { pl: "Premier odpowiada na pytania.", fr: "Le premier ministre répond aux questions." } },
      { id: "v-64-sejm", pl: "Sejm", fr: "la chambre basse du parlement polonais", category: "politique",
        example: { pl: "Sejm ma czterystu sześćdziesięciu posłów.", fr: "La Diète compte 460 députés." } },
      { id: "v-64-wybory", pl: "wybory", fr: "les élections", category: "politique",
        example: { pl: "Wybory są w niedzielę.", fr: "Les élections ont lieu dimanche." } },
      { id: "v-64-glosowac", pl: "głosować", fr: "voter", category: "politique",
        example: { pl: "Głosuję na tę partię.", fr: "Je vote pour ce parti. (głosować na + accusatif)" } },
      { id: "v-64-obywatel", pl: "obywatel", fr: "le citoyen", category: "politique",
        example: { pl: "Jestem obywatelem Francji.", fr: "Je suis citoyen français." } },
      { id: "v-64-partia", pl: "partia", fr: "le parti (politique)", category: "politique",
        example: { pl: "Ta partia ma wielu młodych członków.", fr: "Ce parti a beaucoup de jeunes membres." } },
      { id: "v-64-demokracja", pl: "demokracja", fr: "la démocratie", category: "politique",
        example: { pl: "Demokracja wymaga cierpliwości.", fr: "La démocratie demande de la patience." } },
      { id: "v-64-rzad", pl: "rząd", fr: "le gouvernement", category: "politique",
        example: { pl: "Rząd zmienił prawo.", fr: "Le gouvernement a modifié la loi." } }
    ],
    sentences: [
      { id: "s-64-1", pl: "Uważam, że każdy obywatel powinien głosować.", fr: "Je pense que chaque citoyen devrait voter.", grammarFocus: "g-64-1", clozeWord: "Uważam", clozeAccept: ["Myślę", "Sądzę"],
        wordBank: ["Uważam", "że", "każdy", "obywatel", "powinien", "głosować", "każdego", "powinni", "głosuje"] },
      { id: "s-64-2", pl: "Moim zdaniem wybory są bardzo ważne dla demokracji.", fr: "Selon moi, les élections sont très importantes pour la démocratie.", grammarFocus: "g-64-1", clozeWord: "zdaniem",
        wordBank: ["Moim", "zdaniem", "wybory", "są", "bardzo", "ważne", "dla", "demokracji", "zdanie", "ważny", "demokracja"] },
      { id: "s-64-3", pl: "Wielu ludzi głosuje, ponieważ chce mieć wpływ na przyszłość kraju.", fr: "Beaucoup de gens votent parce qu'ils veulent avoir une influence sur l'avenir du pays.", grammarFocus: "g-64-2", clozeWord: "ponieważ", clozeAccept: ["bo"],
        wordBank: ["Wielu", "ludzi", "głosuje", "ponieważ", "chce", "mieć", "wpływ", "na", "przyszłość", "kraju", "głosują", "chcą", "przyszłości"] },
      { id: "s-64-4", pl: "Rząd wprowadza nowe prawo, żeby pomóc obywatelom.", fr: "Le gouvernement introduit une nouvelle loi pour aider les citoyens.", grammarFocus: "g-64-2", clozeWord: "żeby", clozeAccept: ["by", "aby"],
        wordBank: ["Rząd", "wprowadza", "nowe", "prawo", "żeby", "pomóc", "obywatelom", "nowy", "pomoże", "obywatele"] }
    ],
    dialogues: [
      {
        id: "d-64-1",
        title: "Dimanche d'élections",
        lines: [
          { who: "A", pl: "Idziesz dzisiaj głosować?", fr: "Tu vas voter aujourd'hui ?" },
          { who: "B", pl: "Jeszcze nie wiem. Mój głos nic nie zmieni.", fr: "Je ne sais pas encore. Ma voix ne changera rien." },
          { who: "A", pl: "Moim zdaniem każdy głos jest ważny.", fr: "À mon avis, chaque voix compte." },
          { who: "B", pl: "Może masz rację. Pójdę, żeby nie żałować.", fr: "Tu as peut-être raison. J'irai, pour ne pas regretter.",
            target: true, wordBank: ["Może", "masz", "rację", "Pójdę", "żeby", "nie", "żałować", "racja", "żebym", "idę", "mam"] }
        ]
      }
    ],
    readings: [
      {
        id: "r-64-1",
        title: "Jak działa polska demokracja",
        questionLang: "pl",
        paragraphs: [
          "Polska jest republiką. Na czele państwa stoi prezydent, którego obywatele wybierają co pięć lat. Jedna osoba może być prezydentem najwyżej dwa razy. Prezydent reprezentuje kraj za granicą i podpisuje ustawy, ale na co dzień krajem rządzi ktoś inny.",
          "Tym kimś jest premier, czyli szef rządu. Razem z ministrami decyduje o szkołach, szpitalach, drogach i podatkach. Zazwyczaj premierem zostaje polityk z partii, która wygrała wybory do parlamentu, albo ktoś, kogo popiera kilka partii razem.",
          "Parlament ma dwie części: Sejm i Senat. W Sejmie zasiada czterystu sześćdziesięciu posłów, a w Senacie stu senatorów. Posłowie dyskutują, kłócą się i głosują nad nowymi ustawami. Obrady można oglądać w internecie i czasami są ciekawsze niż serial.",
          "Głosować może każdy obywatel, który skończył osiemnaście lat. Wybory zawsze odbywają się w dzień wolny od pracy, najczęściej w niedzielę. W wielu małych miejscowościach lokal wyborczy jest w szkole, więc dzieci często wiedzą lepiej niż dorośli, gdzie trzeba iść.",
          "Od północy z piątku na sobotę aż do końca głosowania obowiązuje cisza wyborcza. W tym czasie nie wolno publikować sondaży ani namawiać innych do głosowania na konkretną osobę. Niektórzy mówią żartem, że to najspokojniejsze godziny w całym roku."
        ],
        questions: [
          { id: "rq-64-1-1", question: "Co ile lat Polacy wybierają prezydenta?",
            options: ["Co pięć lat", "Co cztery lata", "Co siedem lat"], answer: "Co pięć lat" },
          { id: "rq-64-1-2", question: "Kto rządzi krajem na co dzień?",
            options: ["Premier i ministrowie", "Prezydent", "Senat"], answer: "Premier i ministrowie" },
          { id: "rq-64-1-3", question: "Ilu posłów jest w Sejmie?",
            options: ["Czterystu sześćdziesięciu", "Stu", "Pięciuset"], answer: "Czterystu sześćdziesięciu" },
          { id: "rq-64-1-4", question: "Kto może głosować?",
            options: ["Obywatel, który skończył osiemnaście lat", "Każdy, kto mieszka w Polsce", "Tylko członkowie partii"], answer: "Obywatel, który skończył osiemnaście lat" },
          { id: "rq-64-1-5", question: "Czego nie wolno robić podczas ciszy wyborczej?",
            options: ["Publikować sondaży", "Rozmawiać w domu", "Oglądać telewizji"], answer: "Publikować sondaży" }
        ]
      }
    ],
    productions: [
      { id: "p-64-1", prompt: "Traduis : « Je pense que les élections sont importantes. »",
        answers: ["Uważam, że wybory są ważne.", "Myślę, że wybory są ważne.", "Sądzę, że wybory są ważne."],
        grammarFocus: "g-64-1", hint: "uważam, że…" },
      { id: "p-64-2", prompt: "Traduis : « Je vote parce que je veux aider le pays. »",
        answers: ["Głosuję, ponieważ chcę pomóc krajowi.", "Głosuję, bo chcę pomóc krajowi.", "Głosuję, ponieważ chcę pomagać krajowi.", "Głosuję, bo chcę pomagać krajowi."],
        grammarFocus: "g-64-2", hint: "ponieważ ; pomóc + datif : krajowi" },
      { id: "p-64-3", prompt: "Traduis : « Selon moi, le président a raison. »",
        answers: ["Moim zdaniem prezydent ma rację.", "Według mnie prezydent ma rację."],
        grammarFocus: "g-64-1", hint: "moim zdaniem ; mieć rację" }
    ]
  },

  /* ========== Fêtes et traditions religieuses ======= */
  {
    id: "lesson-65",
    order: 74,
    title: "Święta i tradycje religijne — Fêtes et traditions religieuses",
    theme: "religion",
    mascotIntro:
      "Wigilia, Wielkanoc et bien d'autres traditions : découvre les fêtes qui rythment l'année polonaise. 🕯️",
    grammarNotes: [
      {
        id: "g-65-1",
        title: "Fêtes et souhaits : obchodzić + accusatif, życzyć + datif/génitif",
        explanationFr:
          "obchodzić (célébrer une fête) prend un complément à l'accusatif (obchodzić Wigilię). Rappel de życzyć + datif + génitif pour les souhaits : życzymy sobie wesołych świąt.",
        examples: [
          { pl: "Polacy obchodzą Wigilię dwudziestego czwartego grudnia.", fr: "Les Polonais célèbrent le réveillon de Noël le 24 décembre." },
          { pl: "Życzymy sobie wesołych świąt i zdrowia.", fr: "Nous nous souhaitons un joyeux Noël et la santé." }
        ]
      },
      {
        id: "g-65-2",
        title: "Respecter la diversité des croyances : mimo że, niezależnie od + génitif",
        explanationFr:
          "Rappel de la concession (mimo że) et de od + génitif (déjà vu dans le comparatif) pour évoquer respectueusement la diversité religieuse, sans jugement.",
        examples: [
          { pl: "Mimo że nie wszyscy są wierzący, wielu obchodzi te święta jako tradycję rodzinną.", fr: "Bien que tout le monde ne soit pas croyant, beaucoup célèbrent ces fêtes comme une tradition familiale." },
          { pl: "Niezależnie od wiary, Wigilia jest ważna dla wielu polskich rodzin.", fr: "Indépendamment de la croyance, le réveillon de Noël est important pour de nombreuses familles polonaises." }
        ]
      }
    ],
    vocabulary: [
      { id: "v-65-wigilia", pl: "Wigilia", fr: "le réveillon de Noël", category: "religion",
        example: { pl: "W Wigilię jemy barszcz i karpia.", fr: "Au réveillon, nous mangeons du bortsch et de la carpe." } },
      { id: "v-65-wielkanoc", pl: "Wielkanoc", fr: "Pâques", category: "religion",
        example: { pl: "Na Wielkanoc malujemy jajka.", fr: "À Pâques, nous peignons des œufs." } },
      { id: "v-65-boze-narodzenie", pl: "Boże Narodzenie", fr: "Noël", category: "religion",
        example: { pl: "Boże Narodzenie spędzamy u rodziców.", fr: "Nous passons Noël chez mes parents." } },
      { id: "v-65-kosciol", pl: "kościół", fr: "l'église", category: "religion",
        example: { pl: "Ten kościół ma pięćset lat.", fr: "Cette église a cinq cents ans." } },
      { id: "v-65-tradycja", pl: "tradycja", fr: "la tradition", category: "religion",
        example: { pl: "To stara rodzinna tradycja.", fr: "C'est une vieille tradition familiale." } },
      { id: "v-65-oplatek", pl: "opłatek", fr: "le pain azyme partagé à Noël", category: "religion",
        example: { pl: "Dzielimy się opłatkiem.", fr: "Nous partageons le pain azyme. (dzielić się + instrumental)" } },
      { id: "v-65-wierzacy", pl: "wierzący", fr: "croyant", category: "description",
        example: { pl: "Moja babcia jest bardzo wierząca.", fr: "Ma grand-mère est très croyante." } },
      { id: "v-65-obchodzic", pl: "obchodzić", fr: "célébrer (une fête)", category: "religion",
        example: { pl: "Obchodzimy dzisiaj urodziny mamy.", fr: "Nous fêtons aujourd'hui l'anniversaire de maman." } }
    ],
    sentences: [
      { id: "s-65-1", pl: "Polacy obchodzą Wigilię dwudziestego czwartego grudnia.", fr: "Les Polonais célèbrent le réveillon de Noël le 24 décembre.", grammarFocus: "g-65-1", clozeWord: "Wigilię",
        wordBank: ["Polacy", "obchodzą", "Wigilię", "dwudziestego", "czwartego", "grudnia", "Wigilia", "dwudziesty", "czwarty", "grudzień"] },
      { id: "s-65-2", pl: "Życzymy sobie wesołych świąt i zdrowia.", fr: "Nous nous souhaitons un joyeux Noël et la santé.", grammarFocus: "g-65-1",
        wordBank: ["Życzymy", "sobie", "wesołych", "świąt", "i", "zdrowia", "wesołe", "święta", "zdrowie"] },
      { id: "s-65-3", pl: "Mimo że nie wszyscy są wierzący, wielu obchodzi te święta jako tradycję rodzinną.", fr: "Bien que tout le monde ne soit pas croyant, beaucoup célèbrent ces fêtes comme une tradition familiale.", grammarFocus: "g-65-2", clozeWord: "Mimo",
        wordBank: ["Mimo", "że", "nie", "wszyscy", "są", "wierzący", "wielu", "obchodzi", "te", "święta", "jako", "tradycję", "rodzinną", "obchodzą", "rodzinna", "wierzących"] },
      { id: "s-65-4", pl: "Niezależnie od wiary, Wigilia jest ważna dla wielu polskich rodzin.", fr: "Indépendamment de la croyance, le réveillon de Noël est important pour de nombreuses familles polonaises.", grammarFocus: "g-65-2", clozeWord: "wiary",
        wordBank: ["Niezależnie", "od", "wiary", "Wigilia", "jest", "ważna", "dla", "wielu", "polskich", "rodzin", "wiara", "rodziny", "ważny"] }
    ],
    dialogues: [
      {
        id: "d-65-1",
        title: "Une assiette en plus",
        lines: [
          { who: "A", pl: "Dlaczego na stole jest jeden talerz więcej?", fr: "Pourquoi y a-t-il une assiette de plus sur la table ?" },
          { who: "B", pl: "To dla niespodziewanego gościa. Taka tradycja.", fr: "C'est pour l'invité inattendu. C'est la tradition." },
          { who: "A", pl: "A co robimy najpierw?", fr: "Et que fait-on en premier ?" },
          { who: "B", pl: "Najpierw dzielimy się opłatkiem i składamy sobie życzenia.", fr: "D'abord, on partage le pain azyme et on échange des vœux.",
            target: true, wordBank: ["Najpierw", "dzielimy", "się", "opłatkiem", "i", "składamy", "sobie", "życzenia", "opłatek", "dzielę", "życzeń", "siebie"] }
        ]
      }
    ],
    readings: [
      {
        id: "r-65-1",
        title: "Wigilia u państwa Kowalskich",
        questionLang: "pl",
        paragraphs: [
          "Dwudziestego czwartego grudnia w domu państwa Kowalskich nikt nie siedzi bezczynnie. Pani Ewa gotuje barszcz, jej mąż Piotr smaży karpia, a dzieci ubierają choinkę. Cały dom pachnie grzybami, piernikiem i lasem.",
          "Kolacja zaczyna się dopiero wtedy, gdy na niebie pojawi się pierwsza gwiazda. Dzieci stoją przy oknie i pilnują, żeby jej nie przegapić. Na stole leży biały obrus, a pod nim trochę siana. Zawsze jest też jeden talerz więcej, dla niespodziewanego gościa.",
          "Najpierw wszyscy dzielą się opłatkiem i składają sobie życzenia. To najbardziej wzruszająca chwila wieczoru, bo trzeba powiedzieć coś miłego każdemu, nawet bratu, z którym człowiek się wczoraj pokłócił. Dopiero potem można usiąść do stołu.",
          "Według tradycji powinno być dwanaście potraw i żadna nie może być z mięsa. Są więc pierogi z kapustą, ryby, zupa grzybowa i kompot z suszonych owoców. Dziadek co roku mówi, że trzeba spróbować wszystkiego, żeby mieć szczęście.",
          "W tym roku przy pustym talerzu naprawdę ktoś usiadł. Był to Amir, kolega Piotra z pracy, który nie jest chrześcijaninem i nie miał z kim spędzić wieczoru. Nie znał kolęd, ale nauczył dzieci piosenki ze swojego kraju. Wszyscy zgodzili się, że to była najlepsza Wigilia od lat."
        ],
        questions: [
          { id: "rq-65-1-1", question: "Kiedy zaczyna się kolacja?",
            options: ["Kiedy pojawi się pierwsza gwiazda", "Dokładnie o osiemnastej", "Kiedy przyjdzie dziadek"], answer: "Kiedy pojawi się pierwsza gwiazda" },
          { id: "rq-65-1-2", question: "Dla kogo jest dodatkowy talerz?",
            options: ["Dla niespodziewanego gościa", "Dla psa", "Dla najmłodszego dziecka"], answer: "Dla niespodziewanego gościa" },
          { id: "rq-65-1-3", question: "Co robi się przed kolacją?",
            options: ["Dzieli się opłatkiem", "Otwiera się prezenty", "Idzie się na spacer"], answer: "Dzieli się opłatkiem" },
          { id: "rq-65-1-4", question: "Czego nie ma na wigilijnym stole?",
            options: ["Mięsa", "Ryb", "Pierogów"], answer: "Mięsa" },
          { id: "rq-65-1-5", question: "Kim jest Amir?",
            options: ["Kolegą Piotra z pracy", "Bratem Ewy", "Sąsiadem dziadka"], answer: "Kolegą Piotra z pracy" }
        ]
      }
    ],
    productions: [
      { id: "p-65-1", prompt: "Traduis : « Nous célébrons Noël en famille. » (en famille = z rodziną)",
        answers: ["Obchodzimy Boże Narodzenie z rodziną.", "My obchodzimy Boże Narodzenie z rodziną.", "Boże Narodzenie obchodzimy z rodziną.", "Z rodziną obchodzimy Boże Narodzenie."],
        grammarFocus: "g-65-1", hint: "obchodzić + accusatif" },
      { id: "p-65-2", prompt: "Traduis (à un ami) : « Je te souhaite la santé. »",
        answers: ["Życzę ci zdrowia.", "Zdrowia ci życzę."],
        grammarFocus: "g-65-1", hint: "życzyć + datif + génitif" },
      { id: "p-65-3", prompt: "Traduis (un homme parle) : « Bien que je ne sois pas croyant, j'aime le réveillon. »",
        answers: ["Mimo że nie jestem wierzący, lubię Wigilię.", "Chociaż nie jestem wierzący, lubię Wigilię.", "Lubię Wigilię, mimo że nie jestem wierzący.", "Lubię Wigilię, chociaż nie jestem wierzący."],
        grammarFocus: "g-65-2", hint: "mimo że + indicatif" }
    ]
  },

  /* ========== Écologie (capstone du sentier du pays) ======= */
  {
    id: "lesson-60",
    order: 75,
    title: "Ekologia i wyzwania — L'écologie et les enjeux de société",
    theme: "écologie",
    mascotIntro:
      "Fin du sentier : l'écologie, et un vrai récapitulatif du génitif pluriel. 🌍",
    grammarNotes: [
      {
        id: "g-60-1",
        title: "Génitif pluriel : les 3 désinences (récapitulatif)",
        explanationFr:
          "Le génitif pluriel a trois désinences : -ów pour la plupart des masculins (problem → problemów), -i/-y pour les féminins en -ia et certains masculins « mous » (kampania → kampanii), et une désinence zéro pour de nombreux féminins en -a (fabryka → fabryk). Tu as déjà croisé ces formes séparément (wilków, saren, myszy) ; ici on les regroupe.",
        examples: [
          { pl: "W tym roku było mniej problemów ekologicznych.", fr: "Cette année, il y a eu moins de problèmes écologiques." },
          { pl: "Miasto zamknęło kilka starych fabryk.", fr: "La ville a fermé plusieurs vieilles usines." }
        ]
      },
      {
        id: "g-60-2",
        title: "Quantificateurs et grandeurs complexes : brak, większość, tysiące/miliony",
        explanationFr:
          "brak + génitif (l'absence de), większość + génitif pluriel (la majorité de), tysiące/miliony + génitif pluriel (des milliers/millions de) se construisent tous avec le génitif, comme dużo ou wiele déjà vus.",
        examples: [
          { pl: "Brak recyklingu jest dużym problemem.", fr: "L'absence de recyclage est un gros problème." },
          { pl: "Większość mieszkańców popiera nowe kampanie.", fr: "La majorité des habitants soutient les nouvelles campagnes." }
        ]
      }
    ],
    vocabulary: [
      { id: "v-60-zanieczyszczenie", pl: "zanieczyszczenie", fr: "la pollution", category: "ekologia",
        example: { pl: "Zanieczyszczenie powietrza jest największe zimą.", fr: "La pollution de l'air est la plus forte en hiver." } },
      { id: "v-60-srodowisko", pl: "środowisko", fr: "l'environnement", category: "ekologia",
        example: { pl: "Dbamy o środowisko.", fr: "Nous prenons soin de l'environnement. (dbać o + accusatif)" } },
      { id: "v-60-ochrona", pl: "ochrona", fr: "la protection", category: "ekologia",
        example: { pl: "Ochrona lasów jest konieczna.", fr: "La protection des forêts est nécessaire." } },
      { id: "v-60-odpady", pl: "odpady", fr: "les déchets", category: "ekologia",
        example: { pl: "Segregujemy odpady.", fr: "Nous trions les déchets." } },
      { id: "v-60-odnawialny", pl: "odnawialny", fr: "renouvelable", category: "description",
        example: { pl: "Wiatr to odnawialne źródło energii.", fr: "Le vent est une source d'énergie renouvelable." } },
      { id: "v-60-smog", pl: "smog", fr: "le smog", category: "ekologia",
        example: { pl: "Dzisiaj jest duży smog, zostańmy w domu.", fr: "Il y a beaucoup de smog aujourd'hui, restons à la maison." } },
      { id: "v-60-recykling", pl: "recykling", fr: "le recyclage", category: "ekologia",
        example: { pl: "Szkło nadaje się do recyklingu.", fr: "Le verre est recyclable." } },
      { id: "v-60-fabryka", pl: "fabryka", fr: "l'usine", category: "ekologia",
        example: { pl: "Mój dziadek pracował w fabryce.", fr: "Mon grand-père travaillait à l'usine." } },
      { id: "v-60-mieszkaniec", pl: "mieszkaniec", fr: "l'habitant", category: "ekologia",
        example: { pl: "Każdy mieszkaniec może przyjść na zebranie.", fr: "Chaque habitant peut venir à la réunion." } }
    ],
    sentences: [
      { id: "s-60-1", pl: "W naszym mieście jest coraz mniej problemów ze smogiem.", fr: "Dans notre ville, il y a de moins en moins de problèmes de smog.", grammarFocus: "g-60-1",
        wordBank: ["W", "naszym", "mieście", "jest", "coraz", "mniej", "problemów", "ze", "smogiem", "problemy", "nasze", "mniejszy"] },
      { id: "s-60-2", pl: "Miasto zamknęło kilka starych fabryk.", fr: "La ville a fermé plusieurs vieilles usines.", grammarFocus: "g-60-1", clozeWord: "fabryk",
        wordBank: ["Miasto", "zamknęło", "kilka", "starych", "fabryk", "fabryki", "stare", "zamknął"] },
      { id: "s-60-3", pl: "Brak recyklingu szkodzi środowisku.", fr: "L'absence de recyclage nuit à l'environnement.", grammarFocus: "g-60-2",
        wordBank: ["Brak", "recyklingu", "szkodzi", "środowisku", "recykling", "środowisko", "szkodzą"] },
      { id: "s-60-4", pl: "Większość mieszkańców popiera ochronę środowiska.", fr: "La majorité des habitants soutient la protection de l'environnement.", grammarFocus: "g-60-2",
        wordBank: ["Większość", "mieszkańców", "popiera", "ochronę", "środowiska", "mieszkańcy", "popierają", "ochrona"] }
    ],
    dialogues: [
      {
        id: "d-60-1",
        title: "Trier ses déchets",
        lines: [
          { who: "A", pl: "Gdzie mam wyrzucić te butelki?", fr: "Où dois-je jeter ces bouteilles ?" },
          { who: "B", pl: "Plastikowe do żółtego pojemnika, a szklane do zielonego.", fr: "Celles en plastique dans le bac jaune, celles en verre dans le vert." },
          { who: "A", pl: "Tyle pojemników! Czy to coś daje?", fr: "Tous ces bacs ! Est-ce que ça sert à quelque chose ?" },
          { who: "B", pl: "Tak, dzięki temu mamy dużo mniej odpadów.", fr: "Oui, grâce à cela nous avons beaucoup moins de déchets.",
            target: true, wordBank: ["Tak", "dzięki", "temu", "mamy", "dużo", "mniej", "odpadów", "odpady", "mały", "tego", "ma"] }
        ]
      }
    ],
    readings: [
      {
        id: "r-60-1",
        title: "Miasto, które zaczęło oddychać",
        questionLang: "pl",
        paragraphs: [
          "Jeszcze niedawno zimowe wieczory w Krakowie miały szary kolor i zapach dymu. Tysiące mieszkańców ogrzewało domy węglem albo drewnem, a góry wokół miasta zatrzymywały zanieczyszczone powietrze. Były dni, kiedy lekarze radzili, żeby dzieci nie wychodziły na dwór.",
          "Grupa mieszkańców postanowiła to zmienić. Organizowali spotkania, pisali listy do polityków i zakładali maski pomnikom, żeby zwrócić uwagę na problem. Na początku niewielu ludzi wierzyło, że to coś da. Z czasem jednak popierało ich coraz więcej osób.",
          "W dwa tysiące dziewiętnastym roku Kraków jako pierwsze miasto w Polsce zakazał palenia węglem i drewnem. Miasto pomogło mieszkańcom kupić nowe, czystsze piece. Kosztowało to dużo pieniędzy, ale liczba dni ze smogiem wyraźnie spadła.",
          "Problem nie zniknął jednak całkowicie. Wiatr przynosi dym z sąsiednich miejscowości, w których nadal są stare piece. Do tego dochodzą samochody. Dlatego kolejne plany dotyczą nowych linii tramwajowych, ścieżek rowerowych i większej liczby drzew w centrum.",
          "Co z tego wynika? Większość wielkich zmian zaczyna się od kilku osób, które mają dość. Brak pieniędzy, czasu czy odwagi to częsta wymówka, ale mieszkańcy Krakowa pokazali, że warto próbować. Dzisiaj coraz więcej miast korzysta z ich doświadczeń."
        ],
        questions: [
          { id: "rq-60-1-1", question: "Dlaczego w Krakowie był duży smog?",
            options: ["Ludzie palili węglem, a góry zatrzymywały dym", "Było tam za dużo fabryk samochodów", "Bo zimą padał śnieg"], answer: "Ludzie palili węglem, a góry zatrzymywały dym" },
          { id: "rq-60-1-2", question: "Co zrobili mieszkańcy, żeby zwrócić uwagę na problem?",
            options: ["Zakładali maski pomnikom", "Zamknęli szkoły", "Wyjechali z miasta"], answer: "Zakładali maski pomnikom" },
          { id: "rq-60-1-3", question: "Co zmieniło się w dwa tysiące dziewiętnastym roku?",
            options: ["Zakazano palenia węglem i drewnem", "Zakazano samochodów", "Zbudowano nową fabrykę"], answer: "Zakazano palenia węglem i drewnem" },
          { id: "rq-60-1-4", question: "Skąd nadal przychodzi dym?",
            options: ["Z sąsiednich miejscowości", "Z portu", "Z lasu"], answer: "Z sąsiednich miejscowości" },
          { id: "rq-60-1-5", question: "Jaka jest główna myśl tekstu?",
            options: ["Kilka osób może zacząć wielką zmianę", "Smogu nie da się pokonać", "Tylko politycy mogą coś zmienić"], answer: "Kilka osób może zacząć wielką zmianę" }
        ]
      }
    ],
    productions: [
      { id: "p-60-1", prompt: "Traduis : « Il y a peu d'usines ici. »",
        answers: ["Tutaj jest mało fabryk.", "Tu jest mało fabryk.", "Jest tu mało fabryk.", "Jest tutaj mało fabryk.", "Mało jest tu fabryk."],
        grammarFocus: "g-60-1", hint: "mało + génitif pluriel : désinence zéro" },
      { id: "p-60-2", prompt: "Traduis : « Nous avons beaucoup de problèmes. »",
        answers: ["Mamy dużo problemów.", "My mamy dużo problemów.", "Mamy wiele problemów."],
        grammarFocus: "g-60-1", hint: "dużo + génitif pluriel : -ów" },
      { id: "p-60-3", prompt: "Traduis : « La majorité des habitants trie les déchets. » (trier = segregować)",
        answers: ["Większość mieszkańców segreguje odpady.", "Większość mieszkańców segreguje śmieci."],
        grammarFocus: "g-60-2", hint: "większość + génitif pluriel, verbe au singulier" }
    ]
  },

  /* ================ Cuisine polonaise ====================== */
  /* Sentier 14 « Le sentier de la culture ». Première leçon écrite avec les
     quatre champs que le bloc B1/B2 précédent n'utilisait pas : `example` sur
     le vocabulaire, un `dialogue`, une `reading` longue à questions polonaises,
     et des `productions`. Les `wordBank` portent 3 à 4 distracteurs
     grammaticaux (mauvais cas, mauvais aspect, mauvais accord). */
  {
    id: "lesson-66",
    order: 76,
    title: "Kuchnia polska — la cuisine et les recettes",
    theme: "cuisine polonaise",
    mascotIntro:
      "Żubr noue son tablier : aujourd'hui on lit une vraie recette, et le polonais y transforme les verbes en noms. 🍲",
    grammarNotes: [
      {
        id: "g-66-1",
        title: "Les noms verbaux : gotować → gotowanie",
        explanationFr:
          "Le polonais transforme volontiers un verbe en nom neutre, en -anie / -enie / -cie : gotować → gotowanie, siekać → siekanie, dodać → dodanie, podać → podanie. C'est la tournure NORMALE là où le français emploie un verbe : « po dodaniu » (après avoir ajouté, po + locatif), « przed podaniem » (avant de servir, przed + instrumental), « do smażenia » (pour la friture). Le nom verbal se décline comme n'importe quel nom neutre.",
        examples: [
          { pl: "Po dodaniu śmietany zupa staje się gęstsza.", fr: "Après avoir ajouté la crème, la soupe devient plus épaisse.", note: "dodać → dodanie, au locatif après « po »" },
          { pl: "Przed podaniem trzeba doprawić danie solą.", fr: "Avant de servir, il faut assaisonner le plat avec du sel.", note: "podać → podanie, à l'instrumental après « przed »" }
        ]
      },
      {
        id: "g-66-2",
        title: "Les préverbes de la recette : pokroić, wymieszać, zagotować",
        explanationFr:
          "Une recette s'écrit au perfectif : chaque étape est une action menée à son terme. Le préverbe ne change pas que l'aspect, il précise le geste — po- : en morceaux ou un peu (kroić → pokroić) ; wy- : complètement (mieszać → wymieszać) ; za- : jusqu'au point de bascule (gotować → zagotować, porter à ébullition) ; pod- : légèrement (smażyć → podsmażyć, faire revenir) ; w- : vers l'intérieur (lać → wlać).",
        examples: [
          { pl: "Najpierw pokrój kapustę, a potem wymieszaj ją z mięsem.", fr: "D'abord coupe le chou, puis mélange-le complètement avec la viande.", note: "po- = en morceaux, wy- = à fond" },
          { pl: "Zagotuj wodę i podsmaż cebulę na małym ogniu.", fr: "Porte l'eau à ébullition et fais revenir l'oignon à petit feu.", note: "za- = jusqu'à l'ébullition, pod- = légèrement" }
        ]
      }
    ],
    vocabulary: [
      { id: "v-66-bigos", pl: "bigos", fr: "le bigos (chou braisé à la viande)", category: "plat",
        example: { pl: "Bigos trzeba gotować kilka godzin.", fr: "Le bigos doit cuire plusieurs heures." } },
      { id: "v-66-zurek", pl: "żurek", fr: "le żurek (soupe de seigle fermenté)", category: "plat",
        example: { pl: "Żurek jest kwaśny i bardzo sycący.", fr: "Le żurek est acide et très nourrissant." } },
      { id: "v-66-pierogi", pl: "pierogi", fr: "les pierogi (raviolis polonais)", category: "plat",
        example: { pl: "Lepimy pierogi całą rodziną.", fr: "Nous façonnons les pierogi en famille." } },
      { id: "v-66-kapusta", pl: "kapusta kwaszona", fr: "la choucroute", category: "ingrédient",
        example: { pl: "Kapusta kwaszona daje bigosowi kwaśny smak.", fr: "La choucroute donne au bigos son goût acide." } },
      { id: "v-66-skladnik", pl: "składnik", fr: "l'ingrédient", category: "objet",
        example: { pl: "Najważniejszym składnikiem jest kapusta.", fr: "L'ingrédient le plus important est le chou." } },
      { id: "v-66-przyprawa", pl: "przyprawa", fr: "l'épice / l'assaisonnement", category: "objet",
        example: { pl: "Bez przypraw danie jest nudne.", fr: "Sans épices, le plat est fade." } },
      { id: "v-66-nadzienie", pl: "nadzienie", fr: "la farce", category: "objet",
        example: { pl: "Nadzienie robimy z twarogu i ziemniaków.", fr: "On fait la farce avec du fromage blanc et des pommes de terre." } },
      { id: "v-66-doprawic", pl: "doprawić", fr: "assaisonner", category: "verbe",
        example: { pl: "Doprawiłem zupę pieprzem.", fr: "J'ai assaisonné la soupe avec du poivre." } },
      { id: "v-66-obierac", pl: "obierać", fr: "éplucher", category: "verbe",
        example: { pl: "Nie lubię obierać ziemniaków.", fr: "Je n'aime pas éplucher les pommes de terre." } },
      { id: "v-66-gotowanie", pl: "gotowanie", fr: "la cuisson / le fait de cuisiner", category: "nom verbal",
        example: { pl: "Gotowanie bigosu wymaga cierpliwości.", fr: "La cuisson du bigos exige de la patience." } }
    ],
    sentences: [
      { id: "s-66-1", pl: "Po ugotowaniu kapusty dodaj grzyby i gotuj jeszcze pół godziny.", fr: "Après avoir fait cuire le chou, ajoute les champignons et fais cuire encore une demi-heure.", grammarFocus: "g-66-1",
        wordBank: ["Po", "ugotowaniu", "kapusty", "dodaj", "grzyby", "i", "gotuj", "jeszcze", "pół", "godziny", "ugotowaniem", "gotowaniu", "dodanie", "kapustę"] },
      { id: "s-66-2", pl: "Przed podaniem żurku warto dodać jajko i białą kiełbasę.", fr: "Avant de servir le żurek, il vaut la peine d'ajouter un œuf et de la saucisse blanche.", grammarFocus: "g-66-1",
        wordBank: ["Przed", "podaniem", "żurku", "warto", "dodać", "jajko", "i", "białą", "kiełbasę", "podaniu", "podać", "biała", "kiełbasa"] },
      { id: "s-66-3", pl: "Pokrój cebulę w kostkę i podsmaż ją na maśle przez chwilę.", fr: "Coupe l'oignon en dés et fais-le revenir un instant dans le beurre.", grammarFocus: "g-66-2", clozeWord: "Pokrój",
        wordBank: ["Pokrój", "cebulę", "w", "kostkę", "i", "podsmaż", "ją", "na", "maśle", "przez", "chwilę", "krój", "smaż", "masło", "cebula"] },
      { id: "s-66-4", pl: "Zagotuj wodę, a potem wymieszaj mąkę z zimną wodą.", fr: "Porte l'eau à ébullition, puis mélange la farine avec de l'eau froide.", grammarFocus: "g-66-2", clozeWord: "Zagotuj",
        wordBank: ["Zagotuj", "wodę", "a", "potem", "wymieszaj", "mąkę", "z", "zimną", "wodą", "ugotuj", "mieszaj", "zimna", "mąka"] }
    ],
    dialogues: [
      {
        id: "d-66-1",
        title: "Dans la cuisine de mamie",
        lines: [
          { who: "A", pl: "Babciu, jak zrobić prawdziwy bigos?", fr: "Mamie, comment fait-on un vrai bigos ?" },
          { who: "B", pl: "Najpierw trzeba pokroić kapustę i podsmażyć mięso.", fr: "D'abord il faut couper le chou et faire revenir la viande." },
          { who: "A", pl: "A kiedy dodać grzyby i suszone śliwki?", fr: "Et quand ajouter les champignons et les pruneaux ?" },
          { who: "B", pl: "Po podsmażeniu mięsa, nigdy wcześniej.", fr: "Après avoir fait revenir la viande, jamais avant." },
          { who: "A", pl: "Ile czasu to wszystko trwa?", fr: "Combien de temps tout cela prend-il ?" },
          { who: "B", pl: "Dobry bigos wymaga długiego gotowania i cierpliwości.", fr: "Un bon bigos exige une longue cuisson et de la patience.",
            target: true, wordBank: ["Dobry", "bigos", "wymaga", "długiego", "gotowania", "i", "cierpliwości", "długie", "gotowanie", "cierpliwość"] }
        ]
      }
    ],
    readings: [
      {
        id: "r-66-1",
        title: "Bigos i żurek — dwa smaki Polski",
        questionLang: "pl",
        paragraphs: [
          "Bigos to jedno z najbardziej znanych polskich dań, ale jego historia jest dłuższa, niż mogłoby się wydawać. Pierwsze przepisy pojawiły się już w XVI wieku, choć wtedy nie było w nim ani kapusty, ani kiszonych warzyw.",
          "Dawny bigos składał się głównie z mięsa, octu i przypraw, które w tamtych czasach były bardzo drogie. Dopiero później, po dodaniu kapusty kwaszonej, danie stało się tańsze i trafiło na stoły zwykłych ludzi.",
          "Dzisiaj każdy region ma własną wersję bigosu. Na Mazurach dodaje się suszone śliwki, na Śląsku znacznie więcej mięsa, a niektórzy kucharze wlewają do garnka kieliszek czerwonego wina. Spór o jedyny prawdziwy przepis nigdy się nie kończy.",
          "Przygotowanie bigosu wymaga jednak przede wszystkim cierpliwości. Najpierw trzeba pokroić kapustę i podsmażyć mięso, a potem gotować wszystko razem przez kilka godzin na małym ogniu. Kto się spieszy, ten nigdy nie zrobi dobrego bigosu.",
          "Polacy powtarzają, że bigos smakuje najlepiej trzeciego dnia. Po każdym odgrzewaniu smaki łączą się mocniej, dlatego nikt nie gotuje go tylko na jeden obiad.",
          "Zupełnie inaczej wygląda żurek, kwaśna zupa z zakwasu żytniego. Przed podaniem wkłada się do niej jajko i białą kiełbasę, a w Wielkanoc wiele rodzin podaje ją w wydrążonym chlebie. Turyści często mówią, że to najdziwniejsza polska zupa, ale po pierwszej łyżce zmieniają zdanie."
        ],
        questions: [
          { id: "rq-66-1", question: "Czego nie było w pierwszych przepisach na bigos?",
            options: ["Kapusty i kiszonych warzyw", "Mięsa i octu", "Przypraw i soli"], answer: "Kapusty i kiszonych warzyw" },
          { id: "rq-66-2", question: "Dlaczego bigos stał się tańszy?",
            options: ["Ponieważ dodano do niego kapustę kwaszoną", "Ponieważ przyprawy potaniały", "Ponieważ zaczęto go gotować krócej"], answer: "Ponieważ dodano do niego kapustę kwaszoną" },
          { id: "rq-66-3", question: "Co dodaje się do bigosu na Mazurach?",
            options: ["Suszone śliwki", "Czerwone wino", "Znacznie więcej mięsa"], answer: "Suszone śliwki" },
          { id: "rq-66-4", question: "Dlaczego bigos smakuje najlepiej trzeciego dnia?",
            options: ["Bo po każdym odgrzewaniu smaki łączą się mocniej", "Bo kapusta staje się bardziej kwaśna", "Bo mięso jest wtedy bardziej miękkie"], answer: "Bo po każdym odgrzewaniu smaki łączą się mocniej" },
          { id: "rq-66-5", question: "Jak wiele rodzin podaje żurek w Wielkanoc?",
            options: ["W wydrążonym chlebie", "Z suszonymi śliwkami", "Bez jajka i kiełbasy"], answer: "W wydrążonym chlebie" }
        ]
      }
    ],
    productions: [
      { id: "p-66-1", prompt: "Traduis avec un nom verbal après « po » : « Après avoir coupé le chou, ajoute la viande. »",
        answers: ["Po pokrojeniu kapusty dodaj mięso.", "Po pokrojeniu kapusty dodajemy mięso.", "Po pokrojeniu kapusty należy dodać mięso."],
        grammarFocus: "g-66-1", hint: "po + locatif du nom verbal (pokroić → pokrojenie)" },
      { id: "p-66-2", prompt: "Traduis : « Avant de servir, assaisonne la soupe avec du sel. »",
        answers: ["Przed podaniem dopraw zupę solą.", "Przed podaniem doprawiamy zupę solą.", "Przed podaniem należy doprawić zupę solą.", "Przed podaniem dopraw solą zupę."],
        grammarFocus: "g-66-1", hint: "przed + instrumental du nom verbal ; doprawić + accusatif + instrumental" },
      { id: "p-66-3", prompt: "Traduis en trois ordres perfectifs : « Coupe l'oignon, fais revenir la viande et porte l'eau à ébullition. »",
        answers: ["Pokrój cebulę, podsmaż mięso i zagotuj wodę.", "Pokrój cebulę, podsmaż mięso, zagotuj wodę."],
        grammarFocus: "g-66-2", hint: "trois préverbes, trois gestes : po- / pod- / za-" }
    ]
  },

  /* ================ Littérature et Nobel =================== */
  {
    id: "lesson-67",
    order: 77,
    title: "Literatura i Nobel — la littérature polonaise",
    theme: "littérature",
    mascotIntro:
      "Cinq Nobel de littérature pour un seul pays : Żubr t'emmène en bibliothèque, où tout est « écrit par » quelqu'un. 📚",
    grammarNotes: [
      {
        id: "g-67-1",
        title: "Le passif : został napisany przez…",
        explanationFr:
          "Le passif se construit avec zostać (perfectif : une action achevée) ou być (imperfectif : un état, un processus) + le participe passif. L'agent passe à « przez » + ACCUSATIF. « Pan Tadeusz został napisany przez Mickiewicza » = a été écrit par ; « Ta powieść jest czytana w szkołach » = est lu. Le participe s'accorde en genre et en nombre avec le sujet, comme un adjectif.",
        examples: [
          { pl: "Pan Tadeusz został napisany przez Mickiewicza.", fr: "Pan Tadeusz a été écrit par Mickiewicz.", note: "zostać + participe : action achevée, agent à « przez » + accusatif" },
          { pl: "Ta powieść jest czytana w każdej szkole.", fr: "Ce roman est lu dans chaque école.", note: "być + participe : état ou processus" }
        ]
      },
      {
        id: "g-67-2",
        title: "Le participe passif employé comme adjectif",
        explanationFr:
          "Le participe passif se forme en -ny / -ony / -ty : napisać → napisany, przetłumaczyć → przetłumaczony, nagrodzić → nagrodzony, otworzyć → otwarty. Il s'emploie exactement comme un adjectif : il se décline et s'accorde. « przetłumaczona powieść », « książkę napisaną przez… ». Piège du pluriel : des personnes masculines donnent « nagrodzeni pisarze », des choses donnent « nagrodzone książki ».",
        examples: [
          { pl: "Czytam powieść przetłumaczoną z francuskiego.", fr: "Je lis un roman traduit du français.", note: "powieść est féminin et à l'accusatif : przetłumaczoną" },
          { pl: "Nagrodzeni pisarze przyjechali do Sztokholmu.", fr: "Les écrivains primés sont venus à Stockholm.", note: "pluriel masculin personnel : nagrodzeni, pas nagrodzone" }
        ]
      }
    ],
    vocabulary: [
      { id: "v-67-powiesc", pl: "powieść", fr: "le roman", category: "objet",
        example: { pl: "To najlepsza powieść tego roku.", fr: "C'est le meilleur roman de l'année." } },
      { id: "v-67-wiersz", pl: "wiersz", fr: "le poème", category: "objet",
        example: { pl: "Znam ten wiersz na pamięć.", fr: "Je connais ce poème par cœur." } },
      { id: "v-67-poeta", pl: "poeta", fr: "le poète", category: "personne",
        example: { pl: "Ten poeta pisze bardzo krótko.", fr: "Ce poète écrit très court." } },
      { id: "v-67-pisarz", pl: "pisarz", fr: "l'écrivain", category: "personne",
        example: { pl: "Pisarz podpisywał książki dwie godziny.", fr: "L'écrivain a dédicacé des livres pendant deux heures." } },
      { id: "v-67-laureat", pl: "laureat", fr: "le lauréat", category: "personne",
        example: { pl: "Laureat nie przyjechał na uroczystość.", fr: "Le lauréat n'est pas venu à la cérémonie." } },
      { id: "v-67-nagroda", pl: "nagroda", fr: "le prix (récompense)", category: "objet",
        example: { pl: "Ta nagroda zmieniła jej życie.", fr: "Ce prix a changé sa vie." } },
      { id: "v-67-tlumaczenie", pl: "tłumaczenie", fr: "la traduction", category: "nom verbal",
        example: { pl: "Tłumaczenie wiersza jest trudniejsze niż prozy.", fr: "Traduire un poème est plus difficile que de la prose." } },
      { id: "v-67-wydawnictwo", pl: "wydawnictwo", fr: "la maison d'édition", category: "objet",
        example: { pl: "Małe wydawnictwo odkryło tego autora.", fr: "Une petite maison d'édition a découvert cet auteur." } },
      { id: "v-67-tworczosc", pl: "twórczość", fr: "l'œuvre (l'ensemble de la production)", category: "objet",
        example: { pl: "Cała jego twórczość mieści się w jednym tomie.", fr: "Toute son œuvre tient dans un seul volume." } },
      { id: "v-67-bohater", pl: "bohater", fr: "le héros / le personnage", category: "personne",
        example: { pl: "Bohater tej książki nie ma imienia.", fr: "Le personnage de ce livre n'a pas de prénom." } }
    ],
    sentences: [
      { id: "s-67-1", pl: "Ta nagroda została przyznana polskiej pisarce w dwa tysiące dziewiętnastym roku.", fr: "Ce prix a été décerné à une écrivaine polonaise en 2019.", grammarFocus: "g-67-1", clozeWord: "przyznana",
        wordBank: ["Ta", "nagroda", "została", "przyznana", "polskiej", "pisarce", "w", "dwa", "tysiące", "dziewiętnastym", "roku", "przyznany", "przyznane", "pisarka", "dziewiętnasty"] },
      { id: "s-67-2", pl: "Wiersze Szymborskiej są tłumaczone na wiele języków świata.", fr: "Les poèmes de Szymborska sont traduits dans de nombreuses langues du monde.", grammarFocus: "g-67-1", clozeWord: "tłumaczone",
        wordBank: ["Wiersze", "Szymborskiej", "są", "tłumaczone", "na", "wiele", "języków", "świata", "zostały", "tłumaczeni", "języki", "jest"] },
      { id: "s-67-3", pl: "Nagrodzona powieść została wydana przez małe krakowskie wydawnictwo.", fr: "Le roman primé a été publié par une petite maison d'édition de Cracovie.", grammarFocus: "g-67-2", clozeWord: "Nagrodzona",
        wordBank: ["Nagrodzona", "powieść", "została", "wydana", "przez", "małe", "krakowskie", "wydawnictwo", "nagrodzone", "wydany", "mały", "wydawnictwa"] },
      { id: "s-67-4", pl: "Czytam teraz książkę napisaną przez polskiego laureata Nagrody Nobla.", fr: "Je lis en ce moment un livre écrit par un lauréat polonais du prix Nobel.", grammarFocus: "g-67-2", clozeWord: "napisaną",
        wordBank: ["Czytam", "teraz", "książkę", "napisaną", "przez", "polskiego", "laureata", "Nagrody", "Nobla", "napisana", "napisany", "polski", "laureat"] }
    ],
    dialogues: [
      {
        id: "d-67-1",
        title: "Que lire pour commencer ?",
        lines: [
          { who: "A", pl: "Kto z Polaków dostał Nobla za literaturę?", fr: "Qui, parmi les Polonais, a reçu le Nobel de littérature ?" },
          { who: "B", pl: "Aż pięć osób, ostatnio Olga Tokarczuk.", fr: "Cinq personnes en tout, la dernière étant Olga Tokarczuk." },
          { who: "A", pl: "Czy jej książki zostały przetłumaczone na francuski?", fr: "Ses livres ont-ils été traduits en français ?" },
          { who: "B", pl: "Tak, prawie wszystkie są dostępne we Francji.", fr: "Oui, presque tous sont disponibles en France." },
          { who: "A", pl: "A który tytuł polecasz na początek?", fr: "Et quel titre recommandes-tu pour commencer ?" },
          { who: "B", pl: "Bieguni, powieść nagrodzona Bookerem i uwielbiana przez czytelników.", fr: "Les Pérégrins, un roman primé par le Booker et adoré des lecteurs.",
            target: true, wordBank: ["Bieguni", "powieść", "nagrodzona", "Bookerem", "i", "uwielbiana", "przez", "czytelników", "nagrodzony", "uwielbiany", "Booker", "czytelnicy"] }
        ]
      }
    ],
    readings: [
      {
        id: "r-67-1",
        title: "Pięć razy Nobel",
        questionLang: "pl",
        paragraphs: [
          "Polska literatura została nagrodzona Noblem aż pięć razy, choć niewielu Polaków potrafi wymienić wszystkich laureatów. Pierwszym z nich był Henryk Sienkiewicz, uhonorowany w tysiąc dziewięćset piątym roku za całą swoją twórczość, a nie za jedną konkretną książkę.",
          "Dziewiętnaście lat później nagrodę otrzymał Władysław Reymont za « Chłopów », wielką powieść o życiu polskiej wsi. Książka jest do dziś czytana w szkołach, choć uczniowie narzekają na jej długość.",
          "Po długiej przerwie, w tysiąc dziewięćset osiemdziesiątym roku, Nobla dostał Czesław Miłosz. Poeta mieszkał wtedy w Stanach Zjednoczonych, a jego wiersze były w Polsce zakazane przez cenzurę.",
          "Szesnaście lat później uhonorowano Wisławę Szymborską, autorkę krótkich, ironicznych wierszy. Poetka nie lubiła sławy i mówiła, że nagroda zniszczyła jej spokój. Mimo to jej tomiki zostały przetłumaczone na kilkadziesiąt języków.",
          "Nagrodę za rok dwa tysiące osiemnasty otrzymała Olga Tokarczuk, choć ogłoszono ją dopiero rok później. Pisarka jest znana z powieści « Bieguni », nagrodzonej także brytyjską Nagrodą Bookera.",
          "Ciekawe jest to, że tylko dwóch z pięciu laureatów pisało przede wszystkim wiersze, a pozostali prozę. Jeszcze ciekawsze, że aż dwie nagrody trafiły do kobiet, co w historii tej dziedziny nie jest częste. Polacy są z tego dumni, ale przyznają, że mało kto czyta dzisiaj Sienkiewicza dla przyjemności."
        ],
        questions: [
          { id: "rq-67-1", question: "Za co Sienkiewicz dostał Nobla?",
            options: ["Za całą swoją twórczość", "Za jedną konkretną powieść", "Za wiersze o polskiej wsi"], answer: "Za całą swoją twórczość" },
          { id: "rq-67-2", question: "Dlaczego wiersze Miłosza nie były w Polsce dostępne?",
            options: ["Bo zakazała ich cenzura", "Bo nie zostały przetłumaczone", "Bo poeta zabronił ich wydawać"], answer: "Bo zakazała ich cenzura" },
          { id: "rq-67-3", question: "Co Szymborska mówiła o nagrodzie?",
            options: ["Że zniszczyła jej spokój", "Że była jej największą radością", "Że powinna trafić do kogoś innego"], answer: "Że zniszczyła jej spokój" },
          { id: "rq-67-4", question: "Kiedy ogłoszono nagrodę dla Olgi Tokarczuk?",
            options: ["Rok po roku, za który ją przyznano", "W tym samym roku", "Dwa lata później"], answer: "Rok po roku, za który ją przyznano" },
          { id: "rq-67-5", question: "Ilu laureatów pisało przede wszystkim wiersze?",
            options: ["Dwóch", "Trzech", "Czterech"], answer: "Dwóch" }
        ]
      }
    ],
    productions: [
      { id: "p-67-1", prompt: "Mets au passif avec « zostać » : « Mickiewicz napisał Pana Tadeusza. » → « Pan Tadeusz… »",
        answers: ["Pan Tadeusz został napisany przez Mickiewicza.", "Pan Tadeusz został przez Mickiewicza napisany."],
        grammarFocus: "g-67-1", hint: "zostać + participe passif, agent à « przez » + accusatif" },
      { id: "p-67-2", prompt: "Traduis : « Ces poèmes sont traduits dans de nombreuses langues. »",
        answers: ["Te wiersze są tłumaczone na wiele języków.", "Te wiersze są przetłumaczone na wiele języków."],
        grammarFocus: "g-67-1", hint: "być + participe passif, pluriel non-masculin-personnel" },
      { id: "p-67-3", prompt: "Traduis : « Je lis un roman primé, traduit du polonais. »",
        answers: ["Czytam nagrodzoną powieść przetłumaczoną z polskiego.", "Czytam nagrodzoną, przetłumaczoną z polskiego powieść.", "Czytam nagrodzoną książkę przetłumaczoną z polskiego.", "Czytam nagrodzoną powieść tłumaczoną z polskiego."],
        grammarFocus: "g-67-2", hint: "deux participes, accordés avec powieść à l'accusatif" }
    ]
  },

  /* ================ Chopin et la musique =================== */
  {
    id: "lesson-68",
    order: 78,
    title: "Chopin i muzyka — dates, siècles et participes",
    theme: "musique",
    mascotIntro:
      "Une biographie, c'est des dates : Żubr apprend à les dire en toutes lettres, et à enchaîner deux actions d'un seul souffle. 🎹",
    grammarNotes: [
      {
        id: "g-68-1",
        title: "Les dates et les siècles : w tysiąc osiemset dziesiątym roku",
        explanationFr:
          "Une année se dit en toutes lettres. Milliers et centaines ne bougent pas ; seules la DIZAINE et l'UNITÉ deviennent des ordinaux et se déclinent : « w tysiąc osiemset dziesiątym roku » (en 1810), « w tysiąc osiemset czterdziestym dziewiątym roku » (en 1849), au locatif après « w ». Le siècle s'écrit en chiffres romains mais se lit en ordinal : « w XIX wieku » = w dziewiętnastym wieku. Avec « od » (depuis) et « do » (jusqu'à), on passe au génitif : « od tysiąc osiemset trzydziestego pierwszego roku ».",
        examples: [
          { pl: "Chopin urodził się w tysiąc osiemset dziesiątym roku.", fr: "Chopin est né en 1810.", note: "seul « dziesiątym » se décline, au locatif" },
          { pl: "Mieszkał w Paryżu od tysiąc osiemset trzydziestego pierwszego roku.", fr: "Il a vécu à Paris à partir de 1831.", note: "« od » + génitif : trzydziestego pierwszego" }
        ]
      },
      {
        id: "g-68-2",
        title: "Les participes adverbiaux : grając, usłyszawszy",
        explanationFr:
          "Deux formes, INVARIABLES toutes les deux, dont le sujet est celui du verbe principal. Le simultané en -ąc (grać → grając, słuchać → słuchając, mieć → mając) dit « en faisant », pour deux actions en même temps. L'antérieur en -wszy / -łszy (usłyszeć → usłyszawszy, skomponować → skomponowawszy) dit « après avoir fait » : registre écrit, mais partout dans les biographies et les récits. On ne les conjugue jamais.",
        examples: [
          { pl: "Słuchając mazurka, wszyscy myśleli o Polsce.", fr: "En écoutant la mazurka, tous pensaient à la Pologne.", note: "-ąc : simultané, même sujet pour les deux verbes" },
          { pl: "Skomponowawszy etiudę, wyjechał z Warszawy.", fr: "Après avoir composé l'étude, il quitta Varsovie.", note: "-wszy : antérieur, jamais conjugué" }
        ]
      }
    ],
    vocabulary: [
      { id: "v-68-kompozytor", pl: "kompozytor", fr: "le compositeur", category: "personne",
        example: { pl: "Ten kompozytor pisał tylko na fortepian.", fr: "Ce compositeur n'a écrit que pour le piano." } },
      { id: "v-68-utwor", pl: "utwór", fr: "le morceau / l'œuvre musicale", category: "objet",
        example: { pl: "Ten utwór trwa tylko dwie minuty.", fr: "Ce morceau ne dure que deux minutes." } },
      { id: "v-68-koncert", pl: "koncert", fr: "le concert / le concerto", category: "objet",
        example: { pl: "Koncert zaczyna się o dziewiętnastej.", fr: "Le concert commence à dix-neuf heures." } },
      { id: "v-68-fortepian", pl: "fortepian", fr: "le piano (à queue)", category: "objet",
        example: { pl: "Fortepian stoi w salonie od stu lat.", fr: "Le piano est dans le salon depuis cent ans." } },
      { id: "v-68-orkiestra", pl: "orkiestra", fr: "l'orchestre", category: "objet",
        example: { pl: "Orkiestra grała bez dyrygenta.", fr: "L'orchestre a joué sans chef." } },
      { id: "v-68-mazurek", pl: "mazurek", fr: "la mazurka", category: "objet",
        example: { pl: "Mazurek to taniec, ale też forma muzyczna.", fr: "La mazurka est une danse, mais aussi une forme musicale." } },
      { id: "v-68-nagranie", pl: "nagranie", fr: "l'enregistrement", category: "nom verbal",
        example: { pl: "To nagranie ma ponad sto lat.", fr: "Cet enregistrement a plus de cent ans." } },
      { id: "v-68-publicznosc", pl: "publiczność", fr: "le public", category: "objet",
        example: { pl: "Publiczność wstała i długo klaskała.", fr: "Le public s'est levé et a applaudi longtemps." } },
      { id: "v-68-wykonanie", pl: "wykonanie", fr: "l'interprétation / l'exécution", category: "nom verbal",
        example: { pl: "To wykonanie było zbyt szybkie.", fr: "Cette interprétation était trop rapide." } },
      { id: "v-68-tesknota", pl: "tęsknota", fr: "la nostalgie / le mal du pays", category: "sentiment",
        example: { pl: "W jego muzyce słychać tęsknotę.", fr: "On entend la nostalgie dans sa musique." } }
    ],
    sentences: [
      { id: "s-68-1", pl: "Chopin dał swój pierwszy koncert w tysiąc osiemset osiemnastym roku.", fr: "Chopin a donné son premier concert en 1818.", grammarFocus: "g-68-1",
        wordBank: ["Chopin", "dał", "swój", "pierwszy", "koncert", "w", "tysiąc", "osiemset", "osiemnastym", "roku", "osiemnasty", "osiemnastego", "pierwszego", "rok"] },
      { id: "s-68-2", pl: "W dziewiętnastym wieku fortepian stał się najważniejszym instrumentem salonów.", fr: "Au XIXe siècle, le piano devint l'instrument le plus important des salons.", grammarFocus: "g-68-1",
        wordBank: ["W", "dziewiętnastym", "wieku", "fortepian", "stał", "się", "najważniejszym", "instrumentem", "salonów", "dziewiętnasty", "wiek", "najważniejszy", "instrument"] },
      { id: "s-68-3", pl: "Grając nocą, Chopin zapominał o swojej tęsknocie za krajem.", fr: "En jouant la nuit, Chopin oubliait sa nostalgie de son pays.", grammarFocus: "g-68-2", clozeWord: "Grając",
        wordBank: ["Grając", "nocą", "Chopin", "zapominał", "o", "swojej", "tęsknocie", "za", "krajem", "grał", "graniu", "tęsknota", "kraj"] },
      { id: "s-68-4", pl: "Usłyszawszy pierwsze takty mazurka, publiczność natychmiast przestała rozmawiać.", fr: "Après avoir entendu les premières mesures de la mazurka, le public cessa immédiatement de parler.", grammarFocus: "g-68-2",
        wordBank: ["Usłyszawszy", "pierwsze", "takty", "mazurka", "publiczność", "natychmiast", "przestała", "rozmawiać", "usłyszał", "słuchając", "mazurek", "publiczności"] }
    ],
    dialogues: [
      {
        id: "d-68-1",
        title: "Le concert du parc Łazienki",
        lines: [
          { who: "A", pl: "Byłeś wczoraj na koncercie w Łazienkach?", fr: "Étais-tu au concert du parc Łazienki hier ?" },
          { who: "B", pl: "Byłem i słuchając Chopina pod pomnikiem, prawie płakałem.", fr: "J'y étais, et en écoutant Chopin sous le monument, j'ai presque pleuré." },
          { who: "A", pl: "Kto grał, znany pianista czy student?", fr: "Qui jouait, un pianiste connu ou un étudiant ?" },
          { who: "B", pl: "Młoda Japonka, laureatka konkursu chopinowskiego.", fr: "Une jeune Japonaise, lauréate du concours Chopin." },
          { who: "A", pl: "Podobno takie koncerty odbywają się tam od lat.", fr: "Il paraît que de tels concerts ont lieu là-bas depuis des années." },
          { who: "B", pl: "Tak, w każdą niedzielę od tysiąc dziewięćset pięćdziesiątego dziewiątego roku.", fr: "Oui, chaque dimanche depuis 1959.",
            target: true, wordBank: ["Tak", "w", "każdą", "niedzielę", "od", "tysiąc", "dziewięćset", "pięćdziesiątego", "dziewiątego", "roku", "pięćdziesiąty", "dziewiąty", "rok", "każdy"] }
        ]
      }
    ],
    readings: [
      {
        id: "r-68-1",
        title: "Chopin — dziecko dwóch ojczyzn",
        questionLang: "pl",
        paragraphs: [
          "Fryderyk Chopin urodził się w tysiąc osiemset dziesiątym roku w Żelazowej Woli, niedaleko Warszawy. Jego ojciec był Francuzem, a matka Polką, więc od dziecka słyszał w domu dwa języki.",
          "Talent chłopca zauważono bardzo szybko. Mając osiem lat, zagrał swój pierwszy publiczny koncert, a warszawskie gazety pisały o nim jak o drugim Mozarcie.",
          "W listopadzie tysiąc osiemset trzydziestego roku wyjechał z Polski, żeby pokazać się w Europie. Kilka tygodni później wybuchło powstanie listopadowe, a Chopin, słysząc o klęsce, nigdy już nie wrócił do kraju.",
          "Osiadł w Paryżu, gdzie uczył bogatych uczniów i komponował. Nie napisał żadnej opery ani symfonii — całe życie pisał przede wszystkim na fortepian, instrument, który znał najlepiej. Krytycy zarzucali mu, że jego muzyka jest zbyt cicha dla wielkich sal.",
          "Zmarł w tysiąc osiemset czterdziestym dziewiątym roku, mając zaledwie trzydzieści dziewięć lat. Jego ciało zostało pochowane w Paryżu, ale serce, zgodnie z jego wolą, przywieziono do Warszawy.",
          "Dzisiaj jego nazwisko nosi lotnisko, konkurs pianistyczny i setki szkół muzycznych. W Łazienkach, w każdą letnią niedzielę, ktoś gra jego utwory pod pomnikiem, a publiczność siedzi na trawie i słucha w ciszy. Turyści pytają czasem, czy Chopin był Polakiem, czy Francuzem, a Polacy odpowiadają wtedy, że jego serce leży w Warszawie."
        ],
        questions: [
          { id: "rq-68-1", question: "Dlaczego Chopin od dziecka słyszał w domu dwa języki?",
            options: ["Bo jego ojciec był Francuzem, a matka Polką", "Bo rodzina często podróżowała po Europie", "Bo uczył się francuskiego w szkole"], answer: "Bo jego ojciec był Francuzem, a matka Polką" },
          { id: "rq-68-2", question: "Ile lat miał Chopin, gdy zagrał pierwszy publiczny koncert?",
            options: ["Osiem", "Dziesięć", "Dziewiętnaście"], answer: "Osiem" },
          { id: "rq-68-3", question: "Co się stało kilka tygodni po jego wyjeździe z Polski?",
            options: ["Wybuchło powstanie listopadowe", "Zmarła jego matka", "Zamknięto warszawskie teatry"], answer: "Wybuchło powstanie listopadowe" },
          { id: "rq-68-4", question: "Czego Chopin nigdy nie napisał?",
            options: ["Opery ani symfonii", "Mazurków ani polonezów", "Utworów na fortepian"], answer: "Opery ani symfonii" },
          { id: "rq-68-5", question: "Co przywieziono do Warszawy zgodnie z wolą Chopina?",
            options: ["Jego serce", "Jego ciało", "Jego fortepian"], answer: "Jego serce" }
        ]
      }
    ],
    productions: [
      { id: "p-68-1", prompt: "Écris les années EN TOUTES LETTRES : « Il est né en 1810 et il est mort en 1849. »",
        answers: ["Urodził się w tysiąc osiemset dziesiątym roku i zmarł w tysiąc osiemset czterdziestym dziewiątym roku.", "Urodził się w tysiąc osiemset dziesiątym roku, a zmarł w tysiąc osiemset czterdziestym dziewiątym roku."],
        grammarFocus: "g-68-1", hint: "seules la dizaine et l'unité se déclinent, au locatif après « w »" },
      { id: "p-68-2", prompt: "Traduis avec un participe en -ąc : « En écoutant cette mazurka, je pense à la Pologne. »",
        answers: ["Słuchając tego mazurka, myślę o Polsce.", "Myślę o Polsce, słuchając tego mazurka."],
        grammarFocus: "g-68-2", hint: "-ąc : le sujet des deux actions est le même" },
      { id: "p-68-3", prompt: "Traduis avec un participe antérieur en -wszy : « Après avoir entendu le concert, le public s'est levé. »",
        answers: ["Usłyszawszy koncert, publiczność wstała.", "Usłyszawszy koncert, publiczność podniosła się."],
        grammarFocus: "g-68-2", hint: "usłyszeć → usłyszawszy, forme invariable" }
    ]
  },

  /* ================ Le sport polonais ====================== */
  {
    id: "lesson-69",
    order: 79,
    title: "Sport po polsku — compter les gens et comparer",
    theme: "sport",
    mascotIntro:
      "Trois sauteurs sur le podium, cinq supporters dans le froid : compter des personnes en polonais, c'est une grammaire à part. 🎿",
    grammarNotes: [
      {
        id: "g-69-1",
        title: "Compter des personnes : dwóch, trzech, pięciu",
        explanationFr:
          "Compter des hommes (ou un groupe mixte) impose une forme spéciale du numéral : dwóch / trzech / czterech / pięciu, avec le nom au GÉNITIF et le verbe au NEUTRE SINGULIER au passé — « Pięciu graczy wyszło z boiska. » La variante dwaj / trzej gracze wyszli existe et se conjugue normalement. Pour des femmes ou des choses, 2 à 4 se comportent normalement (« dwie zawodniczki wygrały »), mais à partir de 5 le nom repasse au génitif et le verbe au neutre : « pięć zawodniczek wygrało ».",
        examples: [
          { pl: "Dwóch zawodników opuściło boisko przed końcem meczu.", fr: "Deux joueurs ont quitté le terrain avant la fin du match.", note: "dwóch + génitif, verbe au neutre singulier" },
          { pl: "Pięć zawodniczek zdobyło medale na mistrzostwach.", fr: "Cinq joueuses ont remporté des médailles au championnat.", note: "à partir de 5 : génitif + verbe neutre, même pour des femmes" }
        ]
      },
      {
        id: "g-69-2",
        title: "Comparer plus finement : coraz… et im… tym…",
        explanationFr:
          "« coraz » + comparatif = de plus en plus : coraz lepiej, coraz szybciej, coraz mniej kibiców. La corrélation « plus…, plus… » se dit « im… tym… », avec un comparatif dans CHACUN des deux membres : « Im więcej trenuje, tym lepiej gra. » Deux tournures utiles à côté : « jak najlepiej » (le mieux possible) et le « niż » de la comparaison ordinaire.",
        examples: [
          { pl: "Ona gra coraz lepiej i coraz spokojniej.", fr: "Elle joue de mieux en mieux et de plus en plus calmement.", note: "coraz + comparatif de l'adverbe" },
          { pl: "Im więcej trenuje, tym lepiej gra.", fr: "Plus il s'entraîne, mieux il joue.", note: "im… tym… : un comparatif de chaque côté" }
        ]
      }
    ],
    vocabulary: [
      { id: "v-69-zawodnik", pl: "zawodnik", fr: "le sportif / le joueur", category: "sport",
        example: { pl: "Ten zawodnik trenuje sześć dni w tygodniu.", fr: "Ce sportif s'entraîne six jours par semaine." } },
      { id: "v-69-mecz", pl: "mecz", fr: "le match", category: "sport",
        example: { pl: "Mecz został przerwany przez deszcz.", fr: "Le match a été interrompu par la pluie." } },
      { id: "v-69-druzyna", pl: "drużyna", fr: "l'équipe", category: "sport",
        example: { pl: "Cała drużyna przyjechała jednym autobusem.", fr: "Toute l'équipe est venue dans un seul bus." } },
      { id: "v-69-mistrzostwa", pl: "mistrzostwa", fr: "le championnat", category: "sport",
        example: { pl: "Mistrzostwa odbędą się w Krakowie.", fr: "Le championnat aura lieu à Cracovie." } },
      { id: "v-69-zwyciestwo", pl: "zwycięstwo", fr: "la victoire", category: "sport",
        example: { pl: "To zwycięstwo było zupełnie nieoczekiwane.", fr: "Cette victoire était totalement inattendue." } },
      { id: "v-69-porazka", pl: "porażka", fr: "la défaite", category: "sport",
        example: { pl: "Po tej porażce trener stracił pracę.", fr: "Après cette défaite, l'entraîneur a perdu son poste." } },
      { id: "v-69-trener", pl: "trener", fr: "l'entraîneur", category: "personne",
        example: { pl: "Trener nie rozmawia z dziennikarzami.", fr: "L'entraîneur ne parle pas aux journalistes." } },
      { id: "v-69-kibic", pl: "kibic", fr: "le supporter", category: "personne",
        example: { pl: "Kibice śpiewali przez cały mecz.", fr: "Les supporters ont chanté pendant tout le match." } },
      { id: "v-69-rekord", pl: "rekord", fr: "le record", category: "sport",
        example: { pl: "Ten rekord stoi od dwudziestu lat.", fr: "Ce record tient depuis vingt ans." } },
      { id: "v-69-skocznia", pl: "skocznia", fr: "le tremplin (saut à ski)", category: "sport",
        example: { pl: "Skocznia w Zakopanem jest najbardziej znana.", fr: "Le tremplin de Zakopane est le plus connu." } }
    ],
    sentences: [
      { id: "s-69-1", pl: "Trzech polskich skoczków stanęło na podium w Zakopanem.", fr: "Trois sauteurs polonais sont montés sur le podium à Zakopane.", grammarFocus: "g-69-1", clozeWord: "Trzech",
        wordBank: ["Trzech", "polskich", "skoczków", "stanęło", "na", "podium", "w", "Zakopanem", "trzej", "stanęli", "skoczkowie", "polscy"] },
      { id: "s-69-2", pl: "Pięciu kibiców czekało pod stadionem od szóstej rano.", fr: "Cinq supporters attendaient devant le stade depuis six heures du matin.", grammarFocus: "g-69-1", clozeWord: "Pięciu",
        wordBank: ["Pięciu", "kibiców", "czekało", "pod", "stadionem", "od", "szóstej", "rano", "pięć", "czekali", "kibice", "szósta"] },
      { id: "s-69-3", pl: "Nasza drużyna gra coraz lepiej, ale kibiców jest coraz mniej.", fr: "Notre équipe joue de mieux en mieux, mais il y a de moins en moins de supporters.", grammarFocus: "g-69-2", clozeWord: "lepiej",
        wordBank: ["Nasza", "drużyna", "gra", "coraz", "lepiej", "ale", "kibiców", "jest", "coraz", "mniej", "lepszy", "mniejszy", "kibice", "dobrze"] },
      { id: "s-69-4", pl: "Im dłużej trenujesz, tym łatwiej znosisz porażki i krytykę.", fr: "Plus tu t'entraînes longtemps, plus facilement tu supportes les défaites et la critique.", grammarFocus: "g-69-2", clozeWord: "łatwiej",
        wordBank: ["Im", "dłużej", "trenujesz", "tym", "łatwiej", "znosisz", "porażki", "i", "krytykę", "dłuższy", "łatwy", "porażka", "krytyka"] }
    ],
    dialogues: [
      {
        id: "d-69-1",
        title: "Après la finale",
        lines: [
          { who: "A", pl: "Widziałeś finał mistrzostw w siatkówce?", fr: "As-tu vu la finale du championnat de volley ?" },
          { who: "B", pl: "Oczywiście, dwóch naszych zawodników zdobyło ponad dwadzieścia punktów.", fr: "Bien sûr, deux de nos joueurs ont marqué plus de vingt points." },
          { who: "A", pl: "Podobno trener odchodzi po tym sezonie.", fr: "Il paraît que l'entraîneur s'en va après cette saison." },
          { who: "B", pl: "Szkoda, bo drużyna gra coraz spokojniej.", fr: "Dommage, car l'équipe joue de plus en plus calmement." },
          { who: "A", pl: "Myślisz, że nowy trener będzie lepszy?", fr: "Tu penses que le nouvel entraîneur sera meilleur ?" },
          { who: "B", pl: "Im więcej zmian, tym trudniej zbudować dobrą drużynę.", fr: "Plus il y a de changements, plus il est difficile de construire une bonne équipe.",
            target: true, wordBank: ["Im", "więcej", "zmian", "tym", "trudniej", "zbudować", "dobrą", "drużynę", "trudny", "zmiany", "dobra", "drużyna"] }
        ]
      }
    ],
    readings: [
      {
        id: "r-69-1",
        title: "Sport, który łączy Polaków",
        questionLang: "pl",
        paragraphs: [
          "Polacy mówią, że ich narodowym sportem jest piłka nożna, ale wyniki bywają rozczarowujące. Znacznie częściej cieszą się z sukcesów w skokach narciarskich, siatkówce i tenisie.",
          "Zimą całe rodziny siadają przed telewizorem, żeby obejrzeć konkurs skoków. Kiedy skacze Polak, ulice pustoszeją, a w oknach widać flagi. Najpierw bohaterem był Adam Małysz, potem Kamil Stoch, który zdobył trzy złote medale olimpijskie.",
          "Siatkarze wygrali mistrzostwa świata dwa razy z rzędu, w dwa tysiące czternastym i dwa tysiące osiemnastym roku. To sport zespołowy, w którym Polska od lat należy do najlepszych. Mecze siatkówki wypełniają hale, a bilety znikają w kilka minut.",
          "Największą gwiazdą ostatnich lat jest jednak Iga Świątek, tenisistka, która kilka razy wygrała Rolanda Garrosa i długo była pierwsza na świecie. Im więcej wygrywa, tym więcej dziewczynek zapisuje się do klubów tenisowych.",
          "W piłce nożnej wszystko kręci się wokół Roberta Lewandowskiego, najlepszego strzelca w historii kadry. Kibice powtarzają jednak, że jeden zawodnik nie zrobi z drużyny mistrza, i mają rację.",
          "Ciekawe jest to, że Polacy najbardziej kochają sporty indywidualne, w których pojedynczy człowiek walczy sam. Może dlatego skoki i tenis budzą większe emocje niż mecze ligowe. Trener kadry siatkarzy powiedział kiedyś, że im mniej mówi się o drużynie, tym lepiej ona gra."
        ],
        questions: [
          { id: "rq-69-1", question: "Z jakich sportów Polacy cieszą się częściej niż z piłki nożnej?",
            options: ["Ze skoków, siatkówki i tenisa", "Z koszykówki i lekkoatletyki", "Z hokeja i pływania"], answer: "Ze skoków, siatkówki i tenisa" },
          { id: "rq-69-2", question: "Ile złotych medali olimpijskich zdobył Kamil Stoch?",
            options: ["Trzy", "Dwa", "Cztery"], answer: "Trzy" },
          { id: "rq-69-3", question: "Kiedy według tekstu siatkarze wygrali mistrzostwa świata?",
            options: ["W dwa tysiące czternastym i osiemnastym roku", "W dwa tysiące dziesiątym i czternastym roku", "Tylko raz, w dwa tysiące osiemnastym roku"], answer: "W dwa tysiące czternastym i osiemnastym roku" },
          { id: "rq-69-4", question: "Co się dzieje, im więcej wygrywa Iga Świątek?",
            options: ["Więcej dziewczynek zapisuje się do klubów tenisowych", "Więcej ludzi kupuje bilety na mecze piłki nożnej", "Mniej Polaków interesuje się skokami"], answer: "Więcej dziewczynek zapisuje się do klubów tenisowych" },
          { id: "rq-69-5", question: "Jakie sporty Polacy kochają najbardziej, według ostatniego akapitu?",
            options: ["Sporty indywidualne", "Sporty zespołowe", "Sporty zimowe"], answer: "Sporty indywidualne" }
        ]
      }
    ],
    productions: [
      { id: "p-69-1", prompt: "Traduis (il s'agit d'hommes) : « Trois joueurs ont quitté le terrain. »",
        answers: ["Trzech zawodników opuściło boisko.", "Trzej zawodnicy opuścili boisko."],
        grammarFocus: "g-69-1", hint: "trzech + génitif + verbe au neutre, ou la variante trzej + nominatif" },
      { id: "p-69-2", prompt: "Traduis : « Cinq supporters attendaient devant le stade. »",
        answers: ["Pięciu kibiców czekało pod stadionem.", "Pięciu kibiców czekało przed stadionem."],
        grammarFocus: "g-69-1", hint: "à partir de 5 : génitif et verbe au neutre singulier" },
      { id: "p-69-3", prompt: "Traduis avec « im… tym… » : « Plus il s'entraîne longtemps, mieux il supporte la pression. »",
        answers: ["Im dłużej trenuje, tym lepiej znosi presję."],
        grammarFocus: "g-69-2", hint: "un comparatif dans chacun des deux membres" }
    ]
  },

  /* ================ Idiomes et humour (capstone) ============ */
  {
    id: "lesson-70",
    order: 80,
    title: "Powiedzenia i humor — diminutifs, idiomes et langue parlée",
    theme: "idiomes",
    mascotIntro:
      "Dernière étape du sentier : Żubr t'offre une kawka et t'explique pourquoi son cirque n'est pas ton cirque. 🐒",
    grammarNotes: [
      {
        id: "g-70-1",
        title: "Les diminutifs : kawa → kawka → kaweczka",
        explanationFr:
          "Le polonais diminue tout, et pas pour parler de taille : -ek / -ka / -ko, renforcés en -eczek / -eczka (kawa → kawka → kaweczka, chwila → chwilka, piwo → piwko, książka → książeczka). Le diminutif marque l'AFFECTION ou la simple politesse : « Wpadnij na kawkę » n'annonce pas un petit café, mais une invitation amicale. Le genre du mot de base est conservé : kawka (féminin), chlebek (masculin), piwko (neutre). Piège social : la « mała prośba » du patron est rarement petite.",
        examples: [
          { pl: "Wpadnij na kawkę, mam chwilkę czasu.", fr: "Passe boire un petit café, j'ai un instant.", note: "kawka et chwilka : de l'affection, pas une taille" },
          { pl: "Kup chlebek i małe piwko na wieczór.", fr: "Achète du pain et une petite bière pour ce soir.", note: "-ek au masculin, -ko au neutre" }
        ]
      },
      {
        id: "g-70-2",
        title: "Idiomes, proverbes et langue parlée",
        explanationFr:
          "Un idiome ne se traduit jamais mot à mot : « bułka z masłem » (un petit pain beurré) = les doigts dans le nez ; « rzucać grochem o ścianę » (jeter des pois contre un mur) = parler dans le vide ; « nie mój cyrk, nie moje małpy » = ce n'est pas mon problème ; « czuć się jak ryba w wodzie » = être comme un poisson dans l'eau. À côté, le registre parlé a ses raccourcis, absents des manuels : spoko (tranquille), nara (salut), ogarnąć (gérer), dawać sobie radę (s'en sortir).",
        examples: [
          { pl: "Ten egzamin to była bułka z masłem.", fr: "Cet examen, c'était les doigts dans le nez.", note: "expression figée : ni le pain ni le beurre au sens propre" },
          { pl: "Spokojnie, jakoś to ogarniemy.", fr: "Tranquille, on va gérer ça d'une manière ou d'une autre.", note: "ogarnąć : partout à l'oral, nulle part dans les manuels" }
        ]
      }
    ],
    vocabulary: [
      { id: "v-70-bulka", pl: "bułka z masłem", fr: "les doigts dans le nez (litt. un petit pain beurré)", category: "idiome",
        example: { pl: "Dla niej ten test to bułka z masłem.", fr: "Pour elle, ce test, c'est les doigts dans le nez." } },
      { id: "v-70-groch", pl: "rzucać grochem o ścianę", fr: "parler dans le vide", category: "idiome",
        example: { pl: "Rozmowa z nim to rzucanie grochem o ścianę.", fr: "Parler avec lui, c'est parler dans le vide." } },
      { id: "v-70-cyrk", pl: "nie mój cyrk, nie moje małpy", fr: "ce n'est pas mon problème", category: "idiome",
        example: { pl: "Niech sami decydują, nie mój cyrk, nie moje małpy.", fr: "Qu'ils décident eux-mêmes, ce n'est pas mon problème." } },
      { id: "v-70-ryba", pl: "czuć się jak ryba w wodzie", fr: "être comme un poisson dans l'eau", category: "idiome",
        example: { pl: "W Krakowie czuję się jak ryba w wodzie.", fr: "À Cracovie, je suis comme un poisson dans l'eau." } },
      { id: "v-70-ogarnac", pl: "ogarnąć", fr: "gérer / s'occuper de (familier)", category: "familier",
        example: { pl: "Nie martw się, ogarnę to do wieczora.", fr: "Ne t'inquiète pas, je gère ça avant ce soir." } },
      { id: "v-70-spoko", pl: "spoko", fr: "tranquille / pas de souci (familier)", category: "familier",
        example: { pl: "Spoko, nie musisz się spieszyć.", fr: "Tranquille, tu n'as pas besoin de te presser." } },
      { id: "v-70-rada", pl: "dawać sobie radę", fr: "s'en sortir / se débrouiller", category: "familier",
        example: { pl: "Sama daje sobie radę od lat.", fr: "Elle se débrouille seule depuis des années." } },
      { id: "v-70-kawka", pl: "kawka", fr: "un petit café (affectueux)", category: "diminutif",
        example: { pl: "Idziemy na kawkę po pracy?", fr: "On va boire un petit café après le travail ?" } },
      { id: "v-70-chwilka", pl: "chwilka", fr: "un petit instant", category: "diminutif",
        example: { pl: "Poczekaj chwilkę, zaraz wracam.", fr: "Attends un petit instant, je reviens tout de suite." } },
      { id: "v-70-zdrobnienie", pl: "zdrobnienie", fr: "le diminutif", category: "grammaire",
        example: { pl: "Polski kocha zdrobnienia.", fr: "Le polonais adore les diminutifs." } }
    ],
    sentences: [
      { id: "s-70-1", pl: "Wpadnij wieczorem na kawkę, mam dla ciebie małą książeczkę.", fr: "Passe ce soir boire un petit café, j'ai un petit livre pour toi.", grammarFocus: "g-70-1", clozeWord: "kawkę",
        wordBank: ["Wpadnij", "wieczorem", "na", "kawkę", "mam", "dla", "ciebie", "małą", "książeczkę", "kawa", "książka", "mały", "tobie"] },
      { id: "s-70-2", pl: "Daj mi chwilkę, zrobię ci herbatkę i kanapeczkę.", fr: "Donne-moi un petit instant, je te fais un petit thé et un petit sandwich.", grammarFocus: "g-70-1", clozeWord: "chwilkę",
        wordBank: ["Daj", "mi", "chwilkę", "zrobię", "ci", "herbatkę", "i", "kanapeczkę", "chwila", "herbata", "kanapka", "tobie"] },
      { id: "s-70-3", pl: "Ten egzamin to była bułka z masłem, spoko.", fr: "Cet examen, c'était les doigts dans le nez, tranquille.", grammarFocus: "g-70-2", clozeWord: "bułka",
        wordBank: ["Ten", "egzamin", "to", "była", "bułka", "z", "masłem", "spoko", "masło", "bułeczka", "był", "spokojnie"] },
      { id: "s-70-4", pl: "Tłumaczenie mu tego to rzucanie grochem o ścianę.", fr: "Lui expliquer ça, c'est parler dans le vide.", grammarFocus: "g-70-2", clozeWord: "grochem",
        wordBank: ["Tłumaczenie", "mu", "tego", "to", "rzucanie", "grochem", "o", "ścianę", "groch", "ściana", "rzucać", "jemu"] }
    ],
    dialogues: [
      {
        id: "d-70-1",
        title: "Ce n'est pas mon cirque",
        lines: [
          { who: "A", pl: "Jak ci poszedł ten trudny egzamin?", fr: "Comment s'est passé cet examen difficile ?" },
          { who: "B", pl: "Spoko, bułka z masłem, naprawdę.", fr: "Tranquille, les doigts dans le nez, vraiment." },
          { who: "A", pl: "A mówiłeś Markowi, żeby się uczył?", fr: "Et as-tu dit à Marek de réviser ?" },
          { who: "B", pl: "Mówiłem, ale to było rzucanie grochem o ścianę.", fr: "Je le lui ai dit, mais c'était parler dans le vide." },
          { who: "A", pl: "I co teraz z nim będzie?", fr: "Et qu'est-ce qui va lui arriver maintenant ?" },
          { who: "B", pl: "Nie mój cyrk, nie moje małpy, jakoś sobie poradzi.", fr: "Ce n'est pas mon problème, il s'en sortira bien.",
            target: true, wordBank: ["Nie", "mój", "cyrk", "nie", "moje", "małpy", "jakoś", "sobie", "poradzi", "moja", "małpa", "poradzę", "cyrku"] }
        ]
      }
    ],
    readings: [
      {
        id: "r-70-1",
        title: "Dlaczego Polacy mówią zdrobnieniami?",
        questionLang: "pl",
        paragraphs: [
          "Obcokrajowcy, którzy uczą się polskiego, szybko zauważają dziwną rzecz: Polacy zdrabniają prawie wszystko. Kawa staje się kawką, chwila chwilką, a piwo piwkiem, choć nikt nie ma na myśli mniejszej porcji.",
          "Zdrobnienie nie mówi o rozmiarze, ale o nastawieniu mówiącego. « Wpadnij na kawkę » to zaproszenie do rozmowy, nie do wypicia małej kawy. Kelner, który pyta « herbatkę? », jest po prostu uprzejmy.",
          "Bywa to jednak podstępne. Kiedy szef mówi, że ma « małą prośbę », często chodzi o pracę na całą sobotę. Im mniejsze zdrobnienie, tym większe zadanie, żartują pracownicy.",
          "Druga pułapka to idiomy, których nie wolno tłumaczyć słowo w słowo. « Bułka z masłem » oznacza, że coś było bardzo łatwe, a « rzucać grochem o ścianę » znaczy, że mówimy do kogoś bez żadnego efektu.",
          "Najbardziej lubiane jest chyba powiedzenie « nie mój cyrk, nie moje małpy », czyli « to nie moja sprawa ». Zrobiło ono karierę także za granicą, bo obcokrajowcy uważają je za wyjątkowo obrazowe.",
          "Do tego dochodzi język potoczny, którego nie ma w podręcznikach. Spoko znaczy « w porządku », nara to « do zobaczenia », a ogarnąć znaczy « jakoś sobie z czymś poradzić ». Kto zrozumie zdanie « Spoko, ogarnę to na spokojnie », ten naprawdę zaczyna czuć się w polskim jak ryba w wodzie."
        ],
        questions: [
          { id: "rq-70-1", question: "O czym mówi zdrobnienie w polskim?",
            options: ["O nastawieniu mówiącego, nie o rozmiarze", "Zawsze o mniejszej porcji", "O tym, że mówimy do dziecka"], answer: "O nastawieniu mówiącego, nie o rozmiarze" },
          { id: "rq-70-2", question: "Co często znaczy « mała prośba » szefa?",
            options: ["Pracę na całą sobotę", "Krótkie zadanie na pięć minut", "Zaproszenie na kawę"], answer: "Pracę na całą sobotę" },
          { id: "rq-70-3", question: "Co znaczy « rzucać grochem o ścianę »?",
            options: ["Mówić do kogoś bez żadnego efektu", "Że coś jest bardzo łatwe", "Że ktoś się złości i krzyczy"], answer: "Mówić do kogoś bez żadnego efektu" },
          { id: "rq-70-4", question: "Dlaczego powiedzenie o cyrku i małpach zrobiło karierę za granicą?",
            options: ["Bo obcokrajowcy uważają je za obrazowe", "Bo pochodzi z angielskiego", "Bo używają go tylko młodzi ludzie"], answer: "Bo obcokrajowcy uważają je za obrazowe" },
          { id: "rq-70-5", question: "Co znaczy « ogarnąć » w języku potocznym?",
            options: ["Jakoś sobie z czymś poradzić", "Do zobaczenia", "W porządku"], answer: "Jakoś sobie z czymś poradzić" }
        ]
      }
    ],
    productions: [
      { id: "p-70-1", prompt: "Traduis avec des diminutifs : « Passe boire un petit café, j'ai un petit instant. »",
        answers: ["Wpadnij na kawkę, mam chwilkę.", "Wpadnij na kawkę, mam chwilkę czasu."],
        grammarFocus: "g-70-1", hint: "kawa → kawka, chwila → chwilka" },
      { id: "p-70-2", prompt: "Traduis en utilisant un idiome : « Cet examen, c'était les doigts dans le nez. »",
        answers: ["Ten egzamin to była bułka z masłem.", "Ten egzamin był bułką z masłem."],
        grammarFocus: "g-70-2", hint: "bułka z masłem, expression figée" },
      { id: "p-70-3", prompt: "Traduis en registre familier : « Tranquille, je vais gérer ça. »",
        answers: ["Spoko, ogarnę to.", "Spoko, jakoś to ogarnę.", "Spoko, ja to ogarnę.", "Spokojnie, ogarnę to."],
        grammarFocus: "g-70-2", hint: "spoko + ogarnąć au futur perfectif" }
    ]
  },
  /* Sentier 15 « Le sentier des voix ». Même standard que le sentier 14 :
     `example` sur chaque entrée de vocabulaire, un dialogue, une lecture longue
     à questions polonaises, trois productions, et 3 à 4 distracteurs
     grammaticaux par `wordBank`. Les cinq leçons comblent les derniers trous
     B2 du parcours : voix impersonnelle en -no/-to, participe actif en -ący,
     `się` impersonnel, passif imperfectif, irréel du passé, modalisation,
     numéraux aux cas obliques, régimes prépositionnels fixes, concession fine
     et opposition déterminé / indéterminé. Aucun chiffre dans les `pl` des
     phrases et des répliques : `Speech.normalize` convertit les nombres en
     mots, ce qui décalerait le compte de jetons de la banque. */
  /* =============================== 71 ================================ */
  {
    id: "lesson-71",
    order: 81,
    title: "Kino polskie — le cinéma polonais",
    theme: "cinéma",
    mascotIntro:
      "Żubr éteint la lumière et lance le projecteur : aujourd'hui le polonais raconte sans jamais dire qui a fait quoi. 🎬",
    grammarNotes: [
      {
        id: "g-71-1",
        title: "La voix impersonnelle en -no / -to",
        explanationFr:
          "C'est le passé sans sujet, et c'est la forme normale du récit historique et de la presse. On le forme sur le participe passif, en remplaçant sa terminaison par -o : napisany → napisano, nakręcony → nakręcono, przyjęty → przyjęto, pokazany → pokazano. La forme est INVARIABLE : aucun accord de genre ni de nombre, et le complément reste à l'accusatif (nakręcono film). Trois tournures à ne pas confondre : « nakręcili film » suppose un sujet déjà connu, « film został nakręcony przez Wajdę » nomme l'agent (cf. la leçon sur la littérature), « film nakręcono w Łodzi » dit seulement que ça a été fait.",
        examples: [
          {
            pl: "Ten film nakręcono w Łodzi w latach siedemdziesiątych.",
            fr: "Ce film a été tourné à Łódź dans les années soixante-dix.",
            note: "nakręcony → nakręcono ; « film » reste à l'accusatif"
          },
          {
            pl: "Scenariusz napisano szybko, ale aktorów szukano długo.",
            fr: "Le scénario a été écrit vite, mais on a longtemps cherché des acteurs.",
            note: "deux impersonnels ; szukać → szukano + génitif"
          }
        ]
      },
      {
        id: "g-71-2",
        title: "Le participe adjectival actif en -ący",
        explanationFr:
          "Il traduit « qui fait » sans passer par une relative en « który ». On le forme sur la 3e personne du PLURIEL du présent, en remplaçant -ą par -ący : grają → grający, rosną → rosnący, oglądają → oglądający, mówią → mówiący. Ensuite il se décline et s'accorde comme un adjectif ordinaire : rosnąca popularność, widzowie oglądający film, o rosnącej liczbie widzów. Deux limites : il n'existe QUE pour les verbes imperfectifs (pas de « zrobiący »), et il ne se confond pas avec le participe adverbial en -ąc vu avec Chopin, qui est invariable et décrit une action simultanée.",
        examples: [
          {
            pl: "Widzowie oglądający ten film długo o nim rozmawiają.",
            fr: "Les spectateurs qui regardent ce film en parlent longuement.",
            note: "oglądają → oglądający, accordé au masculin personnel pluriel"
          },
          {
            pl: "Rosnąca popularność polskiego kina cieszy młodych reżyserów.",
            fr: "La popularité croissante du cinéma polonais réjouit les jeunes réalisateurs.",
            note: "rosną → rosnący, ici au féminin singulier : rosnąca"
          }
        ]
      }
    ],
    vocabulary: [
      { id: "v-71-rezyser", pl: "reżyser", fr: "le réalisateur / le metteur en scène", category: "métier",
        example: { pl: "Reżyser tego filmu zdobył wiele nagród.", fr: "Le réalisateur de ce film a remporté de nombreux prix." } },
      { id: "v-71-scenariusz", pl: "scenariusz", fr: "le scénario", category: "objet",
        example: { pl: "Scenariusz napisano w ciągu jednego miesiąca.", fr: "Le scénario a été écrit en un mois." } },
      { id: "v-71-zdjecia", pl: "zdjęcia", fr: "la photographie / le tournage (d'un film)", category: "objet",
        example: { pl: "Zdjęcia do tego filmu robiono przez dwa lata.", fr: "Le tournage de ce film a duré deux ans." } },
      { id: "v-71-widz", pl: "widz", fr: "le spectateur", category: "personne",
        example: { pl: "Widzowie oglądający ten film często płaczą.", fr: "Les spectateurs qui regardent ce film pleurent souvent." } },
      { id: "v-71-nagroda", pl: "nagroda", fr: "le prix / la récompense", category: "objet",
        example: { pl: "Ten film dostał nagrodę na festiwalu w Gdyni.", fr: "Ce film a reçu un prix au festival de Gdynia." } },
      { id: "v-71-ekranizacja", pl: "ekranizacja", fr: "l'adaptation au cinéma", category: "objet",
        example: { pl: "Ekranizacja tej powieści była lepsza niż książka.", fr: "L'adaptation de ce roman était meilleure que le livre." } },
      { id: "v-71-arcydzielo", pl: "arcydzieło", fr: "le chef-d'œuvre", category: "objet",
        example: { pl: "Dekalog uważa się dziś za arcydzieło.", fr: "On considère aujourd'hui le Décalogue comme un chef-d'œuvre." } },
      { id: "v-71-nakrecic", pl: "nakręcić", fr: "tourner (un film)", category: "verbe",
        example: { pl: "Ten film nakręcono w prawdziwym mieszkaniu.", fr: "Ce film a été tourné dans un vrai appartement." } },
      { id: "v-71-wyrezyserowac", pl: "wyreżyserować", fr: "réaliser / mettre en scène", category: "verbe",
        example: { pl: "Wajda wyreżyserował ponad czterdzieści filmów.", fr: "Wajda a réalisé plus de quarante films." } },
      { id: "v-71-wzruszajacy", pl: "wzruszający", fr: "émouvant", category: "adjectif",
        example: { pl: "To najbardziej wzruszający film, jaki widziałem.", fr: "C'est le film le plus émouvant que j'aie vu." } }
    ],
    sentences: [
      { id: "s-71-1", pl: "W Łodzi nakręcono wiele najważniejszych polskich filmów.", fr: "C'est à Łódź qu'ont été tournés beaucoup des plus importants films polonais.", grammarFocus: "g-71-1", clozeWord: "nakręcono",
        wordBank: ["W", "Łodzi", "nakręcono", "wiele", "najważniejszych", "polskich", "filmów", "nakręcili", "najważniejsze", "polskie", "filmy"] },
      { id: "s-71-2", pl: "Scenariusz napisano szybko, ale zdjęcia robiono przez dwa lata.", fr: "Le scénario a été écrit vite, mais le tournage a duré deux ans.", grammarFocus: "g-71-1", clozeWord: "napisano",
        wordBank: ["Scenariusz", "napisano", "szybko", "ale", "zdjęcia", "robiono", "przez", "dwa", "lata", "napisali", "robili", "napisane", "zdjęć"] },
      { id: "s-71-3", pl: "Widzowie oglądający ten film długo o nim rozmawiają.", fr: "Les spectateurs qui regardent ce film en parlent longuement.", grammarFocus: "g-71-2",
        wordBank: ["Widzowie", "oglądający", "ten", "film", "długo", "o", "nim", "rozmawiają", "oglądając", "oglądani", "oglądające", "widzowi"] },
      { id: "s-71-4", pl: "Rosnąca popularność polskiego kina cieszy młodych reżyserów.", fr: "La popularité croissante du cinéma polonais réjouit les jeunes réalisateurs.", grammarFocus: "g-71-2", clozeWord: "Rosnąca",
        wordBank: ["Rosnąca", "popularność", "polskiego", "kina", "cieszy", "młodych", "reżyserów", "rosnący", "rosnąc", "polska", "reżyserzy"] }
    ],
    dialogues: [
      {
        id: "d-71-1",
        title: "À la sortie de la séance",
        lines: [
          { who: "A", pl: "Jak ci się podobał ten film?", fr: "Comment as-tu trouvé ce film ?" },
          { who: "B", pl: "Bardzo, chociaż początek był trochę wolny.", fr: "Beaucoup, même si le début était un peu lent." },
          { who: "A", pl: "Wiesz, że nakręcono go w Łodzi?", fr: "Tu sais qu'il a été tourné à Łódź ?" },
          { who: "B", pl: "Nie wiedziałem. Podobno uczył się tam Kieślowski.", fr: "Je ne savais pas. Il paraît que Kieślowski y a fait ses études." },
          { who: "A", pl: "Właśnie. A co sądzisz o aktorach?", fr: "Exactement. Et que penses-tu des acteurs ?" },
          { who: "B", pl: "Aktorzy grający główne role byli naprawdę wzruszający.", fr: "Les acteurs qui jouaient les rôles principaux étaient vraiment émouvants.",
            target: true, wordBank: ["Aktorzy", "grający", "główne", "role", "byli", "naprawdę", "wzruszający", "grając", "grani", "wzruszające", "główna"] }
        ]
      }
    ],
    readings: [
      {
        id: "r-71-1",
        title: "Łódź, miasto filmu",
        questionLang: "pl",
        paragraphs: [
          "Kiedy w 1948 roku otwierano w Łodzi szkołę filmową, nikt nie przypuszczał, że stanie się ona jedną z najważniejszych uczelni artystycznych w Europie. Warszawa leżała wtedy w ruinach, dlatego nową instytucję umieszczono w mieście, które wojna zniszczyła znacznie mniej.",
          "W łódzkich pracowniach uczyli się reżyserzy, których nazwiska zna dziś cały świat: Andrzej Wajda, Roman Polański, Krzysztof Kieślowski i Jerzy Skolimowski. Mówi się, że studenci spędzali więcej czasu na słynnych schodach szkoły niż na wykładach.",
          "Filmy Wajdy opowiadały przede wszystkim o polskiej historii. Kiedy w 1981 roku pokazano Człowieka z żelaza, widzowie oglądający go w kinach mieli poczucie, że patrzą na własne życie. W grudniu tego samego roku wprowadzono stan wojenny i wiele filmów po prostu zatrzymano.",
          "Kieślowski wybrał inną drogę. Jego Dekalog nakręcono dla telewizji, ale szybko uznano go za arcydzieło. Potem powstały Trzy kolory, a dwie części tej trylogii nagrodzono w Wenecji i w Berlinie. Reżyser zmarł w 1996 roku, zostawiając widzom filmy, o których wciąż się dyskutuje.",
          "Współczesne polskie kino nie żyje jednak tylko przeszłością. Rosnąca liczba młodych twórców opowiada o dzisiejszej Polsce, a filmy takie jak Ida Pawła Pawlikowskiego pokazały, że polska historia nadal interesuje zagraniczną publiczność. Ten film nagrodzono Oscarem w 2015 roku.",
          "Co roku we wrześniu organizuje się w Gdyni festiwal polskich filmów fabularnych. Przyjeżdżają na niego nie tylko krytycy, lecz także zwykli widzowie, którzy chcą zobaczyć nowe tytuły przed premierą. Kto raz tam był, wraca zwykle następnego roku."
        ],
        questions: [
          { id: "rq-71-1", question: "Dlaczego szkołę filmową otwarto w Łodzi, a nie w Warszawie?",
            options: ["Bo Warszawa leżała wtedy w ruinach", "Bo w Łodzi mieszkało więcej reżyserów", "Bo Łódź była wtedy stolicą Polski"], answer: "Bo Warszawa leżała wtedy w ruinach" },
          { id: "rq-71-2", question: "Gdzie według tekstu studenci spędzali najwięcej czasu?",
            options: ["Na słynnych schodach szkoły", "W kinach w centrum miasta", "Na wykładach z historii filmu"], answer: "Na słynnych schodach szkoły" },
          { id: "rq-71-3", question: "Co stało się kilka miesięcy po pokazaniu Człowieka z żelaza?",
            options: ["Wprowadzono stan wojenny", "Zamknięto szkołę filmową w Łodzi", "Wajda wyjechał z Polski"], answer: "Wprowadzono stan wojenny" },
          { id: "rq-71-4", question: "Dla kogo pierwotnie nakręcono Dekalog?",
            options: ["Dla telewizji", "Dla festiwalu w Cannes", "Dla szkoły filmowej w Łodzi"], answer: "Dla telewizji" },
          { id: "rq-71-5", question: "Kto przyjeżdża na festiwal w Gdyni?",
            options: ["Krytycy i zwykli widzowie", "Tylko zagraniczni dziennikarze", "Wyłącznie studenci szkół filmowych"], answer: "Krytycy i zwykli widzowie" }
        ]
      }
    ],
    productions: [
      { id: "p-71-1", prompt: "Traduis avec la forme impersonnelle en -no : « Ce film a été tourné à Cracovie. »",
        answers: ["Ten film nakręcono w Krakowie.", "Nakręcono ten film w Krakowie."],
        grammarFocus: "g-71-1", hint: "nakręcony → nakręcono, invariable et sans sujet" },
      { id: "p-71-2", prompt: "Traduis avec deux formes impersonnelles : « Le scénario a été écrit vite, mais on a longtemps cherché des acteurs. »",
        answers: ["Scenariusz napisano szybko, ale aktorów szukano długo.", "Scenariusz napisano szybko, ale długo szukano aktorów.", "Scenariusz szybko napisano, ale długo szukano aktorów."],
        grammarFocus: "g-71-1", hint: "napisano ; szukać → szukano + génitif (aktorów)" },
      { id: "p-71-3", prompt: "Traduis avec un participe actif, sans « który » : « Les spectateurs qui regardent ce film pleurent souvent. »",
        answers: ["Widzowie oglądający ten film często płaczą.", "Widzowie oglądający ten film płaczą często."],
        grammarFocus: "g-71-2", hint: "oglądają → oglądający, au masculin personnel pluriel" }
    ]
  },
  /* =============================== 72 ================================ */
  {
    id: "lesson-72",
    order: 82,
    title: "Teatr i sztuka — théâtre et arts",
    theme: "théâtre et arts",
    mascotIntro:
      "Trois coups, le rideau se lève. Żubr te montre comment le polonais parle quand personne n'est le sujet. 🎭",
    grammarNotes: [
      {
        id: "g-72-1",
        title: "Le « się » impersonnel : mówi się, chodzi się",
        explanationFr:
          "C'est le « on » français, et c'est la tournure la plus courante pour énoncer un usage, une règle ou une rumeur. La recette est simple : verbe à la 3e personne du SINGULIER + się, sans aucun sujet — mówi się, że… (on dit que…), do teatru chodzi się wieczorem (on va au théâtre le soir), jak się to robi? (comment fait-on ça ?), nie wchodzi się po trzecim dzwonku (on n'entre pas après la troisième sonnerie). Ne pas le confondre avec le się réfléchi de la routine du matin : là, się renvoyait au sujet (myję się) ; ici il n'y a personne à qui renvoyer. Au passé, le verbe se met au NEUTRE : mówiło się, chodziło się.",
        examples: [
          {
            pl: "W tym teatrze wystawia się głównie polskich autorów.",
            fr: "Dans ce théâtre, on met en scène surtout des auteurs polonais.",
            note: "wystawia (3e sing.) + się, aucun sujet exprimé"
          },
          {
            pl: "Mówi się, że na tę premierę nie ma już biletów.",
            fr: "On dit qu'il n'y a plus de billets pour cette première.",
            note: "mówi się, że + subordonnée : le ouï-dire sans source"
          }
        ]
      },
      {
        id: "g-72-2",
        title: "Le passif imperfectif : jest wystawiany",
        explanationFr:
          "Le passif vu avec la littérature (został wystawiony) énonce un ÉVÉNEMENT achevé : la pièce a été montée, une fois, et c'est fini. Pour un processus, une habitude ou un état qui dure, on emploie być + participe passif IMPERFECTIF : ta sztuka jest wystawiana od dziesięciu lat (elle est jouée depuis dix ans), obraz był pokazywany w całej Europie (le tableau était exposé partout en Europe). Le choix ne dépend donc pas du temps mais de l'aspect : został pokazany (une fois) contre jest pokazywany (régulièrement). Il existe aussi bywa pokazywany, pour « il est parfois exposé ».",
        examples: [
          {
            pl: "To przedstawienie jest wystawiane w Krakowie od wielu lat.",
            fr: "Ce spectacle est joué à Cracovie depuis de nombreuses années.",
            note: "wystawiany (imperfectif) : la pièce est encore à l'affiche"
          },
          {
            pl: "Obraz został skradziony w czasie wojny i wciąż jest poszukiwany.",
            fr: "Le tableau a été volé pendant la guerre et il est toujours recherché.",
            note: "les deux dans une phrase : został (l'événement) puis jest poszukiwany (l'état)"
          }
        ]
      }
    ],
    vocabulary: [
      { id: "v-72-przedstawienie", pl: "przedstawienie", fr: "le spectacle / la représentation", category: "objet",
        example: { pl: "Przedstawienie jest wystawiane od dziesięciu lat.", fr: "Le spectacle est joué depuis dix ans." } },
      { id: "v-72-widownia", pl: "widownia", fr: "la salle / le public", category: "lieu",
        example: { pl: "Widownia była pełna do ostatniego miejsca.", fr: "La salle était pleine jusqu'à la dernière place." } },
      { id: "v-72-scena", pl: "scena", fr: "la scène", category: "lieu",
        example: { pl: "Na scenie stało tylko jedno krzesło.", fr: "Sur la scène, il n'y avait qu'une seule chaise." } },
      { id: "v-72-premiera", pl: "premiera", fr: "la première", category: "objet",
        example: { pl: "Przed premierą trudno kupić bilety.", fr: "Avant la première, il est difficile d'acheter des billets." } },
      { id: "v-72-wystawa", pl: "wystawa", fr: "l'exposition", category: "objet",
        example: { pl: "Ta wystawa jest pokazywana w całej Europie.", fr: "Cette exposition est présentée dans toute l'Europe." } },
      { id: "v-72-obraz", pl: "obraz", fr: "le tableau", category: "objet",
        example: { pl: "Ten obraz malowano przez trzy lata.", fr: "Ce tableau a été peint pendant trois ans." } },
      { id: "v-72-rzezba", pl: "rzeźba", fr: "la sculpture", category: "objet",
        example: { pl: "Rzeźba stoi przed muzeum od wojny.", fr: "La sculpture est devant le musée depuis la guerre." } },
      { id: "v-72-wystawiac", pl: "wystawiać", fr: "mettre en scène / exposer", category: "verbe",
        example: { pl: "Ten teatr wystawia Szekspira co sezon.", fr: "Ce théâtre met en scène Shakespeare chaque saison." } },
      { id: "v-72-oklaski", pl: "oklaski", fr: "les applaudissements", category: "objet",
        example: { pl: "Oklaski trwały ponad dziesięć minut.", fr: "Les applaudissements ont duré plus de dix minutes." } },
      { id: "v-72-aktorstwo", pl: "aktorstwo", fr: "l'art de l'acteur", category: "concept",
        example: { pl: "Aktorstwo w tym przedstawieniu było wybitne.", fr: "Le jeu d'acteur dans ce spectacle était remarquable." } }
    ],
    sentences: [
      { id: "s-72-1", pl: "Do teatru chodzi się wieczorem, a do muzeum w dzień.", fr: "On va au théâtre le soir, et au musée dans la journée.", grammarFocus: "g-72-1", clozeWord: "chodzi",
        wordBank: ["Do", "teatru", "chodzi", "się", "wieczorem", "a", "do", "muzeum", "w", "dzień", "chodzimy", "chodzą", "wieczór", "teatrze"] },
      { id: "s-72-2", pl: "Mówi się, że Grotowski zmienił europejski teatr na zawsze.", fr: "On dit que Grotowski a changé le théâtre européen pour toujours.", grammarFocus: "g-72-1", clozeWord: "Mówi",
        wordBank: ["Mówi", "się", "że", "Grotowski", "zmienił", "europejski", "teatr", "na", "zawsze", "mówię", "zmieniał", "europejskiego", "teatru"] },
      { id: "s-72-3", pl: "To przedstawienie jest wystawiane w Krakowie od wielu lat.", fr: "Ce spectacle est joué à Cracovie depuis de nombreuses années.", grammarFocus: "g-72-2", clozeWord: "wystawiane",
        wordBank: ["To", "przedstawienie", "jest", "wystawiane", "w", "Krakowie", "od", "wielu", "lat", "zostało", "wystawione", "wystawiany", "wiele"] },
      { id: "s-72-4", pl: "Obraz został skradziony w czasie wojny, ale wciąż jest poszukiwany.", fr: "Le tableau a été volé pendant la guerre, mais il est toujours recherché.", grammarFocus: "g-72-2",
        wordBank: ["Obraz", "został", "skradziony", "w", "czasie", "wojny", "ale", "wciąż", "jest", "poszukiwany", "kradziony", "poszukiwano", "wojnie", "zostaje"] }
    ],
    dialogues: [
      {
        id: "d-72-1",
        title: "Avant le lever de rideau",
        lines: [
          { who: "A", pl: "Kiedy się wchodzi na widownię?", fr: "À quel moment est-ce qu'on entre dans la salle ?" },
          { who: "B", pl: "Zwykle dziesięć minut przed początkiem.", fr: "En général dix minutes avant le début." },
          { who: "A", pl: "A czy w Polsce klaszcze się po każdej scenie?", fr: "Et en Pologne, est-ce qu'on applaudit après chaque scène ?" },
          { who: "B", pl: "Raczej nie, oklaski są zwykle na końcu.", fr: "Plutôt non, les applaudissements viennent d'habitude à la fin." },
          { who: "A", pl: "Dobrze wiedzieć. To przedstawienie jest chyba bardzo znane?", fr: "Bon à savoir. Ce spectacle est très connu, je crois ?" },
          { who: "B", pl: "Jest wystawiane w tym teatrze od ponad dwudziestu lat.", fr: "Il est joué dans ce théâtre depuis plus de vingt ans.",
            target: true, wordBank: ["Jest", "wystawiane", "w", "tym", "teatrze", "od", "ponad", "dwudziestu", "lat", "zostało", "wystawione", "dwadzieścia", "teatru"] }
        ]
      }
    ],
    readings: [
      {
        id: "r-72-1",
        title: "Teatr, którego nie da się powtórzyć",
        questionLang: "pl",
        paragraphs: [
          "W polskim teatrze dwudziestego wieku najczęściej powtarza się dwa nazwiska: Jerzy Grotowski i Tadeusz Kantor. Obaj pracowali daleko od Warszawy, obaj mieli niewielkie zespoły, a mimo to o ich metodach dyskutuje się dziś na uczelniach od Nowego Jorku do Tokio.",
          "Grotowski założył swój Teatr Laboratorium we Wrocławiu. Uważał, że teatr nie potrzebuje kostiumów, muzyki ani dekoracji, lecz wyłącznie aktora i widza. Dlatego mówi się o teatrze ubogim. Widownia liczyła czasem czterdzieści osób, a na przedstawienie czekano miesiącami.",
          "Kantor prowadził w Krakowie teatr Cricot 2 i sam stawał na scenie obok aktorów. Jego Umarła klasa była pokazywana na całym świecie przez wiele lat i wciąż uważa się ją za jedno z najważniejszych przedstawień stulecia. Dziś jego prace przechowuje się w krakowskiej Cricotece.",
          "Malarstwo polskie zna podobne napięcie między historią i wyobraźnią. Jan Matejko malował wielkie płótna o przeszłości narodu, a Stanisław Wyspiański pisał dramaty, projektował witraże i rysował portrety dzieci. Obaj są dziś pokazywani w Muzeum Narodowym w Krakowie.",
          "Najbardziej znany obraz w Polsce nie został jednak namalowany przez Polaka. Dama z gronostajem Leonarda da Vinci od końca osiemnastego wieku należy do zbiorów Czartoryskich. W czasie drugiej wojny światowej wywieziono ją do Niemiec, a po wojnie odnaleziono i przywieziono do Krakowa.",
          "Do teatru i do muzeum chodzi się w Polsce chętnie, także w małych miastach. Bilety są zwykle tańsze niż w Europie Zachodniej, a przed premierą trudno je kupić w ostatniej chwili. Kto planuje wieczór w teatrze, rezerwuje miejsce znacznie wcześniej."
        ],
        questions: [
          { id: "rq-72-1", question: "Czego według Grotowskiego teatr nie potrzebuje?",
            options: ["Kostiumów, muzyki i dekoracji", "Aktora i widza", "Dużej widowni i biletów"], answer: "Kostiumów, muzyki i dekoracji" },
          { id: "rq-72-2", question: "Gdzie Kantor prowadził swój teatr?",
            options: ["W Krakowie", "We Wrocławiu", "W Warszawie"], answer: "W Krakowie" },
          { id: "rq-72-3", question: "Co stało się z Damą z gronostajem w czasie drugiej wojny światowej?",
            options: ["Wywieziono ją do Niemiec", "Sprzedano ją we Włoszech", "Ukryto ją w Cricotece"], answer: "Wywieziono ją do Niemiec" },
          { id: "rq-72-4", question: "Kto malował wielkie płótna o przeszłości narodu?",
            options: ["Jan Matejko", "Stanisław Wyspiański", "Tadeusz Kantor"], answer: "Jan Matejko" },
          { id: "rq-72-5", question: "Co tekst mówi o biletach do teatru w Polsce?",
            options: ["Są tańsze niż w Europie Zachodniej", "Można je kupić tylko w dniu premiery", "Są droższe w małych miastach"], answer: "Są tańsze niż w Europie Zachodniej" }
        ]
      }
    ],
    productions: [
      { id: "p-72-1", prompt: "Traduis avec le « się » impersonnel : « En Pologne, on va au théâtre le soir. »",
        answers: ["W Polsce do teatru chodzi się wieczorem.", "W Polsce chodzi się do teatru wieczorem.", "Wieczorem chodzi się w Polsce do teatru.", "W Polsce wieczorem chodzi się do teatru."],
        grammarFocus: "g-72-1", hint: "3e personne du singulier + się, aucun sujet" },
      { id: "p-72-2", prompt: "Traduis avec le « się » impersonnel : « On dit que cette exposition est magnifique. »",
        answers: ["Mówi się, że ta wystawa jest wspaniała.", "Mówi się, że ta wystawa jest znakomita.", "Mówi się, że ta wystawa jest cudowna."],
        grammarFocus: "g-72-1", hint: "mówi się, że + subordonnée" },
      { id: "p-72-3", prompt: "Traduis avec un passif imperfectif : « Cette pièce est jouée à Varsovie depuis dix ans. »",
        answers: ["To przedstawienie jest wystawiane w Warszawie od dziesięciu lat.", "Ta sztuka jest wystawiana w Warszawie od dziesięciu lat."],
        grammarFocus: "g-72-2", hint: "być + participe imperfectif (wystawiany), surtout pas został" }
    ]
  },
  /* =============================== 73 ================================ */
  {
    id: "lesson-73",
    order: 83,
    title: "Solidarność i rok 1989 — la Pologne récente",
    theme: "histoire récente",
    mascotIntro:
      "Żubr pose sa patte sur une grille du chantier naval de Gdańsk. Ici, le polonais parle de ce qui aurait pu ne pas arriver. ⚓",
    grammarNotes: [
      {
        id: "g-73-1",
        title: "L'irréel du passé et le reproche : gdyby nie…, powinien był",
        explanationFr:
          "Le gdyby de l'entretien d'embauche posait une hypothèse encore ouverte. Ici on parle de ce qui est RÉVOLU, et qui aurait pu tourner autrement. Deux tournures à retenir. D'abord gdyby nie + nominatif : gdyby nie Solidarność, Polska nie byłaby wolna (sans Solidarność, la Pologne ne serait pas libre) — la principale reste au conditionnel, la subordonnée n'a pas de verbe. Ensuite le reproche, avec powinien / mógł / musiał suivis de był, accordé au sujet : powinniśmy byli słuchać (nous aurions dû écouter), mógł był powiedzieć (il aurait pu le dire), nie musiał był tego robić. La forme littéraire byłbym poszedł existe encore mais s'entend rarement.",
        examples: [
          {
            pl: "Gdyby nie sierpniowe strajki, ustroju nie zmieniono by tak szybko.",
            fr: "Sans les grèves d'août, le régime n'aurait pas été changé si vite.",
            note: "gdyby nie + nominatif, et un impersonnel au conditionnel : zmieniono by"
          },
          {
            pl: "Powinniśmy byli słuchać wtedy uważniej tych rozmów.",
            fr: "Nous aurions dû écouter ces discussions plus attentivement à l'époque.",
            note: "powinniśmy + byli : le reproche porte sur un fait passé"
          }
        ]
      },
      {
        id: "g-73-2",
        title: "Modaliser une information : podobno, rzekomo, ma być",
        explanationFr:
          "Un historien ou un journaliste ne dit presque jamais une chose sans marquer d'où il la tient. Le polonais dispose d'une échelle complète, du ouï-dire à la quasi-certitude : podobno (il paraît que, neutre), mówi się, że (on dit que), rzekomo et jakoby (prétendument, avec une nette réserve du locuteur), według + génitif (selon), prawdopodobnie (probablement), zapewne (sans doute, très probable), chyba (je crois). Il y a enfin mieć + infinitif au sens de « il serait, on annonce que » : cenzura miała być wtedy ostrzejsza (la censure aurait été plus dure alors). Attention : podobno se place devant le verbe et n'est jamais suivi de que.",
        examples: [
          {
            pl: "Podobno rozmowy przy Okrągłym Stole trwały dłużej, niż zapowiadano.",
            fr: "Il paraît que les discussions de la Table ronde ont duré plus longtemps qu'annoncé.",
            note: "podobno, sans « że » ; zapowiadać → zapowiadano (l'impersonnel en -no)"
          },
          {
            pl: "Według historyków cenzura miała być wtedy znacznie ostrzejsza.",
            fr: "Selon les historiens, la censure aurait été alors bien plus dure.",
            note: "według + génitif ; miała być = « aurait été », l'information est rapportée"
          }
        ]
      }
    ],
    vocabulary: [
      { id: "v-73-strajk", pl: "strajk", fr: "la grève", category: "concept",
        example: { pl: "Strajk w stoczni zaczął się w sierpniu.", fr: "La grève au chantier naval a commencé en août." } },
      { id: "v-73-stoczniowiec", pl: "stoczniowiec", fr: "l'ouvrier des chantiers navals", category: "métier",
        example: { pl: "Stoczniowcy podpisali porozumienie z władzą.", fr: "Les ouvriers des chantiers ont signé un accord avec le pouvoir." } },
      { id: "v-73-wolnosc", pl: "wolność", fr: "la liberté", category: "concept",
        example: { pl: "Podobno nikt nie wierzył wtedy w szybką wolność.", fr: "Il paraît que personne ne croyait alors à une liberté rapide." } },
      { id: "v-73-cenzura", pl: "cenzura", fr: "la censure", category: "concept",
        example: { pl: "Cenzura wycinała całe strony z gazet.", fr: "La censure coupait des pages entières dans les journaux." } },
      { id: "v-73-wybory", pl: "wybory", fr: "les élections", category: "concept",
        example: { pl: "Wybory w czerwcu zmieniły całą Europę.", fr: "Les élections de juin ont changé toute l'Europe." } },
      { id: "v-73-przemiany", pl: "przemiany", fr: "les transformations", category: "concept",
        example: { pl: "Przemiany gospodarcze okazały się trudniejsze, niż zapowiadano.", fr: "Les transformations économiques se sont révélées plus dures qu'annoncé." } },
      { id: "v-73-obalic", pl: "obalić", fr: "renverser (un régime)", category: "verbe",
        example: { pl: "Nikt nie wierzył, że strajk może obalić ustrój.", fr: "Personne ne croyait qu'une grève pouvait renverser un régime." } },
      { id: "v-73-negocjacje", pl: "negocjacje", fr: "les négociations", category: "concept",
        example: { pl: "Negocjacje przy Okrągłym Stole trwały dwa miesiące.", fr: "Les négociations de la Table ronde ont duré deux mois." } },
      { id: "v-73-podziemie", pl: "podziemie", fr: "la clandestinité", category: "concept",
        example: { pl: "W podziemiu wydawano tysiące gazet.", fr: "Des milliers de journaux étaient publiés dans la clandestinité." } },
      { id: "v-73-ustroj", pl: "ustrój", fr: "le régime / le système politique", category: "concept",
        example: { pl: "Ustrój zmieniono bez jednego wystrzału.", fr: "Le régime a été changé sans un seul coup de feu." } }
    ],
    sentences: [
      { id: "s-73-1", pl: "Gdyby nie sierpniowe strajki, ustroju nie zmieniono by tak szybko.", fr: "Sans les grèves d'août, le régime n'aurait pas été changé si vite.", grammarFocus: "g-73-1", clozeWord: "zmieniono",
        wordBank: ["Gdyby", "nie", "sierpniowe", "strajki", "ustroju", "nie", "zmieniono", "by", "tak", "szybko", "zmieniliby", "ustrój", "sierpniowych", "zmieniano"] },
      { id: "s-73-2", pl: "Powinniśmy byli słuchać wtedy uważniej tych rozmów.", fr: "Nous aurions dû écouter ces discussions plus attentivement à l'époque.", grammarFocus: "g-73-1",
        wordBank: ["Powinniśmy", "byli", "słuchać", "wtedy", "uważniej", "tych", "rozmów", "być", "uważnie", "te", "rozmowy"] },
      { id: "s-73-3", pl: "Podobno rozmowy przy Okrągłym Stole trwały dłużej, niż zapowiadano.", fr: "Il paraît que les discussions de la Table ronde ont duré plus longtemps qu'annoncé.", grammarFocus: "g-73-2", clozeWord: "Podobno",
        wordBank: ["Podobno", "rozmowy", "przy", "Okrągłym", "Stole", "trwały", "dłużej", "niż", "zapowiadano", "rzekomo", "Okrągły", "dłuższe", "zapowiadali"] },
      { id: "s-73-4", pl: "Według historyków cenzura miała być wtedy znacznie ostrzejsza.", fr: "Selon les historiens, la censure aurait été alors bien plus dure.", grammarFocus: "g-73-2", clozeWord: "Według",
        wordBank: ["Według", "historyków", "cenzura", "miała", "być", "wtedy", "znacznie", "ostrzejsza", "historycy", "ostrzejszy", "zapewne", "mieli"] }
    ],
    dialogues: [
      {
        id: "d-73-1",
        title: "Devant la porte numéro deux",
        lines: [
          { who: "A", pl: "Byłeś kiedyś w Europejskim Centrum Solidarności?", fr: "Tu es déjà allé au Centre européen de Solidarité ?" },
          { who: "B", pl: "Tak, w zeszłym roku. To ogromne muzeum przy stoczni.", fr: "Oui, l'année dernière. C'est un immense musée à côté du chantier naval." },
          { who: "A", pl: "Podobno pokazują tam oryginalne tablice z postulatami.", fr: "Il paraît qu'on y montre les planches originales avec les revendications." },
          { who: "B", pl: "Właśnie, wiszą przy wejściu i robią duże wrażenie.", fr: "Exactement, elles sont accrochées à l'entrée et font grande impression." },
          { who: "A", pl: "Myślisz, że bez tych strajków byłoby inaczej?", fr: "Tu penses que sans ces grèves, ça se serait passé autrement ?" },
          { who: "B", pl: "Gdyby nie stoczniowcy, wolności nie odzyskano by tak szybko.", fr: "Sans les ouvriers des chantiers, la liberté n'aurait pas été retrouvée si vite.",
            target: true, wordBank: ["Gdyby", "nie", "stoczniowcy", "wolności", "nie", "odzyskano", "by", "tak", "szybko", "odzyskali", "wolność", "stoczniowców", "odzyskiwano"] }
        ]
      }
    ],
    readings: [
      {
        id: "r-73-1",
        title: "Sierpień, który zmienił Europę",
        questionLang: "pl",
        paragraphs: [
          "Kiedy w sierpniu 1980 roku stanęła Stocznia Gdańska, mało kto w Europie sądził, że robotniczy strajk może obalić komunistyczny ustrój. Robotnicy nie żądali zresztą wolnych wyborów, lecz przede wszystkim prawa do własnego związku zawodowego.",
          "Podpisano dwadzieścia jeden postulatów, a wśród nich zniesienie cenzury i wolne soboty. Powstała Solidarność, do której w ciągu kilku miesięcy zapisało się prawie dziesięć milionów ludzi. Nigdy wcześniej ani nigdy później żaden związek w Europie nie był tak duży.",
          "Trzynastego grudnia 1981 roku wprowadzono stan wojenny. Telefony wyłączono, gazety zamknięto, tysiące działaczy internowano. Podobno decyzję przygotowywano od wielu miesięcy, choć władza do samego końca zapewniała, że nic takiego się nie stanie.",
          "Solidarność zeszła do podziemia. W piwnicach i w prywatnych mieszkaniach wydawano gazety, których nikt oficjalnie nie mógł czytać. Gdyby nie ta cierpliwa praca, pamięć o sierpniu prawdopodobnie zniknęłaby w ciągu kilku lat.",
          "W 1989 roku sytuacja gospodarcza była już tak zła, że władza sama zaproponowała rozmowy. Przy Okrągłym Stole negocjowano ponad dwa miesiące. Czwartego czerwca odbyły się częściowo wolne wybory, które Solidarność wygrała w sposób, jakiego nikt nie przewidywał.",
          "Latem tego samego roku Tadeusz Mazowiecki został pierwszym niekomunistycznym premierem w tej części Europy. Kilka miesięcy później upadł mur berliński. Historycy do dziś dyskutują, co było przyczyną, a co skutkiem, ale zgadzają się w jednym: zaczęło się w Gdańsku."
        ],
        questions: [
          { id: "rq-73-1", question: "Czego przede wszystkim żądali robotnicy w sierpniu 1980 roku?",
            options: ["Prawa do własnego związku zawodowego", "Wolnych wyborów parlamentarnych", "Zmiany premiera i rządu"], answer: "Prawa do własnego związku zawodowego" },
          { id: "rq-73-2", question: "Ilu ludzi zapisało się do Solidarności w ciągu kilku miesięcy?",
            options: ["Prawie dziesięć milionów", "Dwadzieścia jeden tysięcy", "Około miliona"], answer: "Prawie dziesięć milionów" },
          { id: "rq-73-3", question: "Co stało się trzynastego grudnia 1981 roku?",
            options: ["Wprowadzono stan wojenny", "Podpisano dwadzieścia jeden postulatów", "Rozpoczęto obrady Okrągłego Stołu"], answer: "Wprowadzono stan wojenny" },
          { id: "rq-73-4", question: "Dlaczego władza sama zaproponowała rozmowy w 1989 roku?",
            options: ["Bo sytuacja gospodarcza była bardzo zła", "Bo przegrała wcześniejsze wybory", "Bo upadł mur berliński"], answer: "Bo sytuacja gospodarcza była bardzo zła" },
          { id: "rq-73-5", question: "W czym historycy się zgadzają?",
            options: ["Że wszystko zaczęło się w Gdańsku", "Że mur berliński upadł najpierw", "Że stan wojenny był konieczny"], answer: "Że wszystko zaczęło się w Gdańsku" }
        ]
      }
    ],
    productions: [
      { id: "p-73-1", prompt: "Traduis à l'irréel du passé : « Sans Solidarność, la Pologne ne serait pas libre. »",
        answers: ["Gdyby nie Solidarność, Polska nie byłaby wolna.", "Bez Solidarności Polska nie byłaby wolna."],
        grammarFocus: "g-73-1", hint: "gdyby nie + nominatif, puis conditionnel dans la principale" },
      { id: "p-73-2", prompt: "Traduis en formulant un reproche au passé : « Nous aurions dû écouter plus attentivement. »",
        answers: ["Powinniśmy byli słuchać uważniej.", "Powinnyśmy były słuchać uważniej."],
        grammarFocus: "g-73-1", hint: "powinien + był, accordé au sujet (masculin ou féminin)" },
      { id: "p-73-3", prompt: "Traduis en marquant le ouï-dire : « Il paraît que les négociations ont duré plus longtemps qu'annoncé. »",
        answers: ["Podobno negocjacje trwały dłużej, niż zapowiadano.", "Podobno rozmowy trwały dłużej, niż zapowiadano."],
        grammarFocus: "g-73-2", hint: "podobno sans « że », et zapowiadać → zapowiadano" }
    ]
  },
  /* =============================== 74 ================================ */
  {
    id: "lesson-74",
    order: 84,
    title: "Regiony i mniejszości — régions et minorités",
    theme: "régions",
    mascotIntro:
      "Żubr déplie la carte : seize voïvodies, plusieurs langues, et des numéraux qui se déclinent enfin. 🗺️",
    grammarNotes: [
      {
        id: "g-74-1",
        title: "Numéraux aux cas obliques et numéraux collectifs",
        explanationFr:
          "La leçon sur le sport traitait le numéral SUJET (dwóch chłopców przyszło). Restent deux choses. D'abord la déclinaison : le numéral suit le cas de sa fonction — w trzech województwach (locatif), o pięciu językach (locatif), z dwoma braćmi (instrumental, masculin), z dwiema siostrami (instrumental, féminin), bez czterech dni (génitif). Ensuite les numéraux COLLECTIFS dwoje, troje, czworo, pięcioro : ils sont obligatoires pour compter des enfants, des petits d'animaux, des noms qui n'existent qu'au pluriel (drzwi) et des groupes mixtes hommes-femmes. Ils gouvernent le GÉNITIF pluriel : troje dzieci, dwoje drzwi, czworo studentów (des garçons et des filles). Aux cas obliques on dit dwojga, trojga : opieka nad trojgiem dzieci.",
        examples: [
          {
            pl: "W tych dwóch województwach mieszka troje moich kuzynów.",
            fr: "Dans ces deux voïvodies vivent trois de mes cousins.",
            note: "dwóch au locatif après « w » ; troje + génitif pluriel (groupe mixte)"
          },
          {
            pl: "Rozmawiałem o pięciu językach z dwoma nauczycielami z Podlasia.",
            fr: "J'ai parlé de cinq langues avec deux enseignants de Podlachie.",
            note: "pięciu (locatif après o), dwoma (instrumental après z)"
          }
        ]
      },
      {
        id: "g-74-2",
        title: "Les verbes à régime prépositionnel fixe",
        explanationFr:
          "Beaucoup de verbes polonais exigent une préposition précise, qui ne se devine pas depuis le français et qu'il faut apprendre AVEC le verbe. Les dix plus utiles : zależeć od + génitif (dépendre de), składać się z + génitif (être composé de), należeć do + génitif (appartenir à), pochodzić z + génitif (venir de), różnić się od + génitif (être différent de), interesować się + instrumental (s'intéresser à), martwić się o + accusatif (s'inquiéter pour), walczyć o + accusatif (se battre pour), dbać o + accusatif (prendre soin de), starać się o + accusatif (chercher à obtenir). Noter le contraste : martwić się O KOGOŚ mais interesować się KIMŚ, sans préposition.",
        examples: [
          {
            pl: "Tożsamość Kaszubów nie zależy tylko od języka, ale też od morza.",
            fr: "L'identité des Cachoubes ne dépend pas seulement de la langue, mais aussi de la mer.",
            note: "zależeć od + génitif, répété pour les deux compléments"
          },
          {
            pl: "Ta mniejszość walczy o własne szkoły i dba o swoje zwyczaje.",
            fr: "Cette minorité se bat pour ses propres écoles et prend soin de ses coutumes.",
            note: "walczyć o et dbać o, tous deux + accusatif"
          }
        ]
      }
    ],
    vocabulary: [
      { id: "v-74-wojewodztwo", pl: "województwo", fr: "la voïvodie (région administrative)", category: "concept",
        example: { pl: "Polska składa się z szesnastu województw.", fr: "La Pologne est composée de seize voïvodies." } },
      { id: "v-74-gwara", pl: "gwara", fr: "le parler local / le dialecte", category: "concept",
        example: { pl: "Na Śląsku gwara wciąż żyje w domach.", fr: "En Silésie, le parler local vit encore dans les maisons." } },
      { id: "v-74-mniejszosc", pl: "mniejszość", fr: "la minorité", category: "concept",
        example: { pl: "Ta mniejszość walczy o własne szkoły.", fr: "Cette minorité se bat pour ses propres écoles." } },
      { id: "v-74-dziedzictwo", pl: "dziedzictwo", fr: "le patrimoine / l'héritage", category: "concept",
        example: { pl: "Dbamy o dziedzictwo naszych dziadków.", fr: "Nous prenons soin de l'héritage de nos grands-parents." } },
      { id: "v-74-pogranicze", pl: "pogranicze", fr: "la zone frontalière", category: "lieu",
        example: { pl: "Na pograniczu mieszka kilka narodów.", fr: "Plusieurs peuples vivent dans la zone frontalière." } },
      { id: "v-74-tozsamosc", pl: "tożsamość", fr: "l'identité", category: "concept",
        example: { pl: "Tożsamość nie zależy tylko od języka.", fr: "L'identité ne dépend pas seulement de la langue." } },
      { id: "v-74-mieszkaniec", pl: "mieszkaniec", fr: "l'habitant", category: "personne",
        example: { pl: "Mieszkańcy tych dwóch wsi mówią dwoma językami.", fr: "Les habitants de ces deux villages parlent deux langues." } },
      { id: "v-74-zwyczaj", pl: "zwyczaj", fr: "la coutume", category: "concept",
        example: { pl: "Ten zwyczaj pochodzi z czasów tatarskich.", fr: "Cette coutume vient de l'époque tatare." } },
      { id: "v-74-dwujezyczny", pl: "dwujęzyczny", fr: "bilingue", category: "adjectif",
        example: { pl: "W kilkunastu gminach tablice są dwujęzyczne.", fr: "Dans une quinzaine de communes, les panneaux sont bilingues." } },
      { id: "v-74-sasiedztwo", pl: "sąsiedztwo", fr: "le voisinage", category: "concept",
        example: { pl: "Sąsiedztwo trzech kultur widać tu na każdym kroku.", fr: "Le voisinage de trois cultures se voit ici à chaque pas." } }
    ],
    sentences: [
      { id: "s-74-1", pl: "W tych dwóch województwach mieszka troje moich kuzynów.", fr: "Dans ces deux voïvodies vivent trois de mes cousins.", grammarFocus: "g-74-1", clozeWord: "dwóch",
        wordBank: ["W", "tych", "dwóch", "województwach", "mieszka", "troje", "moich", "kuzynów", "dwa", "trzy", "województwa", "kuzyni"] },
      { id: "s-74-2", pl: "Rozmawiałem o pięciu językach z dwoma nauczycielami z Podlasia.", fr: "J'ai parlé de cinq langues avec deux enseignants de Podlachie.", grammarFocus: "g-74-1", clozeWord: "dwoma",
        wordBank: ["Rozmawiałem", "o", "pięciu", "językach", "z", "dwoma", "nauczycielami", "z", "Podlasia", "pięć", "dwóch", "języki", "nauczycielach"] },
      { id: "s-74-3", pl: "Tożsamość Kaszubów nie zależy tylko od języka, ale też od morza.", fr: "L'identité des Cachoubes ne dépend pas seulement de la langue, mais aussi de la mer.", grammarFocus: "g-74-2", clozeWord: "zależy",
        wordBank: ["Tożsamość", "Kaszubów", "nie", "zależy", "tylko", "od", "języka", "ale", "też", "od", "morza", "zależą", "język", "morze", "Kaszubi"] },
      { id: "s-74-4", pl: "Ta mniejszość walczy o własne szkoły i dba o swoje zwyczaje.", fr: "Cette minorité se bat pour ses propres écoles et prend soin de ses coutumes.", grammarFocus: "g-74-2", clozeWord: "walczy",
        wordBank: ["Ta", "mniejszość", "walczy", "o", "własne", "szkoły", "i", "dba", "o", "swoje", "zwyczaje", "walczą", "dbają", "własnych", "zwyczajów"] }
    ],
    dialogues: [
      {
        id: "d-74-1",
        title: "Sur la route du Podhale",
        lines: [
          { who: "A", pl: "Skąd pochodzi twoja rodzina?", fr: "D'où vient ta famille ?" },
          { who: "B", pl: "Ze Śląska, ale dziadkowie przyjechali tam z Podhala.", fr: "De Silésie, mais mes grands-parents y sont arrivés depuis le Podhale." },
          { who: "A", pl: "Czyli w domu słyszałeś dwie gwary?", fr: "Donc à la maison, tu entendais deux parlers ?" },
          { who: "B", pl: "Tak, i długo nie wiedziałem, która jest która.", fr: "Oui, et j'ai longtemps ignoré laquelle était laquelle." },
          { who: "A", pl: "A twoje dzieci mówią jeszcze po śląsku?", fr: "Et tes enfants parlent encore silésien ?" },
          { who: "B", pl: "Dwoje moich dzieci rozumie gwarę, ale mówi tylko po polsku.", fr: "Deux de mes enfants comprennent le parler local, mais ne parlent que polonais.",
            target: true, wordBank: ["Dwoje", "moich", "dzieci", "rozumie", "gwarę", "ale", "mówi", "tylko", "po", "polsku", "dwóch", "dwa", "gwara", "rozumieją"] }
        ]
      }
    ],
    readings: [
      {
        id: "r-74-1",
        title: "Polska, której nie widać z Warszawy",
        questionLang: "pl",
        paragraphs: [
          "Polska bywa opisywana jako kraj jednolity, w którym wszyscy mówią tym samym językiem i chodzą do tego samego kościoła. Wystarczy jednak przejechać kilkaset kilometrów, żeby zobaczyć, jak bardzo ten obraz upraszcza rzeczywistość.",
          "Kraj składa się z szesnastu województw, a w kilku z nich mieszkają społeczności, które mają własny język, własną kuchnię i własną pamięć. Ich tożsamość nie zależy od granic administracyjnych, lecz od historii, która często sięga dalej niż dzisiejsze państwo.",
          "Na północy, między Gdańskiem a Słupskiem, żyją Kaszubi. Kaszubski jest jedynym językiem regionalnym uznanym oficjalnie w Polsce, a w kilkunastu gminach tablice są dwujęzyczne. Wielu starszych mieszkańców tych okolic wciąż rozumie mowę dziadków, chociaż w miastach słyszy się ją coraz rzadziej.",
          "Zupełnie inaczej wygląda Podlasie, gdzie od wieków spotykają się cztery religie i kilka języków. W Kruszynianach i Bohonikach stoją drewniane meczety Tatarów, którzy przyjechali tu w siedemnastym wieku, a w wielu wsiach mówi się po białorusku i po ukraińsku.",
          "Na południu Ślązacy i Górale różnią się od siebie niemal wszystkim: gwarą, strojem, muzyką i stosunkiem do pracy. Mimo to jedni i drudzy powtarzają, że dbają o to samo, czyli o pamięć miejsca, z którego pochodzą.",
          "Państwo nie zawsze potrafiło o to dziedzictwo dbać. Po drugiej wojnie światowej Łemków wysiedlono z Beskidów, a gwary uznawano za mowę gorszą, której należy się wstydzić. Dziś mówi się o nich zupełnie inaczej, ale o dwujęzyczne szkoły trzeba się nadal starać."
        ],
        questions: [
          { id: "rq-74-1", question: "Z ilu województw składa się Polska?",
            options: ["Z szesnastu", "Z dwunastu", "Z dwudziestu"], answer: "Z szesnastu" },
          { id: "rq-74-2", question: "Który język regionalny jest oficjalnie uznany w Polsce?",
            options: ["Kaszubski", "Śląski", "Łemkowski"], answer: "Kaszubski" },
          { id: "rq-74-3", question: "Kto zbudował drewniane meczety w Kruszynianach i Bohonikach?",
            options: ["Tatarzy", "Kaszubi", "Łemkowie"], answer: "Tatarzy" },
          { id: "rq-74-4", question: "Co według tekstu powtarzają zarówno Ślązacy, jak i Górale?",
            options: ["Że dbają o pamięć swojego miejsca", "Że mówią tą samą gwarą", "Że chcą własnego województwa"], answer: "Że dbają o pamięć swojego miejsca" },
          { id: "rq-74-5", question: "Co stało się z Łemkami po drugiej wojnie światowej?",
            options: ["Wysiedlono ich z Beskidów", "Otrzymali dwujęzyczne szkoły", "Przyjechali na Podlasie"], answer: "Wysiedlono ich z Beskidów" }
        ]
      }
    ],
    productions: [
      { id: "p-74-1", prompt: "Traduis avec des numéraux collectifs : « J'ai trois enfants et deux d'entre eux parlent cachoube. »",
        answers: ["Mam troje dzieci i dwoje z nich mówi po kaszubsku.", "Mam troje dzieci, a dwoje z nich mówi po kaszubsku."],
        grammarFocus: "g-74-1", hint: "troje / dwoje + génitif pluriel : obligatoire pour des enfants" },
      { id: "p-74-2", prompt: "Traduis en déclinant les numéraux : « Dans ces trois voïvodies, on parle deux langues. »",
        answers: ["W tych trzech województwach mówi się dwoma językami.", "W tych trzech województwach mówi się w dwóch językach."],
        grammarFocus: "g-74-1", hint: "trzech au locatif après « w », puis dwoma à l'instrumental" },
      { id: "p-74-3", prompt: "Traduis en respectant les deux régimes : « Leur identité ne dépend pas de la frontière, mais ils prennent soin de leur patrimoine. »",
        answers: ["Ich tożsamość nie zależy od granicy, ale dbają o swoje dziedzictwo.", "Ich tożsamość nie zależy od granicy, lecz dbają o swoje dziedzictwo."],
        grammarFocus: "g-74-2", hint: "zależeć od + génitif ; dbać o + accusatif" }
    ]
  },
  /* =============================== 75 ================================ */
  {
    id: "lesson-75",
    order: 85,
    title: "Sztuka rozmowy — l'art de la conversation",
    theme: "conversation avancée",
    mascotIntro:
      "Fin du sentier. Żubr te tend la parole : reste à concéder, à nuancer, et à ne plus confondre « j'y vais » avec « j'y vais souvent ». 💬",
    grammarNotes: [
      {
        id: "g-75-1",
        title: "Concéder finement : wprawdzie… jednak, nie tyle… ile",
        explanationFr:
          "Tu connais la concession simple (chociaż, mimo że). Au niveau où l'on accorde un point pour mieux le retourner, le polonais a des couples plus fins. Wprawdzie… jednak (certes… pourtant) : wprawdzie masz rację, jednak to nic nie zmienia. Owszem, ale (oui bien sûr, mais) : le owszem concède franchement avant l'objection. Nie tyle… ile (non pas tant… que) : nie tyle się mylisz, ile patrzysz na to inaczej — la tournure la plus utile pour corriger sans blesser. O ile… o tyle (dans la mesure où… en revanche). Enfin les conditions : pod warunkiem że (à condition que), chyba że (à moins que), nawet jeśli (même si), z tym że (avec cette réserve que). Aucune de ces tournures n'exige de subjonctif : le verbe se conjugue normalement.",
        examples: [
          {
            pl: "Wprawdzie masz rację, jednak nie przekonałeś jeszcze nikogo.",
            fr: "Certes tu as raison, pourtant tu n'as encore convaincu personne.",
            note: "wprawdzie ouvre la concession, jednak introduit l'objection"
          },
          {
            pl: "Zgodzę się na to, pod warunkiem że wysłuchasz moich zarzutów.",
            fr: "J'accepterai cela, à condition que tu écoutes mes objections.",
            note: "pod warunkiem że + verbe conjugué, sans żeby"
          }
        ]
      },
      {
        id: "g-75-2",
        title: "Déterminés et indéterminés : iść / chodzić, jechać / jeździć",
        explanationFr:
          "La leçon sur la ville t'a montré les deux questions à se poser : le MOYEN (iść ou jechać) et la FRÉQUENCE (idę ou chodzę). Approfondissons la seconde, car elle double chaque verbe de mouvement. Le déterminé décrit un trajet unique, en cours, dans une direction : idę do pracy (j'y vais, là, maintenant). L'indéterminé décrit l'habitude, la répétition ou le mouvement en tous sens : chodzę do pracy (j'y vais tous les jours), chodzę po mieście (je me promène en ville). Les cinq couples à connaître : iść / chodzić, jechać / jeździć, nieść / nosić, wieźć / wozić, lecieć / latać. Attention, l'indéterminé sert aussi à dire « savoir faire » : ona już chodzi (elle marche déjà), nie latam samolotem (je ne prends pas l'avion, jamais).",
        examples: [
          {
            pl: "Chodzę tam co tydzień, ale dzisiaj idę tam pierwszy raz sam.",
            fr: "J'y vais chaque semaine, mais aujourd'hui j'y vais pour la première fois seul.",
            note: "chodzę (habitude) puis idę (ce trajet-ci) dans la même phrase"
          },
          {
            pl: "Nie tyle jeździmy po Polsce, ile wracamy w to samo miejsce.",
            fr: "Nous ne voyageons pas tant à travers la Pologne que nous revenons au même endroit.",
            note: "jeździmy : en tous sens, sans destination unique"
          }
        ]
      }
    ],
    vocabulary: [
      { id: "v-75-rozmowca", pl: "rozmówca", fr: "l'interlocuteur", category: "personne",
        example: { pl: "Dobry rozmówca umie także milczeć.", fr: "Un bon interlocuteur sait aussi se taire." } },
      { id: "v-75-dyskusja", pl: "dyskusja", fr: "la discussion / le débat", category: "concept",
        example: { pl: "Dyskusja trwała do późna, ale nikt się nie obraził.", fr: "La discussion a duré tard, mais personne ne s'est vexé." } },
      { id: "v-75-argument", pl: "argument", fr: "l'argument", category: "concept",
        example: { pl: "Twój argument jest mocny, chociaż mnie nie przekonuje.", fr: "Ton argument est solide, même s'il ne me convainc pas." } },
      { id: "v-75-ustepstwo", pl: "ustępstwo", fr: "la concession", category: "concept",
        example: { pl: "Bez ustępstw z obu stron nie ma porozumienia.", fr: "Sans concessions des deux côtés, il n'y a pas d'accord." } },
      { id: "v-75-zarzut", pl: "zarzut", fr: "le reproche / l'objection", category: "concept",
        example: { pl: "To nie zarzut, tylko zwykłe pytanie.", fr: "Ce n'est pas un reproche, juste une simple question." } },
      { id: "v-75-przekonac", pl: "przekonać", fr: "convaincre", category: "verbe",
        example: { pl: "Nie przekonasz mnie, nawet jeśli masz rację.", fr: "Tu ne me convaincras pas, même si tu as raison." } },
      { id: "v-75-wtracic", pl: "wtrącić się", fr: "intervenir / couper la parole", category: "verbe",
        example: { pl: "Wybacz, że się wtrącam, ale to nieprawda.", fr: "Pardon d'intervenir, mais c'est faux." } },
      { id: "v-75-uprzejmy", pl: "uprzejmy", fr: "courtois / poli", category: "adjectif",
        example: { pl: "Był uprzejmy, z tym że bardzo chłodny.", fr: "Il était courtois, avec cette réserve qu'il était très froid." } },
      { id: "v-75-milczenie", pl: "milczenie", fr: "le silence (de qui se tait)", category: "concept",
        example: { pl: "Milczenie też jest odpowiedzią.", fr: "Le silence est aussi une réponse." } },
      { id: "v-75-nieporozumienie", pl: "nieporozumienie", fr: "le malentendu", category: "concept",
        example: { pl: "To zwykłe nieporozumienie, a nie kłótnia.", fr: "C'est un simple malentendu, et non une dispute." } }
    ],
    sentences: [
      { id: "s-75-1", pl: "Wprawdzie masz rację, jednak nie przekonałeś jeszcze nikogo.", fr: "Certes tu as raison, pourtant tu n'as encore convaincu personne.", grammarFocus: "g-75-1", clozeWord: "Wprawdzie",
        wordBank: ["Wprawdzie", "masz", "rację", "jednak", "nie", "przekonałeś", "jeszcze", "nikogo", "chociaż", "przekonał", "racja", "nikt"] },
      { id: "s-75-2", pl: "Zgodzę się na to, pod warunkiem że wysłuchasz moich zarzutów.", fr: "J'accepterai cela, à condition que tu écoutes mes objections.", grammarFocus: "g-75-1", clozeWord: "warunkiem",
        wordBank: ["Zgodzę", "się", "na", "to", "pod", "warunkiem", "że", "wysłuchasz", "moich", "zarzutów", "zgadzam", "warunek", "wysłuchałeś", "zarzuty"] },
      { id: "s-75-3", pl: "Chodzę tam co tydzień, ale dzisiaj idę tam pierwszy raz sam.", fr: "J'y vais chaque semaine, mais aujourd'hui j'y vais pour la première fois seul.", grammarFocus: "g-75-2", clozeWord: "Chodzę",
        wordBank: ["Chodzę", "tam", "co", "tydzień", "ale", "dzisiaj", "idę", "tam", "pierwszy", "raz", "sam", "idziemy", "chodziłem", "tygodnia", "sama"] },
      { id: "s-75-4", pl: "Nie tyle jeździmy po Polsce, ile wracamy w to samo miejsce.", fr: "Nous ne voyageons pas tant à travers la Pologne que nous revenons au même endroit.", grammarFocus: "g-75-2",
        wordBank: ["Nie", "tyle", "jeździmy", "po", "Polsce", "ile", "wracamy", "w", "to", "samo", "miejsce", "jedziemy", "jeździliśmy", "wracaliśmy", "miejsca"] }
    ],
    dialogues: [
      {
        id: "d-75-1",
        title: "Un désaccord à table",
        lines: [
          { who: "A", pl: "Nie zgadzam się z tobą, i to całkowicie.", fr: "Je ne suis pas d'accord avec toi, et pas du tout." },
          { who: "B", pl: "Owszem, rozumiem, ale posłuchaj jeszcze jednego argumentu.", fr: "Oui, je comprends, mais écoute encore un argument." },
          { who: "A", pl: "Proszę, tylko krótko, bo goście już czekają.", fr: "Vas-y, mais brièvement, parce que les invités attendent déjà." },
          { who: "B", pl: "Chodzi mi tylko o to, że nikt tu nikogo nie oszukał.", fr: "Ce que je veux dire, c'est seulement que personne ici n'a trompé personne." },
          { who: "A", pl: "To brzmi jak ustępstwo, a nie jak argument.", fr: "Ça sonne comme une concession, pas comme un argument." },
          { who: "B", pl: "Wprawdzie brzmi jak ustępstwo, jednak zmienia całą rozmowę.", fr: "Certes ça sonne comme une concession, pourtant cela change toute la conversation.",
            target: true, wordBank: ["Wprawdzie", "brzmi", "jak", "ustępstwo", "jednak", "zmienia", "całą", "rozmowę", "chociaż", "zmieniło", "cała", "rozmowa"] }
        ]
      }
    ],
    readings: [
      {
        id: "r-75-1",
        title: "Rozmowa po polsku",
        questionLang: "pl",
        paragraphs: [
          "Obcokrajowcy, którzy uczą się polskiego, dziwią się zwykle dwa razy. Najpierw temu, jak długo Polacy rozmawiają przy stole, a potem temu, jak łatwo przechodzą od żartu do poważnego sporu i z powrotem do żartu.",
          "W polskiej rozmowie przerwanie komuś zdania nie zawsze jest niegrzeczne. Bywa odczytywane jako dowód zainteresowania, zwłaszcza w gronie znajomych. Wprawdzie w sytuacji oficjalnej lepiej poczekać na swoją kolej, jednak w domu milczenie może zostać uznane za obojętność.",
          "Ważniejsze od tego, kto mówi, jest to, jak się nie zgadza. Polski daje na to całą skalę form. Można zacząć od owszem, ale, można otworzyć zdanie słowem wprawdzie, a można też ustąpić tylko częściowo: nie tyle się mylisz, ile patrzysz na to z innej strony.",
          "Osobna sprawa to czasowniki ruchu, o które potyka się każdy uczący się polskiego. Idę do pracy znaczy dzisiaj, teraz, w jedną stronę. Chodzę do pracy znaczy zawsze, codziennie, tam i z powrotem. Ta sama różnica dzieli jadę od jeżdżę oraz lecę od latam.",
          "Nieporozumienia rodzą się częściej z tonu niż ze słów. Krótkie no tak może oznaczać zgodę, zmęczenie albo ironię, zależnie od tego, jak zostanie wypowiedziane. Dlatego warto pytać, zamiast zgadywać, co rozmówca miał na myśli.",
          "Kto rozmawia po polsku często, zauważa w końcu rzecz najważniejszą: spór nie kończy rozmowy. Można się nie zgadzać przez dwie godziny, a potem razem sprzątać ze stołu. Pod warunkiem że nikt nie potraktował argumentu jako zarzutu wobec osoby."
        ],
        questions: [
          { id: "rq-75-1", question: "Co dziwi obcokrajowców najpierw?",
            options: ["To, jak długo Polacy rozmawiają przy stole", "To, jak rzadko Polacy się kłócą", "To, jak szybko kończą kolację"], answer: "To, jak długo Polacy rozmawiają przy stole" },
          { id: "rq-75-2", question: "Jak bywa odczytywane przerwanie komuś zdania w gronie znajomych?",
            options: ["Jako dowód zainteresowania", "Jako poważna obraza", "Jako znak zmęczenia"], answer: "Jako dowód zainteresowania" },
          { id: "rq-75-3", question: "Co znaczy zdanie « chodzę do pracy »?",
            options: ["Zawsze, codziennie, tam i z powrotem", "Dzisiaj, teraz, w jedną stronę", "Nigdy więcej tam nie pójdę"], answer: "Zawsze, codziennie, tam i z powrotem" },
          { id: "rq-75-4", question: "Z czego według tekstu częściej rodzą się nieporozumienia?",
            options: ["Z tonu wypowiedzi", "Z użytych słów", "Z długości rozmowy"], answer: "Z tonu wypowiedzi" },
          { id: "rq-75-5", question: "Pod jakim warunkiem spór nie kończy rozmowy?",
            options: ["Jeśli nikt nie potraktował argumentu jako zarzutu wobec osoby", "Jeśli rozmowa trwała krócej niż dwie godziny", "Jeśli wszyscy w końcu się zgodzili"], answer: "Jeśli nikt nie potraktował argumentu jako zarzutu wobec osoby" }
        ]
      }
    ],
    productions: [
      { id: "p-75-1", prompt: "Traduis en concédant d'abord : « Tu as certes raison, pourtant cela ne change rien. »",
        answers: ["Wprawdzie masz rację, jednak to nic nie zmienia.", "Owszem, masz rację, ale to nic nie zmienia.", "Wprawdzie masz rację, ale to nic nie zmienia.", "Wprawdzie masz rację, ale to niczego nie zmienia.", "Wprawdzie masz rację, jednak to niczego nie zmienia.", "Owszem, masz rację, ale to niczego nie zmienia."],
        grammarFocus: "g-75-1", hint: "wprawdzie… jednak, ou bien owszem… ale" },
      { id: "p-75-2", prompt: "Traduis avec une condition : « J'accepte, à condition que tu m'écoutes jusqu'au bout. »",
        answers: ["Zgadzam się, pod warunkiem że wysłuchasz mnie do końca.", "Zgodzę się, pod warunkiem że wysłuchasz mnie do końca."],
        grammarFocus: "g-75-1", hint: "pod warunkiem że + verbe conjugué" },
      { id: "p-75-3", prompt: "Traduis en opposant l'habituel au ponctuel : « D'habitude je vais au théâtre à pied, mais aujourd'hui j'y vais en voiture. »",
        answers: ["Zwykle chodzę do teatru pieszo, ale dzisiaj jadę samochodem.", "Zazwyczaj chodzę do teatru pieszo, ale dzisiaj jadę samochodem.", "Zwykle chodzę do teatru pieszo, ale dziś jadę samochodem.", "Zazwyczaj chodzę do teatru pieszo, ale dziś jadę samochodem.", "Zwykle chodzę do teatru na piechotę, ale dzisiaj jadę samochodem."],
        grammarFocus: "g-75-2", hint: "chodzę (l'habitude) contre jadę (ce trajet-ci)" }
    ]
  },
  /* =============================== 76 ================================ */
  {
    id: "lesson-76",
    order: 86,
    title: "Wynajem mieszkania — louer un appartement",
    theme: "logement",
    mascotIntro:
      "Żubr cherche un appartement à louer. Avant de signer, il faudra savoir où se trouve chaque meuble, et à qui il appartient. 🔑",
    grammarNotes: [
      {
        id: "g-76-1",
        title: "Verbes de position : être posé ou poser",
        explanationFr:
          "Le polonais sépare l'ÉTAT (où est la chose ?) de l'ACTION de la placer (où la met-on ?), et il précise chaque fois la position. L'état : stać (être debout : une armoire, une lampe, une bouteille), leżeć (être couché à plat : un livre, un tapis, des clés), wisieć (être accroché : un tableau, un manteau). Ce sont des verbes d'état, imperfectifs, suivis du lieu : szafa stoi w rogu, obraz wisi nad łóżkiem. L'action a sa propre paire aspectuelle : stawiać / postawić (mettre debout), kłaść / położyć (poser à plat, avec un présent irrégulier kładę), wieszać / powiesić (accrocher). L'objet placé est à l'accusatif, et le lieu reste au locatif après w et na, comme en français : połóż klucze na stole. Pour « mettre dedans », on dit wkładać / włożyć do + génitif : włóż to do szafy.",
        examples: [
          {
            pl: "Szafa stoi w rogu, a obraz wisi nad łóżkiem.",
            fr: "L'armoire est dans le coin, et le tableau est accroché au-dessus du lit.",
            note: "stać et wisieć décrivent un état : aucun mouvement"
          },
          {
            pl: "Połóż klucze na stole, a płaszcz powieś w szafie.",
            fr: "Pose les clés sur la table, et accroche le manteau dans l'armoire.",
            note: "położyć et powiesić : l'objet à l'accusatif, le lieu au locatif"
          }
        ]
      },
      {
        id: "g-76-2",
        title: "Le possessif réfléchi swój",
        explanationFr:
          "Quand le possesseur est le SUJET de la proposition, le polonais emploie swój (swoja, swoje), à toutes les personnes : on sprząta swój pokój (il range sa propre chambre). Jego, jej et ich désignent alors QUELQU'UN D'AUTRE : on sprząta jego pokój veut dire qu'il range la chambre d'un autre homme. Le français laisse l'ambiguïté dans « il range sa chambre », le polonais la lève. À la 1re et à la 2e personne, mój et twój restent possibles (sprzątam mój pokój ou swój pokój) ; à la 3e personne, le choix est obligatoire. Swój se décline comme mój : swojego, swojej, swoim, swoją. Il ne s'emploie jamais DANS le sujet lui-même : jego żona mieszka w Krakowie, et non swoja żona.",
        examples: [
          {
            pl: "Każdy najemca płaci za swój prąd i swoją wodę.",
            fr: "Chaque locataire paie sa propre électricité et sa propre eau.",
            note: "swój renvoie au sujet, każdy najemca"
          },
          {
            pl: "Tomek rozmawia z Adamem o swojej pracy, a potem o jego planach.",
            fr: "Tomek parle avec Adam de son travail à lui, puis des projets d'Adam.",
            note: "swojej = celle de Tomek ; jego = ceux d'Adam"
          }
        ]
      }
    ],
    vocabulary: [
      { id: "v-76-wynajac", pl: "wynająć", fr: "louer (un logement)", category: "verbe",
        example: { pl: "Chcę wynająć małe mieszkanie blisko centrum.", fr: "Je veux louer un petit appartement près du centre." } },
      { id: "v-76-wlasciciel", pl: "właściciel", fr: "le propriétaire", category: "personne",
        example: { pl: "Właściciel mieszka piętro wyżej.", fr: "Le propriétaire habite à l'étage au-dessus." } },
      { id: "v-76-najemca", pl: "najemca", fr: "le locataire", category: "personne",
        example: { pl: "Najemca płaci czynsz na początku miesiąca.", fr: "Le locataire paie le loyer au début du mois." } },
      { id: "v-76-czynsz", pl: "czynsz", fr: "le loyer", category: "concept",
        example: { pl: "Czynsz nie obejmuje prądu ani gazu.", fr: "Le loyer ne comprend ni l'électricité ni le gaz." } },
      { id: "v-76-umowa-najmu", pl: "umowa najmu", fr: "le bail", category: "concept",
        example: { pl: "Umowę najmu podpisaliśmy na rok.", fr: "Nous avons signé le bail pour un an." } },
      { id: "v-76-szafa", pl: "szafa", fr: "l'armoire", category: "objet",
        example: { pl: "Szafa stoi w przedpokoju.", fr: "L'armoire est dans l'entrée." } },
      { id: "v-76-polka", pl: "półka", fr: "l'étagère", category: "objet",
        example: { pl: "Książki leżą na najwyższej półce.", fr: "Les livres sont posés sur l'étagère du haut." } },
      { id: "v-76-postawic", pl: "postawić", fr: "mettre / poser (debout)", category: "verbe",
        example: { pl: "Postaw lampę obok kanapy.", fr: "Mets la lampe à côté du canapé." } },
      { id: "v-76-polozyc", pl: "położyć", fr: "poser (à plat)", category: "verbe",
        example: { pl: "Połóż dokumenty na biurku.", fr: "Pose les documents sur le bureau." } },
      { id: "v-76-powiesic", pl: "powiesić", fr: "accrocher / suspendre", category: "verbe",
        example: { pl: "Powiesiłem lustro w łazience.", fr: "J'ai accroché le miroir dans la salle de bains." } }
    ],
    sentences: [
      { id: "s-76-1", pl: "Szafa stoi w rogu, a obraz wisi nad łóżkiem.", fr: "L'armoire est dans le coin, et le tableau est accroché au-dessus du lit.", grammarFocus: "g-76-1", clozeWord: "stoi",
        wordBank: ["Szafa", "stoi", "w", "rogu", "a", "obraz", "wisi", "nad", "łóżkiem", "stawia", "róg", "powiesił", "łóżko"] },
      { id: "s-76-2", pl: "Połóż klucze na stole, a płaszcz powieś w szafie.", fr: "Pose les clés sur la table, et accroche le manteau dans l'armoire.", grammarFocus: "g-76-1", clozeWord: "Połóż",
        wordBank: ["Połóż", "klucze", "na", "stole", "a", "płaszcz", "powieś", "w", "szafie", "leżą", "stołu", "szafę", "wisi"] },
      { id: "s-76-3", pl: "Każdy najemca płaci za swój prąd i swoją wodę.", fr: "Chaque locataire paie sa propre électricité et sa propre eau.", grammarFocus: "g-76-2", clozeWord: "swój",
        wordBank: ["Każdy", "najemca", "płaci", "za", "swój", "prąd", "i", "swoją", "wodę", "jego", "swoja", "wody", "płacą"] },
      { id: "s-76-4", pl: "Tomek rozmawia z Adamem o swojej pracy, a potem o jego planach.", fr: "Tomek parle avec Adam de son travail à lui, puis des projets d'Adam.", grammarFocus: "g-76-2", clozeWord: "swojej",
        wordBank: ["Tomek", "rozmawia", "z", "Adamem", "o", "swojej", "pracy", "a", "potem", "o", "jego", "planach", "swoich", "jej", "plany", "swoja"] }
    ],
    dialogues: [
      {
        id: "d-76-1",
        title: "La visite de l'appartement",
        lines: [
          { who: "A", pl: "Dzień dobry, zapraszam. To jest salon, a tam jest kuchnia.", fr: "Bonjour, entrez. Voici le salon, et là-bas c'est la cuisine." },
          { who: "B", pl: "Bardzo jasne mieszkanie. Czy meble zostają?", fr: "Un appartement très clair. Les meubles restent ?" },
          { who: "A", pl: "Szafa i kanapa zostają, ale łóżko zabieram do swojego domu.", fr: "L'armoire et le canapé restent, mais j'emporte le lit dans ma maison." },
          { who: "B", pl: "Rozumiem. A gdzie mogę postawić swoje biurko?", fr: "Je comprends. Et où est-ce que je peux mettre mon bureau ?" },
          { who: "A", pl: "Najlepiej przy oknie, tam stało biurko poprzedniego najemcy.", fr: "Le mieux, c'est près de la fenêtre : le bureau du locataire précédent y était." },
          { who: "B", pl: "Dobrze, postawię je przy oknie, a półki powieszę nad nim.", fr: "D'accord, je le mettrai près de la fenêtre, et j'accrocherai les étagères au-dessus.",
            target: true, wordBank: ["Dobrze", "postawię", "je", "przy", "oknie", "a", "półki", "powieszę", "nad", "nim", "stawiam", "okno", "wiszą", "nią"] }
        ]
      }
    ],
    readings: [
      {
        id: "r-76-1",
        title: "Jak wynająć mieszkanie w Polsce",
        questionLang: "pl",
        paragraphs: [
          "Kto przyjeżdża do Polski na dłużej, prędzej czy później musi wynająć mieszkanie. W dużych miastach, takich jak Warszawa, Kraków czy Wrocław, ogłoszeń jest bardzo dużo, ale dobre mieszkania znikają w ciągu kilku dni. Dlatego warto szukać wcześnie i mieć przygotowane wszystkie dokumenty.",
          "Najpierw warto obejrzeć mieszkanie osobiście, bo zdjęcia w internecie często są ładniejsze niż rzeczywistość. Podczas wizyty dobrze jest sprawdzić, czy okna się zamykają, czy w łazience nie ma wilgoci i czy meble naprawdę stoją tam, gdzie stały na zdjęciach.",
          "Potem podpisuje się umowę najmu. Właściciel zwykle prosi o kaucję, która wynosi tyle, ile czynsz za jeden albo dwa miesiące. Kaucja wraca do najemcy, kiedy ten się wyprowadza, pod warunkiem że niczego nie zniszczył.",
          "Ważne jest też, co obejmuje czynsz. Czasem trzeba osobno płacić za prąd, gaz i internet, a rachunki przychodzą raz w miesiącu albo co dwa miesiące. Każdy najemca powinien więc dokładnie wiedzieć, za co płaci i ile.",
          "Polacy mówią, że nowe mieszkanie staje się domem dopiero wtedy, gdy na ścianie wisi pierwszy obraz, a na półce leżą własne książki. Właściciel daje klucze, ale swoje miejsce każdy najemca musi urządzić sam."
        ],
        questions: [
          { id: "rq-76-1", question: "Dlaczego warto obejrzeć mieszkanie osobiście?",
            options: ["Bo zdjęcia w internecie często są ładniejsze niż rzeczywistość", "Bo właściciel nigdy nie wysyła zdjęć", "Bo ogłoszeń jest bardzo mało"], answer: "Bo zdjęcia w internecie często są ładniejsze niż rzeczywistość" },
          { id: "rq-76-2", question: "Ile zwykle wynosi kaucja?",
            options: ["Tyle, ile czynsz za jeden albo dwa miesiące", "Tyle, ile czynsz za cały rok", "Połowę czynszu za jeden miesiąc"], answer: "Tyle, ile czynsz za jeden albo dwa miesiące" },
          { id: "rq-76-3", question: "Kiedy kaucja wraca do najemcy?",
            options: ["Kiedy się wyprowadza i niczego nie zniszczył", "Kiedy podpisuje umowę najmu", "Co miesiąc razem z rachunkami"], answer: "Kiedy się wyprowadza i niczego nie zniszczył" },
          { id: "rq-76-4", question: "Za co czasem trzeba płacić osobno?",
            options: ["Za prąd, gaz i internet", "Za meble i klucze", "Za wizytę w mieszkaniu"], answer: "Za prąd, gaz i internet" },
          { id: "rq-76-5", question: "Kiedy według Polaków nowe mieszkanie staje się domem?",
            options: ["Gdy na ścianie wisi pierwszy obraz", "Gdy właściciel oddaje kaucję", "Gdy najemca podpisuje umowę"], answer: "Gdy na ścianie wisi pierwszy obraz" }
        ]
      }
    ],
    productions: [
      { id: "p-76-1", prompt: "Traduis en choisissant le bon verbe de position : « Pose le livre sur l'étagère et mets la lampe à côté du lit. »",
        answers: ["Połóż książkę na półce i postaw lampę obok łóżka.", "Połóż książkę na półce, a lampę postaw obok łóżka.", "Połóż książkę na półce, a lampę postaw koło łóżka.", "Połóż książkę na półce i postaw lampę koło łóżka."],
        grammarFocus: "g-76-1", hint: "położyć (à plat), postawić (debout) ; le lieu au locatif, obok + génitif" },
      { id: "p-76-2", prompt: "Traduis avec un verbe d'état : « Le tableau est accroché au-dessus du canapé. »",
        answers: ["Obraz wisi nad kanapą.", "Nad kanapą wisi obraz."],
        grammarFocus: "g-76-1", hint: "wisieć, puis nad + instrumental" },
      { id: "p-76-3", prompt: "Traduis en levant l'ambiguïté : « Anna loue son appartement (à elle) à un étudiant. »",
        answers: ["Anna wynajmuje swoje mieszkanie studentowi.", "Anna wynajmuje studentowi swoje mieszkanie."],
        grammarFocus: "g-76-2", hint: "swoje, car Anna est le sujet ; l'étudiant au datif" }
    ]
  },
  /* =============================== 77 ================================ */
  {
    id: "lesson-77",
    order: 87,
    title: "W urzędzie — l'administration et le registre formel",
    theme: "administration",
    mascotIntro:
      "Pour vivre en Pologne, il faut un PESEL, un meldunek et beaucoup de patience. Żubr t'apprend à parler, et à écrire, à l'administration. 🏛️",
    grammarNotes: [
      {
        id: "g-77-1",
        title: "Le registre formel : Pan, Pani, Państwo",
        explanationFr:
          "Tu connais les formules polies (chciałbym, mógłbym). Tu sais aussi vouvoyer avec pan, pani et państwo suivis de la 3e PERSONNE. Au guichet, on combine les deux : Czy Pani mogłaby podpisać? Czy Państwo już byli? Voici ce qui te manque encore. Pan et Pani se déclinent : Pana, Panu, Panem ; Pani, Panią. Pour une consigne polie, proszę + infinitif : proszę wypełnić formularz (veuillez remplir le formulaire). À l'écrit, une lettre ou un e-mail s'ouvre par Szanowny Panie, Szanowna Pani ou Szanowni Państwo, et se ferme par Z poważaniem. La majuscule de Pan et Pani, dans un message, marque le respect.",
        examples: [
          {
            pl: "Czy Pani mogłaby mi pomóc wypełnić ten wniosek?",
            fr: "Pourriez-vous m'aider à remplir cette demande ?",
            note: "Pani + verbe à la 3e personne, ici au conditionnel féminin"
          },
          {
            pl: "Szanowni Państwo, w załączniku przesyłam brakujące dokumenty.",
            fr: "Madame, Monsieur, vous trouverez en pièce jointe les documents manquants.",
            note: "la formule d'ouverture d'un courrier officiel"
          }
        ]
      },
      {
        id: "g-77-2",
        title: "niech et l'impératif « faisons »",
        explanationFr:
          "Tu connais l'impératif à la 2e personne (zrób, idź). Deux formes complètent le tableau. Pour la 1re personne du pluriel (« faisons », « allons »), on ajoute -my à la forme de « tu » : zrób → zróbmy, złóż → złóżmy, zjedz → zjedzmy, chodź → chodźmy (allons-y). Pour la 3e personne, on emploie niech + présent ou futur perfectif : niech on zadzwoni (qu'il appelle). Comme Pan et Pani sont des 3e personnes, niech sert aussi à donner une consigne polie : niech Pan usiądzie (asseyez-vous). C'est plus direct que proszę + infinitif, mais toujours poli. Niech exprime enfin un souhait ou une concession : niech będzie (soit, d'accord), niech żyje! (vive… !).",
        examples: [
          {
            pl: "Niech Pan usiądzie i chwilę poczeka.",
            fr: "Asseyez-vous et attendez un instant.",
            note: "niech + Pan + futur perfectif : la consigne polie"
          },
          {
            pl: "Chodźmy najpierw do urzędu, a potem zjedzmy obiad.",
            fr: "Allons d'abord à l'administration, et ensuite déjeunons.",
            note: "chodź → chodźmy, zjedz → zjedzmy"
          }
        ]
      }
    ],
    vocabulary: [
      { id: "v-77-urzad", pl: "urząd", fr: "l'administration / le bureau officiel", category: "lieu",
        example: { pl: "Urząd jest czynny od ósmej do szesnastej.", fr: "Le bureau est ouvert de huit heures à seize heures." } },
      { id: "v-77-urzednik", pl: "urzędnik", fr: "le fonctionnaire / l'employé de bureau", category: "personne",
        example: { pl: "Urzędnik poprosił mnie o paszport.", fr: "Le fonctionnaire m'a demandé mon passeport." } },
      { id: "v-77-wniosek", pl: "wniosek", fr: "la demande (officielle)", category: "concept",
        example: { pl: "Wniosek trzeba złożyć osobiście.", fr: "Il faut déposer la demande en personne." } },
      { id: "v-77-formularz", pl: "formularz", fr: "le formulaire", category: "objet",
        example: { pl: "Proszę wypełnić formularz drukowanymi literami.", fr: "Veuillez remplir le formulaire en majuscules." } },
      { id: "v-77-meldunek", pl: "meldunek", fr: "la déclaration de domicile", category: "concept",
        example: { pl: "Bez meldunku trudno załatwić niektóre sprawy.", fr: "Sans déclaration de domicile, il est difficile de régler certaines affaires." } },
      { id: "v-77-dowod-osobisty", pl: "dowód osobisty", fr: "la carte d'identité", category: "objet",
        example: { pl: "Niech Pan pokaże dowód osobisty.", fr: "Montrez votre carte d'identité, s'il vous plaît." } },
      { id: "v-77-podpis", pl: "podpis", fr: "la signature", category: "concept",
        example: { pl: "Brakuje jeszcze Pana podpisu.", fr: "Il manque encore votre signature." } },
      { id: "v-77-zalatwic", pl: "załatwić", fr: "régler (une affaire)", category: "verbe",
        example: { pl: "Załatwiłem wszystko w jeden dzień.", fr: "J'ai tout réglé en une journée." } },
      { id: "v-77-zlozyc-wniosek", pl: "złożyć wniosek", fr: "déposer une demande", category: "verbe",
        example: { pl: "Złożyłam wniosek o kartę pobytu.", fr: "J'ai déposé une demande de carte de séjour." } },
      { id: "v-77-kolejka", pl: "kolejka", fr: "la file d'attente", category: "concept",
        example: { pl: "W kolejce czekało jeszcze dziesięć osób.", fr: "Dix personnes attendaient encore dans la file." } }
    ],
    sentences: [
      { id: "s-77-1", pl: "Czy Pani mogłaby podpisać ten wniosek tutaj?", fr: "Pourriez-vous signer cette demande ici, Madame ?", grammarFocus: "g-77-1", clozeWord: "Pani",
        wordBank: ["Czy", "Pani", "mogłaby", "podpisać", "ten", "wniosek", "tutaj", "mógłby", "Panią", "wniosku", "podpisała"] },
      { id: "s-77-2", pl: "Proszę wypełnić ten formularz i oddać go w okienku.", fr: "Veuillez remplir ce formulaire et le rendre au guichet.", grammarFocus: "g-77-1", clozeWord: "wypełnić",
        wordBank: ["Proszę", "wypełnić", "ten", "formularz", "i", "oddać", "go", "w", "okienku", "wypełnij", "formularza", "oddaj", "jego"] },
      { id: "s-77-3", pl: "Niech Pan usiądzie i chwilę poczeka.", fr: "Asseyez-vous et attendez un instant, Monsieur.", grammarFocus: "g-77-2", clozeWord: "Niech",
        wordBank: ["Niech", "Pan", "usiądzie", "i", "chwilę", "poczeka", "usiądź", "poczekaj", "siedzi", "Panu"] },
      { id: "s-77-4", pl: "Chodźmy najpierw do urzędu, a potem zjedzmy obiad.", fr: "Allons d'abord à l'administration, et ensuite déjeunons.", grammarFocus: "g-77-2", clozeWord: "Chodźmy",
        wordBank: ["Chodźmy", "najpierw", "do", "urzędu", "a", "potem", "zjedzmy", "obiad", "chodź", "urząd", "zjedz", "idziemy"] }
    ],
    dialogues: [
      {
        id: "d-77-1",
        title: "Au guichet",
        lines: [
          { who: "A", pl: "Dzień dobry. W czym mogę Panu pomóc?", fr: "Bonjour. En quoi puis-je vous aider ?" },
          { who: "B", pl: "Dzień dobry. Chciałbym złożyć wniosek o meldunek.", fr: "Bonjour. Je voudrais déposer une demande de déclaration de domicile." },
          { who: "A", pl: "Proszę bardzo. Czy ma Pan umowę najmu i paszport?", fr: "Je vous en prie. Avez-vous votre bail et votre passeport ?" },
          { who: "B", pl: "Mam umowę, ale paszport zostawiłem w domu.", fr: "J'ai le bail, mais j'ai laissé mon passeport à la maison." },
          { who: "A", pl: "Niestety bez paszportu nie mogę przyjąć wniosku. Niech Pan wróci jutro.", fr: "Malheureusement, sans passeport, je ne peux pas accepter la demande. Revenez demain." },
          { who: "B", pl: "Dobrze, niech będzie. Wrócę jutro rano z paszportem.", fr: "Bon, soit. Je reviendrai demain matin avec mon passeport.",
            target: true, wordBank: ["Dobrze", "niech", "będzie", "wrócę", "jutro", "rano", "z", "paszportem", "wróć", "paszport", "będę", "wracam"] }
        ]
      }
    ],
    readings: [
      {
        id: "r-77-1",
        title: "Pierwsze tygodnie w urzędzie",
        questionLang: "pl",
        paragraphs: [
          "Każdy, kto zamieszka w Polsce na dłużej, odwiedzi urząd więcej niż raz. Pierwszą sprawą jest zwykle meldunek, czyli informacja, pod jakim adresem się mieszka. Drugą jest numer PESEL, bez którego trudno założyć konto w banku albo zapisać się do lekarza.",
          "W urzędzie najpierw pobiera się numerek i czeka w kolejce. Kiedy numer pojawi się na ekranie, idzie się do okienka. Urzędnik mówi do klienta Pan albo Pani i oczekuje tego samego. Mówienie do obcej osoby na ty jest w urzędzie niegrzeczne.",
          "Wiele spraw można dziś załatwić przez internet. Wtedy pisze się wiadomość, która zaczyna się od słów Szanowni Państwo, a kończy formułą Z poważaniem. Do wiadomości dołącza się skany dokumentów.",
          "Najczęstszy problem to brakujący dokument albo podpis. Urzędnik powie wtedy uprzejmie: niech Pan przyjdzie jeszcze raz. Warto więc przed wizytą sprawdzić na stronie urzędu, czego potrzeba.",
          "Przydaje się też kilka zwrotów. Proszę wypełnić ten formularz, proszę podpisać tutaj, niech Pan chwilę poczeka: te zdania słyszy się w każdym urzędzie. Kto je rozumie, czuje się przy okienku znacznie pewniej.",
          "Obcokrajowcy często narzekają na biurokrację, ale Polacy narzekają na nią tak samo. Najlepsza rada jest prosta: chodźmy do urzędu wcześnie rano, zabierzmy wszystkie dokumenty i miejmy dużo cierpliwości."
        ],
        questions: [
          { id: "rq-77-1", question: "Do czego potrzebny jest numer PESEL według tekstu?",
            options: ["Do założenia konta w banku i zapisania się do lekarza", "Do kupienia biletu na pociąg", "Do wynajęcia samochodu"], answer: "Do założenia konta w banku i zapisania się do lekarza" },
          { id: "rq-77-2", question: "Co robi się najpierw w urzędzie?",
            options: ["Pobiera się numerek i czeka w kolejce", "Od razu idzie się do okienka", "Dzwoni się do urzędnika"], answer: "Pobiera się numerek i czeka w kolejce" },
          { id: "rq-77-3", question: "Jak zaczyna się oficjalna wiadomość?",
            options: ["Od słów Szanowni Państwo", "Od słowa Cześć", "Od formuły Z poważaniem"], answer: "Od słów Szanowni Państwo" },
          { id: "rq-77-4", question: "Jaki jest najczęstszy problem w urzędzie?",
            options: ["Brakujący dokument albo podpis", "Zbyt krótka kolejka", "Niegrzeczny urzędnik"], answer: "Brakujący dokument albo podpis" },
          { id: "rq-77-5", question: "Jaką radę daje tekst na końcu?",
            options: ["Przyjść wcześnie rano ze wszystkimi dokumentami", "Załatwiać wszystko tylko przez telefon", "Nie chodzić do urzędu wcale"], answer: "Przyjść wcześnie rano ze wszystkimi dokumentami" }
        ]
      }
    ],
    productions: [
      { id: "p-77-1", prompt: "Traduis en vouvoyant une femme : « Pourriez-vous m'aider ? »",
        answers: ["Czy Pani mogłaby mi pomóc?", "Czy mogłaby mi Pani pomóc?", "Mogłaby mi Pani pomóc?"],
        grammarFocus: "g-77-1", hint: "Pani + conditionnel à la 3e personne du féminin" },
      { id: "p-77-2", prompt: "Traduis avec la consigne polie : « Veuillez signer ici. »",
        answers: ["Proszę tutaj podpisać.", "Proszę podpisać tutaj.", "Proszę tu podpisać.", "Proszę podpisać tu."],
        grammarFocus: "g-77-1", hint: "proszę + infinitif" },
      { id: "p-77-3", prompt: "Traduis avec l'impératif de « nous » : « Allons à l'administration et déposons la demande. »",
        answers: ["Chodźmy do urzędu i złóżmy wniosek.", "Idźmy do urzędu i złóżmy wniosek."],
        grammarFocus: "g-77-2", hint: "chodź → chodźmy, złóż → złóżmy" }
    ]
  },
  /* =============================== 78 ================================ */
  {
    id: "lesson-78",
    order: 88,
    title: "Bank i budżet — la banque, l'argent et les pourcentages",
    theme: "argent",
    mascotIntro:
      "Un compte à ouvrir, un loyer à virer, des sondages pleins de pourcentages : Żubr sort sa calculette. Ici, les nombres s'écrivent en toutes lettres. 💰",
    grammarNotes: [
      {
        id: "g-78-1",
        title: "Fractions et pourcentages : pół, półtora, procent",
        explanationFr:
          "Pół (la moitié, un demi) est invariable et régit le génitif : pół godziny, pół roku. Półtora (masculin et neutre) et półtorej (féminin) signifient « un et demi » et régissent aussi le génitif singulier : półtora roku, półtorej godziny. Pour les autres demis, on dit « X i pół », et le nom suit le dernier élément au génitif : trzy i pół godziny, dwa i pół miliona. Ćwierć (un quart) est invariable : ćwierć wieku. Les fractions se disent avec un ordinal au féminin, car on sous-entend część (la partie) : jedna trzecia (un tiers), dwie trzecie (deux tiers). Procent se compte comme un nom ordinaire, mais reste invariable après dwa, trzy, cztery : dwa procent, pięć procent. Ce qui suit est au génitif : dwadzieścia procent mieszkańców. Avec un nombre à partir de cinq, et avec jedna trzecia, le verbe est au singulier : dwadzieścia procent mieszkańców oszczędza.",
        examples: [
          {
            pl: "Na decyzję banku czekałem półtora miesiąca.",
            fr: "J'ai attendu un mois et demi la décision de la banque.",
            note: "miesiąc est masculin : półtora + génitif"
          },
          {
            pl: "Dwadzieścia procent mieszkańców oszczędza na mieszkanie.",
            fr: "Vingt pour cent des habitants économisent pour un logement.",
            note: "procent + génitif pluriel, verbe au singulier"
          }
        ]
      },
      {
        id: "g-78-2",
        title: "Approximer une quantité : około, ponad, prawie, aż, tylko",
        explanationFr:
          "Pour arrondir un montant, le polonais a quelques mots à connaître, et un seul change le cas. Około (environ) est une préposition et régit le GÉNITIF : około dwudziestu tysięcy złotych, około tysiąca osób. Ponad (plus de), prawie (presque), mniej więcej (à peu près), co najmniej (au moins) et najwyżej (au plus) ne changent RIEN : ponad dwa tysiące, prawie sto złotych. Deux particules donnent ensuite un jugement sur la quantité : aż souligne qu'elle est grande ou surprenante (aż trzysta złotych, rien que ça), tylko et zaledwie qu'elle est petite (tylko sto złotych, seulement). Sur un verbe comme wynieść (s'élever à, se monter à) ou kosztować, le montant est à l'accusatif : rachunek wyniósł trzysta złotych.",
        examples: [
          {
            pl: "Remont kosztował nas około dwudziestu tysięcy złotych.",
            fr: "Les travaux nous ont coûté environ vingt mille zlotys.",
            note: "około + génitif : dwadzieścia tysięcy → dwudziestu tysięcy"
          },
          {
            pl: "Rachunek za prąd wyniósł aż trzysta złotych, a nie sto jak zwykle.",
            fr: "La facture d'électricité s'est montée à trois cents zlotys, rien que ça, et non cent comme d'habitude.",
            note: "aż : la somme est jugée étonnamment élevée"
          }
        ]
      }
    ],
    vocabulary: [
      { id: "v-78-konto", pl: "konto", fr: "le compte (bancaire)", category: "argent",
        example: { pl: "Założyłem konto w banku obok domu.", fr: "J'ai ouvert un compte dans la banque à côté de chez moi." } },
      { id: "v-78-przelew", pl: "przelew", fr: "le virement", category: "argent",
        example: { pl: "Czynsz płacę przelewem na początku miesiąca.", fr: "Je paie le loyer par virement au début du mois." } },
      { id: "v-78-kredyt", pl: "kredyt", fr: "le crédit / le prêt", category: "argent",
        example: { pl: "Kupili mieszkanie na kredyt na trzydzieści lat.", fr: "Ils ont acheté l'appartement à crédit sur trente ans." } },
      { id: "v-78-oszczednosci", pl: "oszczędności", fr: "les économies", category: "argent",
        example: { pl: "Połowę oszczędności wydaliśmy na remont.", fr: "Nous avons dépensé la moitié de nos économies pour les travaux." } },
      { id: "v-78-oszczedzac", pl: "oszczędzać", fr: "économiser / épargner", category: "verbe",
        example: { pl: "Oszczędzam co miesiąc dziesięć procent pensji.", fr: "J'économise chaque mois dix pour cent de mon salaire." } },
      { id: "v-78-wydatek", pl: "wydatek", fr: "la dépense", category: "argent",
        example: { pl: "Największy wydatek to czynsz.", fr: "La plus grosse dépense, c'est le loyer." } },
      { id: "v-78-polowa", pl: "połowa", fr: "la moitié", category: "nombre",
        example: { pl: "Połowa mieszkańców miasta jeździ rowerem.", fr: "La moitié des habitants de la ville se déplace à vélo." } },
      { id: "v-78-poltora", pl: "półtora", fr: "un et demi", category: "nombre",
        example: { pl: "Czekałem półtora roku na to mieszkanie.", fr: "J'ai attendu cet appartement un an et demi." } },
      { id: "v-78-cwierc", pl: "ćwierć", fr: "un quart", category: "nombre",
        example: { pl: "Spłacamy kredyt już od ćwierć wieku.", fr: "Nous remboursons le crédit depuis déjà un quart de siècle." } },
      { id: "v-78-procent", pl: "procent", fr: "le pour cent / le pourcentage", category: "nombre",
        example: { pl: "Tylko pięć procent klientów narzeka.", fr: "Seulement cinq pour cent des clients se plaignent." } }
    ],
    sentences: [
      { id: "s-78-1", pl: "Na decyzję banku czekałem półtora miesiąca.", fr: "J'ai attendu un mois et demi la décision de la banque.", grammarFocus: "g-78-1", clozeWord: "półtora",
        wordBank: ["Na", "decyzję", "banku", "czekałem", "półtora", "miesiąca", "półtorej", "miesiące", "decyzja", "czekam"] },
      { id: "s-78-2", pl: "Dwadzieścia procent mieszkańców oszczędza na mieszkanie.", fr: "Vingt pour cent des habitants économisent pour un logement.", grammarFocus: "g-78-1", clozeWord: "procent",
        wordBank: ["Dwadzieścia", "procent", "mieszkańców", "oszczędza", "na", "mieszkanie", "procenty", "mieszkańcy", "oszczędzają", "mieszkaniu"] },
      { id: "s-78-3", pl: "Remont kosztował nas około dwudziestu tysięcy złotych.", fr: "Les travaux nous ont coûté environ vingt mille zlotys.", grammarFocus: "g-78-2",
        wordBank: ["Remont", "kosztował", "nas", "około", "dwudziestu", "tysięcy", "złotych", "dwadzieścia", "tysiące", "złote", "kosztowało"] },
      { id: "s-78-4", pl: "Rachunek za prąd wyniósł aż trzysta złotych, a nie sto jak zwykle.", fr: "La facture d'électricité s'est montée à trois cents zlotys, rien que ça, et non cent comme d'habitude.", grammarFocus: "g-78-2", clozeWord: "aż",
        wordBank: ["Rachunek", "za", "prąd", "wyniósł", "aż", "trzysta", "złotych", "a", "nie", "sto", "jak", "zwykle", "wyniosła", "złote", "tylko", "prądu"] }
    ],
    dialogues: [
      {
        id: "d-78-1",
        title: "À la banque",
        lines: [
          { who: "A", pl: "Dzień dobry. W czym mogę Pani pomóc?", fr: "Bonjour. En quoi puis-je vous aider, Madame ?" },
          { who: "B", pl: "Chciałabym założyć konto i zamówić kartę.", fr: "Je voudrais ouvrir un compte et commander une carte." },
          { who: "A", pl: "Oczywiście. Czy będzie Pani dostawać pensję na to konto?", fr: "Bien sûr. Allez-vous recevoir votre salaire sur ce compte ?" },
          { who: "B", pl: "Tak, i chciałabym płacić z niego czynsz przelewem.", fr: "Oui, et je voudrais payer mon loyer depuis ce compte par virement." },
          { who: "A", pl: "Konto jest darmowe, jeśli wpływa na nie co najmniej tysiąc złotych miesięcznie.", fr: "Le compte est gratuit s'il reçoit au moins mille zlotys par mois." },
          { who: "B", pl: "To dobrze, bo zarabiam prawie dwa razy więcej.", fr: "Tant mieux, parce que je gagne presque deux fois plus.",
            target: true, wordBank: ["To", "dobrze", "bo", "zarabiam", "prawie", "dwa", "razy", "więcej", "około", "dwóch", "mniej", "zarabiała"] }
        ]
      }
    ],
    readings: [
      {
        id: "r-78-1",
        title: "Ile Polacy oszczędzają?",
        questionLang: "pl",
        paragraphs: [
          "Co roku banki i instytuty badawcze pytają Polaków o ich pieniądze. Wyniki takich sondaży pokazują, że sytuacja zmienia się szybko, ale niektóre przyzwyczajenia pozostają te same.",
          "Według jednego z ostatnich badań prawie połowa Polaków oszczędza regularnie, czyli co miesiąc odkłada jakąś część pensji. Około dwudziestu procent ankietowanych przyznało jednak, że nie ma w ogóle oszczędności. Pozostali odkładają średnio około dziesięciu procent dochodów.",
          "Na co Polacy oszczędzają najczęściej? Na pierwszym miejscu są pieniądze na trudne czasy, na drugim wakacje, a na trzecim mieszkanie. Kupno mieszkania to dla wielu rodzin największy wydatek w życiu, dlatego ponad połowa kupujących bierze kredyt.",
          "Kredyt na mieszkanie spłaca się zwykle przez dwadzieścia albo trzydzieści lat. To długo: ćwierć wieku, a czasem więcej. Wiele osób woli więc najpierw wynajmować i oszczędzać, a dopiero potem kupić własne mieszkanie. Kiedy rosną stopy procentowe, rata kredytu może wzrosnąć nawet o jedną trzecią, a wtedy wiele rodzin musi ograniczyć inne wydatki.",
          "Coraz więcej płatności odbywa się bez gotówki. Polacy płacą kartą, telefonem albo przelewem, a w niektórych sklepach gotówką płaci tylko co dziesiąty klient. Mimo to aż jedna trzecia ankietowanych mówi, że w domu zawsze trzyma trochę gotówki na wszelki wypadek."
        ],
        questions: [
          { id: "rq-78-1", question: "Jaka część Polaków oszczędza regularnie?",
            options: ["Prawie połowa", "Ćwierć", "Ponad dziewięćdziesiąt procent"], answer: "Prawie połowa" },
          { id: "rq-78-2", question: "Ilu ankietowanych nie ma w ogóle oszczędności?",
            options: ["Około dwudziestu procent", "Prawie połowa", "Jedna trzecia"], answer: "Około dwudziestu procent" },
          { id: "rq-78-3", question: "Na co Polacy oszczędzają najczęściej?",
            options: ["Na trudne czasy", "Na wakacje", "Na samochód"], answer: "Na trudne czasy" },
          { id: "rq-78-4", question: "Jak długo zwykle spłaca się kredyt na mieszkanie?",
            options: ["Dwadzieścia albo trzydzieści lat", "Półtora roku", "Pięć lat"], answer: "Dwadzieścia albo trzydzieści lat" },
          { id: "rq-78-5", question: "Co mówi jedna trzecia ankietowanych?",
            options: ["Że w domu zawsze trzyma trochę gotówki", "Że płaci wyłącznie gotówką", "Że nie ma żadnej karty"], answer: "Że w domu zawsze trzyma trochę gotówki" }
        ]
      }
    ],
    productions: [
      { id: "p-78-1", prompt: "Traduis : « J'ai attendu une heure et demie à la banque. »",
        answers: ["Czekałem w banku półtorej godziny.", "Czekałam w banku półtorej godziny.", "W banku czekałem półtorej godziny.", "W banku czekałam półtorej godziny.", "Czekałem półtorej godziny w banku.", "Czekałam półtorej godziny w banku."],
        grammarFocus: "g-78-1", hint: "godzina est féminin : półtorej + génitif singulier" },
      { id: "p-78-2", prompt: "Traduis : « La moitié de mon salaire part dans le loyer. »",
        answers: ["Połowa mojej pensji idzie na czynsz.", "Pół mojej pensji idzie na czynsz."],
        grammarFocus: "g-78-1", hint: "połowa ou pół + génitif ; iść na + accusatif" },
      { id: "p-78-3", prompt: "Traduis en arrondissant : « Le loyer coûte environ deux mille zlotys. »",
        answers: ["Czynsz kosztuje około dwóch tysięcy złotych.", "Czynsz wynosi około dwóch tysięcy złotych.", "Czynsz to około dwóch tysięcy złotych.", "Czynsz kosztuje jakieś dwa tysiące złotych."],
        grammarFocus: "g-78-2", hint: "około + génitif : dwa tysiące → dwóch tysięcy" }
    ]
  },
  /* =============================== 79 ================================ */
  {
    id: "lesson-79",
    order: 89,
    title: "Media i wiadomości — la presse et l'actualité",
    theme: "médias",
    mascotIntro:
      "Quelqu'un a dit quelque chose quelque part… Żubr ouvre le journal et apprend à démêler l'information de la rumeur. 📰",
    grammarNotes: [
      {
        id: "g-79-1",
        title: "Les indéfinis : ktoś, coś, -kolwiek, żaden",
        explanationFr:
          "Le polonais fabrique ses indéfinis à partir des mots interrogatifs. Avec -ś, on obtient « quelqu'un, quelque chose, quelque part » : kto → ktoś, co → coś, gdzie → gdzieś, kiedy → kiedyś, jaki → jakiś, czyj → czyjś. Ils se déclinent comme leur base, le -ś restant à la fin : kogoś, czegoś, komuś, z kimś. Avec -kolwiek, on obtient « n'importe qui, n'importe quoi » : ktokolwiek, cokolwiek, gdziekolwiek, kiedykolwiek. Avec ni-, on obtient la négation, qui exige toujours nie devant le verbe (la double négation) : nikt, nic, nigdzie, nigdy. Żaden (żadna, żadne) veut dire « aucun » : il s'accorde comme un adjectif avec le nom qui le suit et exige lui aussi nie : nie czytam żadnej gazety. Le piège : nikt est un pronom (personne), żaden accompagne un nom (aucun journaliste).",
        examples: [
          {
            pl: "Ktoś coś napisał w internecie, ale nikt tego nie sprawdził.",
            fr: "Quelqu'un a écrit quelque chose sur internet, mais personne ne l'a vérifié.",
            note: "ktoś, coś, puis nikt + nie : la double négation"
          },
          {
            pl: "Nie czytam żadnej gazety, która nie podaje źródeł.",
            fr: "Je ne lis aucun journal qui ne cite pas ses sources.",
            note: "żadnej s'accorde avec gazety, au génitif après la négation"
          }
        ]
      },
      {
        id: "g-79-2",
        title: "Les conjonctions de temps : zanim, dopóki nie, odkąd, gdy tylko",
        explanationFr:
          "Kiedy et gdy (quand) sont acquis. Quatre conjonctions précisent l'ordre des événements. Zanim : avant que, avant de (zanim napiszesz, sprawdź). Dopóki nie : tant que… ne… pas, c'est-à-dire jusqu'à ce que (nie wyjdę, dopóki nie skończę) ; sans nie, dopóki veut dire simplement « tant que » (dopóki pada, siedzimy w domu). Odkąd : depuis que (odkąd mieszkam w Polsce, czytam polską prasę). Gdy tylko ou jak tylko : dès que (gdy tylko dostanę odpowiedź, zadzwonię). Une différence avec le français : pour un événement à venir, on met le FUTUR PERFECTIF après zanim, dopóki nie et gdy tylko, là où le français met un présent ou un subjonctif : zanim wyjdziesz (avant que tu partes), gdy tylko skończę (dès que j'aurai fini).",
        examples: [
          {
            pl: "Zanim udostępnisz artykuł, sprawdź, kto go napisał.",
            fr: "Avant de partager un article, vérifie qui l'a écrit.",
            note: "zanim + futur perfectif udostępnisz"
          },
          {
            pl: "Nie wyłączę telewizora, dopóki nie skończą się wiadomości.",
            fr: "Je n'éteindrai pas la télévision avant la fin du journal.",
            note: "dopóki nie : jusqu'à ce que, avec la négation obligatoire"
          }
        ]
      }
    ],
    vocabulary: [
      { id: "v-79-wiadomosci", pl: "wiadomości", fr: "les informations / le journal télévisé", category: "communication",
        example: { pl: "Oglądam wiadomości codziennie wieczorem.", fr: "Je regarde les informations tous les soirs." } },
      { id: "v-79-prasa", pl: "prasa", fr: "la presse", category: "communication",
        example: { pl: "Polska prasa jest bardzo różnorodna.", fr: "La presse polonaise est très diverse." } },
      { id: "v-79-dziennikarz", pl: "dziennikarz", fr: "le journaliste", category: "personne",
        example: { pl: "Dziennikarz zadzwonił do kogoś z ministerstwa.", fr: "Le journaliste a appelé quelqu'un du ministère." } },
      { id: "v-79-artykul", pl: "artykuł", fr: "l'article", category: "communication",
        example: { pl: "Ten artykuł przeczytało już milion osób.", fr: "Un million de personnes ont déjà lu cet article." } },
      { id: "v-79-zrodlo", pl: "źródło", fr: "la source", category: "concept",
        example: { pl: "Dobry dziennikarz zawsze podaje źródło.", fr: "Un bon journaliste cite toujours sa source." } },
      { id: "v-79-plotka", pl: "plotka", fr: "la rumeur / le ragot", category: "concept",
        example: { pl: "To tylko plotka, nikt jej nie potwierdził.", fr: "Ce n'est qu'une rumeur, personne ne l'a confirmée." } },
      { id: "v-79-potwierdzic", pl: "potwierdzić", fr: "confirmer", category: "verbe",
        example: { pl: "Rzecznik nie potwierdził tej informacji.", fr: "Le porte-parole n'a pas confirmé cette information." } },
      { id: "v-79-udostepnic", pl: "udostępnić", fr: "partager (en ligne)", category: "verbe",
        example: { pl: "Udostępniłem ten film znajomym.", fr: "J'ai partagé cette vidéo avec mes amis." } },
      { id: "v-79-ktos", pl: "ktoś", fr: "quelqu'un", category: "pronom",
        example: { pl: "Ktoś dzwonił do ciebie rano.", fr: "Quelqu'un t'a appelé ce matin." } },
      { id: "v-79-zaden", pl: "żaden", fr: "aucun", category: "pronom",
        example: { pl: "Żaden dziennikarz nie przyszedł na konferencję.", fr: "Aucun journaliste n'est venu à la conférence." } }
    ],
    sentences: [
      { id: "s-79-1", pl: "Ktoś coś napisał w internecie, ale nikt tego nie sprawdził.", fr: "Quelqu'un a écrit quelque chose sur internet, mais personne ne l'a vérifié.", grammarFocus: "g-79-1", clozeWord: "Ktoś",
        wordBank: ["Ktoś", "coś", "napisał", "w", "internecie", "ale", "nikt", "tego", "nie", "sprawdził", "kogoś", "nikogo", "czegoś", "sprawdza"] },
      { id: "s-79-2", pl: "Nie czytam żadnej gazety, która nie podaje źródeł.", fr: "Je ne lis aucun journal qui ne cite pas ses sources.", grammarFocus: "g-79-1", clozeWord: "żadnej",
        wordBank: ["Nie", "czytam", "żadnej", "gazety", "która", "nie", "podaje", "źródeł", "żadna", "gazetę", "które", "źródło"] },
      { id: "s-79-3", pl: "Zanim udostępnisz artykuł, sprawdź, kto go napisał.", fr: "Avant de partager un article, vérifie qui l'a écrit.", grammarFocus: "g-79-2", clozeWord: "Zanim",
        wordBank: ["Zanim", "udostępnisz", "artykuł", "sprawdź", "kto", "go", "napisał", "udostępniasz", "sprawdzasz", "ktoś", "jego"] },
      { id: "s-79-4", pl: "Nie wyłączę telewizora, dopóki nie skończą się wiadomości.", fr: "Je n'éteindrai pas la télévision avant la fin du journal.", grammarFocus: "g-79-2", clozeWord: "dopóki",
        wordBank: ["Nie", "wyłączę", "telewizora", "dopóki", "nie", "skończą", "się", "wiadomości", "wyłączam", "telewizor", "odkąd", "skończyły"] }
    ],
    dialogues: [
      {
        id: "d-79-1",
        title: "Une nouvelle trop belle",
        lines: [
          { who: "A", pl: "Słyszałeś? Podobno od przyszłego roku pociągi będą darmowe.", fr: "Tu as entendu ? Il paraît qu'à partir de l'an prochain, les trains seront gratuits." },
          { who: "B", pl: "Kto tak powiedział? Czytałeś to w jakiejś gazecie?", fr: "Qui a dit ça ? Tu l'as lu dans un journal ?" },
          { who: "A", pl: "Ktoś udostępnił artykuł w internecie i wszyscy o tym piszą.", fr: "Quelqu'un a partagé un article sur internet, et tout le monde en parle." },
          { who: "B", pl: "A czy jakiś minister to potwierdził?", fr: "Et est-ce qu'un ministre l'a confirmé ?" },
          { who: "A", pl: "Chyba nie, ale nagłówek wyglądał bardzo poważnie.", fr: "Je crois que non, mais le titre avait l'air très sérieux." },
          { who: "B", pl: "Zanim w to uwierzysz, sprawdź, czy ktoś to potwierdził.", fr: "Avant d'y croire, vérifie si quelqu'un l'a confirmé.",
            target: true, wordBank: ["Zanim", "w", "to", "uwierzysz", "sprawdź", "czy", "ktoś", "to", "potwierdził", "wierzysz", "nikt", "potwierdza", "coś"] }
        ]
      }
    ],
    readings: [
      {
        id: "r-79-1",
        title: "Jak czytać wiadomości?",
        questionLang: "pl",
        paragraphs: [
          "Odkąd każdy ma telefon w kieszeni, wiadomości docierają do nas szybciej niż kiedykolwiek. Wystarczy kilka sekund, żeby przeczytać nagłówek, i jedna sekunda, żeby go udostępnić. Właśnie dlatego plotki rozchodzą się dziś tak łatwo.",
          "Polska prasa jest różnorodna. Są gazety codzienne i tygodniki, stacje radiowe i telewizyjne, a także setki portali internetowych. Niektóre są bliżej rządu, inne bliżej opozycji, a jeszcze inne starają się być niezależne.",
          "Dziennikarze radzą, żeby przed udostępnieniem artykułu zadać trzy pytania. Kto to napisał? Skąd autor ma te informacje? Czy ktoś inny potwierdził tę samą wiadomość? Jeśli na żadne z tych pytań nie ma odpowiedzi, lepiej poczekać.",
          "Szczególnie ostrożnie trzeba czytać nagłówki, które obiecują coś sensacyjnego. Często artykuł mówi znacznie mniej niż jego tytuł, a czasem nie mówi nic nowego. Gdy tylko zobaczysz zbyt piękną albo zbyt straszną wiadomość, poszukaj jej źródła.",
          "Warto też pamiętać, że żadna gazeta nie jest całkowicie obiektywna. Każda redakcja wybiera, o czym pisać, a o czym milczeć. Kto czyta tylko jedno źródło, widzi tylko jedną część świata.",
          "Nie trzeba przestać czytać wiadomości, żeby nie dać się oszukać. Wystarczy czytać kilka różnych źródeł i nie wierzyć nikomu tylko dlatego, że mówi głośno. Zanim w coś uwierzysz, sprawdź to."
        ],
        questions: [
          { id: "rq-79-1", question: "Dlaczego plotki rozchodzą się dziś tak łatwo?",
            options: ["Bo nagłówek można udostępnić w jedną sekundę", "Bo gazety są bardzo drogie", "Bo nikt nie ma telefonu"], answer: "Bo nagłówek można udostępnić w jedną sekundę" },
          { id: "rq-79-2", question: "Jaka jest polska prasa według tekstu?",
            options: ["Różnorodna", "Całkowicie zależna od rządu", "Wyłącznie internetowa"], answer: "Różnorodna" },
          { id: "rq-79-3", question: "Co radzą dziennikarze przed udostępnieniem artykułu?",
            options: ["Zadać trzy pytania", "Przeczytać tylko nagłówek", "Zapytać znajomych w internecie"], answer: "Zadać trzy pytania" },
          { id: "rq-79-4", question: "Co trzeba zrobić, gdy tylko zobaczy się zbyt piękną wiadomość?",
            options: ["Poszukać jej źródła", "Od razu ją udostępnić", "Wyłączyć telefon"], answer: "Poszukać jej źródła" },
          { id: "rq-79-5", question: "Czy według tekstu trzeba przestać czytać wiadomości?",
            options: ["Nie, wystarczy czytać kilka różnych źródeł", "Tak, bo wszystkie są fałszywe", "Tak, ale tylko w internecie"], answer: "Nie, wystarczy czytać kilka różnych źródeł" }
        ]
      }
    ],
    productions: [
      { id: "p-79-1", prompt: "Traduis : « Quelqu'un a appelé, mais n'a rien dit. »",
        answers: ["Ktoś dzwonił, ale nic nie powiedział.", "Ktoś zadzwonił, ale nic nie powiedział."],
        grammarFocus: "g-79-1", hint: "ktoś, puis nic + nie" },
      { id: "p-79-2", prompt: "Traduis : « Je ne connais aucun journaliste. »",
        answers: ["Nie znam żadnego dziennikarza.", "Ja nie znam żadnego dziennikarza."],
        grammarFocus: "g-79-1", hint: "żaden au génitif après la négation" },
      { id: "p-79-3", prompt: "Traduis : « Depuis que j'habite en Pologne, je lis la presse polonaise. »",
        answers: ["Odkąd mieszkam w Polsce, czytam polską prasę.", "Odkąd mieszkam w Polsce, czytam prasę polską."],
        grammarFocus: "g-79-2", hint: "odkąd + présent : depuis que" }
    ]
  },
  /* =============================== 80 ================================ */
  {
    id: "lesson-80",
    order: 90,
    title: "Sąsiedzi i relacje — voisins, couple et réconciliation",
    theme: "relations",
    mascotIntro:
      "Dernière étape du sentier : des voisins, un couple, une dispute et une réconciliation. Żubr te montre qu'en polonais, on se parle « l'un à l'autre » avec un seul petit mot. 🤝",
    grammarNotes: [
      {
        id: "g-80-1",
        title: "siebie, sobie, sobą : le réfléchi et le réciproque",
        explanationFr:
          "Le pronom réfléchi siebie n'a pas de nominatif et sert à TOUTES les personnes : il renvoie toujours au sujet. Ses formes : siebie (génitif et accusatif), sobie (datif et locatif), sobą (instrumental). On l'emploie là où la forme courte się ne suffit pas, d'abord après une préposition : myśli tylko o sobie (il ne pense qu'à lui), mówi do siebie (il parle tout seul), jest zadowolony z siebie (il est content de lui), czuję się u siebie (je me sens chez moi). Avec un sujet pluriel, siebie exprime aussi la RÉCIPROCITÉ : rozmawiają ze sobą (ils se parlent), dbają o siebie (ils prennent soin l'un de l'autre). Chaque verbe garde son cas : pomagać + datif donne pomagają sobie, et non się. Nawzajem (mutuellement) renforce l'idée : pomagamy sobie nawzajem.",
        examples: [
          {
            pl: "Sąsiedzi pomagają sobie nawzajem od wielu lat.",
            fr: "Les voisins s'entraident depuis de nombreuses années.",
            note: "pomagać + datif : sobie, pas się"
          },
          {
            pl: "Po kłótni długo ze sobą nie rozmawiali.",
            fr: "Après la dispute, ils ne se sont pas parlé pendant longtemps.",
            note: "rozmawiać z + instrumental : ze sobą"
          }
        ]
      },
      {
        id: "g-80-2",
        title: "Les préverbes qui changent le sens",
        explanationFr:
          "Tu as déjà vu qu'un préverbe crée souvent un perfectif (pisać → napisać) ou oriente un mouvement (wejść, wyjść). Mais un préverbe peut aussi changer le SENS du verbe, et c'est alors un mot nouveau à apprendre. Autour des relations : kłócić się (se disputer) → pokłócić się (se brouiller, perfectif) ; godzić się (accepter) → pogodzić się (se réconcilier) ; stać → rozstać się (se séparer) ; gadać (bavarder) → dogadać się (s'entendre, trouver un accord) ; prowadzić (mener) → wyprowadzić się (quitter un logement) et wprowadzić się (emménager) ; myśleć → przemyśleć (bien réfléchir à). Les valeurs à retenir : roz- sépare, do- mène jusqu'au bout, wy- fait sortir, w- fait entrer, prze- fait passer à travers. Le nom verbal suit le même sens : rozstanie (la séparation), przeprowadzka (le déménagement).",
        examples: [
          {
            pl: "Pokłócili się w piątek, ale w niedzielę już się pogodzili.",
            fr: "Ils se sont disputés vendredi, mais dimanche ils s'étaient déjà réconciliés.",
            note: "pokłócić się puis pogodzić się : deux perfectifs, deux sens"
          },
          {
            pl: "Po rozstaniu wyprowadził się z mieszkania i zamieszkał u brata.",
            fr: "Après la séparation, il a quitté l'appartement et s'est installé chez son frère.",
            note: "wy- : sortir du logement ; za- : commencer à habiter"
          }
        ]
      }
    ],
    vocabulary: [
      { id: "v-80-zwiazek", pl: "związek", fr: "la relation (de couple)", category: "famille",
        example: { pl: "Są w związku od pięciu lat.", fr: "Ils sont en couple depuis cinq ans." } },
      { id: "v-80-klotnia", pl: "kłótnia", fr: "la dispute", category: "concept",
        example: { pl: "Kłótnia zaczęła się od drobiazgu.", fr: "La dispute a commencé pour un détail." } },
      { id: "v-80-zaufanie", pl: "zaufanie", fr: "la confiance", category: "concept",
        example: { pl: "Bez zaufania żaden związek nie przetrwa.", fr: "Sans confiance, aucune relation ne tient." } },
      { id: "v-80-poklocic", pl: "pokłócić się", fr: "se disputer / se brouiller", category: "verbe",
        example: { pl: "Pokłóciłem się z sąsiadem o parking.", fr: "Je me suis disputé avec le voisin à cause du parking." } },
      { id: "v-80-pogodzic", pl: "pogodzić się", fr: "se réconcilier", category: "verbe",
        example: { pl: "Po tygodniu w końcu się pogodzili.", fr: "Au bout d'une semaine, ils se sont enfin réconciliés." } },
      { id: "v-80-rozstac", pl: "rozstać się", fr: "se séparer", category: "verbe",
        example: { pl: "Rozstali się spokojnie, bez kłótni.", fr: "Ils se sont séparés calmement, sans dispute." } },
      { id: "v-80-dogadac", pl: "dogadać się", fr: "s'entendre / trouver un accord", category: "verbe",
        example: { pl: "Z nowym sąsiadem łatwo się dogadać.", fr: "On s'entend facilement avec le nouveau voisin." } },
      { id: "v-80-wyprowadzic", pl: "wyprowadzić się", fr: "déménager (quitter un logement)", category: "verbe",
        example: { pl: "Wyprowadziłam się od rodziców w zeszłym roku.", fr: "J'ai quitté la maison de mes parents l'an dernier." } },
      { id: "v-80-wprowadzic", pl: "wprowadzić się", fr: "emménager", category: "verbe",
        example: { pl: "Wprowadzamy się do nowego mieszkania w sobotę.", fr: "Nous emménageons dans le nouvel appartement samedi." } },
      { id: "v-80-nawzajem", pl: "nawzajem", fr: "mutuellement / réciproquement", category: "connecteur",
        example: { pl: "Szanujemy się nawzajem.", fr: "Nous nous respectons mutuellement." } }
    ],
    sentences: [
      { id: "s-80-1", pl: "Sąsiedzi pomagają sobie nawzajem od wielu lat.", fr: "Les voisins s'entraident depuis de nombreuses années.", grammarFocus: "g-80-1", clozeWord: "sobie",
        wordBank: ["Sąsiedzi", "pomagają", "sobie", "nawzajem", "od", "wielu", "lat", "siebie", "się", "sobą", "pomagamy"] },
      { id: "s-80-2", pl: "Po kłótni długo ze sobą nie rozmawiali.", fr: "Après la dispute, ils ne se sont pas parlé pendant longtemps.", grammarFocus: "g-80-1", clozeWord: "sobą",
        wordBank: ["Po", "kłótni", "długo", "ze", "sobą", "nie", "rozmawiali", "kłótnię", "siebie", "sobie", "rozmawiać"] },
      { id: "s-80-3", pl: "Pokłócili się w piątek, ale w niedzielę już się pogodzili.", fr: "Ils se sont disputés vendredi, mais dimanche ils s'étaient déjà réconciliés.", grammarFocus: "g-80-2", clozeWord: "pogodzili",
        wordBank: ["Pokłócili", "się", "w", "piątek", "ale", "w", "niedzielę", "już", "się", "pogodzili", "pogodzą", "godzili", "piątku", "niedziela"] },
      { id: "s-80-4", pl: "Po rozstaniu wyprowadził się z mieszkania i zamieszkał u brata.", fr: "Après la séparation, il a quitté l'appartement et s'est installé chez son frère.", grammarFocus: "g-80-2",
        wordBank: ["Po", "rozstaniu", "wyprowadził", "się", "z", "mieszkania", "i", "zamieszkał", "u", "brata", "wprowadził", "rozstał", "mieszkanie", "brat"] }
    ],
    dialogues: [
      {
        id: "d-80-1",
        title: "Entre voisins",
        lines: [
          { who: "A", pl: "Dzień dobry, sąsiedzie. Czy możemy chwilę porozmawiać?", fr: "Bonjour, cher voisin. Pouvons-nous parler un instant ?" },
          { who: "B", pl: "Oczywiście. Czy coś się stało?", fr: "Bien sûr. Il s'est passé quelque chose ?" },
          { who: "A", pl: "Pański pies szczeka w nocy, a ja wstaję o piątej rano.", fr: "Votre chien aboie la nuit, et moi je me lève à cinq heures du matin." },
          { who: "B", pl: "Przepraszam, nie wiedziałem. On nie lubi zostawać sam w domu.", fr: "Pardon, je ne savais pas. Il n'aime pas rester seul à la maison." },
          { who: "A", pl: "Rozumiem, ale musimy się jakoś dogadać.", fr: "Je comprends, mais nous devons trouver un arrangement." },
          { who: "B", pl: "Na pewno się dogadamy, przecież sąsiedzi powinni sobie pomagać.", fr: "On va sûrement s'entendre, après tout les voisins doivent s'entraider.",
            target: true, wordBank: ["Na", "pewno", "się", "dogadamy", "przecież", "sąsiedzi", "powinni", "sobie", "pomagać", "dogadaliśmy", "siebie", "sąsiadów", "pomagają"] }
        ]
      }
    ],
    readings: [
      {
        id: "r-80-1",
        title: "Polacy i ich sąsiedzi",
        questionLang: "pl",
        paragraphs: [
          "W polskich blokach mieszka obok siebie kilkadziesiąt rodzin. Niektórzy sąsiedzi znają się od lat, mówią sobie dzień dobry na klatce schodowej i pomagają sobie nawzajem. Inni mijają się codziennie i nie wiedzą o sobie nic.",
          "Badania pokazują, że Polacy cenią spokój bardziej niż bliskie relacje z sąsiadami. Dobry sąsiad to przede wszystkim ktoś, kto nie hałasuje w nocy, odbiera paczki, kiedy nas nie ma, i podlewa kwiaty w czasie wakacji. Co trzeci ankietowany przyznał jednak, że nie zna nawet imienia swojego sąsiada.",
          "Konflikty zdarzają się jednak wszędzie. Najczęściej sąsiedzi kłócą się o hałas, o parking i o psy. Wiele sporów zaczyna się od drobiazgu, a kończy dopiero wtedy, gdy ktoś się wyprowadzi. Czasem wystarczy jedno słowo przepraszam, żeby konflikt się skończył.",
          "Psychologowie radzą, żeby nie czekać zbyt długo. Lepiej od razu porozmawiać ze sobą twarzą w twarz, niż pisać anonimowe kartki na drzwiach. Kto spokojnie przemyśli swoje argumenty, ten łatwiej się dogada.",
          "Podobnie jest w związkach. Pary, które potrafią się pokłócić i szybko pogodzić, często są ze sobą dłużej niż te, które nigdy się nie kłócą. Najważniejsze jest zaufanie, czyli wiara w to, że druga strona chce się dogadać, a nie wygrać."
        ],
        questions: [
          { id: "rq-80-1", question: "Ile rodzin mieszka obok siebie w polskich blokach?",
            options: ["Kilkadziesiąt", "Dwie albo trzy", "Kilka tysięcy"], answer: "Kilkadziesiąt" },
          { id: "rq-80-2", question: "Kim jest dobry sąsiad według badań?",
            options: ["Kimś, kto nie hałasuje w nocy i pomaga", "Kimś, kto często zaprasza na obiad", "Kimś, kto nigdy nie mówi dzień dobry"], answer: "Kimś, kto nie hałasuje w nocy i pomaga" },
          { id: "rq-80-3", question: "O co sąsiedzi najczęściej się kłócą?",
            options: ["O hałas, parking i psy", "O politykę i religię", "O pieniądze i kredyty"], answer: "O hałas, parking i psy" },
          { id: "rq-80-4", question: "Co radzą psychologowie?",
            options: ["Porozmawiać ze sobą twarzą w twarz", "Pisać kartki na drzwiach", "Od razu się wyprowadzić"], answer: "Porozmawiać ze sobą twarzą w twarz" },
          { id: "rq-80-5", question: "Co jest najważniejsze w związku według tekstu?",
            options: ["Zaufanie", "Brak kłótni", "Wspólne mieszkanie"], answer: "Zaufanie" }
        ]
      }
    ],
    productions: [
      { id: "p-80-1", prompt: "Traduis avec le réciproque : « Ils se parlent tous les jours. »",
        answers: ["Rozmawiają ze sobą codziennie.", "Codziennie rozmawiają ze sobą.", "Oni rozmawiają ze sobą codziennie.", "Rozmawiają z sobą codziennie.", "Codziennie ze sobą rozmawiają.", "Oni codziennie ze sobą rozmawiają.", "Oni codziennie rozmawiają ze sobą."],
        grammarFocus: "g-80-1", hint: "rozmawiać z + instrumental : ze sobą" },
      { id: "p-80-2", prompt: "Traduis : « Il ne pense qu'à lui-même. »",
        answers: ["Myśli tylko o sobie.", "On myśli tylko o sobie."],
        grammarFocus: "g-80-1", hint: "myśleć o + locatif : o sobie" },
      { id: "p-80-3", prompt: "Traduis : « Ils se sont séparés, mais ils se sont réconciliés au bout d'un mois. »",
        answers: ["Rozstali się, ale po miesiącu się pogodzili.", "Rozstali się, ale pogodzili się po miesiącu.", "Rozstali się, ale po miesiącu pogodzili się.", "Rozeszli się, ale po miesiącu się pogodzili."],
        grammarFocus: "g-80-2", hint: "rozstać się, puis pogodzić się" }
    ]
  },

  /* ============= Sentier « Les fondations » — Les sons et l'accent ===== */
  {
    id: "lesson-81",
    order: 16,
    title: "Les sons et l'accent — wymowa",
    theme: "prononciation",
    mascotIntro:
      "Avant d'aller plus loin, Żubr pose les fondations. Et la première, c'est la voix : trois lettres pièges et une règle d'accent, et tout le monde te comprendra ! 🗣️",
    grammarNotes: [
      {
        id: "g-81-1",
        title: "Trois lettres pièges : ą, ę, ó",
        explanationFr:
          "« ó » se prononce exactement comme « u », donc « ou » : mówię, stół. « ą » n'est pas un a : c'est un « on » nasal (są, książka). « ę » est un « è » nasal au milieu d'un mot (język), et presque un simple « è » à la fin (proszę, trochę). Devant p ou b, on entend un m : ząb (la dent) se dit « zomp ». Enfin, « rz » et « ż » sont le même son, le « j » de jour ; mais après k, p ou t, « rz » devient « ch » : krzesło, trzy.",
        examples: [
          { pl: "Mówię trochę po polsku.", fr: "Je parle un peu polonais.", note: "ó = « ou », ę final ≈ « è »" },
          { pl: "To jest książka.", fr: "C'est un livre.", note: "ą = « on »" }
        ]
      },
      {
        id: "g-81-2",
        title: "L'accent : l'avant-dernière syllabe",
        explanationFr:
          "En français, on appuie sur la fin du mot. En polonais, on appuie sur l'AVANT-DERNIÈRE syllabe : SZKO-ła, KSIĄŻ-ka, CZŁO-wiek. Si le mot s'allonge, l'accent se déplace : CZŁO-wiek, mais czło-WIE-ka. Quelques mots d'origine étrangère font exception, comme MU-zy-ka. Autre habitude à prendre : à la fin d'un mot, b, d, g, w et z durcissent. Chleb se dit « hlèp ».",
        examples: [
          { pl: "To jest dobra szkoła.", fr: "C'est une bonne école.", note: "DO-bra SZKO-ła" },
          { pl: "On jest dobrym człowiekiem.", fr: "C'est un homme bon.", note: "czło-WIE-kiem : l'accent s'est déplacé" }
        ]
      }
    ],
    vocabulary: [
      { id: "v-81-ksiazka", pl: "książka", fr: "le livre", category: "objet",
        example: { pl: "To jest ciekawa książka.", fr: "C'est un livre intéressant." } },
      { id: "v-81-jezyk", pl: "język", fr: "la langue", category: "concept",
        example: { pl: "Polski to piękny język.", fr: "Le polonais est une belle langue." } },
      { id: "v-81-szkola", pl: "szkoła", fr: "l'école", category: "lieu",
        example: { pl: "Szkoła jest tutaj.", fr: "L'école est ici." } },
      { id: "v-81-praca", pl: "praca", fr: "le travail", category: "concept",
        example: { pl: "Moja praca jest ciekawa.", fr: "Mon travail est intéressant." } },
      { id: "v-81-dzien", pl: "dzień", fr: "le jour / la journée", category: "temps",
        example: { pl: "To był dobry dzień.", fr: "C'était une bonne journée." } },
      { id: "v-81-czas", pl: "czas", fr: "le temps (qui passe)", category: "temps",
        example: { pl: "Mam czas.", fr: "J'ai le temps." } },
      { id: "v-81-czlowiek", pl: "człowiek", fr: "l'homme / l'être humain", category: "personne",
        example: { pl: "To mądry człowiek.", fr: "C'est un homme sage." } },
      { id: "v-81-lozko", pl: "łóżko", fr: "le lit", category: "maison",
        example: { pl: "To łóżko jest duże.", fr: "Ce lit est grand." } },
      { id: "v-81-krzeslo", pl: "krzesło", fr: "la chaise", category: "maison",
        example: { pl: "Krzesło stoi tutaj.", fr: "La chaise est ici." } },
      { id: "v-81-dobry", pl: "dobry", fr: "bon", category: "adjectif",
        example: { pl: "To dobry pomysł.", fr: "C'est une bonne idée." } },
      { id: "v-81-troche", pl: "trochę", fr: "un peu", category: "adverbe",
        example: { pl: "Mówię trochę po polsku.", fr: "Je parle un peu polonais." } }
    ],
    sentences: [
      { id: "s-81-1", pl: "To jest moja książka.", fr: "C'est mon livre.", grammarFocus: "g-81-1", clozeWord: "książka",
        wordBank: ["To", "jest", "moja", "książka", "mój", "książkę"] },
      { id: "s-81-2", pl: "Mówię trochę po polsku.", fr: "Je parle un peu polonais.", grammarFocus: "g-81-1", clozeWord: "trochę",
        wordBank: ["Mówię", "trochę", "po", "polsku", "mówi", "polski"] },
      { id: "s-81-3", pl: "To jest dobra szkoła.", fr: "C'est une bonne école.", grammarFocus: "g-81-2", clozeWord: "szkoła",
        wordBank: ["To", "jest", "dobra", "szkoła", "dobry", "jestem"] },
      { id: "s-81-4", pl: "Mój brat to dobry człowiek.", fr: "Mon frère est quelqu'un de bien.", grammarFocus: "g-81-2", clozeWord: "człowiek",
        wordBank: ["Mój", "brat", "to", "dobry", "człowiek", "dobra", "moja"] }
    ],
    dialogues: [
      {
        id: "d-81-1",
        title: "Tu parles polonais ?",
        lines: [
          { who: "A", pl: "Cześć! Skąd jesteś?", fr: "Salut ! D'où viens-tu ?" },
          { who: "B", pl: "Jestem z Francji.", fr: "Je viens de France." },
          { who: "A", pl: "Mówisz po polsku?", fr: "Tu parles polonais ?" },
          { who: "B", pl: "Tak, ale tylko trochę.", fr: "Oui, mais seulement un peu.",
            target: true, wordBank: ["Tak", "ale", "tylko", "trochę", "jestem", "polski"] }
        ]
      }
    ]
  },

  /* ============= Sentier « Les fondations » — Présent -am / -em ======== */
  {
    id: "lesson-82",
    order: 17,
    title: "Conjuguer (1) : mieszkam, rozumiem",
    theme: "verbes",
    mascotIntro:
      "Le présent polonais n'a que trois grands modèles. Voici le plus facile : il se termine par -m à la première personne : mam, mieszkam, rozumiem ! 💪",
    grammarNotes: [
      {
        id: "g-82-1",
        title: "Le modèle -am / -asz : mieszkać",
        explanationFr:
          "Beaucoup de verbes en -ać suivent ce modèle : ja mieszkam, ty mieszkasz, on/ona mieszka, my mieszkamy, wy mieszkacie, oni mieszkają. Pareil pour czekać, znać, pytać, słuchać, et pour mieć (mam, masz, ma, mamy, macie, mają). La terminaison dit déjà qui parle : le pronom est donc inutile, sauf pour insister.",
        examples: [
          { pl: "Mieszkam w Polsce.", fr: "J'habite en Pologne.", note: "-m = « je », sans ja" },
          { pl: "Oni czekają.", fr: "Ils attendent.", note: "« ils » : -ają" }
        ]
      },
      {
        id: "g-82-2",
        title: "Le modèle -em / -esz : rozumieć",
        explanationFr:
          "Un petit groupe garde le -m, mais avec un e : ja rozumiem, ty rozumiesz, on/ona rozumie, my rozumiemy, wy rozumiecie, oni rozumieją. Umieć (savoir faire) se conjugue de la même façon. Deux verbes très courants changent seulement à « ils » : wiem, wiesz, wie… oni wiedzą (savoir) et jem, jesz, je… oni jedzą (manger).",
        examples: [
          { pl: "Nie rozumiem.", fr: "Je ne comprends pas." },
          { pl: "Oni dużo jedzą.", fr: "Ils mangent beaucoup.", note: "jem, mais oni jedzą" }
        ]
      }
    ],
    vocabulary: [
      { id: "v-82-mieszkac", pl: "mieszkać", fr: "habiter", category: "verbe",
        example: { pl: "Moja siostra mieszka w Krakowie.", fr: "Ma sœur habite à Cracovie." } },
      { id: "v-82-czekac", pl: "czekać", fr: "attendre", category: "verbe",
        example: { pl: "Czekam na brata.", fr: "J'attends mon frère. (czekać na + accusatif)" } },
      { id: "v-82-znac", pl: "znać", fr: "connaître", category: "verbe",
        example: { pl: "Znam twoją mamę.", fr: "Je connais ta mère. (+ accusatif)" } },
      { id: "v-82-pytac", pl: "pytać", fr: "demander / poser une question", category: "verbe",
        example: { pl: "Pytam o drogę.", fr: "Je demande mon chemin. (pytać o + accusatif)" } },
      { id: "v-82-sluchac", pl: "słuchać", fr: "écouter", category: "verbe",
        example: { pl: "Słucham muzyki.", fr: "J'écoute de la musique. (+ génitif)" } },
      { id: "v-82-rozumiec", pl: "rozumieć", fr: "comprendre", category: "verbe",
        example: { pl: "Czy mnie rozumiesz?", fr: "Est-ce que tu me comprends ?" } },
      { id: "v-82-umiec", pl: "umieć", fr: "savoir (faire)", category: "verbe",
        example: { pl: "Umiem pływać.", fr: "Je sais nager. (+ infinitif)" } },
      { id: "v-82-bardzo", pl: "bardzo", fr: "très / beaucoup", category: "adverbe",
        example: { pl: "Bardzo dziękuję!", fr: "Merci beaucoup !" } },
      { id: "v-82-dobrze", pl: "dobrze", fr: "bien", category: "adverbe",
        example: { pl: "Dobrze cię rozumiem.", fr: "Je te comprends bien." } },
      { id: "v-82-czesto", pl: "często", fr: "souvent", category: "adverbe",
        example: { pl: "Często słucham radia.", fr: "J'écoute souvent la radio." } },
      { id: "v-82-rzadko", pl: "rzadko", fr: "rarement", category: "adverbe",
        example: { pl: "Rzadko czekam długo.", fr: "J'attends rarement longtemps." } }
    ],
    sentences: [
      { id: "s-82-1", pl: "Mieszkam w Polsce.", fr: "J'habite en Pologne.", grammarFocus: "g-82-1",
        wordBank: ["Mieszkam", "w", "Polsce", "mieszkasz", "mieszka"] },
      { id: "s-82-2", pl: "Czy znasz moją siostrę?", fr: "Est-ce que tu connais ma sœur ?", grammarFocus: "g-82-1", clozeWord: "znasz",
        wordBank: ["Czy", "znasz", "moją", "siostrę", "zna", "siostra"] },
      { id: "s-82-3", pl: "Przepraszam, nie rozumiem.", fr: "Pardon, je ne comprends pas.", grammarFocus: "g-82-2", clozeWord: "rozumiem",
        wordBank: ["Przepraszam", "nie", "rozumiem", "rozumie", "rozumiesz"] },
      { id: "s-82-4", pl: "Oni dobrze rozumieją po polsku.", fr: "Ils comprennent bien le polonais.", grammarFocus: "g-82-2", clozeWord: "rozumieją",
        wordBank: ["Oni", "dobrze", "rozumieją", "po", "polsku", "rozumie", "dobry"] }
    ],
    dialogues: [
      {
        id: "d-82-1",
        title: "Où habites-tu ?",
        lines: [
          { who: "A", pl: "Gdzie mieszkasz?", fr: "Où habites-tu ?" },
          { who: "B", pl: "Mieszkam w Krakowie. A ty?", fr: "J'habite à Cracovie. Et toi ?" },
          { who: "A", pl: "Ja też! Znasz tu dużo ludzi?", fr: "Moi aussi ! Tu connais beaucoup de monde ici ?" },
          { who: "B", pl: "Nie, znam tylko moją rodzinę.", fr: "Non, je connais seulement ma famille.",
            target: true, wordBank: ["Nie", "znam", "tylko", "moją", "rodzinę", "znasz", "rodzina"] }
        ]
      }
    ],
    readings: [
      {
        id: "r-82-1",
        title: "Moja rodzina",
        paragraphs: [
          "Mam na imię Ewa. Mieszkam w Krakowie. Mam brata i siostrę.",
          "Mój brat mieszka we Francji i dobrze mówi po francusku. Moja siostra mieszka w Polsce. Często słucha muzyki.",
          "Moja mama rozumie po francusku, ale tata nic nie rozumie. Zawsze pyta: „Co on mówi?”"
        ],
        questions: [
          { id: "rq-82-1-1", question: "Où habite le frère d'Ewa ?",
            options: ["En France", "À Cracovie", "En Allemagne"], answer: "En France" },
          { id: "rq-82-1-2", question: "Qui ne comprend pas le français ?",
            options: ["Son père", "Sa mère", "Son frère"], answer: "Son père" }
        ]
      }
    ],
    productions: [
      { id: "p-82-1", prompt: "Traduis : « Nous habitons en Pologne. »",
        answers: ["Mieszkamy w Polsce.", "My mieszkamy w Polsce."],
        grammarFocus: "g-82-1", hint: "mieszkać, « nous » : -amy" },
      { id: "p-82-2", prompt: "Traduis (à un ami) : « Est-ce que tu comprends ? »",
        answers: ["Czy rozumiesz?", "Rozumiesz?", "Czy ty rozumiesz?"],
        grammarFocus: "g-82-2", hint: "rozumieć, « tu » : -esz" }
    ]
  },

  /* ============= Sentier « Les fondations » — Présent -ę / -esz ======== */
  {
    id: "lesson-83",
    order: 18,
    title: "Conjuguer (2) : piszę, pracuję",
    theme: "verbes",
    mascotIntro:
      "Deuxième modèle : la première personne se termine par -ę. Et une astuce qui ouvre des centaines de verbes : -ować devient -uję ! ✍️",
    grammarNotes: [
      {
        id: "g-83-1",
        title: "Le modèle -ę / -esz : pisać",
        explanationFr:
          "Ici, « je » finit par -ę et « ils » par -ą : ja piszę, ty piszesz, on/ona pisze, my piszemy, wy piszecie, oni piszą. Le radical change souvent entre l'infinitif et le présent (pisać → piszę), et parfois entre les personnes : brać donne biorę, bierzesz, bierze, bierzemy, bierzecie, biorą ; jechać donne jadę, jedziesz, jedzie, jedziemy, jedziecie, jadą. Apprends donc toujours deux formes, « je » et « tu » : les autres s'en déduisent.",
        examples: [
          { pl: "Piszę list.", fr: "J'écris une lettre.", note: "pisać → piszę" },
          { pl: "Bierzesz kawę czy herbatę?", fr: "Tu prends un café ou un thé ?", note: "brać → biorę, bierzesz" }
        ]
      },
      {
        id: "g-83-2",
        title: "Les verbes en -ować : -uję, -ujesz",
        explanationFr:
          "Le suffixe -ować disparaît au présent et devient -uj- : pracować → pracuję, pracujesz, pracuje, pracujemy, pracujecie, pracują. C'est le modèle le plus rentable du polonais : kupować (kupuję), dziękować (dziękuję), et presque tous les verbes d'origine étrangère, comme studiować, telefonować ou parkować. L'erreur à éviter : « pracowam » n'existe pas.",
        examples: [
          { pl: "Ona pracuje w szkole.", fr: "Elle travaille dans une école.", note: "pracować → pracuje" },
          { pl: "Dziękuję!", fr: "Merci !", note: "littéralement « je remercie »" }
        ]
      }
    ],
    vocabulary: [
      { id: "v-83-pisac", pl: "pisać", fr: "écrire", category: "verbe",
        example: { pl: "Piszesz bardzo ładnie.", fr: "Tu écris très joliment. (piszę, piszesz)" } },
      { id: "v-83-brac", pl: "brać", fr: "prendre", category: "verbe",
        example: { pl: "Zawsze biorę herbatę.", fr: "Je prends toujours un thé. (biorę, bierzesz)" } },
      { id: "v-83-jechac", pl: "jechać", fr: "aller (en véhicule)", category: "verbe",
        example: { pl: "Jadę do Polski.", fr: "Je vais en Pologne. (jadę, jedziesz)" } },
      { id: "v-83-zyc", pl: "żyć", fr: "vivre", category: "verbe",
        example: { pl: "Żyję spokojnie.", fr: "Je vis tranquillement. (żyję, żyjesz)" } },
      { id: "v-83-studiowac", pl: "studiować", fr: "faire des études (à l'université)", category: "verbe",
        example: { pl: "Mój syn studiuje w Warszawie.", fr: "Mon fils fait ses études à Varsovie." } },
      { id: "v-83-podrozowac", pl: "podróżować", fr: "voyager", category: "verbe",
        example: { pl: "Lubię podróżować.", fr: "J'aime voyager." } },
      { id: "v-83-probowac", pl: "próbować", fr: "essayer / goûter", category: "verbe",
        example: { pl: "Próbuję mówić po polsku.", fr: "J'essaie de parler polonais. (+ infinitif)" } },
      { id: "v-83-malowac", pl: "malować", fr: "peindre", category: "verbe",
        example: { pl: "Moja córka maluje dom.", fr: "Ma fille peint une maison." } },
      { id: "v-83-list", pl: "list", fr: "la lettre (courrier)", category: "objet",
        example: { pl: "Ten list jest krótki.", fr: "Cette lettre est courte." } },
      { id: "v-83-tez", pl: "też", fr: "aussi", category: "connecteur",
        example: { pl: "Ja też pracuję.", fr: "Moi aussi, je travaille." } }
    ],
    sentences: [
      { id: "s-83-1", pl: "Piszę list po polsku.", fr: "J'écris une lettre en polonais.", grammarFocus: "g-83-1", clozeWord: "Piszę",
        wordBank: ["Piszę", "list", "po", "polsku", "pisze", "polski"] },
      { id: "s-83-2", pl: "Bierzemy kawę i herbatę.", fr: "Nous prenons un café et un thé.", grammarFocus: "g-83-1", clozeWord: "Bierzemy",
        wordBank: ["Bierzemy", "kawę", "i", "herbatę", "biorę", "herbata"] },
      { id: "s-83-3", pl: "Moja siostra też studiuje.", fr: "Ma sœur aussi fait des études.", grammarFocus: "g-83-2", clozeWord: "studiuje",
        wordBank: ["Moja", "siostra", "też", "studiuje", "studiuję", "siostrę"] },
      { id: "s-83-4", pl: "Oni często podróżują.", fr: "Ils voyagent souvent.", grammarFocus: "g-83-2", clozeWord: "podróżują",
        wordBank: ["Oni", "często", "podróżują", "podróżuje", "podróżować"] }
    ],
    dialogues: [
      {
        id: "d-83-1",
        title: "Études ou travail ?",
        lines: [
          { who: "A", pl: "Pracujesz czy studiujesz?", fr: "Tu travailles ou tu fais des études ?" },
          { who: "B", pl: "Studiuję. A ty?", fr: "Je fais des études. Et toi ?" },
          { who: "A", pl: "Ja pracuję i dużo podróżuję.", fr: "Moi, je travaille et je voyage beaucoup." },
          { who: "B", pl: "Ja też lubię podróżować!", fr: "Moi aussi, j'aime voyager !",
            target: true, wordBank: ["Ja", "też", "lubię", "podróżować", "podróżuję", "lubisz"] }
        ]
      }
    ],
    readings: [
      {
        id: "r-83-1",
        title: "Adam i Anna",
        paragraphs: [
          "Adam mieszka w Warszawie i pracuje w szkole. Anna to jego żona. Ona studiuje i też trochę pracuje.",
          "Adam i Anna lubią podróżować. Dzisiaj jadą do Francji. Anna bierze książkę, a Adam bierze trzy swetry. On zawsze bierze za dużo!"
        ],
        questions: [
          { id: "rq-83-1-1", question: "Que fait Anna ?",
            options: ["Elle étudie et travaille un peu", "Elle travaille dans une école", "Elle écrit des livres"], answer: "Elle étudie et travaille un peu" },
          { id: "rq-83-1-2", question: "Que prend Adam pour le voyage ?",
            options: ["Trois pulls", "Un livre", "Trois livres"], answer: "Trois pulls" }
        ]
      }
    ],
    productions: [
      { id: "p-83-1", prompt: "Traduis : « Je travaille et je fais des études. »",
        answers: ["Pracuję i studiuję.", "Ja pracuję i studiuję.", "Studiuję i pracuję."],
        grammarFocus: "g-83-2", hint: "-ować → -uję" },
      { id: "p-83-2", prompt: "Traduis (à un ami) : « Qu'est-ce que tu écris ? »",
        answers: ["Co piszesz?", "Co ty piszesz?"],
        grammarFocus: "g-83-1", hint: "pisać → piszę, piszesz" }
    ]
  },

  /* ============= Sentier « Les fondations » — Pan, Pani ================ */
  {
    id: "lesson-84",
    order: 19,
    title: "Dire « vous » : pan, pani, państwo",
    theme: "politesse",
    mascotIntro:
      "Żubr tutoie toute la forêt, mais à la boulangerie il fait attention. En polonais, « vous » ne se dit pas « wy » : on parle à la troisième personne ! 🎩",
    grammarNotes: [
      {
        id: "g-84-1",
        title: "Vouvoyer : pan / pani + 3e personne",
        explanationFr:
          "À un homme on dit pan, à une femme pani, et le verbe se met à la 3e personne du singulier, comme avec « il » ou « elle » : Czy pan mówi po polsku? Skąd pani jest? C'est comme si l'on demandait « Monsieur parle-t-il polonais ? ». Le verbe à la 2e personne (mówisz, jesteś) est réservé aux amis, à la famille et aux enfants.",
        examples: [
          { pl: "Czy pan mówi po francusku?", fr: "Parlez-vous français ? (à un homme)" },
          { pl: "Jak się pani nazywa?", fr: "Comment vous appelez-vous ? (à une femme)", note: "avec un ami : Jak się nazywasz?" }
        ]
      },
      {
        id: "g-84-2",
        title: "À plusieurs : państwo + pluriel ; interpeller : proszę pana",
        explanationFr:
          "Pour un couple ou un groupe, on emploie państwo avec le verbe à la 3e personne du PLURIEL : Skąd państwo są? Pour attirer l'attention de quelqu'un, on dit proszę pana (monsieur !) ou proszę pani (madame !). Entre deux amis, « vous » reste wy : Skąd jesteście?",
        examples: [
          { pl: "Czy państwo mają czas?", fr: "Avez-vous le temps ? (à plusieurs)", note: "mają : pluriel" },
          { pl: "Proszę pani, to pani książka!", fr: "Madame, c'est votre livre !" }
        ]
      }
    ],
    vocabulary: [
      { id: "v-84-pan", pl: "pan", fr: "monsieur / vous (à un homme)", category: "politesse",
        example: { pl: "Czy pan tu mieszka?", fr: "Habitez-vous ici ?" } },
      { id: "v-84-panstwo", pl: "państwo", fr: "mesdames et messieurs / vous (à plusieurs)", category: "politesse",
        example: { pl: "Czy państwo czekają?", fr: "Est-ce que vous attendez ?" } },
      { id: "v-84-prosze-pana", pl: "proszę pana", fr: "monsieur ! (pour l'interpeller)", category: "politesse",
        example: { pl: "Proszę pana, gdzie jest hotel?", fr: "Monsieur, où est l'hôtel ?" } },
      { id: "v-84-prosze-pani", pl: "proszę pani", fr: "madame ! (pour l'interpeller)", category: "politesse",
        example: { pl: "Proszę pani, ile to kosztuje?", fr: "Madame, combien ça coûte ?" } },
      { id: "v-84-nazwisko", pl: "nazwisko", fr: "le nom de famille", category: "identité",
        example: { pl: "Moje nazwisko to Nowak.", fr: "Mon nom de famille est Nowak." } },
      { id: "v-84-imie", pl: "imię", fr: "le prénom", category: "identité",
        example: { pl: "Anna to ładne imię.", fr: "Anna est un joli prénom." } },
      { id: "v-84-adres", pl: "adres", fr: "l'adresse", category: "identité",
        example: { pl: "Jaki jest pana adres?", fr: "Quelle est votre adresse ? (à un homme)" } },
      { id: "v-84-karta", pl: "karta", fr: "la carte (bancaire)", category: "objet",
        example: { pl: "Czy ma pani kartę?", fr: "Avez-vous une carte ?" } },
      { id: "v-84-gotowka", pl: "gotówka", fr: "l'argent liquide", category: "argent",
        example: { pl: "Czy ma pan gotówkę?", fr: "Avez-vous du liquide ?" } },
      { id: "v-84-placic", pl: "płacić", fr: "payer", category: "verbe",
        example: { pl: "Płacę kartą.", fr: "Je paie par carte. (płacę, płacisz)" } }
    ],
    sentences: [
      { id: "s-84-1", pl: "Czy pan mówi po francusku?", fr: "Parlez-vous français ? (à un homme)", grammarFocus: "g-84-1", clozeWord: "mówi",
        wordBank: ["Czy", "pan", "mówi", "po", "francusku", "mówisz", "pani"] },
      { id: "s-84-2", pl: "Jak się pani nazywa?", fr: "Comment vous appelez-vous ? (à une femme)", grammarFocus: "g-84-1", clozeWord: "nazywa",
        wordBank: ["Jak", "się", "pani", "nazywa", "nazywasz", "pan"] },
      { id: "s-84-3", pl: "Skąd państwo są?", fr: "D'où venez-vous ? (à un couple)", grammarFocus: "g-84-2", clozeWord: "są",
        wordBank: ["Skąd", "państwo", "są", "jest", "jesteś"] },
      { id: "s-84-4", pl: "Czy państwo płacą kartą?", fr: "Payez-vous par carte ? (à plusieurs)", grammarFocus: "g-84-2", clozeWord: "płacą",
        wordBank: ["Czy", "państwo", "płacą", "kartą", "płaci", "karta"] }
    ],
    dialogues: [
      {
        id: "d-84-1",
        title: "À la réception",
        lines: [
          { who: "A", pl: "Dzień dobry pani. Jak się pani nazywa?", fr: "Bonjour madame. Comment vous appelez-vous ?" },
          { who: "B", pl: "Nazywam się Marie Dubois.", fr: "Je m'appelle Marie Dubois." },
          { who: "A", pl: "Pani bardzo dobrze mówi po polsku!", fr: "Vous parlez très bien polonais !" },
          { who: "B", pl: "Dziękuję, pan jest bardzo miły.", fr: "Merci, vous êtes très aimable.",
            target: true, wordBank: ["Dziękuję", "pan", "jest", "bardzo", "miły", "jesteś", "pani"] }
        ]
      }
    ],
    readings: [
      {
        id: "r-84-1",
        title: "W hotelu",
        paragraphs: [
          "Nazywam się Marek Kowalski i pracuję w hotelu.",
          "Pani Dubois jest z Francji i bardzo dobrze mówi po polsku. Pan Rossi jest z Włoch. Mówi tylko trochę, ale dobrze rozumie.",
          "Pani Dubois płaci kartą, a pan Rossi zawsze ma gotówkę. Państwo Kowalscy nie płacą. To moi rodzice!"
        ],
        questions: [
          { id: "rq-84-1-1", question: "Comment paie Mme Dubois ?",
            options: ["Par carte", "En liquide", "Elle ne paie pas"], answer: "Par carte" },
          { id: "rq-84-1-2", question: "Pourquoi M. et Mme Kowalski ne paient-ils pas ?",
            options: ["Ce sont les parents de Marek", "Ils n'ont pas de carte", "Ils travaillent à l'hôtel"], answer: "Ce sont les parents de Marek" }
        ]
      }
    ],
    productions: [
      { id: "p-84-1", prompt: "Demande poliment à une femme : « Parlez-vous français ? »",
        answers: ["Czy pani mówi po francusku?", "Czy mówi pani po francusku?", "Mówi pani po francusku?", "Pani mówi po francusku?"],
        grammarFocus: "g-84-1", hint: "pani + mówić à la 3e personne" },
      { id: "p-84-2", prompt: "Demande à un couple : « Habitez-vous en Pologne ? »",
        answers: ["Czy państwo mieszkają w Polsce?", "Czy mieszkają państwo w Polsce?", "Mieszkają państwo w Polsce?", "Państwo mieszkają w Polsce?"],
        grammarFocus: "g-84-2", hint: "państwo + 3e personne du pluriel" }
    ]
  },

  /* ============= Sentier « Les fondations » — Questions, petits mots === */
  {
    id: "lesson-85",
    order: 20,
    title: "Les questions et les petits mots",
    theme: "questions",
    mascotIntro:
      "Qui ? Quoi ? Pourquoi ? Żubr est très curieux. Avec quelques petits mots, tu vas pouvoir poser toutes les questions… et relier tes phrases ! ❓",
    grammarNotes: [
      {
        id: "g-85-1",
        title: "Poser une question : czy, kto, co, gdzie, kiedy, dlaczego",
        explanationFr:
          "Pour une question à laquelle on répond par oui ou non, on place czy en tête, sans rien changer d'autre : Pracujesz → Czy pracujesz? Pour les autres, le mot interrogatif ouvre la phrase : kto (qui), co (quoi), gdzie (où), skąd (d'où), kiedy (quand), jak (comment), dlaczego (pourquoi), ile (combien). Jaki (quel, de quelle sorte) s'accorde comme un adjectif : jaki dom, jaka szkoła, jakie imię.",
        examples: [
          { pl: "Kto to jest?", fr: "Qui est-ce ?" },
          { pl: "Kiedy masz czas?", fr: "Quand as-tu le temps ?" }
        ]
      },
      {
        id: "g-85-2",
        title: "Relier : i, a, ale, bo",
        explanationFr:
          "Le français « et » a deux traductions. « i » ADDITIONNE : kawa i herbata (un café et un thé). « a » COMPARE deux choses différentes : On pije kawę, a ona herbatę (lui boit un café, et elle un thé). « ale » veut dire « mais », et « bo » veut dire « parce que ». Devant a, ale et bo, on met toujours une virgule ; devant i, en général, non.",
        examples: [
          { pl: "Ja pracuję, a ty czytasz.", fr: "Moi je travaille, et toi tu lis.", note: "deux sujets qu'on compare : a" },
          { pl: "Nie rozumiem, bo mówisz za szybko.", fr: "Je ne comprends pas, parce que tu parles trop vite." }
        ]
      }
    ],
    vocabulary: [
      { id: "v-85-kto", pl: "kto", fr: "qui ?", category: "question",
        example: { pl: "Kto tu mieszka?", fr: "Qui habite ici ?" } },
      { id: "v-85-co", pl: "co", fr: "quoi ? / que ?", category: "question",
        example: { pl: "Co to jest?", fr: "Qu'est-ce que c'est ?" } },
      { id: "v-85-jak", pl: "jak", fr: "comment ?", category: "question",
        example: { pl: "Jak się masz?", fr: "Comment vas-tu ?" } },
      { id: "v-85-dlaczego", pl: "dlaczego", fr: "pourquoi ?", category: "question",
        example: { pl: "Dlaczego pytasz?", fr: "Pourquoi demandes-tu ?" } },
      { id: "v-85-skad", pl: "skąd", fr: "d'où ?", category: "question",
        example: { pl: "Skąd to wiesz?", fr: "D'où sais-tu cela ?" } },
      { id: "v-85-jaki", pl: "jaki", fr: "quel ? (de quelle sorte)", category: "question",
        example: { pl: "Jaki jest twój adres?", fr: "Quelle est ton adresse ?" } },
      { id: "v-85-i", pl: "i", fr: "et (on ajoute)", category: "connecteur",
        example: { pl: "Mam brata i siostrę.", fr: "J'ai un frère et une sœur." } },
      { id: "v-85-a", pl: "a", fr: "et / tandis que (on compare)", category: "connecteur",
        example: { pl: "Ja jestem z Francji, a ty?", fr: "Moi, je viens de France, et toi ?" } },
      { id: "v-85-tylko", pl: "tylko", fr: "seulement", category: "adverbe",
        example: { pl: "Mam tylko jedno pytanie.", fr: "J'ai seulement une question." } },
      { id: "v-85-szybko", pl: "szybko", fr: "vite", category: "adverbe",
        example: { pl: "Czytasz bardzo szybko.", fr: "Tu lis très vite." } }
    ],
    sentences: [
      { id: "s-85-1", pl: "Kto to jest?", fr: "Qui est-ce ?", grammarFocus: "g-85-1", clozeWord: "Kto",
        wordBank: ["Kto", "to", "jest", "co", "gdzie"] },
      { id: "s-85-2", pl: "Dlaczego nie pracujesz?", fr: "Pourquoi ne travailles-tu pas ?", grammarFocus: "g-85-1", clozeWord: "Dlaczego", clozeAccept: ["Czemu"],
        wordBank: ["Dlaczego", "nie", "pracujesz", "kiedy", "pracuję"] },
      { id: "s-85-3", pl: "On pije kawę, a ona herbatę.", fr: "Lui boit un café, et elle un thé.", grammarFocus: "g-85-2", clozeWord: "a",
        wordBank: ["On", "pije", "kawę", "a", "ona", "herbatę", "i", "bo"] },
      { id: "s-85-4", pl: "Nie rozumiem, bo mówisz za szybko.", fr: "Je ne comprends pas, parce que tu parles trop vite.", grammarFocus: "g-85-2", clozeWord: "bo", clozeAccept: ["ponieważ"],
        wordBank: ["Nie", "rozumiem", "bo", "mówisz", "za", "szybko", "ale", "szybki"] }
    ],
    dialogues: [
      {
        id: "d-85-1",
        title: "Un ami très curieux",
        lines: [
          { who: "A", pl: "Kto to jest?", fr: "Qui est-ce ?" },
          { who: "B", pl: "To moja siostra, Ania.", fr: "C'est ma sœur, Ania." },
          { who: "A", pl: "Dlaczego ona nic nie mówi?", fr: "Pourquoi ne dit-elle rien ?" },
          { who: "B", pl: "Bo nie rozumie po francusku.", fr: "Parce qu'elle ne comprend pas le français.",
            target: true, wordBank: ["Bo", "nie", "rozumie", "po", "francusku", "rozumiem", "ale"] }
        ]
      }
    ],
    readings: [
      {
        id: "r-85-1",
        title: "Kiedy masz czas?",
        paragraphs: [
          "Ola i Tomek mieszkają w Krakowie. Ola pracuje w szkole, a Tomek w hotelu.",
          "Ola pyta: „Kiedy masz czas?” Tomek mówi: „Dzisiaj nie, bo pracuję.” Ola pyta: „A jutro?”",
          "Tomek mówi: „Jutro tak! Co robimy?” Ola mówi: „Pijemy kawę i mówimy tylko po francusku!”"
        ],
        questions: [
          { id: "rq-85-1-1", question: "Pourquoi Tomek n'est-il pas libre aujourd'hui ?",
            options: ["Parce qu'il travaille", "Parce qu'il attend Ola", "Parce qu'il voyage"], answer: "Parce qu'il travaille" },
          { id: "rq-85-1-2", question: "Que vont-ils faire demain ?",
            options: ["Boire un café et parler français", "Lire des livres à l'école", "Travailler à l'hôtel"], answer: "Boire un café et parler français" }
        ]
      }
    ],
    productions: [
      { id: "p-85-1", prompt: "Traduis : « Moi je travaille, et toi tu lis. »",
        answers: ["Ja pracuję, a ty czytasz."],
        grammarFocus: "g-85-2", hint: "on compare deux personnes : i ou a ?" },
      { id: "p-85-2", prompt: "Traduis (à un ami) : « Pourquoi attends-tu ? »",
        answers: ["Dlaczego czekasz?", "Czemu czekasz?", "Dlaczego ty czekasz?"],
        grammarFocus: "g-85-1", hint: "dlaczego + czekać, « tu » : -asz" }
    ]
  },

  /* ======= Sentier « Le sac à dos » — Ce, cette : ten, ta, to ========= */
  {
    id: "lesson-86",
    order: 6,
    title: "Ce, cette, c'est : ten, ta, to",
    theme: "démonstratifs",
    mascotIntro:
      "Żubr vide son sac à dos et montre tout du sabot : cette tasse, cette montre, ce miroir… Trois petits mots suffisent pour tout désigner ! 🎒",
    grammarNotes: [
      {
        id: "g-86-1",
        title: "Ce, cette : ten, ta, to",
        explanationFr:
          "Pour montrer quelque chose, on choisit le mot selon le genre du nom, comme pour mój / moja / moje : ten (masculin), ta (féminin), to (neutre). C'est le genre du nom POLONAIS qui compte, pas celui du français : kubek est masculin, donc ten kubek, même si on dit « cette tasse ». Pour une personne, le sens l'emporte sur la terminaison : ten tata, malgré le -a.",
        examples: [
          { pl: "Ten kubek jest mój.", fr: "Cette tasse est à moi.", note: "masculin → ten" },
          { pl: "Ta lampa jest moja.", fr: "Cette lampe est à moi.", note: "féminin → ta" },
          { pl: "To biurko jest moje.", fr: "Ce bureau est à moi.", note: "neutre → to" }
        ]
      },
      {
        id: "g-86-2",
        title: "« To jest… » ne change jamais",
        explanationFr:
          "« To jest » veut dire « c'est » ou « voici ». Ce to-là est invariable : to jest kubek, to jest lampa, to jest biurko. Ne le confonds pas avec le to qui accompagne un nom neutre : to jest moje biurko = c'est mon bureau, mais to biurko jest moje = ce bureau est à moi. À l'oral, jest disparaît souvent : To mój kubek.",
        examples: [
          { pl: "To jest moja lampa.", fr: "C'est ma lampe.", note: "to jest, même devant un féminin" },
          { pl: "To mój brat.", fr: "C'est mon frère.", note: "jest est sous-entendu" }
        ]
      }
    ],
    vocabulary: [
      { id: "v-86-ten", pl: "ten", fr: "ce / cette (masculin)", category: "démonstratif",
        example: { pl: "Ten dom jest mój.", fr: "Cette maison est à moi." } },
      { id: "v-86-ta", pl: "ta", fr: "ce / cette (féminin)", category: "démonstratif",
        example: { pl: "Ta kawa jest z Włoch.", fr: "Ce café vient d'Italie." } },
      { id: "v-86-to", pl: "to", fr: "ce / cette (neutre)", category: "démonstratif",
        example: { pl: "To biurko jest moje.", fr: "Ce bureau est à moi." } },
      { id: "v-86-to-jest", pl: "to jest", fr: "c'est / voici", category: "présentation",
        example: { pl: "To jest mój brat.", fr: "C'est mon frère." } },
      { id: "v-86-kubek", pl: "kubek", fr: "la tasse / le mug", category: "objet",
        example: { pl: "To jest mój kubek.", fr: "C'est ma tasse." } },
      { id: "v-86-zegarek", pl: "zegarek", fr: "la montre", category: "objet",
        example: { pl: "Mam zegarek z Francji.", fr: "J'ai une montre qui vient de France." } },
      { id: "v-86-lampa", pl: "lampa", fr: "la lampe", category: "objet",
        example: { pl: "To jest moja lampa.", fr: "C'est ma lampe." } },
      { id: "v-86-kanapa", pl: "kanapa", fr: "le canapé", category: "maison",
        example: { pl: "Ta kanapa jest moja.", fr: "Ce canapé est à moi." } },
      { id: "v-86-biurko", pl: "biurko", fr: "le bureau (meuble)", category: "maison",
        example: { pl: "Mam biurko w domu.", fr: "J'ai un bureau à la maison." } },
      { id: "v-86-radio", pl: "radio", fr: "la radio", category: "objet",
        example: { pl: "To jest moje radio.", fr: "C'est ma radio." } },
      { id: "v-86-lustro", pl: "lustro", fr: "le miroir", category: "maison",
        example: { pl: "To lustro jest z Polski.", fr: "Ce miroir vient de Pologne." } }
    ],
    sentences: [
      { id: "s-86-1", pl: "Ten kubek jest mój.", fr: "Cette tasse est à moi.", grammarFocus: "g-86-1", clozeWord: "Ten",
        wordBank: ["Ten", "kubek", "jest", "mój", "ta", "moja"] },
      { id: "s-86-2", pl: "Ta lampa jest z Włoch.", fr: "Cette lampe vient d'Italie.", grammarFocus: "g-86-1", clozeWord: "Ta",
        wordBank: ["Ta", "lampa", "jest", "z", "Włoch", "ten", "Włochy"] },
      { id: "s-86-3", pl: "To radio jest z Niemiec.", fr: "Cette radio vient d'Allemagne.", grammarFocus: "g-86-1", clozeWord: "To",
        wordBank: ["To", "radio", "jest", "z", "Niemiec", "ta", "ten", "Niemcy"] },
      { id: "s-86-4", pl: "To jest moje biurko.", fr: "C'est mon bureau. (le meuble)", grammarFocus: "g-86-2", clozeWord: "To",
        wordBank: ["To", "jest", "moje", "biurko", "moja", "mój"] }
    ],
    dialogues: [
      {
        id: "d-86-1",
        title: "Des objets venus de loin",
        lines: [
          { who: "A", pl: "Co to jest?", fr: "Qu'est-ce que c'est ?" },
          { who: "B", pl: "To jest lampa z Włoch.", fr: "C'est une lampe d'Italie." },
          { who: "A", pl: "Czy ten kubek jest z Polski?", fr: "Est-ce que cette tasse vient de Pologne ?" },
          { who: "B", pl: "Tak, a ten zegarek jest z Francji.", fr: "Oui, et cette montre vient de France.",
            target: true, wordBank: ["Tak", "a", "ten", "zegarek", "jest", "z", "Francji", "ta", "Francja"] }
        ]
      }
    ]
  },

  /* ======= Sentier « Le sac à dos » — À moi, à toi : twój, czyj ======= */
  {
    id: "lesson-87",
    order: 7,
    title: "À moi, à toi : twój, czyj",
    theme: "possessifs",
    mascotIntro:
      "Un sac à dos oublié au pied d'un arbre ! « Czyj to plecak? » demande Żubr. Apprends à dire ce qui est à toi… et à retrouver le propriétaire. 🔍",
    grammarNotes: [
      {
        id: "g-87-1",
        title: "Ton, ta : twój, twoja, twoje",
        explanationFr:
          "« Ton / ta » suit exactement le modèle de mój / moja / moje : twój (masculin), twoja (féminin), twoje (neutre). Là encore, c'est le genre du nom polonais qui décide : torba est féminin, donc twoja torba (ton sac). Placé après jest, le même mot veut dire « à toi » : ta torba jest twoja. On l'emploie avec une personne qu'on tutoie.",
        examples: [
          { pl: "To jest twoja torba.", fr: "C'est ton sac.", note: "torba : féminin" },
          { pl: "Ten plecak jest twój.", fr: "Ce sac à dos est à toi.", note: "plecak : masculin" }
        ]
      },
      {
        id: "g-87-2",
        title: "À qui est-ce ? czyj, czyja, czyje",
        explanationFr:
          "Pour demander à qui est une chose, on commence par czyj (masculin), czyja (féminin) ou czyje (neutre), selon le genre de cette chose : Czyj to kubek? Czyja to lampa? Czyje to radio? Le verbe jest est sous-entendu, mais on peut le dire : Czyj to jest kubek? On répond avec mój, twój… au même genre.",
        examples: [
          { pl: "Czyj to kubek? Mój.", fr: "À qui est cette tasse ? À moi.", note: "czyj → mój" },
          { pl: "Czyja to lampa? Twoja.", fr: "À qui est cette lampe ? À toi.", note: "czyja → twoja" }
        ]
      }
    ],
    vocabulary: [
      { id: "v-87-moj", pl: "mój", fr: "mon / ma (masculin)", category: "possessif",
        example: { pl: "To jest mój tata.", fr: "C'est mon papa." } },
      { id: "v-87-moja", pl: "moja", fr: "mon / ma (féminin)", category: "possessif",
        example: { pl: "To jest moja torba.", fr: "C'est mon sac." } },
      { id: "v-87-moje", pl: "moje", fr: "mon / ma (neutre)", category: "possessif",
        example: { pl: "To jest moje dziecko.", fr: "C'est mon enfant." } },
      { id: "v-87-twoj", pl: "twój", fr: "ton / ta (masculin)", category: "possessif",
        example: { pl: "Czy to jest twój zegarek?", fr: "Est-ce que c'est ta montre ?" } },
      { id: "v-87-twoja", pl: "twoja", fr: "ton / ta (féminin)", category: "possessif",
        example: { pl: "Czy to jest twoja córka?", fr: "Est-ce que c'est ta fille ?" } },
      { id: "v-87-twoje", pl: "twoje", fr: "ton / ta (neutre)", category: "possessif",
        example: { pl: "To biurko jest twoje.", fr: "Ce bureau est à toi." } },
      { id: "v-87-czyj", pl: "czyj", fr: "à qui ? (masculin)", category: "question",
        example: { pl: "Czyj to kubek?", fr: "À qui est cette tasse ?" } },
      { id: "v-87-czyja", pl: "czyja", fr: "à qui ? (féminin)", category: "question",
        example: { pl: "Czyja to lampa?", fr: "À qui est cette lampe ?" } },
      { id: "v-87-czyje", pl: "czyje", fr: "à qui ? (neutre)", category: "question",
        example: { pl: "Czyje to radio?", fr: "À qui est cette radio ?" } },
      { id: "v-87-plecak", pl: "plecak", fr: "le sac à dos", category: "objet",
        example: { pl: "Mam plecak.", fr: "J'ai un sac à dos." } },
      { id: "v-87-torba", pl: "torba", fr: "le sac", category: "objet",
        example: { pl: "Ta torba jest z Polski.", fr: "Ce sac vient de Pologne." } },
      { id: "v-87-zdjecie", pl: "zdjęcie", fr: "la photo", category: "objet",
        example: { pl: "Mam zdjęcie z Polski.", fr: "J'ai une photo de Pologne." } }
    ],
    sentences: [
      { id: "s-87-1", pl: "Czy to jest twój plecak?", fr: "Est-ce que c'est ton sac à dos ?", grammarFocus: "g-87-1", clozeWord: "twój",
        wordBank: ["Czy", "to", "jest", "twój", "plecak", "twoja", "twoje"] },
      { id: "s-87-2", pl: "Ta torba jest twoja.", fr: "Ce sac est à toi.", grammarFocus: "g-87-1", clozeWord: "twoja",
        wordBank: ["Ta", "torba", "jest", "twoja", "twój", "ten"] },
      { id: "s-87-3", pl: "Czyj to plecak?", fr: "À qui est ce sac à dos ?", grammarFocus: "g-87-2", clozeWord: "Czyj",
        wordBank: ["Czyj", "to", "plecak", "czyja", "czyje"] },
      { id: "s-87-4", pl: "Czyje to zdjęcie?", fr: "À qui est cette photo ?", grammarFocus: "g-87-2", clozeWord: "Czyje",
        wordBank: ["Czyje", "to", "zdjęcie", "czyj", "czyja"] }
    ],
    dialogues: [
      {
        id: "d-87-1",
        title: "Le sac oublié",
        lines: [
          { who: "A", pl: "Czyja to torba?", fr: "À qui est ce sac ?" },
          { who: "B", pl: "To moja torba.", fr: "C'est mon sac." },
          { who: "A", pl: "A czyj to plecak?", fr: "Et à qui est ce sac à dos ?" },
          { who: "B", pl: "To jest twój plecak!", fr: "C'est ton sac à dos !",
            target: true, wordBank: ["To", "jest", "twój", "plecak", "twoja", "twoje"] }
        ]
      }
    ]
  },

  /* ======= Sentier « Le sac à dos » — Notre, votre : nasz, wasz ======= */
  {
    id: "lesson-88",
    order: 8,
    title: "Notre, votre : nasz, wasz",
    theme: "possessifs",
    mascotIntro:
      "Żubr a de nouveaux voisins, et tout l'immeuble se présente : notre jardin, votre balcon… Apprends à partager ! 🏘️",
    grammarNotes: [
      {
        id: "g-88-1",
        title: "Notre : nasz, nasza, nasze",
        explanationFr:
          "« Notre » s'accorde lui aussi avec le genre du nom : nasz (masculin), nasza (féminin), nasze (neutre). On retrouve les mêmes terminaisons que pour mój et twój : rien au masculin, -a au féminin, -e au neutre. Après jest, il veut dire « à nous » : ten dom jest nasz.",
        examples: [
          { pl: "To jest nasz dom.", fr: "C'est notre maison.", note: "dom : masculin" },
          { pl: "Nasza rodzina jest z Polski.", fr: "Notre famille vient de Pologne.", note: "rodzina : féminin" }
        ]
      },
      {
        id: "g-88-2",
        title: "Votre (à plusieurs) : wasz, wasza, wasze",
        explanationFr:
          "Wasz (masculin), wasza (féminin) et wasze (neutre) vont avec wy : on parle à PLUSIEURS personnes qu'on tutoie, par exemple des amis. Ce n'est pas le « votre » de politesse qu'on dit à un inconnu : le polonais a pour cela d'autres mots, que tu verras dans la leçon sur pan et pani.",
        examples: [
          { pl: "Czy to jest wasz balkon?", fr: "Est-ce que c'est votre balcon ? (à plusieurs amis)", note: "balkon : masculin" },
          { pl: "To dziecko jest wasze.", fr: "Cet enfant est à vous. (à plusieurs amis)", note: "dziecko : neutre" }
        ]
      }
    ],
    vocabulary: [
      { id: "v-88-nasz", pl: "nasz", fr: "notre (masculin)", category: "possessif",
        example: { pl: "To jest nasz syn.", fr: "C'est notre fils." } },
      { id: "v-88-nasza", pl: "nasza", fr: "notre (féminin)", category: "possessif",
        example: { pl: "Nasza córka ma na imię Ewa.", fr: "Notre fille s'appelle Ewa." } },
      { id: "v-88-nasze", pl: "nasze", fr: "notre (neutre)", category: "possessif",
        example: { pl: "To radio jest nasze.", fr: "Cette radio est à nous." } },
      { id: "v-88-wasz", pl: "wasz", fr: "votre (à plusieurs amis, masculin)", category: "possessif",
        example: { pl: "Czy wasz tata jest w domu?", fr: "Est-ce que votre père est à la maison ? (à plusieurs amis)" } },
      { id: "v-88-wasza", pl: "wasza", fr: "votre (à plusieurs amis, féminin)", category: "possessif",
        example: { pl: "Czy to jest wasza babcia?", fr: "Est-ce que c'est votre grand-mère ? (à plusieurs amis)" } },
      { id: "v-88-wasze", pl: "wasze", fr: "votre (à plusieurs amis, neutre)", category: "possessif",
        example: { pl: "Czy to jest wasze dziecko?", fr: "Est-ce que c'est votre enfant ? (à plusieurs amis)" } },
      { id: "v-88-ogrod", pl: "ogród", fr: "le jardin", category: "maison",
        example: { pl: "Mam ogród.", fr: "J'ai un jardin." } },
      { id: "v-88-balkon", pl: "balkon", fr: "le balcon", category: "maison",
        example: { pl: "Ten balkon jest nasz.", fr: "Ce balcon est à nous." } },
      { id: "v-88-sasiadka", pl: "sąsiadka", fr: "la voisine", category: "personne",
        example: { pl: "To jest moja sąsiadka.", fr: "C'est ma voisine." } },
      { id: "v-88-winda", pl: "winda", fr: "l'ascenseur", category: "maison",
        example: { pl: "Czy to jest winda?", fr: "Est-ce que c'est l'ascenseur ?" } },
      { id: "v-88-wejscie", pl: "wejście", fr: "l'entrée (d'un bâtiment)", category: "maison",
        example: { pl: "To jest nasze wejście.", fr: "C'est notre entrée." } }
    ],
    sentences: [
      { id: "s-88-1", pl: "Nasza sąsiadka jest z Włoch.", fr: "Notre voisine vient d'Italie.", grammarFocus: "g-88-1", clozeWord: "Nasza",
        wordBank: ["Nasza", "sąsiadka", "jest", "z", "Włoch", "nasz", "nasze", "Włochy"] },
      { id: "s-88-2", pl: "To jest nasze dziecko.", fr: "C'est notre enfant.", grammarFocus: "g-88-1", clozeWord: "nasze",
        wordBank: ["To", "jest", "nasze", "dziecko", "nasz", "nasza"] },
      { id: "s-88-3", pl: "Czy to jest wasz ogród?", fr: "Est-ce que c'est votre jardin ? (à plusieurs amis)", grammarFocus: "g-88-2", clozeWord: "wasz",
        wordBank: ["Czy", "to", "jest", "wasz", "ogród", "wasza", "wasze"] },
      { id: "s-88-4", pl: "Czy wasza mama jest w domu?", fr: "Est-ce que votre mère est à la maison ? (à plusieurs amis)", grammarFocus: "g-88-2", clozeWord: "wasza",
        wordBank: ["Czy", "wasza", "mama", "jest", "w", "domu", "wasz", "dom"] }
    ],
    dialogues: [
      {
        id: "d-88-1",
        title: "Les nouveaux voisins",
        lines: [
          { who: "A", pl: "Cześć! Czy to jest wasz dom?", fr: "Salut ! Est-ce que c'est votre maison ? (à plusieurs amis)" },
          { who: "B", pl: "Tak, to jest nasz dom.", fr: "Oui, c'est notre maison." },
          { who: "A", pl: "A czyj to ogród?", fr: "Et à qui est ce jardin ?" },
          { who: "B", pl: "Ten ogród jest nasz.", fr: "Ce jardin est à nous.",
            target: true, wordBank: ["Ten", "ogród", "jest", "nasz", "ta", "nasza"] }
        ]
      }
    ]
  },

  /* ======= Sentier « Le sac à dos » — Son, leur : jego, jej, ich ====== */
  {
    id: "lesson-89",
    order: 9,
    title: "Son, sa, leur : jego, jej, ich",
    theme: "possessifs",
    mascotIntro:
      "Żubr ouvre l'album de famille : sa sœur à lui, son cousin à elle, leur enfant… Ici, bonne nouvelle : trois mots, et aucun accord ! 📸",
    grammarNotes: [
      {
        id: "g-89-1",
        title: "Son, sa : jego (à lui) ou jej (à elle)",
        explanationFr:
          "Le français accorde « son / sa » avec la chose possédée. Le polonais, lui, regarde QUI possède : jego si c'est à lui, jej si c'est à elle. « Sa sœur » se dit donc jego siostra (la sœur de Piotr) ou jej siostra (la sœur d'Ewa). Jego se prononce « yégo », et jej « yèy ».",
        examples: [
          { pl: "To jest Piotr, a to jest jego żona.", fr: "C'est Piotr, et voici sa femme.", note: "à lui → jego" },
          { pl: "To jest Ewa, a to jest jej mąż.", fr: "C'est Ewa, et voici son mari.", note: "à elle → jej" }
        ]
      },
      {
        id: "g-89-2",
        title: "Leur : ich, et aucun accord",
        explanationFr:
          "Quand il y a plusieurs possesseurs, hommes ou femmes, on dit ich (leur). Contrairement à mój, twój, nasz et wasz, les trois mots jego, jej et ich ne changent JAMAIS, quel que soit le genre du nom : ich syn, ich córka, ich dziecko.",
        examples: [
          { pl: "Ich syn ma na imię Adam.", fr: "Leur fils s'appelle Adam.", note: "masculin : ich" },
          { pl: "Ich córka ma na imię Anna.", fr: "Leur fille s'appelle Anna.", note: "féminin : toujours ich" }
        ]
      }
    ],
    vocabulary: [
      { id: "v-89-jego", pl: "jego", fr: "son / sa (à lui)", category: "possessif",
        example: { pl: "Jego mama jest z Polski.", fr: "Sa mère vient de Pologne. (à lui)" } },
      { id: "v-89-jej", pl: "jej", fr: "son / sa (à elle)", category: "possessif",
        example: { pl: "To jest jej torba.", fr: "C'est son sac. (à elle)" } },
      { id: "v-89-ich", pl: "ich", fr: "leur (à eux / à elles)", category: "possessif",
        example: { pl: "To jest ich dom.", fr: "C'est leur maison." } },
      { id: "v-89-wujek", pl: "wujek", fr: "l'oncle", category: "famille",
        example: { pl: "Mój wujek jest z Polski.", fr: "Mon oncle vient de Pologne." } },
      { id: "v-89-ciocia", pl: "ciocia", fr: "la tante", category: "famille",
        example: { pl: "Moja ciocia ma na imię Ewa.", fr: "Ma tante s'appelle Ewa." } },
      { id: "v-89-kuzyn", pl: "kuzyn", fr: "le cousin", category: "famille",
        example: { pl: "To jest nasz kuzyn.", fr: "C'est notre cousin." } },
      { id: "v-89-kuzynka", pl: "kuzynka", fr: "la cousine", category: "famille",
        example: { pl: "Czy to jest twoja kuzynka?", fr: "Est-ce que c'est ta cousine ?" } },
      { id: "v-89-kolezanka", pl: "koleżanka", fr: "la copine / la collègue", category: "personne",
        example: { pl: "Moja koleżanka jest z Niemiec.", fr: "Ma copine vient d'Allemagne." } },
      { id: "v-89-chlopak", pl: "chłopak", fr: "le garçon / le petit ami", category: "personne",
        example: { pl: "Ten chłopak jest z Francji.", fr: "Ce garçon vient de France." } },
      { id: "v-89-dziewczyna", pl: "dziewczyna", fr: "la jeune fille / la petite amie", category: "personne",
        example: { pl: "Jego dziewczyna jest z Włoch.", fr: "Sa petite amie vient d'Italie. (à lui)" } },
      { id: "v-89-wnuk", pl: "wnuk", fr: "le petit-fils", category: "famille",
        example: { pl: "To jest ich wnuk.", fr: "C'est leur petit-fils." } }
    ],
    sentences: [
      { id: "s-89-1", pl: "To jest jego siostra.", fr: "C'est sa sœur. (à lui)", grammarFocus: "g-89-1", clozeWord: "jego",
        wordBank: ["To", "jest", "jego", "siostra", "mój", "twój"] },
      { id: "s-89-2", pl: "Jej chłopak ma na imię Adam.", fr: "Son petit ami s'appelle Adam. (à elle)", grammarFocus: "g-89-1", clozeWord: "Jej",
        wordBank: ["Jej", "chłopak", "ma", "na", "imię", "Adam", "moja", "nasza"] },
      { id: "s-89-3", pl: "To jest ich dziecko.", fr: "C'est leur enfant.", grammarFocus: "g-89-2", clozeWord: "ich",
        wordBank: ["To", "jest", "ich", "dziecko", "mój", "nasza"] },
      { id: "s-89-4", pl: "Ich kuzynka jest z Niemiec.", fr: "Leur cousine vient d'Allemagne.", grammarFocus: "g-89-2", clozeWord: "Ich",
        wordBank: ["Ich", "kuzynka", "jest", "z", "Niemiec", "mój", "Niemcy"] }
    ],
    dialogues: [
      {
        id: "d-89-1",
        title: "La photo de famille",
        lines: [
          { who: "A", pl: "Kto to jest?", fr: "Qui est-ce ?" },
          { who: "B", pl: "To jest Ewa, a to jest jej brat.", fr: "C'est Ewa, et ça, c'est son frère." },
          { who: "A", pl: "A ten chłopak?", fr: "Et ce garçon ?" },
          { who: "B", pl: "To jest jej kuzyn.", fr: "C'est son cousin. (à elle)",
            target: true, wordBank: ["To", "jest", "jej", "kuzyn", "moja", "nasza"] }
        ]
      }
    ]
  },

  /* ======= Sentier « Le sac à dos » — tamten, et « to nie jest » ====== */
  {
    id: "lesson-90",
    order: 10,
    title: "Celui-là, et dire non : tamten, to nie jest",
    theme: "démonstratifs",
    mascotIntro:
      "Au bureau des objets trouvés, Żubr fait le tri : pas celui-ci, celui-là ! Dernière étape du sentier : montrer au loin et dire non. 🙅",
    grammarNotes: [
      {
        id: "g-90-1",
        title: "Ici ou là-bas : ten et tamten",
        explanationFr:
          "Pour ce qui est plus loin, on ajoute tam- (comme tam, « là-bas ») devant ten, ta, to : tamten (masculin), tamta (féminin), tamto (neutre). On s'en sert surtout pour opposer deux choses : ten (celui-ci), tamten (celui-là). Le nom peut être sous-entendu quand on l'a déjà dit.",
        examples: [
          { pl: "Ta torba jest moja, a tamta twoja.", fr: "Ce sac-ci est à moi, et celui-là est à toi.", note: "torba : féminin → ta, tamta" },
          { pl: "Tamto biurko jest nasze.", fr: "Ce bureau-là est à nous.", note: "biurko : neutre → tamto" }
        ]
      },
      {
        id: "g-90-2",
        title: "Dire non : nie devant le verbe",
        explanationFr:
          "Là où le français encadre le verbe (ne… pas), le polonais met un seul mot, nie, juste AVANT le verbe : to jest mój kubek → to nie jest mój kubek. Après « to nie jest », le nom et le possessif ne changent pas. Nie veut aussi dire « non », d'où les phrases avec deux nie : Nie, to nie jest mój kubek. À l'oral, jest disparaît souvent : To nie mój kubek.",
        examples: [
          { pl: "To nie jest moja torba.", fr: "Ce n'est pas mon sac." },
          { pl: "Nie, ta lampa nie jest z Polski.", fr: "Non, cette lampe ne vient pas de Pologne.", note: "« non », puis « ne… pas »" }
        ]
      }
    ],
    vocabulary: [
      { id: "v-90-tamten", pl: "tamten", fr: "ce / cette …-là (masculin)", category: "démonstratif",
        example: { pl: "Tamten dom jest nasz.", fr: "Cette maison-là est à nous." } },
      { id: "v-90-tamta", pl: "tamta", fr: "ce / cette …-là (féminin)", category: "démonstratif",
        example: { pl: "Tamta lampa jest z Włoch.", fr: "Cette lampe-là vient d'Italie." } },
      { id: "v-90-tamto", pl: "tamto", fr: "ce / cette …-là (neutre)", category: "démonstratif",
        example: { pl: "Tamto radio jest twoje.", fr: "Cette radio-là est à toi." } },
      { id: "v-90-tam", pl: "tam", fr: "là-bas", category: "adverbe",
        example: { pl: "Twój plecak jest tam.", fr: "Ton sac à dos est là-bas." } },
      { id: "v-90-naprawde", pl: "naprawdę", fr: "vraiment", category: "adverbe",
        example: { pl: "Czy to naprawdę twój dom?", fr: "Est-ce que c'est vraiment ta maison ?" } },
      { id: "v-90-oczywiscie", pl: "oczywiście", fr: "bien sûr", category: "adverbe",
        example: { pl: "Tak, oczywiście!", fr: "Oui, bien sûr !" } },
      { id: "v-90-dlugopis", pl: "długopis", fr: "le stylo", category: "objet",
        example: { pl: "Czyj to długopis?", fr: "À qui est ce stylo ?" } },
      { id: "v-90-olowek", pl: "ołówek", fr: "le crayon", category: "objet",
        example: { pl: "Ten ołówek jest twój.", fr: "Ce crayon est à toi." } },
      { id: "v-90-zeszyt", pl: "zeszyt", fr: "le cahier", category: "objet",
        example: { pl: "To nie jest jej zeszyt.", fr: "Ce n'est pas son cahier. (à elle)" } },
      { id: "v-90-szklanka", pl: "szklanka", fr: "le verre (pour boire)", category: "objet",
        example: { pl: "Ta szklanka nie jest moja.", fr: "Ce verre n'est pas à moi." } },
      { id: "v-90-pudelko", pl: "pudełko", fr: "la boîte", category: "objet",
        example: { pl: "To pudełko jest z Polski.", fr: "Cette boîte vient de Pologne." } }
    ],
    sentences: [
      { id: "s-90-1", pl: "Ten kubek jest mój, a tamten twój.", fr: "Cette tasse-ci est à moi, et celle-là est à toi.", grammarFocus: "g-90-1", clozeWord: "tamten",
        wordBank: ["Ten", "kubek", "jest", "mój", "a", "tamten", "twój", "tamta", "moja", "twoja"] },
      { id: "s-90-2", pl: "Tamta szklanka jest moja.", fr: "Ce verre-là est à moi.", grammarFocus: "g-90-1", clozeWord: "Tamta",
        wordBank: ["Tamta", "szklanka", "jest", "moja", "tamten", "mój"] },
      { id: "s-90-3", pl: "To nie jest mój długopis.", fr: "Ce n'est pas mon stylo.", grammarFocus: "g-90-2", clozeWord: "nie",
        wordBank: ["To", "nie", "jest", "mój", "długopis", "moja", "moje"] },
      { id: "s-90-4", pl: "Ten zeszyt nie jest twój.", fr: "Ce cahier n'est pas à toi.", grammarFocus: "g-90-2", clozeWord: "nie",
        wordBank: ["Ten", "zeszyt", "nie", "jest", "twój", "ta", "twoja"] }
    ],
    dialogues: [
      {
        id: "d-90-1",
        title: "Aux objets trouvés",
        lines: [
          { who: "A", pl: "Czy to jest twój zeszyt?", fr: "Est-ce que c'est ton cahier ?" },
          { who: "B", pl: "Nie, to nie jest mój zeszyt.", fr: "Non, ce n'est pas mon cahier." },
          { who: "A", pl: "A tamten długopis?", fr: "Et ce stylo-là ?" },
          { who: "B", pl: "Tamten długopis jest mój!", fr: "Ce stylo-là est à moi !",
            target: true, wordBank: ["Tamten", "długopis", "jest", "mój", "tamta", "moja"] }
        ]
      }
    ]
  }
];
