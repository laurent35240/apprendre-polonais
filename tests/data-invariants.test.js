/* =====================================================================
   INVARIANTS DE DONNÉES — data/lessons.js et data/badges.js
   ---------------------------------------------------------------------
   Ces contraintes ne sont PAS exprimables en TypeScript (unicité sur 1455 ids,
   « exactement une ligne target », wordBank ⊇ mots(pl), clés étrangères…) :
   ce fichier est donc le seul filet possible.
   ===================================================================== */
import { describe, it, expect } from "vitest";
import { POLISH_LESSONS } from "../data/lessons.js";
import { POLISH_BADGES } from "../data/badges.js";
import { Speech } from "../js/speech.js";
import ID_SNAPSHOT from "./fixtures/item-ids.json";

const vocab = POLISH_LESSONS.flatMap((l) =>
  (l.vocabulary || []).map((v) => ({ ...v, _lesson: l.id }))
);
const sentences = POLISH_LESSONS.flatMap((l) =>
  (l.sentences || []).map((s) => ({ ...s, _lesson: l.id }))
);
const dialogues = POLISH_LESSONS.flatMap((l) =>
  (l.dialogues || []).map((d) => ({ ...d, _lesson: l.id }))
);
const lignesDialogue = dialogues.flatMap((d) =>
  d.lines.map((li) => ({ ...li, _dialogue: d.id }))
);
const grammarNotes = POLISH_LESSONS.flatMap((l) =>
  (l.grammarNotes || []).map((g) => ({ ...g, _lesson: l.id }))
);
const readings = POLISH_LESSONS.flatMap((l) =>
  (l.readings || []).map((r) => ({ ...r, _lesson: l.id }))
);
const questionsLecture = readings.flatMap((r) =>
  r.questions.map((q) => ({ ...q, _reading: r.id }))
);
const productions = POLISH_LESSONS.flatMap((l) =>
  (l.productions || []).map((pr) => ({ ...pr, _lesson: l.id }))
);
const tousLesIds = [
  ...vocab.map((v) => v.id),
  ...sentences.map((s) => s.id),
  ...dialogues.map((d) => d.id)
];

// Les mots d'une phrase, normalisés avec la MÊME fonction que la correction.
const mots = (s) => Speech.normalize(s).split(/\s+/).filter(Boolean);

/* ------------------------------ structure ---------------------------- */
describe("structure", () => {
  it("90 leçons, ids uniques", () => {
    expect(POLISH_LESSONS).toHaveLength(90);
    expect(new Set(POLISH_LESSONS.map((l) => l.id)).size).toBe(90);
  });

  it("1455 item-ids au total, tous uniques", () => {
    expect(vocab).toHaveLength(1005);
    expect(sentences).toHaveLength(360);
    expect(dialogues).toHaveLength(90);
    expect(tousLesIds).toHaveLength(1455);
    expect(new Set(tousLesIds).size).toBe(1455);
  });

  it("order est exactement [1..90]", () => {
    const ordres = POLISH_LESSONS.map((l) => l.order).sort((a, b) => a - b);
    expect(ordres).toEqual(Array.from({ length: 90 }, (_, i) => i + 1));
  });

  it("chaque leçon a 4 phrases et 2 notes de grammaire", () => {
    for (const l of POLISH_LESSONS) {
      expect(l.sentences, l.id).toHaveLength(4);
      expect(l.grammarNotes, l.id).toHaveLength(2);
    }
    expect(sentences).toHaveLength(360);
    expect(grammarNotes).toHaveLength(180);
  });

  it("les champs obligatoires sont présents partout", () => {
    for (const l of POLISH_LESSONS)
      for (const k of ["id", "order", "title", "theme", "mascotIntro"])
        expect(l[k], `${l.id}.${k}`).toBeTruthy();
    for (const v of vocab)
      for (const k of ["id", "pl", "fr", "category"])
        expect(v[k], `${v.id}.${k}`).toBeTruthy();
    for (const s of sentences)
      for (const k of ["id", "pl", "fr", "grammarFocus", "wordBank"])
        expect(s[k], `${s.id}.${k}`).toBeTruthy();
  });
});

/* --------------------- instantané des ids (clés SRS) ----------------- */
describe("instantané des ids", () => {
  // Les ids sont les CLÉS de progression en localStorage : renommer un id
  // efface silencieusement l'historique SRS de ce mot chez l'utilisateur.
  it("aucun id n'a été renommé ni supprimé", () => {
    expect(tousLesIds.slice().sort()).toEqual(ID_SNAPSHOT.slice().sort());
  });
});

/* ------------------------------ dialogues ---------------------------- */
describe("dialogues", () => {
  it("exactement 1 ligne target par dialogue, et elle a un wordBank", () => {
    for (const d of dialogues) {
      const cibles = d.lines.filter((li) => li.target);
      expect(cibles, d.id).toHaveLength(1);
      expect(cibles[0].wordBank, d.id).toBeTruthy();
    }
    // makeDialogue retourne null sans cible, et session.js l'ignore en silence.
    expect(dialogues).toHaveLength(90);
  });

  it("la cible est la dernière ligne, et c'est B qui parle", () => {
    for (const d of dialogues) {
      const i = d.lines.findIndex((li) => li.target);
      expect(i, d.id).toBe(d.lines.length - 1);
      expect(d.lines[i].who, d.id).toBe("B");
    }
  });

  it("who ∈ {A,B} et l'alternance est stricte", () => {
    expect(new Set(lignesDialogue.map((li) => li.who))).toEqual(new Set(["A", "B"]));
    for (const d of dialogues)
      d.lines.forEach((li, i) => {
        expect(li.who, `${d.id} ligne ${i}`).toBe(i % 2 === 0 ? "A" : "B");
      });
  });
});

/* ------------------------------- wordBank ---------------------------- */
describe("wordBank", () => {
  // 450 exercices « build » : 360 phrases + 90 répliques cibles.
  const casBuild = [
    ...sentences.map((s) => ({ id: s.id, pl: s.pl, bank: s.wordBank })),
    ...dialogues.map((d) => {
      const t = d.lines.find((li) => li.target);
      return { id: d.id, pl: t.pl, bank: t.wordBank };
    })
  ];

  it("couvre tous les mots normalisés de pl (450 cas) — sinon l'exercice est insoluble", () => {
    expect(casBuild).toHaveLength(450);
    for (const c of casBuild) {
      const banque = c.bank.map((w) => Speech.normalize(w));
      for (const m of mots(c.pl))
        expect(banque, `${c.id} : « ${m} » absent de la banque`).toContain(m);
    }
  });

  it("wordBank contient au moins autant de jetons que de mots", () => {
    for (const c of casBuild)
      expect(c.bank.length, c.id).toBeGreaterThanOrEqual(mots(c.pl).length);
  });

  // Sans distracteur, l'exercice n'est qu'une remise en ordre.
  it("au moins 1 distracteur partout, et aucun qui double un mot de la phrase", () => {
    for (const c of casBuild) {
      const phrase = mots(c.pl);
      const banque = c.bank.map((w) => Speech.normalize(w));
      expect(banque.length, c.id).toBeGreaterThan(phrase.length);
      for (const m of new Set(phrase))
        expect(banque.filter((w) => w === m).length, `${c.id} : « ${m} »`).toBe(
          phrase.filter((w) => w === m).length
        );
    }
  });

  it("aucun jeton de wordBank n'est ponctué", () => {
    for (const c of casBuild)
      for (const w of c.bank)
        expect(w, `${c.id} : « ${w} »`).not.toMatch(/[.,!?;:"'()»«]/);
  });
});

/* ------------------------------ grammaire ---------------------------- */
describe("grammaire", () => {
  it("chaque grammarFocus résout vers une note de la MÊME leçon", () => {
    let n = 0;
    for (const l of POLISH_LESSONS) {
      const ids = new Set((l.grammarNotes || []).map((g) => g.id));
      for (const s of l.sentences || []) {
        expect(ids, `${s.id} → ${s.grammarFocus}`).toContain(s.grammarFocus);
        n++;
      }
    }
    expect(n).toBe(360);
  });

  it("toutes les notes de grammaire sont référencées (réciproque)", () => {
    const utilisees = new Set(sentences.map((s) => s.grammarFocus));
    const orphelines = grammarNotes.filter((g) => !utilisees.has(g.id));
    expect(orphelines.map((g) => g.id)).toEqual([]);
  });
});

/* -------------------------- hygiène textuelle ------------------------ */
describe("hygiène textuelle", () => {
  const champs = [
    ...vocab.flatMap((v) => [[v.id, "pl", v.pl], [v.id, "fr", v.fr]]),
    ...sentences.flatMap((s) => [[s.id, "pl", s.pl], [s.id, "fr", s.fr]]),
    ...lignesDialogue.flatMap((li) => [
      [li._dialogue, "pl", li.pl],
      [li._dialogue, "fr", li.fr]
    ]),
    ...grammarNotes.map((g) => [g.id, "explanationFr", g.explanationFr])
  ];

  it("aucune chaîne vide, aucun bord non trimmé, aucun espace double", () => {
    for (const [id, champ, val] of champs) {
      expect(val, `${id}.${champ}`).toBeTruthy();
      expect(val, `${id}.${champ}`).toBe(val.trim());
      expect(val, `${id}.${champ}`).not.toMatch(/ {2}/);
    }
  });

  it("aucune espace insécable (U+00A0)", () => {
    for (const [id, champ, val] of champs)
      expect(val, `${id}.${champ}`).not.toMatch(/ /);
  });

  it("les phrases et répliques finissent par une ponctuation", () => {
    for (const s of sentences) expect(s.pl, s.id).toMatch(/[.!?]$/);
    for (const li of lignesDialogue) expect(li.pl, li._dialogue).toMatch(/[.!?]$/);
  });
});

/* ------------- le standard de difficulté des leçons B1/B2 ------------ */
/* Invariant borné aux leçons d'order >= 67 : c'est là que commencent les textes
   suivis (sentier du monde). Avant, un seul distracteur suffit (cf. describe « wordBank »). */
describe("difficulté des leçons B1/B2 (order >= 67)", () => {
  const DEPUIS = 67;
  const casRecents = POLISH_LESSONS.filter((l) => l.order >= DEPUIS).flatMap((l) => [
    ...l.sentences.map((sn) => ({ id: sn.id, pl: sn.pl, bank: sn.wordBank })),
    ...(l.dialogues || []).map((d) => {
      const t = d.lines.find((li) => li.target);
      return { id: d.id, pl: t.pl, bank: t.wordBank };
    })
  ]);

  it("au moins 3 distracteurs par exercice à tuiles", () => {
    expect(casRecents.length).toBeGreaterThan(0);
    for (const c of casRecents)
      expect(
        c.bank.length - mots(c.pl).length,
        `${c.id} : ${c.bank.length} tuiles pour ${mots(c.pl).length} mots`
      ).toBeGreaterThanOrEqual(3);
  });

  it("chaque leçon porte un dialogue, une lecture longue et des productions", () => {
    for (const l of POLISH_LESSONS.filter((x) => x.order >= DEPUIS)) {
      expect(l.dialogues, l.id).toHaveLength(1);
      expect(l.readings, l.id).toHaveLength(1);
      expect(l.productions.length, l.id).toBeGreaterThanOrEqual(3);
      expect(l.readings[0].questions.length, l.id).toBeGreaterThanOrEqual(5);
      // Un « texte long » au sens du niveau visé.
      const nbMots = l.readings[0].paragraphs.join(" ").split(/\s+/).length;
      expect(nbMots, `${l.readings[0].id} : ${nbMots} mots`).toBeGreaterThanOrEqual(180);
      for (const v of l.vocabulary) expect(v.example, v.id).toBeTruthy();
    }
  });
});

/* ---------------- la progression des types d'exercices --------------- */
/* La compréhension monte par paliers jusqu'aux textes longs de la leçon 67 : sans
   ces bornes, on passait de 51 à 181 mots d'une leçon à la suivante. */
describe("progression des lectures et des dialogues", () => {
  // [order min, order max, mots min, mots max, questions, langue des questions]
  const PALIERS = [
    [17, 25, 30, 50, 2, "fr"],
    [26, 35, 45, 70, 2, "fr"],
    [36, 45, 65, 95, 3, "fr"],
    [46, 50, 90, 120, 3, "fr"],
    [51, 55, 90, 120, 3, "pl"],
    [56, 60, 115, 140, 4, "pl"],
    [61, 66, 135, 165, 4, "pl"],
    [67, Infinity, 180, 260, 5, "pl"]
  ];

  it("chaque leçon a exactement un dialogue", () => {
    for (const l of POLISH_LESSONS) expect(l.dialogues, l.id).toHaveLength(1);
  });

  it("pas de lecture avant la leçon 17, où commence la conjugaison du présent", () => {
    for (const l of POLISH_LESSONS.filter((x) => x.order < 17))
      expect(l.readings, l.id).toBeUndefined();
  });

  it("chaque lecture respecte la longueur et les questions de son palier", () => {
    for (const l of POLISH_LESSONS.filter((x) => x.order >= 17)) {
      const [, , min, max, nbQuestions, langue] = PALIERS.find(
        ([de, a]) => l.order >= de && l.order <= a
      );
      expect(l.readings, l.id).toHaveLength(1);
      const r = l.readings[0];
      const nbMots = r.paragraphs.join(" ").split(/\s+/).length;
      expect(nbMots, `${r.id} : ${nbMots} mots`).toBeGreaterThanOrEqual(min);
      expect(nbMots, `${r.id} : ${nbMots} mots`).toBeLessThanOrEqual(max);
      expect(r.questions, r.id).toHaveLength(nbQuestions);
      expect(r.questionLang || "fr", r.id).toBe(langue);
    }
  });
});

/* ------------------- lectures et productions libres ------------------ */
/* Ces deux champs sont optionnels sur une leçon et n'étaient couverts par
   AUCUN test : c'est précisément pourquoi ils avaient été oubliés en écrivant
   le premier bloc B1/B2. Leurs ids cohabitent avec les item-ids dans la même
   map `localStorage`, d'où le test de disjonction — le même raisonnement que
   pour les ids d'épreuve d'histoire. */
describe("lectures (readings)", () => {
  it("74 lectures, 262 questions, ids uniques", () => {
    expect(readings).toHaveLength(74);
    expect(questionsLecture).toHaveLength(262);
    expect(new Set(readings.map((r) => r.id)).size).toBe(readings.length);
    expect(new Set(questionsLecture.map((q) => q.id)).size).toBe(questionsLecture.length);
  });

  it("chaque lecture a un titre et des paragraphes non vides", () => {
    for (const r of readings) {
      expect(r.title, r.id).toBeTruthy();
      expect(r.paragraphs.length, r.id).toBeGreaterThan(0);
      expect(r.questions.length, r.id).toBeGreaterThan(0);
      for (const par of r.paragraphs) {
        expect(par, r.id).toBeTruthy();
        expect(par, r.id).toBe(par.trim());
        expect(par, `${r.id} : « ${par} »`).toMatch(/[.!?]”?$/);
      }
    }
  });

  it("questionLang, s'il est présent, vaut pl ou fr", () => {
    for (const r of readings)
      if (r.questionLang !== undefined)
        expect(["pl", "fr"], r.id).toContain(r.questionLang);
  });

  it("answer ∈ options, et les options sont distinctes", () => {
    // Sans ça la question est insoluble : makeReading passe `answer` à check(),
    // qui le compare à l'option cliquée.
    for (const q of questionsLecture) {
      expect(q.question, q.id).toBeTruthy();
      expect(q.options.length, q.id).toBeGreaterThanOrEqual(2);
      expect(new Set(q.options.map((o) => Speech.normalize(o))).size, q.id).toBe(
        q.options.length
      );
      expect(q.options, `${q.id} : answer hors options`).toContain(q.answer);
    }
  });
});

describe("productions libres (write)", () => {
  it("175 productions, ids uniques", () => {
    expect(productions).toHaveLength(175);
    expect(new Set(productions.map((pr) => pr.id)).size).toBe(productions.length);
  });

  it("prompt non vide et au moins une réponse acceptée", () => {
    for (const pr of productions) {
      expect(pr.prompt, pr.id).toBeTruthy();
      expect(pr.answers.length, pr.id).toBeGreaterThan(0);
      for (const a of pr.answers) {
        expect(a, pr.id).toBeTruthy();
        expect(a, pr.id).toBe(a.trim());
      }
      // Deux réponses qui se normalisent pareil sont un doublon inutile : la
      // ponctuation et la casse sont déjà retirées par normalize().
      expect(new Set(pr.answers.map((a) => Speech.normalize(a))).size, pr.id).toBe(
        pr.answers.length
      );
    }
  });

  it("grammarFocus résout vers une note de la MÊME leçon", () => {
    for (const l of POLISH_LESSONS) {
      const ids = new Set((l.grammarNotes || []).map((g) => g.id));
      for (const pr of l.productions || [])
        expect(ids, `${pr.id} → ${pr.grammarFocus}`).toContain(pr.grammarFocus);
    }
  });
});

describe("ids hors-SRS", () => {
  it("les ids de lecture et de production sont disjoints des item-ids", () => {
    // Ils vivent dans la même map `localStorage` que les clés SRS : une
    // collision écraserait la progression sur un mot.
    const srs = new Set(tousLesIds);
    for (const id of [
      ...readings.map((r) => r.id),
      ...questionsLecture.map((q) => q.id),
      ...productions.map((pr) => pr.id)
    ])
      expect(srs.has(id), `${id} collisionne avec un item-id`).toBe(false);
  });
});

/* -------------------------------- badges ----------------------------- */
describe("badges", () => {
  it("17 badges, ids uniques, check() est une fonction, emoji non vide", () => {
    expect(POLISH_BADGES).toHaveLength(17);
    expect(new Set(POLISH_BADGES.map((b) => b.id)).size).toBe(17);
    for (const b of POLISH_BADGES) {
      expect(typeof b.check, b.id).toBe("function");
      expect(b.emoji, b.id).toBeTruthy();
      expect(b.title, b.id).toBeTruthy();
      expect(b.desc, b.id).toBeTruthy();
    }
  });

  it("chaque check() s'évalue sans lever sur un état complet", () => {
    const etat = {
      lessons: { "lesson-01": { status: "completed", bestScore: 100 } },
      items: { "v-01-czesc": { box: 5 } },
      streak: { current: 3, longest: 3 },
      flags: { perfectPronunciation: true, everMetDailyGoal: true }
    };
    for (const b of POLISH_BADGES)
      expect(() => b.check(etat), b.id).not.toThrow();
  });

  it("un badge à image existe pour chaque id (public/assets/img)", async () => {
    const { existsSync } = await import("node:fs");
    const { resolve } = await import("node:path");
    const dir = resolve(import.meta.dirname, "../public/assets/img");
    for (const b of POLISH_BADGES)
      expect(existsSync(`${dir}/badge-${b.id}.png`), b.id).toBe(true);
  });
});

/* ------------------------------ catégories --------------------------- */
describe("catégories", () => {
  it("aucune entrée sans catégorie", () => {
    for (const v of vocab) expect(v.category, v.id).toBeTruthy();
  });
});

describe("robustesse", () => {
  // s-36-1 et s-25-4 avaient un mot dupliqué dans leur wordBank (« ciebie »,
  // « trzeba »/« Trzeba ») alors qu'il n'apparaît qu'une fois dans la phrase —
  // un distracteur raté (un doublon strict n'ajoute aucune difficulté).
  // Corrigé dans data/lessons.js.
  it("pas de doublon inutile dans un wordBank", () => {
    for (const s of sentences) {
      const attendus = mots(s.pl);
      const compte = {};
      for (const w of s.wordBank) {
        const k = Speech.normalize(w);
        compte[k] = (compte[k] || 0) + 1;
      }
      for (const [w, n] of Object.entries(compte)) {
        const dansLaPhrase = attendus.filter((m) => m === w).length;
        if (n > 1) expect(n, `${s.id} : « ${w} »`).toBeLessThanOrEqual(Math.max(1, dansLaPhrase));
      }
    }
  });

  // streak-3/7/30/100, first-steps, first-trail, words-tier*, master-tier*,
  // halfway, graduate, first-story et all-stories lisent s.streak / s.lessons /
  // s.items sans garde, contrairement au motif déjà en place pour s.flags
  // (perfect-pronunciation, daily-goal). Toujours vrai après la refonte du
  // catalogue : chaque check() doit tolérer un état vide.
  it("check({}) ne lève jamais", () => {
    for (const b of POLISH_BADGES) expect(() => b.check({}), b.id).not.toThrow();
  });
});
