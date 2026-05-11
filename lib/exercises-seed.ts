export type QuestionType = "multiple-choice" | "fill-blank";

export interface Question {
  id: string;
  type: QuestionType;
  question: string;
  options?: string[];
  answer: string;
  explanation: string;
  hint?: string;
}

export interface Exercise {
  id: string;
  topic: string;
  title: string;
  questions: Question[];
}

export interface ReadingText {
  id: string;
  title: string;
  topic: string;
  text: string;
  questions: Question[];
}

export const GRAMMAR_EXERCISES: Exercise[] = [
  // ── Konjunktiv I (indirekte Rede) ────────────────────────────────
  {
    id: "konj1",
    topic: "Konjunktiv I",
    title: "Konjunktiv I – Indirekte Rede",
    questions: [
      {
        id: "k1-1",
        type: "multiple-choice",
        question: `Direkte Rede: Der Minister sagte: „Wir brauchen mehr Investitionen.“ → Indirekte Rede:`,
        options: [
          "Der Minister sagte, wir bräuchten mehr Investitionen.",
          "Der Minister sagte, wir brauchen mehr Investitionen.",
          "Der Minister sagte, wir brauchten mehr Investitionen.",
        ],
        answer: "Der Minister sagte, wir bräuchten mehr Investitionen.",
        explanation: "Im Konjunktiv I der indirekten Rede: 'brauchen' → 'brauche/brauchest/brauche/brauchen/brauchet/brauchen'. Da 1. Person Plural identisch mit Indikativ ist, wird Konjunktiv II ('bräuchten') verwendet.",
      },
      {
        id: "k1-2",
        type: "fill-blank",
        question: "Er berichtete, die Temperatur ___ (sein) auf 40 Grad gestiegen.",
        answer: "sei",
        explanation: "Konjunktiv I von 'sein' in 3. Person Singular: 'sei'.",
      },
      {
        id: "k1-3",
        type: "multiple-choice",
        question: "Die Wissenschaftlerin erklärte, die Ergebnisse ___ eindeutig.",
        options: ["sind", "seien", "wären"],
        answer: "seien",
        explanation: "'seien' ist der Konjunktiv I von 'sein' in der 3. Person Plural (sie).",
      },
      {
        id: "k1-4",
        type: "fill-blank",
        question: "Die Politikerin betonte, es ___ (geben) keine einfachen Lösungen.",
        answer: "gebe",
        explanation: "Konjunktiv I von 'geben' in 3. Person Singular: 'gebe'.",
      },
      {
        id: "k1-5",
        type: "multiple-choice",
        question: "Welche Form ist KEIN Konjunktiv I?",
        options: ["er habe", "sie nehme", "wir kommen", "er gehe"],
        answer: "wir kommen",
        explanation: "'wir kommen' ist identisch mit dem Indikativ Präsens. In diesem Fall verwendet man Konjunktiv II: 'wir kämen'.",
      },
      {
        id: "k1-6",
        type: "fill-blank",
        question: "Der Zeuge sagte aus, er ___ (sehen) nichts Verdächtiges.",
        answer: "habe gesehen",
        explanation: "Konjunktiv I Perfekt: 'habe' + Partizip II. Für vergangene Ereignisse in der indirekten Rede.",
      },
    ],
  },

  // ── Konjunktiv II ────────────────────────────────────────────────
  {
    id: "konj2",
    topic: "Konjunktiv II",
    title: "Konjunktiv II – Irrealis & Höflichkeit",
    questions: [
      {
        id: "k2-1",
        type: "multiple-choice",
        question: "Wenn ich mehr Zeit ___, würde ich mehr lesen.",
        options: ["hätte", "habe", "haben würde"],
        answer: "hätte",
        explanation: "Im Konditionalsatz (wenn-Satz) steht Konjunktiv II: 'haben' → 'hätte'.",
      },
      {
        id: "k2-2",
        type: "fill-blank",
        question: "Wenn das Wetter besser ___ (sein), würden wir einen Ausflug machen.",
        answer: "wäre",
        explanation: "Konjunktiv II von 'sein' = 'wäre'.",
      },
      {
        id: "k2-3",
        type: "multiple-choice",
        question: "An deiner Stelle ___ ich das Angebot annehmen.",
        options: ["werde", "würde", "wird"],
        answer: "würde",
        explanation: "'würde' + Infinitiv ist die Umschreibungsform des Konjunktiv II.",
      },
      {
        id: "k2-4",
        type: "fill-blank",
        question: "___ (können) Sie mir bitte helfen? (höfliche Bitte)",
        answer: "Könnten",
        explanation: "Konjunktiv II von 'können' = 'könnten'. Für höfliche Bitten.",
      },
      {
        id: "k2-5",
        type: "multiple-choice",
        question: "Wenn er früher aufgestanden ___, hätte er den Zug nicht verpasst.",
        options: ["wäre", "ist", "war"],
        answer: "wäre",
        explanation: "Konjunktiv II Plusquamperfekt: 'wäre/hätte' + Partizip II. Für irreale Vergangenheit.",
      },
      {
        id: "k2-6",
        type: "fill-blank",
        question: "Es ___ (sein) schön, wenn du mitkommen könntest.",
        answer: "wäre",
        explanation: "Wunschsatz mit Konjunktiv II: 'wäre'.",
      },
    ],
  },

  // ── Passiv ───────────────────────────────────────────────────────
  {
    id: "passiv",
    topic: "Passiv",
    title: "Vorgangs- und Zustandspassiv",
    questions: [
      {
        id: "p1",
        type: "multiple-choice",
        question: "Aktiv: Man baut hier ein neues Krankenhaus. → Passiv:",
        options: [
          "Ein neues Krankenhaus wird hier gebaut.",
          "Ein neues Krankenhaus ist hier gebaut.",
          "Ein neues Krankenhaus hat hier gebaut werden.",
        ],
        answer: "Ein neues Krankenhaus wird hier gebaut.",
        explanation: "Vorgangspassiv Präsens: 'werden' + Partizip II. Das Akkusativobjekt wird Subjekt.",
      },
      {
        id: "p2",
        type: "fill-blank",
        question: "Das Gesetz ___ letztes Jahr ___ (verabschieden – Passiv Präteritum).",
        answer: "wurde verabschiedet",
        explanation: "Passiv Präteritum: 'wurde/wurden' + Partizip II.",
      },
      {
        id: "p3",
        type: "multiple-choice",
        question: "Das Zustandspassiv beschreibt:",
        options: [
          "einen abgeschlossenen Zustand (das Ergebnis einer Handlung)",
          "einen laufenden Vorgang",
          "eine Möglichkeit",
        ],
        answer: "einen abgeschlossenen Zustand (das Ergebnis einer Handlung)",
        explanation: "Zustandspassiv: 'sein' + Partizip II. Beispiel: 'Das Fenster ist geöffnet.' (Zustand, nicht Vorgang)",
      },
      {
        id: "p4",
        type: "fill-blank",
        question: "Die Brücke ___ bereits ___ (reparieren – Zustandspassiv Präsens).",
        answer: "ist repariert",
        explanation: "Zustandspassiv Präsens: 'sein' + Partizip II.",
      },
      {
        id: "p5",
        type: "multiple-choice",
        question: "Passiv mit Modalverb: Das Projekt ___ bis Freitag fertiggestellt werden.",
        options: ["muss", "wird", "hat"],
        answer: "muss",
        explanation: "Passiv mit Modalverb: Modalverb + Infinitiv 'werden' + Partizip II.",
      },
      {
        id: "p6",
        type: "fill-blank",
        question: "Die Ergebnisse ___ morgen ___ (präsentieren – Passiv Futur I).",
        answer: "werden präsentiert werden",
        explanation: "Passiv Futur I: 'werden' + Partizip II + 'werden'.",
      },
    ],
  },

  // ── Nominalisierung ──────────────────────────────────────────────
  {
    id: "nominal",
    topic: "Nominalisierung",
    title: "Nominalisierung von Verben und Adjektiven",
    questions: [
      {
        id: "n1",
        type: "multiple-choice",
        question: "Satz: 'Man diskutiert das Problem.' → Nominalisierung:",
        options: [
          "die Diskussion des Problems",
          "das Diskutieren von das Problem",
          "die Diskutierung des Problems",
        ],
        answer: "die Diskussion des Problems",
        explanation: "'diskutieren' → 'die Diskussion' (Nomen auf -ion sind feminin). Das Objekt wird zum Genitivattribut.",
      },
      {
        id: "n2",
        type: "fill-blank",
        question: "Verb: 'entwickeln' → Nominalisierung: die ___",
        answer: "Entwicklung",
        explanation: "'entwickeln' → 'die Entwicklung' (Suffix -ung, feminin).",
      },
      {
        id: "n3",
        type: "multiple-choice",
        question: "Welche Nominalisierung ist korrekt? 'Das Gesundheitssystem ___ der Bevölkerung'",
        options: [
          "bietet Schutz → Der Schutz des Gesundheitssystems für die Bevölkerung",
          "bietet Schutz → Das Schützen des Gesundheitssystems der Bevölkerung",
          "bietet Schutz → Die Schutzung der Bevölkerung",
        ],
        answer: "bietet Schutz → Der Schutz des Gesundheitssystems für die Bevölkerung",
        explanation: "'Schutz' ist die korrekte Nominalisierung von 'schützen'. 'Schützung' existiert nicht.",
      },
      {
        id: "n4",
        type: "fill-blank",
        question: "Adjektiv: 'krank' → nominalisiert: der/die ___",
        answer: "Kranke",
        explanation: "Adjektivnominalisierung: 'krank' → 'der Kranke / die Kranke'. Dekliniert wie ein Adjektiv.",
      },
      {
        id: "n5",
        type: "multiple-choice",
        question: "'Wir müssen das Problem lösen.' → Nominalisierung mit Präposition:",
        options: [
          "Zur Lösung des Problems müssen wir ...",
          "Zum Lösen des Problems ...",
          "Bei der Lössung des Problems ...",
        ],
        answer: "Zur Lösung des Problems müssen wir ...",
        explanation: "'zur Lösung' = zur (zu+der) Lösung. 'Lössung' mit Doppel-s ist falsch.",
      },
      {
        id: "n6",
        type: "fill-blank",
        question: "Verb: 'einführen' → Nominalisierung: die ___",
        answer: "Einführung",
        explanation: "'einführen' → 'die Einführung'. Trennbare Verben bilden das Nomen ohne Trennung.",
      },
    ],
  },

  // ── Konnektoren ──────────────────────────────────────────────────
  {
    id: "konnektoren",
    topic: "Konnektoren",
    title: "Konnektoren und Satzverbindungen",
    questions: [
      {
        id: "kon1",
        type: "multiple-choice",
        question: "Wähle den richtigen Konnektor: 'Er ist krank, ___ kommt er zur Arbeit.'",
        options: ["trotzdem", "deshalb", "weil"],
        answer: "trotzdem",
        explanation: "'trotzdem' drückt einen Gegensatz aus (Konzessivangabe). Position: Hauptsatz, Verb an 2. Stelle.",
      },
      {
        id: "kon2",
        type: "fill-blank",
        question: "___ er krank ist, kommt er trotzdem zur Arbeit. (obwohl / weil?)",
        answer: "Obwohl",
        explanation: "'Obwohl' leitet einen konzessiven Nebensatz ein. 'Weil' wäre kausal (= because).",
      },
      {
        id: "kon3",
        type: "multiple-choice",
        question: "Welcher Konnektor drückt eine Folge aus?",
        options: ["sodass", "obwohl", "während", "bevor"],
        answer: "sodass",
        explanation: "'sodass' (so ... dass) leitet einen Konsekutivsatz ein: Ursache → Folge.",
      },
      {
        id: "kon4",
        type: "fill-blank",
        question: "Er lernte täglich, ___ er die Prüfung mit Auszeichnung bestand. (Folge)",
        answer: "sodass",
        explanation: "'sodass' drückt die Folge des intensiven Lernens aus.",
      },
      {
        id: "kon5",
        type: "multiple-choice",
        question: "Korrekte Satzstellung nach 'jedoch'?",
        options: [
          "Er wollte kommen, jedoch er hatte keine Zeit.",
          "Er wollte kommen, er hatte jedoch keine Zeit.",
          "Er wollte kommen; jedoch hatte er keine Zeit.",
        ],
        answer: "Er wollte kommen; jedoch hatte er keine Zeit.",
        explanation: "'Jedoch' als Konjunktionaladverb: Verb steht direkt dahinter (Inversion) oder nach dem Subjekt.",
      },
      {
        id: "kon6",
        type: "fill-blank",
        question: "Sie arbeitet ___ ihr Studium. (während / gleichzeitig?). Grammatisch korrekt mit Präposition:",
        answer: "während",
        explanation: "'während' + Genitiv: 'während ihres Studiums'. Als Konnektor: 'Während sie studiert, arbeitet sie.'",
      },
    ],
  },

  // ── Relativsätze ─────────────────────────────────────────────────
  {
    id: "relativsaetze",
    topic: "Relativsätze",
    title: "Relativsätze",
    questions: [
      {
        id: "r1",
        type: "multiple-choice",
        question: "Das ist der Student, ___ Buch ich gefunden habe.",
        options: ["der", "dessen", "dem"],
        answer: "dessen",
        explanation: "'dessen' ist das Relativpronomen im Genitiv für maskuline Bezugsnomen.",
      },
      {
        id: "r2",
        type: "fill-blank",
        question: "Die Stadt, in ___ wir wohnen, hat viele Parks.",
        answer: "der",
        explanation: "'in' + Dativ. 'die Stadt' (feminin) → Dativ: 'der'. Also 'in der'.",
      },
      {
        id: "r3",
        type: "multiple-choice",
        question: "Das sind die Studenten, ___ das Stipendium erhalten haben.",
        options: ["der", "die", "das"],
        answer: "die",
        explanation: "'die Studenten' ist Plural → Relativpronomen Nominativ Plural: 'die'.",
      },
      {
        id: "r4",
        type: "fill-blank",
        question: "Das Konzept, ___ wir arbeiten, ist innovativ. (an + Dat.)",
        answer: "an dem",
        explanation: "Präpositionalattribut: 'an' + Dativ. 'das Konzept' (Neutrum) → Dativ: 'dem'. 'an dem' (oder 'woran' für verallgemeinerte Relativsätze).",
      },
      {
        id: "r5",
        type: "multiple-choice",
        question: "Welcher Satz ist korrekt?",
        options: [
          "Das ist alles, was ich weiß.",
          "Das ist alles, das ich weiß.",
          "Das ist alles, welches ich weiß.",
        ],
        answer: "Das ist alles, was ich weiß.",
        explanation: "Nach 'alles', 'nichts', 'etwas' und Superlativen steht 'was' als Relativpronomen.",
      },
      {
        id: "r6",
        type: "fill-blank",
        question: "Er ist ein Mensch, ___ man vertrauen kann. (Dativ: man kann jemandem vertrauen)",
        answer: "dem",
        explanation: "'vertrauen' regiert Dativ. 'der Mensch' (maskulin) → Dativ: 'dem'.",
      },
    ],
  },

  // ── n-Deklination ────────────────────────────────────────────────
  {
    id: "n-deklination",
    topic: "n-Deklination",
    title: "n-Deklination (schwache Maskulina)",
    questions: [
      {
        id: "nd1",
        type: "multiple-choice",
        question: "Ich spreche mit dem ___. (der Mensch)",
        options: ["Menschen", "Mensch", "Mensches"],
        answer: "Menschen",
        explanation: "'der Mensch' ist ein schwaches Maskulinum (n-Deklination). Im Dativ Singular: 'dem Menschen'.",
      },
      {
        id: "nd2",
        type: "fill-blank",
        question: "Der ___ (Journalist) schreibt einen Artikel.",
        answer: "Journalist",
        explanation: "Im Nominativ Singular hat das schwache Maskulinum kein -n/-en: 'der Journalist'.",
      },
      {
        id: "nd3",
        type: "multiple-choice",
        question: "Welches Wort gehört NICHT zur n-Deklination?",
        options: ["der Junge", "der Tisch", "der Kollege", "der Präsident"],
        answer: "der Tisch",
        explanation: "'der Tisch' ist ein starkes Maskulinum. Schwache Maskulina sind meist: Lebewesen (Menschen, Tiere), auf -e endende Maskulina, viele Fremdwörter auf -ent, -ist, -at, -ant.",
      },
      {
        id: "nd4",
        type: "fill-blank",
        question: "Ich habe den ___ (Kunde) beraten.",
        answer: "Kunden",
        explanation: "'der Kunde' → n-Deklination. Akkusativ Singular: 'den Kunden'.",
      },
      {
        id: "nd5",
        type: "multiple-choice",
        question: "Das Auto des ___ (der Herr) steht draußen.",
        options: ["Herrn", "Herren", "Herrs"],
        answer: "Herrn",
        explanation: "'der Herr' ist ein schwaches Maskulinum. Genitiv Singular: 'des Herrn'.",
      },
      {
        id: "nd6",
        type: "fill-blank",
        question: "Der ___ (Student) lernt fleißig. Aber: Ich helfe dem ___ (Student).",
        answer: "Student / Studenten",
        explanation: "Nominativ Singular: kein Suffix. Dativ Singular: -en. 'dem Studenten'.",
      },
    ],
  },
];

export const READING_TEXTS: ReadingText[] = [
  {
    id: "rt1",
    title: "Soziale Medien und psychische Gesundheit",
    topic: "Soziale Medien",
    text: `Soziale Medien sind aus dem Alltag junger Menschen kaum noch wegzudenken. Plattformen wie Instagram, TikTok und YouTube bieten nicht nur Unterhaltung, sondern prägen auch das Selbstbild und die sozialen Beziehungen von Jugendlichen. Doch welche Auswirkungen hat diese digitale Dauerverbindung auf die psychische Gesundheit?

Studien zeigen ein widersprüchliches Bild. Einerseits ermöglichen soziale Medien soziale Teilhabe, Selbstausdruck und die Vernetzung mit Gleichgesinnten – besonders für Jugendliche in ländlichen Regionen oder mit besonderen Interessen. Andererseits berichten viele junge Nutzerinnen und Nutzer von zunehmendem Vergleichsdruck, Schlafmangel und dem Gefühl, nie gut genug zu sein.

Ein zentrales Problem ist der sogenannte „Social Comparison Effect": Nutzer vergleichen ihr eigenes Leben ständig mit den sorgfältig kuratierten Hochglanz-Momenten anderer. Da die meisten Menschen in sozialen Medien nur ihre besten Erlebnisse zeigen, entsteht ein verzerrtes Bild der Realität. Besonders Mädchen zwischen 12 und 17 Jahren scheinen davon betroffen zu sein.

Psychologen empfehlen daher einen bewussteren Umgang mit sozialen Medien. Digitale Pausen, sogenannte „Screen-Free-Zones" (z. B. am Esstisch oder im Schlafzimmer), sowie die kritische Reflexion der eigenen Nutzungsgewohnheiten könnten helfen. Schulen spielen dabei eine wichtige Rolle: Medienkompetenz sollte bereits früh vermittelt werden.

Die Frage ist nicht, ob soziale Medien gut oder schlecht sind – sie sind schlicht ein Teil der modernen Lebenswelt. Es kommt vielmehr darauf an, wie wir mit ihnen umgehen. Ein reflektierter, selbstbestimmter Umgang kann das Beste aus dieser Technologie herausholen, ohne die psychische Gesundheit zu gefährden.`,
    questions: [
      {
        id: "rt1-q1",
        type: "multiple-choice",
        question: "Was ist der Haupttenor des Textes?",
        options: [
          "Soziale Medien sind grundsätzlich schädlich für Jugendliche.",
          "Der Umgang mit sozialen Medien ist entscheidend, nicht die Medien selbst.",
          "Soziale Medien sollten verboten werden.",
          "Nur Mädchen sind von sozialen Medien betroffen.",
        ],
        answer: "Der Umgang mit sozialen Medien ist entscheidend, nicht die Medien selbst.",
        explanation: "Der letzte Absatz macht deutlich: 'Es kommt vielmehr darauf an, wie wir mit ihnen umgehen.'",
      },
      {
        id: "rt1-q2",
        type: "multiple-choice",
        question: "Was beschreibt der 'Social Comparison Effect'?",
        options: [
          "Das Phänomen, dass Nutzer zu viel Zeit in sozialen Medien verbringen.",
          "Den ständigen Vergleich des eigenen Lebens mit idealisierten Darstellungen anderer.",
          "Die Verbreitung von Fake News in sozialen Medien.",
          "Den positiven Einfluss sozialer Medien auf die Vernetzung.",
        ],
        answer: "Den ständigen Vergleich des eigenen Lebens mit idealisierten Darstellungen anderer.",
        explanation: "Der Text erklärt: 'Nutzer vergleichen ihr eigenes Leben ständig mit den sorgfältig kuratierten Hochglanz-Momenten anderer.'",
      },
      {
        id: "rt1-q3",
        type: "fill-blank",
        question: "Welche Altersgruppe ist laut Text besonders vom Social Comparison Effect betroffen? ___",
        answer: "Mädchen zwischen 12 und 17 Jahren",
        explanation: "Direkt aus dem Text: 'Besonders Mädchen zwischen 12 und 17 Jahren scheinen davon betroffen zu sein.'",
      },
      {
        id: "rt1-q4",
        type: "multiple-choice",
        question: "Was empfehlen Psychologen laut Text?",
        options: [
          "Soziale Medien komplett zu meiden",
          "Digitale Pausen und Reflexion der eigenen Nutzungsgewohnheiten",
          "Mehr Zeit auf sozialen Medien zu verbringen",
          "Nur positive Inhalte zu posten",
        ],
        answer: "Digitale Pausen und Reflexion der eigenen Nutzungsgewohnheiten",
        explanation: "Der Text nennt 'Digitale Pausen', 'Screen-Free-Zones' und 'kritische Reflexion' als Empfehlungen.",
      },
      {
        id: "rt1-q5",
        type: "multiple-choice",
        question: "Welchen POSITIVEN Aspekt sozialer Medien nennt der Text?",
        options: [
          "Sie helfen beim Schlafen.",
          "Sie ermöglichen soziale Teilhabe und Vernetzung mit Gleichgesinnten.",
          "Sie zeigen ein realistisches Bild der Gesellschaft.",
          "Sie reduzieren Stress.",
        ],
        answer: "Sie ermöglichen soziale Teilhabe und Vernetzung mit Gleichgesinnten.",
        explanation: "Der Text nennt: 'ermöglichen soziale Teilhabe, Selbstausdruck und die Vernetzung mit Gleichgesinnten'.",
      },
    ],
  },
  {
    id: "rt2",
    title: "Schulsport: Mehr als nur Bewegung",
    topic: "Schulsport",
    text: `In einer Zeit, in der Kinder und Jugendliche immer mehr Zeit vor Bildschirmen verbringen, gewinnt der Schulsport an Bedeutung. Doch ist er noch zeitgemäß? Viele Schülerinnen und Schüler empfinden den Pflichtunterricht als lästig, während Experten betonen, dass körperliche Aktivität für die Entwicklung junger Menschen unverzichtbar ist.

Der Schulsport erfüllt vielfältige Funktionen. Neben der offensichtlichen Gesundheitsförderung – regelmäßige Bewegung senkt das Risiko von Übergewicht, Herz-Kreislauf-Erkrankungen und Diabetes – fördert er auch soziale Kompetenzen. Mannschaftssportarten lehren Teamarbeit, Fairplay und den konstruktiven Umgang mit Niederlagen. Diese Fähigkeiten sind im späteren Berufsleben mindestens genauso wichtig wie schulisches Fachwissen.

Kritisch zu betrachten ist jedoch die Qualität des Sportunterrichts an deutschen Schulen. Viele Schulen leiden unter Mangel an Turnhallen, veralteten Geräten und qualifiziertem Lehrpersonal. Studien zeigen, dass lediglich 60 Prozent der Pflichtstunden tatsächlich stattfinden – der Rest fällt aus oder wird für andere Fächer genutzt.

Reformbedarf besteht auch inhaltlich: Statt traditioneller Disziplinen wie Geräteturnen und Leichtathletik sollten moderne Sportarten und Bewegungsformen integriert werden, die Jugendliche wirklich ansprechen. Tanzen, Klettern, Yoga oder E-Sports könnten die Motivation steigern und mehr Schülerinnen und Schüler für Bewegung begeistern.

Ein weiterer Diskussionspunkt ist die Benotung. Ob sportliche Leistungen mit Schulnoten bewertet werden sollten, ist umstritten. Befürworter argumentieren, dass Noten zur Motivation beitragen. Kritiker hingegen befürchten, dass leistungsschwache Schüler entmutigt werden und den Sport als negatives Erlebnis abspeichern.`,
    questions: [
      {
        id: "rt2-q1",
        type: "multiple-choice",
        question: "Welches Problem beim Schulsport wird im Text genannt?",
        options: [
          "Schüler mögen Sport generell nicht.",
          "Es gibt zu viele Pflichtstunden.",
          "Viele Sportstunden fallen aus oder werden für andere Fächer genutzt.",
          "Sportlehrer sind zu streng.",
        ],
        answer: "Viele Sportstunden fallen aus oder werden für andere Fächer genutzt.",
        explanation: "Der Text: 'lediglich 60 Prozent der Pflichtstunden tatsächlich stattfinden – der Rest fällt aus oder wird für andere Fächer genutzt.'",
      },
      {
        id: "rt2-q2",
        type: "multiple-choice",
        question: "Welche sozialen Kompetenzen fördert Schulsport laut Text?",
        options: [
          "Einzelkämpfertum und Ehrgeiz",
          "Teamarbeit, Fairplay und Umgang mit Niederlagen",
          "Konkurrenzdenken",
          "Technisches Verständnis",
        ],
        answer: "Teamarbeit, Fairplay und Umgang mit Niederlagen",
        explanation: "'Mannschaftssportarten lehren Teamarbeit, Fairplay und den konstruktiven Umgang mit Niederlagen.'",
      },
      {
        id: "rt2-q3",
        type: "fill-blank",
        question: "Welche neuen Sportarten schlägt der Text als Alternative zu traditionellen Disziplinen vor? Nenne zwei: ___ und ___",
        answer: "Tanzen / Klettern / Yoga / E-Sports",
        explanation: "Der Text nennt: 'Tanzen, Klettern, Yoga oder E-Sports'.",
      },
      {
        id: "rt2-q4",
        type: "multiple-choice",
        question: "Was argumentieren Kritiker der Benotung im Sport?",
        options: [
          "Noten motivieren zu mehr Leistung.",
          "Leistungsschwache Schüler werden entmutigt.",
          "Sport sollte gar nicht benotet werden.",
          "Noten sind im Sport gerechter als in anderen Fächern.",
        ],
        answer: "Leistungsschwache Schüler werden entmutigt.",
        explanation: "'Kritiker hingegen befürchten, dass leistungsschwache Schüler entmutigt werden.'",
      },
      {
        id: "rt2-q5",
        type: "multiple-choice",
        question: "Was ist die Hauptaussage des Textes?",
        options: [
          "Schulsport sollte abgeschafft werden.",
          "Schulsport ist wichtig, aber es besteht Reformbedarf.",
          "Traditionelle Sportarten sind die besten.",
          "Schüler bewegen sich zu wenig.",
        ],
        answer: "Schulsport ist wichtig, aber es besteht Reformbedarf.",
        explanation: "Der Text zeigt beide Seiten: die Wichtigkeit des Schulsports und gleichzeitig die Notwendigkeit von Reformen.",
      },
    ],
  },
  {
    id: "rt3",
    title: "Vegetarisches Essen in der Schulmensa",
    topic: "Ernährung",
    text: `An immer mehr deutschen Schulen wird diskutiert, ob die Kantine künftig nur noch vegetarische oder vegane Gerichte anbieten soll. Die Debatte ist emotional: Auf der einen Seite stehen Umwelt- und Tierschutzargumente, auf der anderen das Recht auf freie Lebensmittelwahl.

Befürworter eines rein pflanzlichen Mensaangebots verweisen auf die ökologischen Vorteile. Tierhaltung ist für rund 14,5 Prozent der globalen Treibhausgasemissionen verantwortlich. Eine pflanzliche Ernährung benötigt zudem deutlich weniger Anbaufläche und Wasser. Wenn Schulen auf klimafreundliche Ernährung umstellen, könnten sie Vorbildcharakter für die gesamte Gesellschaft übernehmen.

Gegner hingegen betonen individuelle Freiheit und kulturelle Vielfalt. Viele Familien halten Fleischkonsum aus religiösen, kulturellen oder ernährungsphysiologischen Gründen für notwendig. Eine erzwungene Ernährungsweise, besonders für Kinder und Jugendliche in einer kritischen Wachstumsphase, sei bedenklich. Auch könnten vegetarische Gerichte als minderwertig wahrgenommen werden, wenn keine attraktive und abwechslungsreiche Auswahl besteht.

Erfahrungen aus Städten wie Berlin und München zeigen: Ein ausgewogenes Angebot mit täglich mindestens einer vegetarischen Option wird von Schülerinnen und Schülern gut angenommen. Schulen, die vegetarische Gerichte aktiv bewerben und kreativ gestalten, berichten von einem Anstieg ihrer Beliebtheit.

Eine vollständige Abschaffung von Fleischgerichten in der Schulmensa erscheint derzeit nicht mehrheitsfähig. Sinnvoller wäre es, den Anteil pflanzlicher Gerichte schrittweise zu erhöhen, Qualität und Vielfalt zu verbessern und durch Ernährungsbildung das Bewusstsein für nachhaltige Ernährung zu stärken.`,
    questions: [
      {
        id: "rt3-q1",
        type: "multiple-choice",
        question: "Welches Argument nennen Befürworter vegetarischer Schulmahlzeiten?",
        options: [
          "Vegetarisches Essen ist billiger.",
          "Tierhaltung verursacht erhebliche Treibhausgasemissionen.",
          "Kinder mögen Gemüse lieber.",
          "Fleisch ist ungesund.",
        ],
        answer: "Tierhaltung verursacht erhebliche Treibhausgasemissionen.",
        explanation: "'Tierhaltung ist für rund 14,5 Prozent der globalen Treibhausgasemissionen verantwortlich.'",
      },
      {
        id: "rt3-q2",
        type: "fill-blank",
        question: "Laut Text benötigt eine pflanzliche Ernährung im Vergleich zur tierischen deutlich weniger ___ und ___.",
        answer: "Anbaufläche / Wasser",
        explanation: "'Eine pflanzliche Ernährung benötigt zudem deutlich weniger Anbaufläche und Wasser.'",
      },
      {
        id: "rt3-q3",
        type: "multiple-choice",
        question: "Was empfiehlt der Text als sinnvollsten Ansatz?",
        options: [
          "Sofortige Abschaffung aller Fleischgerichte",
          "Mehr Fleisch in der Mensa anbieten",
          "Den Anteil pflanzlicher Gerichte schrittweise erhöhen und Qualität verbessern",
          "Keine Änderung am aktuellen Angebot",
        ],
        answer: "Den Anteil pflanzlicher Gerichte schrittweise erhöhen und Qualität verbessern",
        explanation: "Der letzte Absatz: 'Sinnvoller wäre es, den Anteil pflanzlicher Gerichte schrittweise zu erhöhen...'",
      },
      {
        id: "rt3-q4",
        type: "multiple-choice",
        question: "Aus welchen Gründen lehnen manche Familien eine erzwungene vegetarische Ernährung ab?",
        options: [
          "Nur aus Gewohnheit",
          "Aus religiösen, kulturellen oder ernährungsphysiologischen Gründen",
          "Weil vegetarisches Essen teurer ist",
          "Weil ihre Kinder es ablehnen",
        ],
        answer: "Aus religiösen, kulturellen oder ernährungsphysiologischen Gründen",
        explanation: "'Viele Familien halten Fleischkonsum aus religiösen, kulturellen oder ernährungsphysiologischen Gründen für notwendig.'",
      },
      {
        id: "rt3-q5",
        type: "multiple-choice",
        question: "Was zeigen Erfahrungen aus Berlin und München?",
        options: [
          "Schüler lehnen vegetarische Gerichte ab.",
          "Ein ausgewogenes Angebot mit vegetarischen Optionen wird gut angenommen.",
          "Vegetarische Mensen haben weniger Besucher.",
          "Fleischlose Gerichte sind schwer umzusetzen.",
        ],
        answer: "Ein ausgewogenes Angebot mit vegetarischen Optionen wird gut angenommen.",
        explanation: "'Ein ausgewogenes Angebot mit täglich mindestens einer vegetarischen Option wird von Schülerinnen und Schülern gut angenommen.'",
      },
    ],
  },
];
