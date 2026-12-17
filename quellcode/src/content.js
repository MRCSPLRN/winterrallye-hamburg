/* Inhalte der Winterrallye – alle Texte, Orte und Aufgaben.
   Aufgabentypen: mc, estimate, number, text, photo, fields, timer, walk
   review:true  -> Lehrkraft sieht die Einreichung im Cockpit und kann Bonus geben oder zurückweisen. */
window.RALLYE = {
  title: "Winterrallye Hamburg",
  sub: "Klasse 10c · 17. Dezember 2026",
  hintCost: 3,
  checkinPoints: 5,
  checkinRadius: 30,        // Meter um den Stationspunkt
  checkinRadiusMax: 50,     // höchstens so weit bei ungenauem GPS
  manualCheckinPenalty: 15, // Abzug, wenn ohne GPS eingecheckt wird
  finaleBonus: 20,
  lkHash: "54b401df6a554a08fb78c862b809f622652d0b5851b9488156c77a4e223e2241", // SHA-256 von "wrhh:<Lehrkraft-Code>"
  meetTime: "12:30",        // offizielle Treffpunkt-Uhrzeit (im Cockpit überschreibbar)
  meet: { name: "Rathausmarkt, vor dem Haupteingang des Rathauses", lat: 53.55045, lng: 9.99265 },
  sentence: ["Grüne", "Weihnachten", "bringen", "weiße", "Ostern", "."],

  places: {
    RM: { name: "Rathausmarkt", detail: "Historischer Weihnachtsmarkt vor dem Rathaus", lat: 53.55045, lng: 9.99265 },
    RH: { name: "Rathaus-Innenhof", detail: "Hygieia-Brunnen, Zugang durch die Rathausdiele", lat: 53.55082, lng: 9.99212 },
    AA: { name: "Alsterarkaden", detail: "Arkadengang an der Kleinen Alster", lat: 53.55132, lng: 9.99128 },
    JS: { name: "Jungfernstieg", detail: "Anleger an der Binnenalster", lat: 53.55272, lng: 9.99262 },
    GH: { name: "Gerhart-Hauptmann-Platz", detail: "Weihnachtsmarkt an der Mönckebergstraße", lat: 53.55098, lng: 9.99852 },
    SP: { name: "St. Petri", detail: "Hauptkirche, Westportal unter dem Turm", lat: 53.55022, lng: 9.99668 },
    DP: { name: "Domplatz", detail: "Hammaburgplatz mit den Leuchtwürfeln", lat: 53.54992, lng: 9.99622 },
    TB: { name: "Trostbrücke", detail: "Brücke über das Nikolaifleet", lat: 53.54772, lng: 9.99168 },
    NI: { name: "Mahnmal St. Nikolai", detail: "Turmruine an der Willy-Brandt-Straße", lat: 53.54738, lng: 9.99038 }
  },

  safety: [
    "Ihr bleibt die ganze Zeit als Gruppe zusammen.",
    "Rote Ampeln gelten auch heute. Keine Punktzahl ist ein Risiko im Straßenverkehr wert.",
    "Keine Fotos, auf denen fremde Menschen erkennbar sind.",
    "Ihr sprecht Fremde nur höflich an und akzeptiert ein Nein.",
    "Bei Problemen: Hilfe-Knopf oben rechts, er schickt eurer Lehrkraft euren Standort."
  ],

  groups: [
    /* ───────────────────────── 1 ───────────────────────── */
    {
      id: 1, key: "redaktion", team: "Redaktion Elbfunk", genre: "Reportage", word: "Grüne",
      color: "#9E2B25",
      teaser: "Ihr produziert in einer Stunde die Weihnachtsreportage für Heiligabend.",
      prolog: [
        "Der Hamburger Lokalsender Elbfunk will an Heiligabend eine Reportage senden: „Drei Minuten Weihnachten in der Innenstadt“. Die Chefredakteurin liegt mit Grippe im Bett, das Material fehlt komplett.",
        "Ihr seid das Ersatzteam. Am Ende braucht die Sendung ein Titelbild, einen echten O-Ton, eine überraschende Zahl, eine Schlagzeile und eine Moderation, die sitzt."
      ],
      route: [
        { place: "RM", chapter: "Der Aufmacher",
          intro: "Jede gute Reportage beginnt mit einem starken Bild und einer Zahl, die hängen bleibt. Ihr steht mitten auf dem Weihnachtsmarkt vor dem Rathaus.",
          outro: "Aufmacher steht. Die Redaktion meldet: „Zahl ist gut, Bild geht in die Vorschau.“",
          tasks: [
            { id: "1a", type: "estimate", title: "Die Zahl zum Einstieg", points: 20,
              prompt: "Für die Anmoderation braucht ihr eine Zahl. Wie hoch ist der Rathausturm? Schätzt zuerst nur mit den Augen und dem Vergleich zu den Häusern ringsum.",
              answer: 112, unit: "m", min: 30, max: 250, step: 1, tol: [[5, 20], [15, 12], [35, 5]],
              hint: "Ein Stockwerk ist etwa 3,5 m hoch. Zählt die Etagen der Fassade und schätzt, wie oft der Turm darüber hinausragt.",
              solution: "Der Turm ist 112 m hoch. Gebaut wurde das Rathaus von 1886 bis 1897." },
            { id: "1b", type: "photo", title: "Das Titelbild", points: 15, review: true,
              prompt: "Fotografiert den Weihnachtsmarkt so, dass das Rathaus und mindestens eine beleuchtete Bude im Bild sind. Kein fremdes Gesicht im Vordergrund.",
              expect: "Rathaus + beleuchtete Bude erkennbar, keine fremden Gesichter." }
          ] },
        { place: "AA", chapter: "Der O-Ton",
          intro: "Unter den weißen Bögen der Alsterarkaden ist es ruhiger. Perfekt für ein kurzes Interview und ein bisschen Hintergrundwissen für den Sprechertext.",
          outro: "Der O-Ton ist im Kasten. Im Schnitt wird er der emotionale Moment der Reportage.",
          tasks: [
            { id: "1c", type: "text", title: "Ein echter O-Ton", points: 15, review: true,
              prompt: "Fragt eine Person in einem Geschäft, an einem Stand oder auf der Straße höflich: „Was gehört für Sie zu Weihnachten in Hamburg unbedingt dazu?“ Stellt euch kurz vor (Schulprojekt, Klasse 10c). Notiert die Antwort so wörtlich wie möglich, ohne Namen.",
              placeholder: "„…“ (Antwort, ohne Namen)",
              expect: "Wörtliches Zitat, kein Name. Bonus für ein besonders gutes Zitat." },
            { id: "1d", type: "mc", title: "Recherche für den Sprechertext", points: 10,
              prompt: "Die Alsterarkaden wurden beim Wiederaufbau nach einer Katastrophe gebaut, die große Teile der Altstadt zerstört hatte. Welche war das?",
              options: ["Der Große Brand von 1842", "Die Sturmflut von 1962", "Die Bombenangriffe von 1943", "Die Cholera-Epidemie von 1892"], correct: 0,
              hint: "Das alte Rathaus fiel derselben Katastrophe zum Opfer. Das neue wurde erst Jahrzehnte später gebaut.",
              solution: "Der Große Brand von 1842. Architekt der Arkaden war Alexis de Chateauneuf, Vorbild war Venedig." }
          ] },
        { place: "JS", chapter: "Live-Schalte",
          intro: "Am Jungfernstieg glitzert die Binnenalster. Jetzt wird es ernst: Die Redaktion will eine Probe der Live-Schalte hören.",
          outro: "Die Probe ist gelaufen. Ein Kollege im Studio sagt: „Noch zwei Ähs weniger, dann ist das sendefähig.“",
          tasks: [
            { id: "1e", type: "timer", title: "60 Sekunden auf Sendung", points: 15, seconds: 60,
              prompt: "Eine Person moderiert 60 Sekunden live vom Jungfernstieg: Wo seid ihr, was seht ihr, was ist besonders? Die anderen zählen jedes „äh“. Startet den Timer, wenn es losgeht.",
              fieldLabel: "Wie viele „äh“ waren es?", fieldType: "number" },
            { id: "1f", type: "photo", title: "Bildstrecke Binnenalster", points: 15, review: true,
              prompt: "Fotografiert die Binnenalster mit etwas Weihnachtlichem im Bild: Lichter, Tanne, Deko. Wählt einen Blickwinkel, den nicht jeder Tourist hat (ganz tief, durch etwas hindurch, Spiegelung).",
              expect: "Alster + weihnachtliches Element, ungewöhnliche Perspektive = Bonus." }
          ] },
        { place: "GH", chapter: "Redaktionsschluss",
          intro: "Letzte Station, Gerhart-Hauptmann-Platz. Die Redaktion braucht einen Faktencheck und die Schlagzeile, bevor der Schnitt beginnt.",
          outro: "Redaktionsschluss! Die Reportage ist fertig. Als Dank gibt die Chefredakteurin euch das erste Wort für den Schlusssatz.",
          tasks: [
            { id: "1g", type: "fields", title: "Faktencheck Kinderpunsch", points: 10, review: true,
              prompt: "Für den Verbraucherteil: Notiert den Preis für einen Kinderpunsch (ohne Pfand) an zwei verschiedenen Ständen.",
              fields: [{ label: "Stand 1 (Preis in €)", type: "number" }, { label: "Stand 2 (Preis in €)", type: "number" }],
              expect: "Zwei plausible Preise." },
            { id: "1h", type: "text", title: "Schlagzeile und Teaser", points: 15, review: true,
              prompt: "Schreibt eine Schlagzeile (höchstens 8 Wörter) und einen Teaser aus zwei Sätzen. Baut die Turmhöhe und euren O-Ton ein.",
              placeholder: "Schlagzeile\n\nTeaser …",
              expect: "Max. 8 Wörter Schlagzeile, 2 Sätze, Zahl + O-Ton verwendet." }
          ] }
      ]
    },

    /* ───────────────────────── 2 ───────────────────────── */
    {
      id: 2, key: "krimi", team: "Ermittlungsteam Stern", genre: "Krimi", word: "Weihnachten",
      color: "#1F4E5F",
      teaser: "Der goldene Stern ist verschwunden. Vier Verdächtige, vier Spuren.",
      prolog: [
        "Fall 24. In der Nacht zum 17. Dezember ist der goldene Stern verschwunden, der jedes Jahr auf der großen Tanne im Rathaus leuchtet. Die Polizei hat Wichtigeres zu tun, also übernehmt ihr.",
        "Es gibt vier Verdächtige: Hinnerk Fock (Budenbesitzer), Dr. Ilse Brandt (Stadtführerin), Kalle Jensen (Fleetschiffer) und Merle Sommer (Lichttechnikerin im Rathaus). Jede gelöste Spur entlastet eine Person. Wer am Ende übrig bleibt, hat den Stern. Alle Personen sind erfunden."
      ],
      suspects: ["Hinnerk Fock", "Dr. Ilse Brandt", "Kalle Jensen", "Merle Sommer"],
      route: [
        { place: "SP", chapter: "Spur 1: Das Portal",
          intro: "Hinnerk Fock behauptet, er habe in der Tatnacht an St. Petri einen Löwen gesehen, „der mich angestarrt hat“. Klingt wirr. Oder doch nicht?",
          outro: "Hinnerk hat nicht gelogen: Der Löwe am Portal starrt wirklich. Ein Küster bestätigt außerdem, dass Hinnerk die ganze Nacht beim Aufbau des Krippenspiels half. Hinnerk Fock ist entlastet.",
          clue: "Entlastet: Hinnerk Fock",
          tasks: [
            { id: "2a", type: "mc", title: "Der Löwe", points: 10,
              prompt: "Sucht am Westportal unter dem Turm den alten Türzieher. Er gilt als ältestes erhaltenes Kunstwerk der Kirche. Was ist darauf zu sehen?",
              options: ["Ein Löwenkopf", "Ein Adler mit Schlüssel", "Ein Hirsch", "Ein Schiff der Hanse"], correct: 0,
              hint: "Hinnerk hat es doch schon gesagt …",
              solution: "Ein Löwenkopf. Der linke Türzieher stammt von 1342." },
            { id: "2b", type: "photo", title: "Spurensicherung", points: 10, review: true,
              prompt: "Macht eine Detailaufnahme des Türziehers für die Akte. So nah, dass man die Gesichtszüge des Löwen erkennt.",
              expect: "Nahaufnahme Löwenkopf-Türzieher." }
          ] },
        { place: "DP", chapter: "Spur 2: Die Leuchtwürfel",
          intro: "Dr. Ilse Brandt sagt, sie habe um Mitternacht eine Gruppe über den Domplatz geführt und „von Säule zu Säule“ erzählt. Auf dem Platz stehen aber gar keine Säulen. Lügt sie?",
          outro: "Die Würfel stehen dort, wo früher die Säulen des Mariendoms standen. Ilse Brandt hat die Wahrheit gesagt, und zwölf Leute aus ihrer Führung bezeugen das. Dr. Ilse Brandt ist entlastet.",
          clue: "Entlastet: Dr. Ilse Brandt",
          tasks: [
            { id: "2c", type: "mc", title: "Was die Würfel markieren", points: 10,
              prompt: "Auf dem Platz stehen große weiße Würfel, die nachts leuchten. Was markieren sie?",
              options: ["Die Säulen des abgerissenen Mariendoms", "Gräber von Hamburger Bürgermeistern", "Die Stände des ersten Weihnachtsmarkts", "Kanonen der alten Stadtmauer"], correct: 0,
              hint: "Der Platz heißt nicht ohne Grund Domplatz. Der Dom wurde 1805 abgerissen.",
              solution: "Sie stehen dort, wo die Säulen des Mariendoms standen. Hier lag auch die Hammaburg, Hamburgs Keimzelle." },
            { id: "2d", type: "photo", title: "Tatort-Rekonstruktion", points: 15, review: true,
              prompt: "Bildet mit euren Händen gemeinsam einen Stern, legt ihn auf einen der Würfel und fotografiert ihn von oben. Nur Hände, keine Gesichter.",
              expect: "Stern aus Händen auf Würfel." }
          ] },
        { place: "TB", chapter: "Spur 3: Die Brücke",
          intro: "Kalle Jensen sagt, er habe die Nacht auf seinem Kahn im Nikolaifleet verbracht, direkt unter der Trostbrücke. Ein echter Fleetschiffer kennt die Brücke wie seine Westentasche. Prüft ihn.",
          outro: "Kalle kennt seine Brücke. Außerdem bestätigen zwei Nachbarn am Fleet, dass er die ganze Nacht an Bord war und um drei Uhr noch Tee gekocht hat. Kalle Jensen ist entlastet.",
          clue: "Entlastet: Kalle Jensen",
          tasks: [
            { id: "2e", type: "text", title: "Die zwei Figuren", points: 15, review: true,
              prompt: "Auf der Trostbrücke stehen zwei Statuen. Wen stellen sie dar? Lest es am Sockel ab und notiert beide Namen.",
              placeholder: "Figur 1 … / Figur 2 …",
              expect: "Ansgar (Missionar, Erzbischof) und Graf Adolf III. von Schauenburg." },
            { id: "2f", type: "mc", title: "Die Kontrollfrage", points: 10,
              prompt: "Kalle sagt: „Die Trostbrücke ist die älteste Verbindung zwischen …“ Wie geht der Satz richtig weiter?",
              options: ["… der Altstadt und der Neustadt.", "… Hamburg und Altona.", "… dem Hafen und der Außenalster.", "… dem Rathaus und der Börse."], correct: 0,
              hint: "Auf der einen Seite stand der Bischof, auf der anderen der Graf. Zwei Stadtteile, zwei Herren.",
              solution: "Die Trostbrücke war die älteste Verbindung zwischen der bischöflichen Altstadt und der gräflichen Neustadt." }
          ] },
        { place: "RH", chapter: "Auflösung im Innenhof",
          intro: "Der Innenhof des Rathauses. Hier steht die große Tanne, und hier hing der Stern. Am Rand des Hygieia-Brunnens liegt ein Kabelbinder mit einem Zettel: „LED 3 defekt. Bis Freitag zurück. M.“",
          outro: "Fall gelöst. Merle Sommer hat den Stern mitgenommen, um die kaputte LED zu reparieren, und vergessen, Bescheid zu sagen. Am Freitag leuchtet er wieder. Als Dank bekommt ihr ein Wort für den Schlusssatz.",
          tasks: [
            { id: "2g", type: "mc", title: "Der Brunnen", points: 10,
              prompt: "Der Hygieia-Brunnen im Innenhof erinnert an eine Katastrophe, nach der Hamburg seine Wasserversorgung grundlegend erneuerte. Welche?",
              options: ["Die Cholera-Epidemie von 1892", "Der Große Brand von 1842", "Die Pest von 1350", "Die Sturmflut von 1962"], correct: 0,
              hint: "Hygieia ist die griechische Göttin der Gesundheit. Es geht um verschmutztes Trinkwasser.",
              solution: "Die Cholera-Epidemie von 1892. Hygieia steht für Gesundheit, die Figuren um sie herum für die Kraft und Reinheit des Wassers." },
            { id: "2h", type: "mc", title: "Wer hat den Stern?", points: 30,
              prompt: "Drei Verdächtige sind entlastet. Lest den Zettel aus der Einleitung noch einmal. Wer hat den Stern?",
              options: ["Hinnerk Fock", "Dr. Ilse Brandt", "Kalle Jensen", "Merle Sommer"], correct: 3,
              hint: "Wer arbeitet mit LEDs, und wer unterschreibt mit M.?",
              solution: "Merle Sommer, die Lichttechnikerin." }
          ] }
      ]
    },

    /* ───────────────────────── 3 ───────────────────────── */
    {
      id: 3, key: "hanse", team: "Handelshaus 1497", genre: "Zeitreise", word: "bringen",
      color: "#8A5A1F",
      teaser: "Lehrlinge eines Hanse-Kaufmanns. 100 Mark, ein Weihnachtsgeschäft.",
      prolog: [
        "Hamburg, Dezember 1497. Ihr seid Lehrlinge im Kontor des Kaufmanns Berend Holste. Er gibt euch 100 Mark Startkapital: „Macht damit bis zum Christfest ein gutes Geschäft. Und vergesst die Armen nicht.“",
        "Eure Route führt von den alten Handelswegen am Nikolaifleet bis zum Jungfernstieg. Ab und zu springt ihr dabei in eine andere Zeit. Berend Holste ist erfunden, die Orte nicht."
      ],
      route: [
        { place: "TB", chapter: "Am Nikolaifleet",
          intro: "Hier legten die Schiffe an, hier wurde gehandelt. Auf der Brücke stehen zwei Männer, die für Hamburgs Anfänge stehen. Euer Herr will wissen, ob ihr sie kennt, und dann wird eingekauft.",
          outro: "Gut gehandelt. Berend Holste nickt zufrieden und schickt euch zur Kirche der Kaufleute.",
          tasks: [
            { id: "3a", type: "mc", title: "Der Einkauf", points: 15,
              prompt: "Am Fleet wird angeboten: Zimt (Fass 40 Mark, Verkauf 70), Salz aus Lüneburg (Fass 30, Verkauf 45), Bier (Fass 20, Verkauf 30). Ihr habt genau 100 Mark. Welcher Einkauf bringt den größten Gewinn?",
              options: ["2 Fass Zimt und 1 Fass Bier", "Je 1 Fass Zimt, Salz und Bier", "5 Fass Bier", "3 Fass Salz"], correct: 0,
              hint: "Rechnet für jede Ware den Gewinn pro Fass aus und prüft, was mit 100 Mark genau aufgeht.",
              solution: "2 Zimt + 1 Bier kosten 100 Mark und bringen 170 Mark, also 70 Mark Gewinn." },
            { id: "3b", type: "text", title: "Die zwei Herren", points: 15, review: true,
              prompt: "Auf der Trostbrücke stehen zwei Statuen. Wen stellen sie dar? Notiert beide Namen vom Sockel und dazu je ein Wort: Wofür steht er?",
              placeholder: "Figur 1 … / Figur 2 …",
              expect: "Ansgar (Kirche, Bischof, Altstadt) und Graf Adolf III. (weltliche Macht, Neustadt)." }
          ] },
        { place: "NI", chapter: "Sprung nach 1943",
          intro: "St. Nikolai war die Kirche der Kaufleute. Ihr springt 446 Jahre nach vorn: Im Sommer 1943 zerstörten Bombenangriffe die Kirche und große Teile Hamburgs. Der Turm blieb als Ruine stehen und ist heute ein Mahnmal.",
          outro: "Zurück im Jahr 1497. Was ihr gesehen habt, nehmt ihr mit.",
          tasks: [
            { id: "3c", type: "estimate", title: "Der Turm", points: 15,
              prompt: "Der Turm war lange einer der höchsten der Welt. Wie hoch ist er?",
              answer: 147, unit: "m", min: 50, max: 250, step: 1, tol: [[5, 15], [15, 10], [35, 4]],
              hint: "Er ist das höchste Bauwerk der Altstadt und überragt den Rathausturm (112 m) deutlich.",
              solution: "147 m. Die Aussichtsplattform liegt auf 76 m." },
            { id: "3d", type: "text", title: "Was Händler wissen sollten", points: 15, review: true,
              prompt: "Seht euch die Ruine eine Minute lang an. Dann: Was sollten Kaufleute und Städte, die vom Handel mit anderen Ländern leben, aus dem Krieg lernen? Zwei Sätze.",
              expect: "Ernsthafte Auseinandersetzung, Bezug Handel/Frieden." }
          ] },
        { place: "AA", chapter: "Die Abrechnung",
          intro: "An den Arkaden am Wasser sitzen heute feine Geschäfte. Euer Herr will Rechenschaft über das Geschäft am Fleet.",
          outro: "Die Rechnung stimmt. Holste zählt die Gabe für das Armenhaus ab und lässt euch noch einen letzten Botengang machen.",
          tasks: [
            { id: "3e", type: "number", title: "Die Weihnachtsgabe", points: 15,
              prompt: "Ihr habt mit 2 Fass Zimt und 1 Fass Bier 70 Mark Gewinn gemacht. Ein Drittel des Gewinns geht zu Weihnachten an das Armenhaus. Wie viele Mark sind das, auf ganze Mark gerundet?",
              answer: 23, tolAbs: 0, unit: "Mark",
              hint: "70 geteilt durch 3.",
              solution: "70 : 3 = 23,33, also 23 Mark." },
            { id: "3f", type: "photo", title: "Der Bilderrahmen", points: 10, review: true,
              prompt: "Fotografiert durch einen der weißen Bögen so, dass der Bogen wie ein Rahmen für das Rathaus oder das Wasser wirkt.",
              expect: "Bogen rahmt das Motiv." }
          ] },
        { place: "JS", chapter: "Ankunft in der Gegenwart",
          intro: "Am Jungfernstieg landet ihr endgültig in der Gegenwart. Berend Holste kommt mit, zumindest in Gedanken.",
          outro: "Der Handel ist abgeschlossen. Berend Holste verabschiedet sich und vertraut euch ein Wort für den Schlusssatz an.",
          tasks: [
            { id: "3g", type: "mc", title: "Der Name", points: 10,
              prompt: "Warum heißt der Jungfernstieg so?",
              options: ["Hier gingen sonntags junge, unverheiratete Frauen mit ihren Familien spazieren.", "Hier stand ein Kloster für Jungfrauen.", "Ein Kaufmann namens Jungfer ließ ihn bauen.", "Hier wurden neue Schiffe zum ersten Mal zu Wasser gelassen."], correct: 0,
              hint: "„Stieg“ ist ein Weg. Und wer ist mit „Jungfern“ gemeint?",
              solution: "Der Weg war ein beliebter Sonntagsspaziergang, auf dem Familien ihre unverheirateten Töchter („Jungfern“) ausführten." },
            { id: "3h", type: "text", title: "Ein Kaufmann von 1497 heute", points: 15, review: true,
              prompt: "Berend Holste steht plötzlich heute am Jungfernstieg. Nennt drei Dinge, die ihn völlig verblüffen würden, und eines, das ihm bekannt vorkäme.",
              expect: "3 + 1 Beobachtungen, möglichst vor Ort gesehen." }
          ] }
      ]
    },

    /* ───────────────────────── 4 ───────────────────────── */
    {
      id: 4, key: "lichter", team: "Lichtträger", genre: "Erinnern", word: "weiße",
      color: "#5B4B8A",
      teaser: "Vier Orte, an denen Hamburg Krisen erlebt hat. Ihr sammelt Lichter.",
      prolog: [
        "Weihnachten liegt in der dunkelsten Zeit des Jahres, und es ist ein Fest des Lichts. Eure Route führt zu Orten, an denen Hamburg Seuche, Teilung und Krieg erlebt hat.",
        "An jeder Station sammelt ihr ein Licht: einen Gedanken, ein Bild oder eine Idee. Am Ende tragt ihr sie zum Treffpunkt."
      ],
      route: [
        { place: "RH", chapter: "Licht nach der Seuche",
          intro: "Im Innenhof des Rathauses steht der Hygieia-Brunnen. 1892 starben in Hamburg in wenigen Wochen rund 8.600 Menschen an der Cholera, weil das Trinkwasser ungefiltert aus der Elbe kam.",
          outro: "Erstes Licht gesammelt: Wissen schützt Leben.",
          tasks: [
            { id: "4a", type: "mc", title: "Die Göttin", points: 10,
              prompt: "Hygieia, die Figur oben auf dem Brunnen, ist eine griechische Göttin. Wofür steht sie?",
              options: ["Gesundheit", "Handel", "Seefahrt", "Gerechtigkeit"], correct: 0,
              hint: "Ihr Name steckt in einem Wort, das ihr vom Händewaschen kennt.",
              solution: "Gesundheit (Hygiene). Der Brunnen erinnert an die Cholera von 1892." },
            { id: "4b", type: "text", title: "Wasser heute", points: 15, review: true,
              prompt: "Schaut euch die Figuren am Brunnen genau an. Beschreibt eine davon in einem Satz. Und: Wo auf der Welt ist sauberes Wasser heute noch nicht selbstverständlich, und was folgt daraus? Ein Satz.",
              expect: "Genaue Beobachtung + sachlicher Gegenwartsbezug." }
          ] },
        { place: "TB", chapter: "Brücken bauen",
          intro: "Die Trostbrücke verband früher zwei Stadtteile mit zwei verschiedenen Herren: die Altstadt des Bischofs und die Neustadt des Grafen. Ohne Brücke kein Miteinander.",
          outro: "Zweites Licht gesammelt: Wer Brücken baut, lässt niemanden allein.",
          tasks: [
            { id: "4c", type: "text", title: "Die zwei Figuren", points: 10, review: true,
              prompt: "Lest die Namen der beiden Statuen auf der Brücke ab und notiert sie.",
              placeholder: "Figur 1 … / Figur 2 …",
              expect: "Ansgar und Graf Adolf III." },
            { id: "4d", type: "fields", title: "Drei kleine Brücken", points: 15, review: true,
              prompt: "Wer ist an Weihnachten oft allein? Denkt an Menschen aus eurem Umfeld, ohne Namen (z. B. „die ältere Nachbarin aus dem 3. Stock“). Notiert drei Menschen und je eine kleine Geste, die ihr wirklich machen könntet.",
              fields: [{ label: "Person und Geste 1" }, { label: "Person und Geste 2" }, { label: "Person und Geste 3" }],
              expect: "Konkrete, machbare Gesten, keine Namen." }
          ] },
        { place: "NI", chapter: "Das Mahnmal",
          intro: "St. Nikolai wurde im Sommer 1943 bei den Luftangriffen der „Operation Gomorrha“ zerstört. In diesen Nächten starben in Hamburg über 30.000 Menschen. Der Turm blieb als Mahnmal gegen Krieg und Gewalt stehen.",
          outro: "Drittes Licht gesammelt: Erinnern heißt, nicht wegzusehen.",
          tasks: [
            { id: "4e", type: "timer", title: "Eine Minute", points: 15, seconds: 60,
              prompt: "Stellt euch vor die Ruine. Eine Minute lang spricht niemand, und niemand schaut aufs Handy außer der Person, die den Timer hält. Danach notiert jede und jeder ein Wort, das hängen geblieben ist.",
              fieldLabel: "Eure Wörter", fieldType: "text", review: true,
              expect: "Ein Wort pro Person." },
            { id: "4f", type: "estimate", title: "Der Turm", points: 10,
              prompt: "Wie hoch ist der Turm der Ruine?",
              answer: 147, unit: "m", min: 50, max: 250, step: 1, tol: [[5, 10], [15, 7], [35, 3]],
              hint: "Er ist das höchste Bauwerk der Altstadt, deutlich höher als der Rathausturm (112 m).",
              solution: "147 m. Mit dem Panoramalift kommt man auf 76 m Höhe." }
          ] },
        { place: "SP", chapter: "Das Licht weitergeben",
          intro: "St. Petri ist die älteste Pfarrkirche Hamburgs. Seit über 800 Jahren kommen hier Menschen zusammen, auch in den dunkelsten Zeiten der Stadt.",
          outro: "Viertes Licht gesammelt. Ihr tragt alle vier zum Treffpunkt und bekommt dafür ein Wort für den Schlusssatz.",
          tasks: [
            { id: "4g", type: "mc", title: "Wie alt?", points: 10,
              prompt: "Wann wird St. Petri zum ersten Mal in einer Urkunde erwähnt?",
              options: ["1195", "1342", "1529", "1842"], correct: 0,
              hint: "Über 800 Jahre, steht in der Einleitung.",
              solution: "1195. Das heutige Gebäude entstand nach dem Großen Brand von 1842 neu." },
            { id: "4h", type: "photo", title: "Ein Licht", points: 15, review: true,
              prompt: "Fotografiert ein Licht, das für euch Hoffnung zeigt, drinnen oder draußen. Wer möchte, kann in der Kirche eine Kerze anzünden, das ist freiwillig. Schreibt in die Bildunterschrift, warum ihr dieses Licht gewählt habt.",
              caption: true,
              expect: "Foto + kurze Begründung." }
          ] }
      ]
    },

    /* ───────────────────────── 5 ───────────────────────── */
    {
      id: 5, key: "schlitten", team: "Flugsicherung Nord", genre: "Mathe & Physik", word: "Ostern",
      color: "#2F5D3A",
      teaser: "Das Schlitten-Navi ist ausgefallen. Ihr vermesst die Altstadt.",
      prolog: [
        "Notfall bei der Flugsicherung Nord: Das Navigationssystem des Weihnachtsschlittens ist ausgefallen. Für den Probeflug über Hamburg fehlen Messwerte: Schrittlängen, Höhen, Winkel.",
        "Ihr seid das Vermessungsteam. Taschenrechner erlaubt, Rennen verboten."
      ],
      route: [
        { place: "JS", chapter: "Startbahn Binnenalster",
          intro: "Erst wird das Messgerät geeicht, und das Messgerät seid ihr. Ihr bestimmt eure Schrittlänge mit GPS.",
          outro: "Messgerät geeicht. Weiter zum ersten Hindernis auf der Flugroute.",
          tasks: [
            { id: "5a", type: "walk", title: "Schrittlänge eichen", points: 15, target: 40,
              prompt: "Startet die Messung. Eine Person geht dann ganz normal geradeaus (Gehweg, nicht auf die Straße!), bis die App 40 Meter anzeigt. Die anderen zählen die Schritte.",
              fieldLabel: "Wie viele Schritte?" },
            { id: "5b", type: "photo", title: "Die Landebahn", points: 10, review: true,
              prompt: "Fotografiert die Binnenalster so, dass eine Lichterreihe oder Spiegelung im Wasser wie eine Landebahn aussieht.",
              expect: "Lichter/Spiegelung als Landebahn." }
          ] },
        { place: "RM", chapter: "Hindernis Rathausturm",
          intro: "Der Rathausturm ist das erste Hindernis auf der Flugroute. Der Schlitten soll vom Rathausturm zur Turmspitze von St. Petri gleiten.",
          outro: "Steigung berechnet. Die Flugsicherung gibt das erste Teilstück frei.",
          tasks: [
            { id: "5c", type: "estimate", title: "Höhe schätzen", points: 15,
              prompt: "Schätzt die Höhe des Rathausturms. Tipp: Zählt die Stockwerke der Fassade oder nutzt die Daumenmethode mit eurer Schrittlänge.",
              answer: 112, unit: "m", min: 30, max: 250, step: 1, tol: [[5, 15], [15, 10], [35, 4]],
              hint: "Ein Stockwerk ist etwa 3,5 m hoch.",
              solution: "112 m." },
            { id: "5d", type: "number", title: "Der Steigungswinkel", points: 20,
              prompt: "Der Schlitten startet an der Spitze des Rathausturms (112 m) und fliegt geradlinig zur Spitze von St. Petri (132 m). Die waagerechte Entfernung beträgt 320 m. Unter welchem Winkel steigt er? Angabe in Grad, eine Nachkommastelle.",
              answer: 3.6, tolAbs: 0.2, unit: "°",
              hint: "Höhenunterschied und waagerechte Strecke bilden ein rechtwinkliges Dreieck: tan(α) = Gegenkathete / Ankathete.",
              solution: "tan(α) = 20 / 320, also α ≈ 3,6°." }
          ] },
        { place: "SP", chapter: "Turmspitze St. Petri",
          intro: "St. Petri ist mit 132 m die Spitze der Gleitstrecke. Für die Flugsicherung zählt jedes Detail, auch die Treppe im Turm.",
          outro: "Turm vermessen. Letztes Teilstück: der Landeplatz.",
          tasks: [
            { id: "5e", type: "number", title: "Die Treppe", points: 15,
              prompt: "Im Turm führen 544 Stufen zur Aussicht in 123 m Höhe. Wie hoch ist eine Stufe im Durchschnitt? Angabe in Zentimetern, eine Nachkommastelle.",
              answer: 22.6, tolAbs: 0.3, unit: "cm",
              hint: "Höhe in cm durch Anzahl der Stufen.",
              solution: "12.300 cm : 544 ≈ 22,6 cm." },
            { id: "5f", type: "photo", title: "Diagonale", points: 10, review: true,
              prompt: "Fotografiert den Turm von unten so, dass er genau von einer Bildecke in die gegenüberliegende verläuft.",
              expect: "Turm liegt auf der Bilddiagonale." }
          ] },
        { place: "GH", chapter: "Landeplatz Weihnachtsmarkt",
          intro: "Der Schlitten landet auf dem Weihnachtsmarkt am Gerhart-Hauptmann-Platz. Für die Energiebilanz braucht die Flugsicherung noch eine letzte Schätzung.",
          outro: "Landung genehmigt. Die Flugsicherung bedankt sich mit einem Wort für den Schlusssatz.",
          tasks: [
            { id: "5g", type: "text", title: "Fermi-Frage: Lichter", points: 20, review: true,
              prompt: "Wie viele Lichter (Lämpchen, LEDs) hängen ungefähr auf diesem Weihnachtsmarkt? Zählt an einem Stand, schätzt die Zahl der Stände und rechnet hoch. Schreibt euren Rechenweg und das Ergebnis auf.",
              placeholder: "Pro Stand … × Stände … = …",
              expect: "Nachvollziehbarer Rechenweg zählt mehr als das Ergebnis." },
            { id: "5h", type: "fields", title: "Eure Schrittlänge", points: 10, review: true,
              prompt: "Messt mit eurer Schrittlänge von Station 1 die Länge einer Budenreihe hier auf dem Markt. Wie viele Schritte, wie viele Meter?",
              fields: [{ label: "Schritte", type: "number" }, { label: "Meter (gerechnet)", type: "number" }],
              expect: "Meter = Schritte × Schrittlänge." }
          ] }
      ]
    },

    /* ───────────────────────── 6 ───────────────────────── */
    {
      id: 6, key: "mistletoe", team: "Mission Mistletoe", genre: "English", word: ".",
      color: "#7A3B5C",
      teaser: "Ein englischer Christmas Guide für eine Austauschschülerin aus Dublin.",
      prolog: [
        "Emily, 17, Austauschschülerin aus Dublin, kommt am 23. Dezember nach Hamburg und hat genau einen Nachmittag in der Innenstadt.",
        "Ihr schreibt ihr einen Christmas Guide auf Englisch: Essen, Orte, Geschichte, Tipps. Alles, was ihr schreibt, schreibt ihr auf Englisch. Emily ist erfunden."
      ],
      route: [
        { place: "GH", chapter: "Food first",
          intro: "Emily's first message: „I'm starving. What do I eat at a German Christmas market?“",
          outro: "Emily replies: „Sounds amazing. Can't wait!“",
          tasks: [
            { id: "6a", type: "text", title: "Describe a market food", points: 15, review: true,
              prompt: "Pick one food or drink you can buy here (e.g. Bratwurst, Schmalzkuchen, Kinderpunsch). Describe it in 2–3 English sentences: what it is, how it tastes, how much it costs.",
              placeholder: "In English, please …",
              expect: "2–3 correct English sentences, price included." },
            { id: "6b", type: "mc", title: "Explain Glühwein", points: 10,
              prompt: "Emily asks what „Glühwein“ is. Which English term is correct?",
              options: ["mulled wine", "glowing wine", "hot punch beer", "fire wine"], correct: 0,
              hint: "Warm, spiced, and popular in the UK and Ireland, too.",
              solution: "Mulled wine." }
          ] },
        { place: "SP", chapter: "Church visit",
          intro: "Emily wants to see a real Hamburg church. St. Petri is the oldest parish church of the city.",
          outro: "Emily: „Oldest church in Hamburg? Adding it to my list.“",
          tasks: [
            { id: "6c", type: "mc", title: "Grammar check", points: 10,
              prompt: "Which sentence for the guide is correct?",
              options: ["The church was first mentioned in 1195.", "The church has been first mentioned in 1195.", "The church is first mentioned since 1195.", "The church was first mention in 1195."], correct: 0,
              hint: "A finished event at a specific time in the past: simple past.",
              solution: "„The church was first mentioned in 1195.“ – simple past for a fixed time in the past." },
            { id: "6d", type: "text", title: "Is it okay to go in?", points: 10, review: true,
              prompt: "Emily asks: „Can I just walk into the church? Is there anything I should know?“ Write a short, polite answer with two tips on how to behave inside.",
              placeholder: "Sure! …",
              expect: "Polite tone, 2 sensible tips." }
          ] },
        { place: "DP", chapter: "Where Hamburg began",
          intro: "Auf diesem Platz stand um das Jahr 800 die Hammaburg, die Burg, die der Stadt ihren Namen gab. Später stand hier der Mariendom, der 1805 abgerissen wurde. Die weißen Würfel zeigen, wo seine Säulen standen.",
          outro: "Emily: „So that's where the name comes from. Cool.“",
          tasks: [
            { id: "6e", type: "text", title: "Birthplace of Hamburg", points: 15, review: true,
              prompt: "Explain to Emily in two English sentences why this square is called the birthplace of Hamburg.",
              placeholder: "This square …",
              expect: "Hammaburg ~800, name of the city; cathedral demolished 1805. Correct English." },
            { id: "6f", type: "photo", title: "Post for Emily", points: 15, review: true,
              prompt: "Take a photo that shows „Hamburg history“ and write an English caption (max. 15 words), Instagram style.",
              caption: true,
              expect: "Fitting photo, caption ≤ 15 words in English." }
          ] },
        { place: "RM", chapter: "Big finish",
          intro: "The main Christmas market in front of the Rathaus. Emily wants to know what real visitors think, and one practical detail.",
          outro: "The guide is finished. Emily sends a heart and the full stop for your final sentence.",
          tasks: [
            { id: "6g", type: "text", title: "Ask a visitor", points: 20, review: true,
              prompt: "Find a visitor who speaks English. Ask politely: „Excuse me, we're doing a school project. What do you like most about Hamburg at Christmas?“ Write down the answer (no names) and where the person is from.",
              placeholder: "Answer … / from …",
              expect: "Real quote in English, origin, no name." },
            { id: "6h", type: "mc", title: "The flying Santa", points: 10,
              prompt: "Every day, Santa „flies“ over this market on a sleigh. When should Emily be here?",
              options: ["At 4, 6 and 8 pm", "At noon only", "Every hour on the hour", "Only on Christmas Eve"], correct: 0,
              hint: "Three times a day, always in the dark.",
              solution: "Daily at 4, 6 and 8 pm (16, 18, 20 Uhr)." }
          ] }
      ]
    }
  ]
};
