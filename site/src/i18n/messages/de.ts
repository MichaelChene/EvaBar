import type { SiteMessages } from "../types";

export const de: SiteMessages = {
  common: {
    operatingSystem: "macOS 13 oder neuer",
    skipToContent: "Zum Inhalt springen",
    homeLabel: "EvaBar-Startseite",
    mainNavLabel: "Hauptnavigation",
    footerNavLabel: "Fußzeilennavigation",
    languageMenuLabel: "Sprache ändern",
    languageMenuTitle: "Sprache",
    nav: {
      preview: "Vorschau",
      features: "Funktionen",
      quickStart: "Erste Schritte",
      resources: "Ratgeber",
      github: "GitHub",
    },
    footer: {
      productHeading: "Produkt",
      guidesHeading: "Ratgeber & Vergleiche",
      projectHeading: "Projekt",
      home: "Startseite",
      download: "Download",
      releases: "Versionen",
      issues: "Probleme",
      license: "MIT-Lizenz",
    },
    breadcrumbLabel: "Brotkrümelnavigation",
    breadcrumbHome: "Startseite",
    breadcrumbResources: "Ratgeber",
    articleBack: "Ratgeber",
    updatedOn: "Aktualisiert: {date}",
    relatedPages: "Verwandte Seiten",
    downloadEvaBar: "EvaBar herunterladen",
    onThisPage: "Auf dieser Seite",
    author: "Michael Chene",
    shareImageAlt: "EvaBar für Mac mit der schwebenden Rechnerleiste über dem Schreibtisch",
    screenshotAlt: "Der schwebende Rechner von EvaBar im Liquid-Glass-Erscheinungsbild",
  },
  home: {
    title: "EvaBar — Kostenloser Mac-Menüleisten-Rechner",
    description:
      "EvaBar (ehemals CalcBar2) ist ein kostenloser Open-Source-Menüleisten-Rechner für Mac. Per Kurzbefehl öffnen und Ergebnis mit Return kopieren.",
    eyebrow: "Rechnen. Im Flow bleiben.",
    heading: "Menüleisten-Rechner",
    headingAccent: "für den Mac.",
    lead: "EvaBar, früher CalcBar2, ist kostenlos und Open Source. Öffne den schwebenden Rechner mit einem globalen Kurzbefehl, gib einen Ausdruck ein und drücke Return, um das Ergebnis zu kopieren.",
    downloadForMac: "Für Mac herunterladen",
    viewMacDownloads: "Mac-Downloads ansehen",
    releaseNotes: "Versionshinweise",
    universal: "Universal",
    universalArchitecture: "Apple Silicon und Intel",
    appleSilicon: "Apple Silicon",
    appleSiliconArchitecture: "ARM64",
    intel: "Intel",
    intelArchitecture: "x86_64",
    unavailable: "Nicht verfügbar",
    requirementsMacOS: "macOS 13+",
    chipAppleSilicon: "Apple Silicon",
    chipIntel: "Intel",
    chipJoin: " und ",
    betaDownloads: "Beta-Downloads",
    betaNote: "werden ohne Apple-Developer-ID-Signatur oder Notarisierung verteilt.",
    howToOpenBeta: "So öffnest du die Beta",
    previewNote: "In EvaBar ist Liquid Glass ab macOS 26 verfügbar. {link}",
    appearanceSettings: "Einstellungen für das Erscheinungsbild",
    preview: {
      figureLabel: "Interaktive EvaBar-Vorschau",
      panelAlt: "Schwebender EvaBar-Rechner für Mac ({appearance}): {expression} = {result}",
      appearanceGroup: "Erscheinungsbild der Vorschau",
      examplesGroup: "Rechenbeispiele",
      tryExample: "Beispiel ausprobieren",
      copyResult: "Ergebnis kopieren",
      copied: "Kopiert!",
      clipboardUnavailable: "Zwischenablage nicht verfügbar",
      expressionResult: "Ergebnis des Ausdrucks",
      appearances: {
        liquidGlass: "Liquid Glass",
        classic: "Klassisch",
      },
      examples: {
        splitBill: "Rechnung teilen",
        useFunction: "Funktion verwenden",
        planBudget: "Budget planen",
      },
    },
    features: {
      eyebrow: "Funktionen",
      heading: "Eine kleine Leiste, die viel kann.",
      items: [
        {
          heading: "Immer nur einen Kurzbefehl entfernt",
          description: "Öffne die schwebende Leiste aus jeder App, gib deinen Ausdruck ein und drücke Return, um das Ergebnis zu kopieren.",
        },
        {
          heading: "Bleibt im Blick",
          description:
            "Klicke auf das Schloss, damit EvaBar über deinem Arbeitsbereich bleibt. Ohne Schloss schließt sich die Leiste bei einem Klick außerhalb.",
        },
        {
          heading: "Zahlen nach deinen Wünschen",
          description:
            "Lege die Dezimalstellen sowie Dezimal- und Gruppentrennzeichen in den Einstellungen fest.",
        },
      ],
      detailsLink: "Alle Funktionen und Einstellungen ansehen",
    },
    quickStart: {
      eyebrow: "Erste Schritte",
      heading: "Ein Kurzbefehl.",
      headingAccent: "Jeder Arbeitsbereich.",
      shortcutLabel: "Control, Shift, Leertaste",
      spaceKey: "Leertaste",
      steps: [
        {
          heading: "EvaBar installieren",
          body: "Entpacke den Download und verschiebe die App in deinen Programme-Ordner.",
        },
        {
          heading: "Leiste öffnen",
          body: "Klicke in der Menüleiste auf EvaBar oder drücke Control–Shift–Leertaste.",
        },
        {
          heading: "Eingeben und kopieren",
          body: "Gib eine Rechnung ein und drücke Return, um das Ergebnis zu kopieren.",
        },
      ],
      betaAside: "Wenn macOS die Beta blockiert, findest du hier die {link}.",
      betaLink: "Anleitung für den ersten Start",
    },
    faq: {
      heading: "Häufige Fragen",
      macsQuestion: "Auf welchen Macs läuft EvaBar?",
      macsAnswer: "EvaBar erfordert macOS 13 oder neuer.",
      downloadsFor: "Downloads gibt es für Macs mit {chips}.",
      macsFallback: "Die {link} nennen die unterstützten Mac-Modelle.",
      freeOfflineQuestion: "Ist EvaBar kostenlos, Open Source und offline nutzbar?",
      freeOfflineAnswer:
        "Ja. EvaBar ist unter der MIT-Lizenz kostenlos und Open Source, läuft vollständig offline auf deinem Mac und sammelt keine Telemetriedaten.",
      alwaysOnTopQuestion: "Kann EvaBar immer über anderen Fenstern bleiben?",
      alwaysOnTopAnswer:
        "Ja. Klicke auf das Schloss, um den schwebenden Rechner über Tabellen, Editoren oder Browsern anzuheften. Mehr dazu im <a href=\"/guides/floating-calculator/\">Ratgeber zum schwebenden Rechner</a>.",
      precisionQuestion: "Wie geht EvaBar mit großen Zahlen und Dezimalpräzision um?",
      precisionAnswer:
        "EvaBar nutzt exakte Dezimalarithmetik für Ganzzahlen und endliche Dezimalzahlen und vermeidet Rundungsfehler wie <code>0.1 + 0.2</code> oder über <code>2^53</code>. Formate lassen sich in den <a href=\"/features/#result-format\">Einstellungen</a> festlegen.",
      expressionsQuestion: "Wie schreibe ich Ausdrücke?",
      expressionsAnswer:
        "Verwende einen Punkt für Dezimalzahlen, Kommas zwischen Funktionsargumenten und Bogenmaß für Trigonometrie. Probiere <code>avg(12,18,24)</code> oder <code>sin(pi / 2)</code> aus. Öffne das <strong>f</strong>-Panel oder die <a href=\"/guides/calculator-expressions/\">Ausdrucksreferenz</a>.",
      languagesQuestion: "Welche Sprachen sind verfügbar?",
      languagesAnswer: "EvaBar folgt standardmäßig deiner Systemsprache. Wähle in den Einstellungen {languages}.",
      languagesList:
        "Englisch, vereinfachtes Chinesisch, traditionelles Chinesisch, Japanisch, Koreanisch, Deutsch, Französisch, Spanisch, brasilianisches Portugiesisch oder Italienisch",
    },
    resources: {
      heading: "Ratgeber und Vergleiche",
    },
  },
  features: {
    title: "EvaBar-Funktionen — Menüleistensymbol, Kurzbefehl und mehr",
    heading: "Funktionen und Einstellungen von EvaBar",
    description:
      "Schalte Liquid Glass um, ändere oder blende das Menüleistensymbol aus und konfiguriere Kurzbefehle sowie Zahlenformate in EvaBar.",
    toc: {
      appearance: "Erscheinungsbild",
      menuBarIcon: "Menüleistensymbol",
      globalShortcut: "Globaler Kurzbefehl",
      calculatorPanel: "Schwebender Rechner",
      resultFormat: "Ergebnisformat",
      startupAndLanguage: "Start und Sprache",
    },
    appearance: {
      heading: "Liquid Glass und klassisches Erscheinungsbild",
      paragraphs: [
        "Unter macOS 26 und neuer verwendet EvaBar standardmäßig Liquid Glass für den schwebenden Rechner, seine Symbolleiste und Bedienelemente wie Schalter und Dropdownmenüs. Um das Erscheinungsbild zu ändern, öffne <strong>… → Einstellungen → Erscheinungsbild</strong> und verwende den Schalter <strong>Liquid Glass</strong> unter <strong>Menüleistensymbol ausblenden</strong>.",
        "Das klassische Erscheinungsbild nutzt Milchglas, um das Hintergrundbild hinter dem schwebenden Rechner weichzuzeichnen. Frühere unterstützte macOS-Versionen verwenden standardmäßig dieses Erscheinungsbild. <a href=\"/#preview\">Vergleiche beide Erscheinungsbilder in der Desktop-Vorschau</a>.",
      ],
    },
    menuBarIcon: {
      heading: "Menüleistensymbol ändern oder ausblenden",
      intro:
        "Klicke in der macOS-Menüleiste auf das EvaBar-Symbol, um den Rechner zu öffnen. Ein weiterer Klick schließt das Panel. Das Standardsymbol ist <strong>f</strong>. Um es zu ändern, öffne <strong>… → Einstellungen → Erscheinungsbild → Menüleistensymbol</strong> und wähle ein Symbol aus. Die Menüleiste wird sofort aktualisiert.",
      iconGridLabel: "Verfügbare Menüleistensymbole",
      iconLabels: {
        brandMark: "EvaBar (f)",
        plusMinus: "Plusminus",
        percent: "Prozent",
        numberSign: "Raute",
        division: "Division",
        equals: "Gleich",
        notEqual: "Ungleich",
        pi: "Kreiszahl Pi",
        summation: "Summe",
        squareRoot: "Quadratwurzel",
      },
      afterGrid:
        "Aktiviere <strong>Menüleistensymbol ausblenden</strong>, um das Symbol aus der Menüleiste zu entfernen. Öffne den Rechner über deinen festgelegten Kurzbefehl. Ist der Kurzbefehl deaktiviert, starte die App erneut aus dem Ordner „Programme“. Deaktiviere dieselbe Einstellung, um das Symbol wieder anzuzeigen.",
    },
    globalShortcut: {
      heading: "Globalen Kurzbefehl für den Rechner festlegen",
      body: "Standardmäßig ist <kbd>Control–Shift–Leertaste</kbd> eingestellt. Klicke unter <strong>… → Einstellungen → Globaler Kurzbefehl</strong> auf den Kurzbefehl und drücke eine Kombination mit <kbd>Control</kbd>, <kbd>Option</kbd> oder <kbd>Command</kbd>. Mit <kbd>Esc</kbd> brichst du die Aufzeichnung ab. Über das <strong>×</strong> neben dem Kurzbefehl deaktivierst du ihn; alternativ klickst du bei gedrückter Control-Taste auf das Kurzbefehlfeld und wählst <strong>Standardkurzbefehl wiederherstellen</strong>.",
    },
    calculatorPanel: {
      heading: "Anheften, rechnen und kopieren",
      items: [
        "<strong>Schwebendes Panel.</strong> Klicke auf das Schloss, damit der Rechner sichtbar bleibt, während du in einem anderen Fenster arbeitest. Ohne Schloss schließt er sich bei einem Klick außerhalb.",
        "<strong>Live-Ausdrücke.</strong> Gib eine vollständige Rechnung ein und sieh das Ergebnis, während du sie bearbeitest. Nutze Grundrechenarten, Potenzen, Mittelwerte, Rundung, Logarithmen und Trigonometrie. Die Schaltfläche <strong>f</strong> im Panel öffnet die Funktionsreferenz.",
        "<strong>Zwischenablage.</strong> Drücke <kbd>Return</kbd>, während du einen Ausdruck bearbeitest, oder klicke auf die Kopierschaltfläche. Wenn der Rechner fokussiert ist und kein Ausdruckstext ausgewählt ist, kopiert auch <kbd>Command–C</kbd> das Ergebnis.",
      ],
      link: "Rechenausdrücke und Funktionen ausprobieren",
      linkSuffix: ".",
    },
    resultFormat: {
      heading: "Dezimalstellen und Trennzeichen wählen",
      body: "Bei <strong>Dezimalstellen</strong> kannst du 0 bis 15 wählen, standardmäßig sind es 10. Wähle einen Punkt oder ein Komma als Dezimaltrennzeichen und ein Komma, einen Punkt oder kein Gruppentrennzeichen. Diese Einstellungen gelten für angezeigte und kopierte Ergebnisse. Dezimalzahlen in Ausdrücken gibst du immer mit einem Punkt ein.",
    },
    startupAndLanguage: {
      heading: "Bei Anmeldung öffnen und Sprache wählen",
      paragraphs: [
        "Aktiviere <strong>Bei Anmeldung öffnen</strong>, damit EvaBar beim Anmelden bereitsteht. Fragt macOS nach einer Bestätigung, öffne die entsprechende Einstellung über <strong>In Systemeinstellungen erlauben</strong>.",
        "EvaBar folgt standardmäßig deiner Systemsprache. Wähle unter <strong>Sprache</strong> Englisch, vereinfachtes Chinesisch, traditionelles Chinesisch, Japanisch, Koreanisch, Deutsch, Französisch, Spanisch, brasilianisches Portugiesisch oder Italienisch.",
      ],
    },
  },
  articles: {
    calcbar: {
      title: "CalcBar 1.6 Alternative für Mac — EvaBar",
      heading: "CalcBar 1.6 vs. EvaBar",
      description:
        "Vergleiche CalcBar 1.6 und EvaBar bei Preis, macOS-Kompatibilität, Präzision großer Zahlen, langen Ergebnissen, Sprachen und Liquid Glass.",
      body: `Wenn du CalcBar 1.6 für schnelle Berechnungen bei der Arbeit nutzt, wird dir EvaBar vertraut vorkommen. Beide Apps öffnen einen Rechner per Kurzbefehl, erlauben vollständige Ausdrücke und heften das Panel über anderen Fenstern an. Wenn du ein macOS-Upgrade planst, prüfe zuerst, welche Builds dein Mac ausführen kann.

## Die wichtigsten Unterschiede

| Thema | CalcBar 1.6 | EvaBar |
| --- | --- | --- |
| Preis und Vertrieb | Früher im Mac App Store verkauft | Kostenlose Downloads über GitHub Releases, Quellcode unter der MIT-Lizenz |
| Mindestversion von macOS | macOS 11.1 | macOS 13 |
| Apple Silicon | Intel-Build über Rosetta auf unterstützten macOS-Versionen bis einschließlich macOS 27 | Nativer Download für Apple Silicon (<code>arm64</code>) |
| Präzision bei großen Zahlen | Gibt Ergebnisse mit doppelter Genauigkeit aus, wodurch große Ganzzahlen gerundet werden können. | Behält die Ziffern großer Ganzzahlen in der Dezimalarithmetik bei. <code>9007199254740992 + 1</code> ergibt mit Komma als Gruppentrennzeichen <strong>9,007,199,254,740,993</strong>. |
| Lange Ergebnisse | Das Ergebnisfeld schneidet Text ab, der breiter ist als das Feld. | Das Panel vergrößert sich und bricht das Ergebnis auf so viele Zeilen um, wie nötig. |
| Sprachen der Benutzeroberfläche | Englisch im archivierten Eintrag. | Folgt standardmäßig der Systemsprache. Wähle in den Einstellungen aus <a href="/features/#startup-and-language">10 Sprachen der Benutzeroberfläche</a>. |
| Erscheinungsbild | Ursprüngliches Panel-Erscheinungsbild. | Wechsle unter macOS 26 und neuer zwischen <a href="/features/#appearance">nativem Liquid Glass und klassischem Milchglas</a>. Frühere unterstützte Versionen verwenden klassisches Milchglas. |

<p class="resource-source">Kompatibilität und Ergebnisverhalten basieren auf dem untersuchten CalcBar-1.6-Bundle (Build 2.6). Preis- und Sprachinformationen stammen aus dem <a href="https://calcbar-k25x9c.appstor.io/">archivierten CalcBar-Eintrag</a>.</p>

## Rosetta und macOS 28 auf Apple Silicon

Auf einem Mac mit Apple Silicon setzt CalcBar 1.6 für den Intel-Build auf Rosetta. Apple gibt an, dass Rosetta ab macOS 28 nur noch für bestimmte ältere Spiele verfügbar sein wird. Nach dieser Regelung wird CalcBar 1.6 voraussichtlich nicht mehr auf Apple Silicon laufen.

<p class="resource-source"><a href="https://support.apple.com/de-de/102527">Apples Hinweise zu Rosetta und Intel-basierten Apps</a>.</p>

## EvaBar auf deinem Mac einrichten

1. Öffne <strong>Apple-Menü → Über diesen Mac</strong>, um zu bestätigen, dass du macOS 13 oder neuer verwendest, und prüfe, ob dein Mac Apple Silicon oder einen Intel-Prozessor hat.
2. <a href="/#download">Lade den EvaBar-Build für deinen Prozessor herunter</a>, entpacke ihn und verschiebe die App in den Ordner „Programme“.
`,
    },
    spotlight: {
      title: "Mac-Spotlight-Rechner vs. EvaBar",
      heading: "Mac-Spotlight-Rechner vs. EvaBar",
      description:
        "Erfahre, wie Spotlight schnelle Berechnungen und Umrechnungen erledigt und wie EvaBar einen schwebenden Rechner sichtbar hält, während du arbeitest.",
      body: `Für eine schnelle Berechnung drückst du den Standardkurzbefehl von Spotlight, <kbd>Command–Leertaste</kbd>, und gibst <code>144/12</code> ein, um <strong>12</strong> im Suchfenster zu sehen. Eine Umrechnung funktioniert genauso, etwa <code>25 cm in inches</code>.

Wenn du in einer Tabellenkalkulation mehrere Berechnungen durchgehst, hilft es, Ausdruck und Ergebnis im Blick zu behalten, während du zwischen Zellen wechselst. Für diesen Ablauf hat EvaBar ein schwebendes Panel, das du über der Tabelle anheften kannst.

## Spotlight und EvaBar im Vergleich

| Aufgabe | Spotlight | EvaBar |
| --- | --- | --- |
| Standardkurzbefehl | <kbd>Command–Leertaste</kbd> | <kbd>Control–Shift–Leertaste</kbd>. Du kannst auch auf das Menüleistensymbol klicken. |
| Wo Ergebnisse erscheinen | Im Spotlight-Suchfenster. | In einem schwebenden Panel, das du über deinem Arbeitsbereich anheften kannst. |
| Berechnungen | Rechenausdrücke und Umrechnungen für Währung, Temperatur und Maße. | Rechenausdrücke mit Funktionen wie <code>avg()</code> und <code>log()</code>. Drücke <kbd>Return</kbd>, um das Ergebnis zu kopieren. |
| Einrichtung | In macOS integriert. | Kostenlose Open-Source-App für macOS 13 oder neuer. |

<p class="resource-source">Siehe Apples Anleitung zu <a href="https://support.apple.com/de-de/guide/mac-help/mchldd6ba066/mac">Berechnungen und Umrechnungen in Spotlight</a>.</p>

## Durchschnitt für jede Tabellenzeile berechnen

Angenommen, jede Zeile benötigt den Durchschnitt von drei Messwerten. Öffne bei geöffneter Tabelle EvaBar und klicke auf das Schloss, um das Panel anzuheften. Gib <code>avg(12,18,24)</code> ein und drücke <kbd>Return</kbd>, um <strong>18</strong> zu kopieren.

Klicke auf die Zelle, die das Ergebnis erhalten soll, und füge es ein. Das angeheftete Panel bleibt sichtbar, sodass du zurück ins Ausdrucksfeld klicken und die Messwerte für die nächste Zeile eingeben kannst.
`,
    },
    appleCalculator: {
      title: "Apple Rechner vs. EvaBar für Mac",
      heading: "Apple Rechner vs. EvaBar",
      description:
        "Vergleiche die integrierte macOS-Rechner-App mit EvaBar bei globalem Kurzbefehl, Immer-im-Vordergrund-Modus und exakter Dezimalpräzision.",
      body: `Die integrierte macOS-App „Rechner“ eignet sich ideal für klassische Tastenbedienung, den wissenschaftlichen und Programmierer-Modus sowie Umrechnungen. Wenn du aber mitten in der Arbeit nur schnell eine Formel berechnen willst, kostet der Fensterwechsel unnötig Fokus.

EvaBar ergänzt den Systemrechner als schlanke, tastaturzentrierte Menüleisten-App, die du per Kurzbefehl aus jeder App aufrufen und über anderen Fenstern anheften kannst.

## Apple Rechner und EvaBar im Vergleich

| Funktion | Apple Rechner | EvaBar |
| --- | --- | --- |
| Öffnen | Programme, Dock oder Spotlight | Globaler Kurzbefehl (<kbd>Control–Shift–Leertaste</kbd>) oder Menüleistensymbol |
| Immer im Vordergrund | Normales Fenster, verschwindet hinter anderen Apps | Ein Klick auf das Schloss heftet die Leiste über jedem Fenster an |
| Eingabestil | Tastenfeld, Wissenschaftlich/Programmierer, Mathe-Notizen | Einzeilige Live-Ausdrucksleiste mit über 22 Funktionen |
| Ergebnis kopieren | Manuell mit <kbd>Command–C</kbd> | Mit <kbd>Return</kbd> direkt das formatierte Ergebnis kopieren |
| Zahlenformat | Folgt der Systemsprache | Eigene Dezimalstellen (0–15) sowie Dezimal- und Gruppentrennzeichen |
| Preis & Verfügbarkeit | In macOS integriert | Kostenlos, Open Source (MIT), offline, ab macOS 13 |

## Wann welcher Rechner passt

Nutze den **Apple Rechner**, wenn du den Programmierer-Modus (Hex/Binär/Bitoperationen), Währungs- und Einheitenumrechnungen oder mehrzeilige Mathe-Notizen brauchst.

Nutze **EvaBar**, wenn du einen schwebenden Mac-Rechner suchst, der per Kurzbefehl startet, über Tabellen oder Code-Editoren sichtbar bleibt, große Zahlen exakt berechnet und per <kbd>Return</kbd> kopiert.

## Direkt mit EvaBar starten

1. <a href="/#download">Lade EvaBar herunter</a> für Apple Silicon oder Intel Macs.
2. Drücke <kbd>Control–Shift–Leertaste</kbd>, gib <code>(480 + 96) / 3</code> ein und kopiere mit <kbd>Return</kbd>.
3. Hefte das Panel per Schloss an oder entdecke alle <a href="/features/">Funktionen und Einstellungen</a>.
`,
    },
    numiSoulver: {
      title: "Kostenlose Numi- & Soulver-Alternative für Mac — EvaBar",
      heading: "Numi & Soulver vs. EvaBar",
      description:
        "Vergleiche Notizblock-Rechner wie Numi und Soulver mit EvaBar, dem kostenlosen Open-Source-Menüleisten-Rechner für schnelle Mac-Berechnungen.",
      body: `Notizblock-Rechner wie Soulver und Numi machen Berechnungen zu mehrzeiligen Dokumenten mit Variablen, Text und Einheiten- oder Währungsumrechnungen. Sie glänzen bei Budgets und verknüpften Rechenblättern.

Wenn du jedoch meist nur einen schnellen, kostenlosen Menüleisten-Rechner brauchst, der über jeder App erscheint, einen Ausdruck exakt auswertet und das Ergebnis per Tastendruck kopiert, konzentriert sich EvaBar genau auf diesen Workflow.

## Notizblock-Rechner und EvaBar im Vergleich

| Merkmal | Numi / Soulver | EvaBar |
| --- | --- | --- |
| Hauptworkflow | Mehrzeiliger Rechen-Notizblock mit Variablen und natürlicher Sprache | Einzeiliger schwebender Menüleisten-Rechner für Sofortberechnungen |
| Natürliche Sprache & Einheiten | Unterstützt Währungen, Zeitzonen und Einheiten | Fokussiert auf Ausdrücke, exakte Dezimalzahlen und Funktionen |
| Platzbedarf | Eigenes Dokumentfenster (Soulver auch in der Menüleiste) | Kompakte schwebende Leiste, anheftbar oder per Klick ausblendbar |
| Kurzbefehl & Kopieren | Je nach App konfigurierbar | Eingebauter Kurzbefehl (<kbd>Control–Shift–Leertaste</kbd>), Kopieren mit <kbd>Return</kbd> |
| Preis & Lizenz | Soulver ist kostenpflichtig; Numi Open Source mit kostenpflichtigen Builds | Vollständig kostenlos und Open Source (MIT-Lizenz) |
| Oberfläche | Eigene Notizblock-Editoren | Natives AppKit mit macOS 26+ Liquid Glass, 10 Symbolen und 10 Sprachen |

## Das passende Werkzeug wählen

Wähle **Soulver** oder **Numi**, wenn du mehrzeilige Dokumente mit Zeilenbezügen oder häufige Währungs- und Einheitenumrechnungen benötigst.

Wähle **EvaBar**, wenn du einen kostenlosen Open-Source-Rechner für den Mac suchst, der immer unsichtbar bereitsteht, exakt rechnet und das Ergebnis direkt in die Zwischenablage kopiert.

## EvaBar ausprobieren

<a href="/#download">EvaBar für macOS 13+ herunterladen</a> oder die <a href="/guides/calculator-expressions/">vollständige Funktionsreferenz</a> ansehen.
`,
    },
    floating: {
      title: "Schwebender Rechner auf dem Mac — EvaBar",
      heading: "So verwendest du einen schwebenden Rechner auf dem Mac",
      description:
        "Öffne EvaBar mit Control–Shift–Leertaste, hefte den schwebenden Rechner über anderen Mac-Fenstern an und drücke Return, um das Ergebnis zu kopieren.",
      figureAlt: "Der schwebende Rechner von EvaBar im Liquid-Glass-Erscheinungsbild",
      body: `## Rechner per Tastaturkurzbefehl öffnen

1. <a href="/#download">Lade EvaBar</a> für deinen Mac herunter, entpacke die App und verschiebe sie in den Ordner „Programme“. Sie erfordert macOS 13 oder neuer.
2. Öffne in Programme <strong>EvaBar</strong>. Wenn macOS die Beta blockiert, <a href="#open-beta">folge den Schritten für den ersten Start unten</a>.
3. Wechsle zu der App, in der du gerade arbeitest, und drücke den Standardkurzbefehl <kbd>Control–Shift–Leertaste</kbd>, um den Rechner aufzurufen. Du kannst auch auf das EvaBar-Menüleistensymbol klicken, wenn es sichtbar ist.
4. Gib <code>(480 + 96) / 3</code> ein. Das Ergebnis aktualisiert sich während der Eingabe. Drücke <kbd>Return</kbd>, um <strong>192</strong> zu kopieren und dort einzufügen, wo du es brauchst.

<!-- figure -->

## Rechner über anderen Fenstern halten

Wenn du weitere Werte berechnen möchtest, klicke auf das Schloss, bevor du zu deiner Tabelle, deinem Editor oder Browser zurückkehrst. Der Rechner bleibt sichtbar, während du Ergebnisse einfügst und die übrigen Ausdrücke durchgehst.

Wenn du fertig bist, löse das Panel, damit ein Klick außerhalb es schließt. Du kannst auch <kbd>Esc</kbd> drücken, während der Rechner fokussiert ist. Sind die Einstellungen oder das Funktionspanel geöffnet, schließt <kbd>Esc</kbd> zuerst diese. Sind diese Panels geschlossen, blendet <kbd>Esc</kbd> den Rechner aus.

## Kurzbefehl ändern oder App bei der Anmeldung öffnen

Um einen anderen Tastaturkurzbefehl zu verwenden, öffne <strong>… → Einstellungen</strong> und starte die Aufzeichnung unter <strong>Globaler Kurzbefehl</strong>. Drücke eine Kombination mit <kbd>Control</kbd>, <kbd>Option</kbd> oder <kbd>Command</kbd>. Meldet die App, dass der Kurzbefehl nicht verfügbar ist, probiere eine andere Kombination.

In den Einstellungen kannst du außerdem <strong>Bei Anmeldung öffnen</strong> aktivieren, damit EvaBar beim Anmelden bereitsteht.

<section aria-labelledby="open-beta">

<h2 id="open-beta">EvaBar-Beta zum ersten Mal öffnen</h2>

Die Beta-Downloads aus den <a href="https://github.com/MichaelChene/EvaBar/releases">GitHub Releases von EvaBar</a> sind ad-hoc-signiert. Ihnen fehlen eine Apple-Developer-ID-Signatur und die Notarisierung, daher kann macOS den ersten Start blockieren.

1. Öffne die App einmal aus Programme und schließe den Hinweis.
2. Öffne <strong>Systemeinstellungen → Datenschutz &amp; Sicherheit</strong> und scrolle zu <strong>Sicherheit</strong>.
3. Wenn macOS für deine EvaBar-Kopie von GitHub Releases <strong>Dennoch öffnen</strong> anbietet, wähle es und bestätige bzw. authentifiziere dich, wenn du dazu aufgefordert wirst.

Wenn macOS meldet, dass die App <strong>beschädigt ist und nicht geöffnet werden kann</strong>, lade eine neue ZIP-Datei von GitHub Releases herunter und entpacke sie erneut. Versuche, die frische Kopie zu öffnen, und wähle <strong>Dennoch öffnen</strong>, wenn macOS die App unter <strong>Datenschutz &amp; Sicherheit</strong> aufführt.

Wenn sich die frische Kopie weiterhin nicht öffnen lässt, <a href="https://github.com/MichaelChene/EvaBar/issues">melde das Problem</a> mit deiner macOS-Version und deinem Mac-Prozessor.

<p class="resource-source"><a href="https://support.apple.com/de-de/102445">Apples Anleitung zum Öffnen von Apps auf einem Mac</a>.</p>

</section>
`,
    },
    expressions: {
      title: "Rechnerausdrücke und Funktionen auf dem Mac — EvaBar",
      heading: "Rechnerausdrücke und Funktionen auf dem Mac",
      description:
        "Probiere EvaBar-Ausdrücke für Rabatte, Mittelwerte, Reste, Logarithmen und Trigonometrie aus und erfahre, wie du kopierte Ergebnisse formatierst.",
      body: `Gib im Menüleisten-Rechner von EvaBar einen vollständigen Ausdruck ein und sieh zu, wie sich die Antwort während der Eingabe aktualisiert. Verwende einen Punkt für Dezimalzahlen und Kommas zwischen Funktionsargumenten.

## Ausdrücke zum Ausprobieren

| Aufgabe | Ausdruck | Ergebnis |
| --- | --- | --- |
| 15 % Rabatt auf 240 anwenden | <code>240 * (1 - 15 / 100)</code> | 204 |
| Mittelwert aus drei Werten | <code>avg(12,18,24)</code> | 18 |
| Rest ermitteln | <code>17 % 5</code> | 2 |
| Potenz und Quadratwurzel kombinieren | <code>2^3 + sqrt(81)</code> | 17 |
| Logarithmus zur Basis 3 | <code>log(81,3)</code> | 4 |
| Sinus von 30 Grad | <code>sin(30 * pi / 180)</code> | 0.5 |

Im Rabattbeispiel wird durch 100 geteilt, um aus 15 % eine Dezimalzahl zu machen. Um nur den Rabattbetrag zu berechnen, gib <code>240 * 15 / 100</code> ein; das ergibt <strong>36</strong>. Verwende den Operator <code>%</code>, wenn du den Rest einer Division brauchst, wie in <code>17 % 5</code>.

Im Sinusbeispiel wandelt <code>30 * pi / 180</code> 30 Grad in Bogenmaß um. Nutze dieselbe Umrechnung, wenn du <code>sin()</code>, <code>cos()</code> oder <code>tan()</code> einen Winkel in Grad übergibst.

## Vollständige Referenz für Operatoren und Funktionen

Öffne jederzeit das **f**-Panel in EvaBar, um diese Übersicht im Blick zu haben.

| Kategorie | Syntax | Beschreibung |
| --- | --- | --- |
| Operatoren | <code>+</code> <code>-</code> <code>*</code> <code>/</code> <code>%</code> <code>^</code> | Addition, Subtraktion, Multiplikation, Division, Rest und Potenz |
| Arithmetik & Konstanten | <code>abs(x)</code> <code>sqrt(x)</code> <code>pow(x,y)</code> <code>mod(x,y)</code> <code>ln(x)</code> <code>log(x,y)</code> <code>pi</code> | Betrag, Quadratwurzel, Potenz, Rest, natürlicher Logarithmus, Logarithmus zur Basis y und π |
| Statistik & Runden | <code>min(x,y,...)</code> <code>max(x,y,...)</code> <code>avg(x,y,...)</code> <code>round(x)</code> <code>floor(x)</code> <code>ceil(x)</code> | Minimum, Maximum, Durchschnitt, Runden, Abrunden und Aufrunden |
| Trigonometrie (Bogenmaß) | <code>sin(x)</code> <code>cos(x)</code> <code>tan(x)</code> <code>arcsin(x)</code> <code>arccos(x)</code> <code>arctan(x)</code> <code>atan2(y,x)</code> | Trigonometrische und inverse Funktionen (inkl. <code>asin</code>, <code>acos</code>, <code>atan</code>) |

## Exakte Dezimalpräzision und eingefügte Symbole

EvaBar rechnet endliche Dezimalzahlen und große Ganzzahlen mit exakter Dezimalarithmetik statt nur binärer Gleitkommazahlen. So ergibt <code>0.1 + 0.2</code> exakt <strong>0.3</strong> und <code>9007199254740992 + 1</code> ohne Rundung <strong>9,007,199,254,740,993</strong>.

Du kannst zudem Formeln mit <code>×</code>, <code>÷</code>, <code>−</code>, <code>π</code> oder wissenschaftlicher Notation wie <code>1.5e6</code> direkt einfügen.

## Format kopierter Ergebnisse steuern

Wenn du deine Antwort hast, drücke <kbd>Return</kbd>, um sie zu kopieren. Brauchst du ein bestimmtes Format für eine Tabellenkalkulation oder einen Bericht, öffne <strong>… → Einstellungen</strong> und lege die Anzahl der Dezimalstellen (0–15) sowie Dezimal- und Gruppentrennzeichen fest. Das Format gilt sowohl für angezeigte als auch für kopierte Ergebnisse. Verwende bei der Eingabe einer Dezimalzahl in einem Ausdruck weiterhin einen Punkt, auch wenn das Ergebnis ein Komma anzeigt. Details findest du in den <a href="/features/#result-format">Einstellungen zum Ergebnisformat</a>.
`,
    },
  },
};
