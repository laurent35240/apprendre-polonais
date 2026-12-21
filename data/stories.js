// @ts-check
/* =====================================================================
   HISTOIRES BONUS — un « niveau bonus » par sentier
   ---------------------------------------------------------------------
   Format imaginé sur papier : un court récit dialogué découpé en SCÈNES.
   Chaque scène = quelques répliques, puis UNE épreuve qui porte sur ce qui
   vient d'être lu. On avance dans l'histoire en réussissant les épreuves.

   Une histoire n'est PAS une leçon (cf. CLAUDE.md § Histoires bonus) :
   - elle n'a pas d'`order` et n'entre pas dans la chaîne de déverrouillage,
     donc elle ne bloque jamais l'accès au sentier suivant ;
   - elle est rattachée à un sentier par `trailIndex` (0-based, index dans
     le tableau TRAILS de js/app.js) et se débloque quand les 5 leçons de ce
     sentier sont terminées ;
   - ses ids ne sont PAS des clés SRS : rien n'est planifié en révision.

   `who` sur une réplique :
     "Ż"  Żubr (le bison, la mascotte)
     "B"  Bocian (la cigogne)
     "O"  Orzeł (l'aigle)
     "N"  le narrateur

   Les 4 sortes d'épreuves (`step.kind`) :
     quiz   question à choix multiple, 1 OU 2 bonnes réponses (`answers`)
     build  reconstituer une réplique depuis des tuiles de mots
     gap    choisir le mot manquant d'une phrase parmi des tuiles
     match  relier des mots polonais à leur traduction française
   ===================================================================== */

/** @type {Story[]} */
export const POLISH_STORIES = [
  /* ====================== Sentier 2 — le quotidien ==================== */
  {
    id: "story-2-restauracja",
    trailIndex: 1,
    icon: "🍽️",
    title: "Spotkanie w restauracji",
    titleFr: "Rencontre au restaurant",
    mascotIntro:
      "Une histoire bonus ! Żubr s'installe dans un restaurant et fait une rencontre. Lis chaque passage, écoute les voix, puis relève l'épreuve. 🍽️",
    scenes: [
      /* -------------------------------- 1 ------------------------------ */
      {
        lines: [
          {
            who: "Ż",
            pl: "Jaka fajna restauracja! Może kogoś poznam.",
            fr: "Quel chouette restaurant ! Peut-être que je vais rencontrer quelqu'un."
          },
          {
            who: "B",
            pl: "Czy mogę się dosiąść?",
            fr: "Est-ce que je peux m'asseoir avec toi ?"
          },
          {
            who: "Ż",
            pl: "Oczywiście! A jak się nazywasz?",
            fr: "Bien sûr ! Et comment t'appelles-tu ?"
          },
          {
            who: "B",
            pl: "Dzięki! Nazywam się Bocian.",
            fr: "Merci ! Je m'appelle Bocian."
          }
        ],
        step: {
          kind: "quiz",
          id: "st-2-q1",
          question: "Co się stało?",
          questionFr: "Que s'est-il passé ?",
          options: [
            "Żubr poszedł do kina.",
            "Żubr poznał nową osobę.",
            "Żubr chce być sam."
          ],
          answers: ["Żubr poznał nową osobę."]
        }
      },
      /* -------------------------------- 2 ------------------------------ */
      {
        lines: [
          {
            who: "Ż",
            pl: "Zjemy coś razem?",
            fr: "On mange quelque chose ensemble ?"
          },
          {
            who: "B",
            pl: "Tak! A ty, jak się nazywasz?",
            fr: "Oui ! Et toi, comment t'appelles-tu ?"
          }
        ],
        step: {
          kind: "build",
          id: "st-2-b1",
          who: "Ż",
          pl: "Nazywam się Żubr i mam dziesięć lat.",
          fr: "Je m'appelle Żubr et j'ai dix ans.",
          wordBank: ["nazywam", "się", "Żubr", "i", "mam", "dziesięć", "lat"]
        }
      },
      /* -------------------------------- 3 ------------------------------ */
      {
        lines: [
          {
            who: "B",
            pl: "Zamówimy coś?",
            fr: "On commande quelque chose ?"
          },
          {
            who: "Ż",
            pl: "Czemu nie? Wolisz pizzę czy zapiekanka ?",
            fr: "Pourquoi pas ? Tu préfères une pizza ou des zapiekanka ?"
          }
          /* La scène s'arrête ici, sur la question : c'est l'épreuve ci-dessous
             qui porte la réponse de Bocian. Ne pas ajouter de réplique
             intermédiaire — le trou EST sa réponse. */
        ],
        step: {
          kind: "gap",
          id: "st-2-gap1",
          who: "B",
          sentence: "Chętnie wezmę _____, dzięki.",
          // Le trou est gardé côté français AUSSI : « une pizza » ici donnerait
          // la réponse et l'épreuve n'en serait plus une.
          fr: "Je prendrai volontiers _____, merci.",
          answer: "pizzę",
          options: ["pizzę", "dzięki", "zapiekanka"]
        }
      },
      /* -------------------------------- 4 ------------------------------ */
      {
        lines: [
          {
            who: "N",
            pl: "Zamawiają i gadają.",
            fr: "Ils commandent et bavardent."
          },
          {
            who: "Ż",
            pl: "Skąd pochodzisz?",
            fr: "D'où viens-tu ?"
          },
          {
            who: "B",
            pl: "Jestem z Polski, a ty?",
            fr: "Je viens de Pologne, et toi ?"
          },
          {
            who: "Ż",
            pl: "Ja też jestem z Polski.",
            fr: "Moi aussi je viens de Pologne."
          }
        ],
        step: {
          kind: "quiz",
          id: "st-2-q2",
          question: "Które dwa zdania są prawdziwe?",
          questionFr: "Quelles deux phrases sont vraies ?",
          options: [
            "Bocian jest Polakiem.",
            "Żubr jest Francuzem.",
            "Bocian ma psa.",
            "Oboje pochodzą z tego samego kraju."
          ],
          answers: [
            "Bocian jest Polakiem.",
            "Oboje pochodzą z tego samego kraju."
          ]
        }
      },
      /* -------------------------------- 5 ------------------------------ */
      {
        lines: [
          {
            who: "N",
            pl: "Przychodzą dania. Jedzą.",
            fr: "Les plats arrivent. Ils mangent."
          },
          {
            who: "B",
            pl: "Muszę już iść. Do zobaczenia!",
            fr: "Je dois déjà partir. À bientôt !"
          },
          {
            who: "Ż",
            pl: "Cześć!",
            fr: "Salut !"
          }
        ],
        step: {
          kind: "match",
          id: "st-2-match1",
          pairs: [
            { pl: "Bocian", fr: "la cigogne" },
            { pl: "Restauracja", fr: "le restaurant" },
            { pl: "Do zobaczenia", fr: "au revoir" },
            { pl: "Jestem z…", fr: "je viens de…" },
            { pl: "Nazywam się…", fr: "je m'appelle…" }
          ]
        }
      }
    ]
  },
  /* ======================== Sentier 3 — le foyer ======================= */
  {
    id: "story-3-wizyta",
    trailIndex: 2,
    icon: "🦅",
    title: "Wizyta u Żubra",
    titleFr: "La visite chez Żubr",
    mascotIntro:
      "Une histoire bonus ! Orzeł, un nouvel ami, vient visiter le foyer de Żubr. Lis chaque passage, écoute les voix, puis relève l'épreuve. 🦅",
    scenes: [
      /* -------------------------------- 1 ------------------------------ */
      {
        lines: [
          {
            who: "N",
            pl: "Orzeł przylatuje z gór, żeby odwiedzić Żubra w jego domu.",
            fr: "Orzeł arrive des montagnes pour visiter Żubr chez lui."
          },
          {
            who: "O",
            pl: "Cześć Żubr! Mam na imię Orzeł, miło cię poznać.",
            fr: "Salut Żubr ! Je m'appelle Orzeł, ravi de te rencontrer."
          },
          {
            who: "Ż",
            pl: "Cześć Orzeł! Bardzo mi miło. Ile masz lat?",
            fr: "Salut Orzeł ! Ravi aussi. Quel âge as-tu ?"
          },
          {
            who: "O",
            pl: "Mam osiem lat, a ty?",
            fr: "J'ai huit ans, et toi ?"
          },
          {
            who: "Ż",
            pl: "Ja mam dziesięć lat. Wejdź, proszę!",
            fr: "Moi j'ai dix ans. Entre, je t'en prie !"
          }
        ],
        step: {
          kind: "quiz",
          id: "st-3-q1",
          question: "Ile lat ma Orzeł?",
          questionFr: "Quel âge a Orzeł ?",
          options: ["dziesięć lat", "osiem lat", "dwadzieścia lat"],
          answers: ["osiem lat"]
        }
      },
      /* -------------------------------- 2 ------------------------------ */
      {
        lines: [
          {
            who: "N",
            pl: "Żubr zaprasza Orła do domu.",
            fr: "Żubr invite Orzeł à entrer."
          },
          {
            who: "O",
            pl: "Jaki ładny dom! Co robicie rano?",
            fr: "Quelle belle maison ! Que faites-vous le matin ?"
          },
          {
            who: "Ż",
            pl: "Zwykle wstajemy bardzo wcześnie.",
            fr: "D'habitude, on se lève très tôt."
          }
          /* La phrase de l'épreuve ci-dessous n'apparaît pas ici : elle
             continue naturellement la scène plutôt que de la répéter. */
        ],
        step: {
          kind: "build",
          id: "st-3-b1",
          who: "Ż",
          pl: "Jemy śniadanie w kuchni.",
          fr: "Nous prenons le petit-déjeuner dans la cuisine.",
          wordBank: ["Jemy", "śniadanie", "w", "kuchni", "łazience"]
        }
      },
      /* -------------------------------- 3 ------------------------------ */
      {
        lines: [
          {
            who: "N",
            pl: "Po śniadaniu Orzeł pyta o plany na dzień.",
            fr: "Après le petit-déjeuner, Orzeł demande les plans du jour."
          },
          {
            who: "O",
            pl: "Co robisz w tym tygodniu?",
            fr: "Que fais-tu cette semaine ?"
          },
          {
            who: "Ż",
            pl: "Mam dużo pracy, więc muszę być w biurze rano.",
            fr: "J'ai beaucoup de travail, donc je dois être au bureau le matin."
          }
          /* « muszę » est déjà entendu ici, mais pas la phrase complète du
             trou ci-dessous : l'épreuve reste une vraie épreuve. */
        ],
        step: {
          kind: "gap",
          id: "st-3-gap1",
          who: "Ż",
          sentence: "Dzisiaj _____ skończyć pracę wcześnie.",
          // Le trou est gardé côté français AUSSI, même règle que st-2-gap1.
          fr: "Aujourd'hui, je _____ finir le travail tôt.",
          answer: "muszę",
          options: ["muszę", "chcę", "umiem"]
        }
      },
      /* -------------------------------- 4 ------------------------------ */
      {
        lines: [
          {
            who: "N",
            pl: "Orzeł zauważa zwierzęta domowe Żubra.",
            fr: "Orzeł remarque les animaux de compagnie de Żubr."
          },
          {
            who: "O",
            pl: "Jakie masz zwierzęta?",
            fr: "Quels animaux as-tu ?"
          },
          {
            who: "Ż",
            pl: "Mam psa i kota. Kota nazywam Mruczek, a psa Reksio.",
            fr: "J'ai un chien et un chat. J'appelle le chat Mruczek, et le chien Reksio."
          },
          {
            who: "O",
            pl: "Czy głaskasz je codziennie?",
            fr: "Tu les caresses tous les jours ?"
          },
          {
            who: "Ż",
            pl: "Tak, i karmię je rano.",
            fr: "Oui, et je les nourris le matin."
          }
        ],
        step: {
          kind: "quiz",
          id: "st-3-q2",
          question: "Jakie zwierzęta ma Żubr?",
          questionFr: "Quels animaux Żubr a-t-il ?",
          options: ["pies", "kot", "chomik", "rybka"],
          answers: ["pies", "kot"]
        }
      },
      /* -------------------------------- 5 ------------------------------ */
      {
        lines: [
          {
            who: "N",
            pl: "Zbliża się wieczór, Orzeł musi wracać do gór.",
            fr: "Le soir approche, Orzeł doit rentrer dans les montagnes."
          },
          {
            who: "O",
            pl: "Która jest godzina?",
            fr: "Quelle heure est-il ?"
          },
          {
            who: "Ż",
            pl: "Jest już wieczór, szósta godzina.",
            fr: "C'est déjà le soir, six heures."
          },
          {
            who: "O",
            pl: "Muszę już iść. Do zobaczenia w sobotę!",
            fr: "Je dois y aller. À samedi !"
          },
          {
            who: "Ż",
            pl: "Do zobaczenia! Miłego wieczoru.",
            fr: "À bientôt ! Bonne soirée."
          }
        ],
        step: {
          kind: "match",
          id: "st-3-match1",
          pairs: [
            { pl: "rano", fr: "le matin" },
            { pl: "wieczorem", fr: "le soir" },
            { pl: "sobota", fr: "samedi" },
            { pl: "do zobaczenia", fr: "à bientôt" },
            { pl: "godzina", fr: "l'heure" }
          ]
        }
      }
    ]
  },

  /* ==================== Sentier 14 — la culture ======================= */
  /* Capstone du sentier 14. Elle rejoue volontairement ce que les leçons
     66-70 viennent d'enseigner : participes adverbiaux (słuchając,
     usłyszawszy), numéraux personnels (trzech krytyków), diminutifs (kawka,
     ciastka), corrélation im… tym…, et deux tournures familières (spoko,
     dawać sobie radę). Les répliques sont plus longues que dans les deux
     premières histoires : le niveau visé est B1/B2, pas A2. */
  {
    id: "story-4-filharmonia",
    trailIndex: 13,
    icon: "🎻",
    title: "Wieczór w filharmonii",
    titleFr: "Une soirée à la philharmonie",
    mascotIntro:
      "Bocian a des billets, Żubr préférerait un match : suis-les jusqu'au dernier mazurek. 🎻",
    scenes: [
      {
        lines: [
          { who: "N", pl: "W piątkowy wieczór Żubr dostał od Bociana dwa bilety na koncert chopinowski.", fr: "Un vendredi soir, Żubr reçut de Bocian deux billets pour un concert Chopin." },
          { who: "Ż", pl: "Skąd masz te bilety? Podobno wszystkie zniknęły w kilka minut.", fr: "D'où sors-tu ces billets ? Il paraît qu'ils ont tous disparu en quelques minutes." },
          { who: "B", pl: "Kupiłem je w listopadzie, mając wtedy więcej cierpliwości niż teraz.", fr: "Je les ai achetés en novembre, ayant alors plus de patience que maintenant." },
          { who: "Ż", pl: "Czyli od pół roku wiedziałeś i nic mi nie powiedziałeś?", fr: "Donc tu savais depuis six mois et tu ne m'as rien dit ?" },
          { who: "B", pl: "Chciałem zrobić ci niespodziankę, a ty i tak zawsze narzekasz.", fr: "Je voulais te faire une surprise, et de toute façon tu te plains toujours." }
        ],
        step: {
          kind: "quiz",
          id: "st-4-quiz1",
          question: "Co jest prawdą o biletach? Wybierz dwie odpowiedzi.",
          questionFr: "Qu'est-ce qui est vrai à propos des billets ? Choisis deux réponses.",
          options: [
            "Bocian kupił je w listopadzie",
            "Bocian wiedział o koncercie od pół roku",
            "Żubr kupił bilety sam",
            "Bilety były darmowe"
          ],
          answers: ["Bocian kupił je w listopadzie", "Bocian wiedział o koncercie od pół roku"]
        }
      },
      {
        lines: [
          { who: "N", pl: "Przed wejściem do filharmonii stała długa kolejka, a wszyscy byli elegancko ubrani.", fr: "Devant l'entrée de la philharmonie, il y avait une longue file, et tous étaient élégamment habillés." },
          { who: "O", pl: "Cześć! Nie wiedziałem, że interesujecie się muzyką klasyczną.", fr: "Salut ! Je ne savais pas que vous vous intéressiez à la musique classique." },
          { who: "Ż", pl: "Bocian mnie zmusił. Ja wolałbym dzisiaj mecz siatkówki.", fr: "Bocian m'a forcé. Moi, j'aurais préféré un match de volley aujourd'hui." },
          { who: "O", pl: "Szkoda, bo dziś gra laureatka konkursu chopinowskiego z Japonii.", fr: "Dommage, car aujourd'hui joue la lauréate japonaise du concours Chopin." },
          { who: "B", pl: "Trzech krytyków napisało, że jej mazurki są najlepsze od lat.", fr: "Trois critiques ont écrit que ses mazurkas sont les meilleures depuis des années." },
          { who: "Ż", pl: "Dobrze, dobrze, przekonaliście mnie. Wchodzimy do środka.", fr: "Bon, bon, vous m'avez convaincu. Nous entrons." }
        ],
        step: {
          kind: "build",
          id: "st-4-b1",
          who: "Ż",
          pl: "Kupię jeszcze program i małą kawkę w bufecie.",
          fr: "Je vais encore acheter un programme et un petit café au buffet.",
          wordBank: ["Kupię", "jeszcze", "program", "i", "małą", "kawkę", "w", "bufecie", "kawa", "mały", "bufet", "kupiłem"]
        }
      },
      {
        lines: [
          { who: "N", pl: "Światła zgasły i na scenę weszła młoda pianistka w czarnej sukni.", fr: "Les lumières s'éteignirent et une jeune pianiste en robe noire entra sur scène." },
          { who: "B", pl: "Cisza! Zaczyna się. Wyłącz wreszcie ten telefon.", fr: "Silence ! Ça commence. Éteins enfin ce téléphone." },
          { who: "Ż", pl: "Już wyłączam. Nie krzycz na mnie przy wszystkich.", fr: "Je l'éteins déjà. Ne me crie pas dessus devant tout le monde." },
          { who: "O", pl: "Słuchając pierwszych taktów, zapomniałem o całym tygodniu.", fr: "En écoutant les premières mesures, j'ai oublié toute la semaine." },
          { who: "N", pl: "Publiczność siedziała bez ruchu przez ponad czterdzieści minut.", fr: "Le public resta immobile pendant plus de quarante minutes." }
        ],
        step: {
          kind: "gap",
          id: "st-4-gap1",
          who: "Ż",
          sentence: "_____ tego mazurka, myślałem o mojej babci.",
          fr: "_____ cette mazurka, je pensais à ma grand-mère.",
          answer: "Słuchając",
          options: ["Słuchając", "Słuchałem", "Słuchać"]
        }
      },
      {
        lines: [
          { who: "N", pl: "W przerwie wszyscy wyszli do bufetu, gdzie kolejka była jeszcze dłuższa.", fr: "À l'entracte, tous sortirent au buffet, où la file était encore plus longue." },
          { who: "Ż", pl: "Bułka z masłem, mówiłeś? Ta kolejka nigdy się nie skończy.", fr: "Les doigts dans le nez, disais-tu ? Cette file ne finira jamais." },
          { who: "B", pl: "Spoko, mam już dwie kawki i trzy ciastka. Ogarnąłem to wcześniej.", fr: "Tranquille, j'ai déjà deux petits cafés et trois gâteaux. J'ai géré ça avant." },
          { who: "O", pl: "Bocian, jesteś niemożliwy. Skąd wiedziałeś, że będzie taki tłum?", fr: "Bocian, tu es impossible. Comment savais-tu qu'il y aurait une telle foule ?" },
          { who: "B", pl: "Im ładniejszy program, tym więcej ludzi. To prosta zasada.", fr: "Plus le programme est beau, plus il y a de monde. C'est une règle simple." },
          { who: "Ż", pl: "Przyznaję, dzisiaj naprawdę dałeś sobie radę.", fr: "Je l'admets, aujourd'hui tu t'es vraiment bien débrouillé." }
        ],
        step: {
          kind: "quiz",
          id: "st-4-quiz2",
          question: "Dlaczego Bocian nie musiał stać w kolejce?",
          questionFr: "Pourquoi Bocian n'a-t-il pas eu à faire la queue ?",
          options: [
            "Bo kupił kawy i ciastka wcześniej",
            "Bo bufet był już zamknięty",
            "Bo nie chciał niczego jeść",
            "Bo Orzeł wszystko mu przyniósł"
          ],
          answers: ["Bo kupił kawy i ciastka wcześniej"]
        }
      },
      {
        lines: [
          { who: "N", pl: "Po koncercie publiczność wstała i klaskała przez kilka minut.", fr: "Après le concert, le public se leva et applaudit pendant plusieurs minutes." },
          { who: "O", pl: "Usłyszawszy ostatni mazurek, prawie zapomniałem, gdzie jestem.", fr: "Après avoir entendu la dernière mazurka, j'ai presque oublié où j'étais." },
          { who: "Ż", pl: "Nie powiem tego głośno, ale było lepiej niż na meczu.", fr: "Je ne le dirai pas à voix haute, mais c'était mieux qu'au match." },
          { who: "B", pl: "Zapisałem to sobie. Powtórzę ci te słowa w sobotę.", fr: "Je l'ai noté. Je te répéterai ces mots samedi." },
          { who: "Ż", pl: "Dobrze, dobrze. Następny raz bilety kupuję ja.", fr: "Bon, bon. La prochaine fois, c'est moi qui achète les billets." }
        ],
        step: {
          kind: "match",
          id: "st-4-match1",
          pairs: [
            { pl: "publiczność", fr: "le public" },
            { pl: "wykonanie", fr: "l'interprétation" },
            { pl: "kolejka", fr: "la file d'attente" },
            { pl: "spoko", fr: "tranquille (familier)" },
            { pl: "dawać sobie radę", fr: "s'en sortir" }
          ]
        }
      }
    ]
  },
  /* ================= Sentier 15 — le sentier des voix ================= */
  /* Révise ce que le sentier 15 vient d'enseigner, dans l'ordre où il l'a
     enseigné : voix impersonnelle en -no/-to (podpisano, odzyskano, pokazywano),
     participe actif en -ący (strajkujący), passif imperfectif (jest pokazywana),
     `się` impersonnel (idzie się, mówi się), irréel du passé (gdyby nie…,
     powinniśmy byli), modalisation (podobno), numéraux obliques et collectifs
     (z dwoma braćmi, z trojgiem dzieci), régimes fixes (interesować się +
     instrumental), concession fine (wprawdzie… jednak, nie tyle… ile, pod
     warunkiem że) et l'opposition déterminé / indéterminé (idzie się / jeżdżę). */
  {
    id: "story-15-gdansk",
    trailIndex: 14,
    icon: "⚓",
    title: "Brama numer dwa",
    titleFr: "La porte numéro deux",
    mascotIntro:
      "Żubr et Bocian descendent du train à Gdańsk. Orzeł les attend devant l'ancienne porte du chantier naval, et l'histoire d'août 1980 n'est pas encore refermée. ⚓",
    scenes: [
      {
        lines: [
          { who: "N", pl: "W sobotni poranek Żubr i Bocian wysiedli z pociągu w Gdańsku.", fr: "Un samedi matin, Żubr et Bocian descendirent du train à Gdańsk." },
          { who: "Ż", pl: "Podobno stąd do stoczni idzie się jakieś dwadzieścia minut.", fr: "Il paraît que d'ici, on met une vingtaine de minutes à pied jusqu'au chantier naval." },
          { who: "B", pl: "Owszem, ale ja jeżdżę tu co roku i zawsze wolę tramwaj.", fr: "Oui bien sûr, mais moi je viens ici chaque année et je préfère toujours le tram." },
          { who: "Ż", pl: "Wprawdzie tramwaj jest szybszy, jednak chciałbym zobaczyć miasto.", fr: "Certes le tram est plus rapide, pourtant j'aimerais voir la ville." },
          { who: "B", pl: "Zgoda, pod warunkiem że nie będziesz narzekał na deszcz.", fr: "D'accord, à condition que tu ne te plaignes pas de la pluie." }
        ],
        step: {
          kind: "quiz",
          id: "st-15-quiz1",
          question: "Co jest prawdą? Wybierz dwie odpowiedzi.",
          questionFr: "Qu'est-ce qui est vrai ? Choisis deux réponses.",
          options: [
            "Bocian przyjeżdża do Gdańska co roku",
            "Żubr chce iść pieszo, żeby zobaczyć miasto",
            "Bocian woli chodzić pieszo",
            "Pociąg przyjechał późnym wieczorem"
          ],
          answers: ["Bocian przyjeżdża do Gdańska co roku", "Żubr chce iść pieszo, żeby zobaczyć miasto"]
        }
      },
      {
        lines: [
          { who: "N", pl: "Przy dawnej bramie numer dwa wisiały wielkie drewniane tablice.", fr: "Près de l'ancienne porte numéro deux étaient accrochées de grandes planches de bois." },
          { who: "Ż", pl: "To tutaj podpisano porozumienie w sierpniu osiemdziesiątego roku?", fr: "C'est ici que l'accord a été signé en août 1980 ?" },
          { who: "B", pl: "Tak. Mówi się, że te tablice pisano ręcznie w ciągu jednej nocy.", fr: "Oui. On dit que ces planches ont été écrites à la main en une seule nuit." },
          { who: "O", pl: "Cześć! Nie wiedziałem, że interesujecie się tą historią.", fr: "Salut ! Je ne savais pas que vous vous intéressiez à cette histoire." },
          { who: "Ż", pl: "Orzeł! Skąd się tu wziąłeś?", fr: "Orzeł ! D'où sors-tu ?" },
          { who: "O", pl: "Mój dziadek był stoczniowcem. Przyjeżdżam tu z dwoma braćmi każdego sierpnia.", fr: "Mon grand-père était ouvrier du chantier naval. Je viens ici avec mes deux frères chaque mois d'août." }
        ],
        step: {
          kind: "build",
          id: "st-15-b1",
          who: "Ż",
          pl: "Gdyby nie ci ludzie, wolności nie odzyskano by tak szybko.",
          fr: "Sans ces gens, la liberté n'aurait pas été retrouvée si vite.",
          wordBank: ["Gdyby", "nie", "ci", "ludzie", "wolności", "nie", "odzyskano", "by", "tak", "szybko", "odzyskali", "wolność", "odzyskiwano"]
        }
      },
      {
        lines: [
          { who: "N", pl: "Wewnątrz muzeum robotnicy strajkujący w stoczni patrzyli ze zdjęć prosto w oczy.", fr: "À l'intérieur du musée, les ouvriers en grève au chantier naval regardaient droit dans les yeux depuis les photos." },
          { who: "B", pl: "Ta wystawa jest pokazywana od kilkunastu lat i wciąż się zmienia.", fr: "Cette exposition est présentée depuis une quinzaine d'années et elle change encore." },
          { who: "Ż", pl: "Ilu ludzi zapisało się wtedy do Solidarności?", fr: "Combien de personnes se sont inscrites à Solidarność à l'époque ?" },
          { who: "O", pl: "Prawie dziesięć milionów. Nigdy później żaden związek nie był tak duży.", fr: "Presque dix millions. Jamais ensuite aucun syndicat ne fut aussi grand." },
          { who: "N", pl: "Żubr długo stał przed jedną fotografią i nic nie mówił.", fr: "Żubr resta longtemps devant une photographie sans rien dire." }
        ],
        step: {
          kind: "gap",
          id: "st-15-gap1",
          who: "Ż",
          sentence: "Ludzie _____ na tych zdjęciach wyglądają jak moi sąsiedzi.",
          fr: "Les gens _____ sur ces photos ressemblent à mes voisins.",
          answer: "strajkujący",
          options: ["strajkujący", "strajkując", "strajkowali"]
        }
      },
      {
        lines: [
          { who: "N", pl: "Na piętrze pokazywano film o trzynastym grudnia i o stanie wojennym.", fr: "À l'étage, on montrait un film sur le 13 décembre et sur l'état de guerre." },
          { who: "B", pl: "Podobno decyzję przygotowywano od miesięcy, chociaż władza wszystkiego się wypierała.", fr: "Il paraît que la décision était préparée depuis des mois, bien que le pouvoir ait tout nié." },
          { who: "O", pl: "Mój dziadek wrócił wtedy do domu dopiero po dwóch tygodniach.", fr: "Mon grand-père n'est alors rentré chez lui qu'au bout de deux semaines." },
          { who: "Ż", pl: "Powinniśmy byli uczyć się tego w szkole znacznie dokładniej.", fr: "Nous aurions dû apprendre cela à l'école bien plus en détail." },
          { who: "B", pl: "Wprawdzie uczyliśmy się dat, jednak nikt nie mówił nam o ludziach.", fr: "Certes nous apprenions des dates, pourtant personne ne nous parlait des gens." }
        ],
        step: {
          kind: "quiz",
          id: "st-15-quiz2",
          question: "Czego według Bociana zabrakło w szkole?",
          questionFr: "Que manquait-il à l'école, selon Bocian ?",
          options: [
            "Opowieści o konkretnych ludziach",
            "Dat i najważniejszych wydarzeń",
            "Filmów o stanie wojennym",
            "Wycieczek szkolnych do Gdańska"
          ],
          answers: ["Opowieści o konkretnych ludziach"]
        }
      },
      {
        lines: [
          { who: "N", pl: "Wyszli na dziedziniec, gdzie nad murem stały trzy wysokie krzyże.", fr: "Ils sortirent dans la cour, où trois hautes croix se dressaient au-dessus du mur." },
          { who: "Ż", pl: "Nie tyle jestem zmęczony, ile potrzebuję chwili ciszy.", fr: "Je ne suis pas tant fatigué que j'ai besoin d'un instant de silence." },
          { who: "O", pl: "Rozumiem. Ja też zawsze milczę tutaj przez kilka minut.", fr: "Je comprends. Moi aussi je me tais toujours ici pendant quelques minutes." },
          { who: "B", pl: "Za rok przyjadę tu z trojgiem moich dzieci.", fr: "Dans un an, je viendrai ici avec mes trois enfants." },
          { who: "Ż", pl: "A ja przyjadę z tobą, pod warunkiem że pojedziemy pociągiem.", fr: "Et moi je viendrai avec toi, à condition que nous prenions le train." },
          { who: "N", pl: "Wieczorem wracali nad morze, a Gdańsk świecił za ich plecami.", fr: "Le soir, ils rentraient vers la mer, et Gdańsk brillait derrière leur dos." }
        ],
        step: {
          kind: "match",
          id: "st-15-match1",
          pairs: [
            { pl: "stoczniowiec", fr: "l'ouvrier des chantiers navals" },
            { pl: "strajk", fr: "la grève" },
            { pl: "wolność", fr: "la liberté" },
            { pl: "podobno", fr: "il paraît que" },
            { pl: "pod warunkiem że", fr: "à condition que" }
          ]
        }
      }
    ]
  },
  /* ============== Sentier 16 — le sentier de l'installation ============== */
  /* Révise ce que le sentier 16 vient d'enseigner, dans l'ordre où il l'a
     enseigné : verbes de position (stoi, wisi, postawić, położyć, powiesić),
     swój contre twój, registre formel (Pani, proszę), niech et l'impératif en
     -my (chodźmy), fractions et pourcentages (połowa, półtora, procent),
     approximations (prawie, ponad, aż), indéfinis (ktoś, coś, żaden), zanim,
     siebie / sobie / ze sobą et les préverbes de sens (dogadać się,
     przeprowadzić się). */
  {
    id: "story-16-klucze",
    trailIndex: 15,
    icon: "🔑",
    title: "Nowe klucze",
    titleFr: "Les nouvelles clés",
    mascotIntro:
      "Żubr a trouvé un appartement à Wrocław. Orzeł lui en confie les clés, Bocian porte les cartons… et le voisin du dessous a déjà entendu parler de lui. 🔑",
    scenes: [
      {
        lines: [
          { who: "N", pl: "W poniedziałek rano Żubr przyjechał do Wrocławia z dziesięcioma kartonami.", fr: "Lundi matin, Żubr arriva à Wrocław avec dix cartons." },
          { who: "O", pl: "Witaj! Oto klucze. Szafa stoi w sypialni, a lustro wisi w przedpokoju.", fr: "Bienvenue ! Voici les clés. L'armoire est dans la chambre, et le miroir est accroché dans l'entrée." },
          { who: "Ż", pl: "Dziękuję. Gdzie mogę postawić swoje biurko?", fr: "Merci. Où est-ce que je peux mettre mon bureau ?" },
          { who: "O", pl: "Najlepiej przy oknie, tam jest najwięcej światła.", fr: "Le mieux, c'est près de la fenêtre : c'est là qu'il y a le plus de lumière." },
          { who: "B", pl: "Połóż książki na półce, a ja powieszę twoje obrazy.", fr: "Pose les livres sur l'étagère, et moi j'accrocherai tes tableaux." },
          { who: "Ż", pl: "Tylko nie wieszaj swojego portretu nad moim łóżkiem!", fr: "Mais n'accroche pas ton portrait au-dessus de mon lit !" }
        ],
        step: {
          kind: "quiz",
          id: "st-16-quiz1",
          question: "Co jest prawdą? Wybierz dwie odpowiedzi.",
          questionFr: "Qu'est-ce qui est vrai ? Choisis deux réponses.",
          options: [
            "Szafa stoi w sypialni",
            "Bocian powiesi obrazy Żubra",
            "Lustro leży na podłodze",
            "Żubr przyjechał bez kartonów"
          ],
          answers: ["Szafa stoi w sypialni", "Bocian powiesi obrazy Żubra"]
        }
      },
      {
        lines: [
          { who: "N", pl: "We wtorek Żubr, Bocian i Orzeł poszli do urzędu, żeby załatwić meldunek.", fr: "Mardi, Żubr, Bocian et Orzeł allèrent à l'administration pour faire la déclaration de domicile." },
          { who: "B", pl: "Chodźmy wcześnie, bo potem zawsze jest długa kolejka.", fr: "Allons-y tôt, parce qu'après il y a toujours une longue file." },
          { who: "N", pl: "W okienku urzędniczka poprosiła o umowę najmu i podpis właściciela.", fr: "Au guichet, l'employée demanda le bail et la signature du propriétaire." },
          { who: "O", pl: "Proszę bardzo. Tu jest umowa, a tu mój podpis.", fr: "Je vous en prie. Voici le bail, et voici ma signature." },
          { who: "Ż", pl: "Czy muszę wypełnić jeszcze jakiś formularz?", fr: "Est-ce que je dois encore remplir un formulaire ?" },
          { who: "N", pl: "Urzędniczka uśmiechnęła się i powiedziała: proszę tylko podpisać tutaj.", fr: "L'employée sourit et dit : veuillez seulement signer ici." }
        ],
        step: {
          kind: "build",
          id: "st-16-b1",
          who: "Ż",
          pl: "Niech Pani sprawdzi, czy wszystko jest w porządku.",
          fr: "Vérifiez, s'il vous plaît, que tout est en ordre.",
          wordBank: ["Niech", "Pani", "sprawdzi", "czy", "wszystko", "jest", "w", "porządku", "sprawdź", "sprawdzić", "Panią", "porządek"]
        }
      },
      {
        lines: [
          { who: "N", pl: "Po południu usiedli w kawiarni, żeby porozmawiać o pieniądzach.", fr: "L'après-midi, ils s'assirent dans un café pour parler d'argent." },
          { who: "O", pl: "Czynsz wynosi dwa tysiące złotych, a kaucja tyle samo.", fr: "Le loyer est de deux mille zlotys, et la caution autant." },
          { who: "Ż", pl: "Dwa tysiące? To prawie połowa mojej pensji!", fr: "Deux mille ? C'est presque la moitié de mon salaire !" },
          { who: "B", pl: "We Wrocławiu ponad czterdzieści procent najemców płaci podobnie.", fr: "À Wrocław, plus de quarante pour cent des locataires paient autant." },
          { who: "O", pl: "Spokojnie. Pierwszy miesiąc kosztuje tylko połowę, bo mieszkanie stało puste półtora roku.", fr: "Du calme. Le premier mois ne coûte que la moitié, parce que l'appartement est resté vide un an et demi." }
        ],
        step: {
          kind: "gap",
          id: "st-16-gap1",
          who: "Ż",
          sentence: "To znaczy, że czekało na mnie aż _____ roku!",
          fr: "Ça veut dire qu'il m'a attendu _____ (un an et demi), rien que ça !",
          answer: "półtora",
          options: ["półtora", "półtorej", "półtorą"]
        }
      },
      {
        lines: [
          { who: "N", pl: "Wieczorem ktoś zapukał do drzwi. Był to sąsiad z dołu.", fr: "Le soir, quelqu'un frappa à la porte. C'était le voisin du dessous." },
          { who: "N", pl: "Sąsiad powiedział, że ktoś mu coś opowiedział: podobno nowy lokator hałasuje w nocy.", fr: "Le voisin dit que quelqu'un lui avait raconté quelque chose : il paraît que le nouveau locataire fait du bruit la nuit." },
          { who: "Ż", pl: "Kto panu to powiedział? Nie mam żadnej perkusji ani żadnego psa!", fr: "Qui vous a dit ça ? Je n'ai aucune batterie ni aucun chien !" },
          { who: "B", pl: "Ktoś coś usłyszał, ktoś coś dodał i tak powstała plotka.", fr: "Quelqu'un a entendu quelque chose, quelqu'un a ajouté quelque chose, et c'est ainsi qu'est née la rumeur." },
          { who: "O", pl: "Zanim się obrazisz, zaproś go na herbatę.", fr: "Avant de te vexer, invite-le à prendre le thé." }
        ],
        step: {
          kind: "quiz",
          id: "st-16-quiz2",
          question: "Skąd wzięła się plotka według Bociana?",
          questionFr: "D'où vient la rumeur, selon Bocian ?",
          options: [
            "Ktoś coś usłyszał i ktoś coś dodał",
            "Żubr naprawdę hałasował w nocy",
            "Orzeł opowiedział ją sąsiadowi",
            "Napisano o tym w gazecie"
          ],
          answers: ["Ktoś coś usłyszał i ktoś coś dodał"]
        }
      },
      {
        lines: [
          { who: "N", pl: "Sąsiad przyszedł na herbatę i długo rozmawiali ze sobą w kuchni.", fr: "Le voisin vint prendre le thé, et ils discutèrent longtemps dans la cuisine." },
          { who: "Ż", pl: "Okazało się, że on też przeprowadził się tu z daleka.", fr: "Il s'est avéré que lui aussi avait déménagé ici de loin." },
          { who: "B", pl: "Widzisz? Wystarczyło porozmawiać, żeby się dogadać.", fr: "Tu vois ? Il suffisait de parler pour s'entendre." },
          { who: "O", pl: "Teraz będziecie sobie nawzajem podlewać kwiaty.", fr: "Maintenant, vous arroserez les fleurs l'un de l'autre." },
          { who: "N", pl: "Kiedy wszyscy wyszli, Żubr postawił ostatni karton w kącie i pierwszy raz poczuł się u siebie.", fr: "Quand tout le monde fut parti, Żubr posa le dernier carton dans un coin et, pour la première fois, se sentit chez lui." }
        ],
        step: {
          kind: "match",
          id: "st-16-match1",
          pairs: [
            { pl: "klucze", fr: "les clés" },
            { pl: "czynsz", fr: "le loyer" },
            { pl: "plotka", fr: "la rumeur" },
            { pl: "dogadać się", fr: "s'entendre" },
            { pl: "nawzajem", fr: "mutuellement" },
            { pl: "u siebie", fr: "chez soi" }
          ]
        }
      }
    ]
  }
];
