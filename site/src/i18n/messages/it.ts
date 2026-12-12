import type { SiteMessages } from "../types";

export const it: SiteMessages = {
  common: {
    operatingSystem: "macOS 13 o successivo",
    skipToContent: "Vai al contenuto",
    homeLabel: "Pagina iniziale di EvaBar",
    mainNavLabel: "Navigazione principale",
    footerNavLabel: "Navigazione a piè di pagina",
    languageMenuLabel: "Cambia lingua",
    languageMenuTitle: "Lingua",
    nav: {
      preview: "Anteprima",
      features: "Funzioni",
      quickStart: "Avvio rapido",
      resources: "Risorse",
      github: "GitHub",
    },
    footer: {
      productHeading: "Prodotto",
      guidesHeading: "Guide e confronti",
      projectHeading: "Progetto",
      home: "Home",
      download: "Download",
      releases: "Versioni",
      issues: "Problemi",
      license: "Licenza MIT",
    },
    breadcrumbLabel: "Percorso di navigazione",
    breadcrumbHome: "Home",
    breadcrumbResources: "Risorse",
    articleBack: "Risorse",
    updatedOn: "Aggiornato: {date}",
    relatedPages: "Pagine correlate",
    downloadEvaBar: "Scarica EvaBar",
    onThisPage: "In questa pagina",
    author: "Michael Chene",
    shareImageAlt: "EvaBar per Mac, con la calcolatrice flottante visibile sul desktop",
    screenshotAlt: "La calcolatrice flottante di EvaBar nell’aspetto Liquid Glass",
  },
  home: {
    title: "EvaBar — Calcolatrice gratuita nella barra dei menu per Mac",
    description:
      "EvaBar, già CalcBar2, è una calcolatrice gratuita e open source nella barra dei menu del Mac. Aprila con un’abbreviazione globale e copia il risultato.",
    eyebrow: "Fai i calcoli. Resta concentrato.",
    heading: "Calcolatrice nella barra dei menu",
    headingAccent: "per Mac.",
    lead: "EvaBar, già CalcBar2, è gratuita e open source. Apri la calcolatrice flottante con un’abbreviazione globale, digita un’espressione e premi Invio per copiare il risultato.",
    downloadForMac: "Scarica per Mac",
    viewMacDownloads: "Vedi i download per Mac",
    releaseNotes: "Note di rilascio",
    universal: "Universale",
    universalArchitecture: "Apple silicon e Intel",
    appleSilicon: "Apple silicon",
    appleSiliconArchitecture: "ARM64",
    intel: "Intel",
    intelArchitecture: "x86_64",
    unavailable: "Non disponibile",
    requirementsMacOS: "macOS 13+",
    chipAppleSilicon: "Apple silicon",
    chipIntel: "Intel",
    chipJoin: " e ",
    betaDownloads: "I download beta",
    betaNote: "sono distribuiti senza firma Apple Developer ID né notarizzazione.",
    howToOpenBeta: "Come aprire la beta",
    previewNote: "In EvaBar, Liquid Glass è disponibile da macOS 26 in poi. {link}",
    appearanceSettings: "Impostazioni aspetto",
    preview: {
      figureLabel: "Anteprima interattiva di EvaBar",
      panelAlt: "Calcolatrice flottante EvaBar su Mac ({appearance}): {expression} = {result}",
      appearanceGroup: "Aspetto dell’anteprima",
      examplesGroup: "Esempi di calcolo",
      tryExample: "Prova un esempio",
      copyResult: "Copia risultato",
      copied: "Copiato!",
      clipboardUnavailable: "Appunti non disponibili",
      expressionResult: "Risultato dell’espressione",
      appearances: {
        liquidGlass: "Liquid Glass",
        classic: "Classico",
      },
      examples: {
        splitBill: "Dividi il conto",
        useFunction: "Usa una funzione",
        planBudget: "Pianifica un budget",
      },
    },
    features: {
      eyebrow: "Funzioni",
      heading: "Una piccola barra che fa molto.",
      items: [
        {
          heading: "Sempre a portata di abbreviazione",
          description: "Apri la barra flottante da qualsiasi app, digita l’espressione e premi Invio per copiare il risultato.",
        },
        {
          heading: "Tienila sempre in vista",
          description:
            "Fai clic sul lucchetto per mantenere EvaBar sopra il tuo spazio di lavoro. Sbloccala per chiudere la barra facendo clic altrove.",
        },
        {
          heading: "I numeri, come vuoi tu",
          description:
            "Imposta le cifre decimali e scegli i separatori decimale e di gruppi nelle preferenze.",
        },
      ],
      detailsLink: "Vedi tutte le funzioni e le preferenze",
    },
    quickStart: {
      eyebrow: "Avvio rapido",
      heading: "Una sola abbreviazione.",
      headingAccent: "In ogni spazio di lavoro.",
      shortcutLabel: "Ctrl, Shift, Spazio",
      spaceKey: "Spazio",
      steps: [
        {
          heading: "Installa EvaBar",
          body: "Decomprimi il download e sposta l’app nella cartella Applicazioni.",
        },
        {
          heading: "Apri la barra",
          body: "Fai clic su EvaBar nella barra dei menu o premi Ctrl–Shift–Spazio.",
        },
        {
          heading: "Digita e copia",
          body: "Inserisci un calcolo e premi Invio per copiare il risultato.",
        },
      ],
      betaAside: "Se macOS blocca la beta, consulta {link}.",
      betaLink: "le istruzioni per il primo avvio",
    },
    faq: {
      heading: "Domande frequenti",
      macsQuestion: "Su quali Mac funziona EvaBar?",
      macsAnswer: "EvaBar richiede macOS 13 o successivo.",
      downloadsFor: "I download sono disponibili per i Mac {chips}.",
      macsFallback: "Consulta le {link} per i modelli di Mac supportati.",
      freeOfflineQuestion: "EvaBar è gratuita, open source e offline?",
      freeOfflineAnswer:
        "Sì. EvaBar è gratuita con licenza MIT, funziona completamente offline sul tuo Mac e non include pubblicità, account né telemetria.",
      alwaysOnTopQuestion: "Posso tenere EvaBar sempre in primo piano sopra altre finestre?",
      alwaysOnTopAnswer:
        "Sì. Fai clic sul lucchetto per fissare la calcolatrice flottante sopra fogli di calcolo, editor o browser. Leggi la <a href=\"/guides/floating-calculator/\">guida alla calcolatrice flottante</a>.",
      precisionQuestion: "Come gestisce EvaBar numeri grandi e precisione decimale?",
      precisionAnswer:
        "Usa aritmetica decimale esatta per interi e decimali finiti, evitando errori come <code>0.1 + 0.2</code> o interi oltre <code>2^53</code>. Imposta cifre e separatori nelle <a href=\"/features/#result-format\">preferenze</a>.",
      expressionsQuestion: "Come si scrivono le espressioni?",
      expressionsAnswer:
        "Usa il punto per i numeri decimali, la virgola tra gli argomenti delle funzioni e i radianti per la trigonometria. Prova <code>avg(12,18,24)</code> o <code>sin(pi / 2)</code>. Apri il pannello <strong>f</strong> o la <a href=\"/guides/calculator-expressions/\">guida alle funzioni</a>.",
      languagesQuestion: "Quali lingue sono disponibili?",
      languagesAnswer: "Per impostazione predefinita EvaBar segue la lingua di sistema. Scegli {languages} nelle preferenze.",
      languagesList:
        "inglese, cinese semplificato, cinese tradizionale, giapponese, coreano, tedesco, francese, spagnolo, portoghese brasiliano o italiano",
    },
    resources: {
      heading: "Guide e confronti",
    },
  },
  features: {
    title: "Funzioni di EvaBar — Icone, abbreviazioni e altro",
    heading: "Funzioni e preferenze di EvaBar",
    description:
      "Scopri come attivare Liquid Glass, cambiare o nascondere l’icona nella barra dei menu e impostare abbreviazioni e formato dei numeri in EvaBar.",
    toc: {
      appearance: "Aspetto",
      menuBarIcon: "Icona della barra dei menu",
      globalShortcut: "Abbreviazione globale",
      calculatorPanel: "Calcolatrice flottante",
      resultFormat: "Formato del risultato",
      startupAndLanguage: "Avvio e lingua",
    },
    appearance: {
      heading: "Liquid Glass e aspetto classico",
      paragraphs: [
        "Da macOS 26 in poi, EvaBar usa Liquid Glass per impostazione predefinita per la calcolatrice flottante, la sua barra degli strumenti e controlli come interruttori e menu a comparsa. Per cambiare l’aspetto, apri <strong>… → Preferenze → Aspetto</strong> e usa l’interruttore <strong>Liquid Glass</strong> sotto <strong>Nascondi l’icona della barra dei menu</strong>.",
        "L’aspetto classico usa il vetro smerigliato per sfocare lo sfondo dietro la calcolatrice flottante. Le versioni precedenti di macOS supportate usano questo aspetto per impostazione predefinita. <a href=\"/#preview\">Confronta i due aspetti nell’anteprima desktop</a>.",
      ],
    },
    menuBarIcon: {
      heading: "Cambiare o nascondere l’icona nella barra dei menu del Mac",
      intro:
        "Fai clic sull’icona di EvaBar nella barra dei menu di macOS per aprire la calcolatrice. Fai di nuovo clic per chiudere il pannello. L’icona predefinita è <strong>f</strong>. Per cambiarla, apri <strong>… → Preferenze → Aspetto → Icona della barra dei menu</strong> e scegli un simbolo. La barra dei menu si aggiorna subito.",
      iconGridLabel: "Icone disponibili per la barra dei menu",
      iconLabels: {
        brandMark: "EvaBar (f)",
        plusMinus: "Più o meno",
        percent: "Percentuale",
        numberSign: "Cancelletto",
        division: "Divisione",
        equals: "Uguale",
        notEqual: "Diverso",
        pi: "Costante pi",
        summation: "Sommatoria",
        squareRoot: "Radice quadrata",
      },
      afterGrid:
        "Attiva <strong>Nascondi l’icona della barra dei menu</strong> per rimuoverla dalla barra dei menu. Usa l’abbreviazione configurata per aprire la calcolatrice. Se l’abbreviazione è disattivata, riapri l’app da Applicazioni. Disattiva la stessa opzione per mostrare di nuovo l’icona.",
    },
    globalShortcut: {
      heading: "Impostare un’abbreviazione globale per la calcolatrice",
      body: "Quella predefinita è <kbd>Ctrl–Shift–Spazio</kbd>. In <strong>… → Preferenze → Abbreviazione globale</strong>, fai clic sull’abbreviazione e premi una combinazione che includa <kbd>Ctrl</kbd>, <kbd>Opzione</kbd> o <kbd>Comando</kbd>. Premi <kbd>Esc</kbd> per annullare la registrazione. Usa la <strong>×</strong> accanto all’abbreviazione per disattivarla, oppure fai clic con il tasto Control sull’abbreviazione e scegli <strong>Ripristina l’abbreviazione predefinita</strong>.",
    },
    calculatorPanel: {
      heading: "Fissa, calcola e copia",
      items: [
        "<strong>Pannello flottante.</strong> Fai clic sul lucchetto per mantenere la calcolatrice visibile mentre lavori in un’altra finestra. Sbloccala per chiuderla facendo clic fuori.",
        "<strong>Espressioni in tempo reale.</strong> Digita un intero calcolo e vedi il risultato mentre lo modifichi. Usa aritmetica, potenze, medie, arrotondamenti, logaritmi e trigonometria. Il pulsante <strong>f</strong> nel pannello apre il riferimento delle funzioni.",
        "<strong>Appunti.</strong> Premi <kbd>Invio</kbd> mentre modifichi un’espressione, oppure fai clic sul pulsante di copia. Con la calcolatrice attiva e nessun testo dell’espressione selezionato, anche <kbd>Comando–C</kbd> copia il risultato.",
      ],
      link: "Prova espressioni e funzioni della calcolatrice",
      linkSuffix: ".",
    },
    resultFormat: {
      heading: "Scegliere le cifre decimali e i separatori",
      body: "<strong>Cifre decimali</strong> offre impostazioni da 0 a 15, con 10 come valore predefinito. Scegli un punto o una virgola come separatore decimale, e una virgola, un punto o nessun separatore di gruppi. Queste impostazioni valgono per i risultati visualizzati e copiati. Nelle espressioni, scrivi sempre i decimali con il punto.",
    },
    startupAndLanguage: {
      heading: "Aprire al login e scegliere la lingua",
      paragraphs: [
        "Attiva <strong>Apri al login</strong> per avere EvaBar pronta quando accedi. Se macOS richiede un’approvazione, usa <strong>Consenti in Impostazioni di Sistema</strong> per aprire l’impostazione corrispondente.",
        "Per impostazione predefinita EvaBar segue la lingua di sistema. In <strong>Lingua</strong>, scegli inglese, cinese semplificato, cinese tradizionale, giapponese, coreano, tedesco, francese, spagnolo, portoghese brasiliano o italiano.",
      ],
    },
  },
  articles: {
    calcbar: {
      title: "Alternativa a CalcBar 1.6 per Mac — EvaBar",
      heading: "CalcBar 1.6 vs. EvaBar",
      description:
        "Confronta CalcBar 1.6 ed EvaBar su prezzo, compatibilità macOS, precisione con numeri grandi, risultati lunghi, lingue e Liquid Glass.",
      body: `Se usi CalcBar 1.6 per fare calcoli rapidi mentre lavori, EvaBar ti sembrerà familiare. Entrambe le app ti permettono di aprire una calcolatrice con un’abbreviazione, digitare un’espressione completa e fissare il pannello sopra le altre finestre. Se stai pianificando un aggiornamento di macOS, controlla quali build può eseguire il tuo Mac.

## Differenze principali

| Argomento | CalcBar 1.6 | EvaBar |
| --- | --- | --- |
| Prezzo e distribuzione | In passato in vendita sul Mac App Store | Download gratuiti tramite GitHub Releases, con codice sorgente con licenza MIT |
| Versione minima di macOS | macOS 11.1 | macOS 13 |
| Apple silicon | Build Intel tramite Rosetta sulle versioni di macOS supportate fino a macOS 27 | Download nativo per Apple silicon (<code>arm64</code>) |
| Precisione con i numeri grandi | Restituisce risultati in doppia precisione, che possono arrotondare i numeri interi grandi. | Conserva le cifre dei numeri interi grandi nell’aritmetica decimale. <code>9007199254740992 + 1</code> dà <strong>9,007,199,254,740,993</strong> con il separatore di gruppi. |
| Risultati lunghi | Il campo del risultato taglia il testo che supera la sua larghezza. | Il pannello si espande e manda a capo il risultato su tutte le righe necessarie. |
| Lingue dell’interfaccia | Inglese nella scheda archiviata. | Segue la lingua di sistema per impostazione predefinita. Scegli tra <a href="/features/#startup-and-language">10 lingue dell’interfaccia</a> nelle preferenze. |
| Aspetto | Aspetto originale del pannello. | Passa tra <a href="/features/#appearance">il Liquid Glass nativo e il vetro smerigliato classico</a> su macOS 26 e versioni successive. Le versioni precedenti supportate usano il vetro smerigliato classico. |

<p class="resource-source">La compatibilità e il comportamento dei risultati si basano sul bundle di CalcBar 1.6 esaminato (build 2.6). Le informazioni su prezzo e lingue provengono dalla <a href="https://calcbar-k25x9c.appstor.io/">scheda archiviata di CalcBar</a>.</p>

## Rosetta e macOS 28 su Apple silicon

Su un Mac con Apple silicon, CalcBar 1.6 si affida a Rosetta per eseguire la sua build Intel. Apple afferma che, a partire da macOS 28, Rosetta sarà disponibile solo per alcuni giochi meno recenti. Con questa politica, si prevede che CalcBar 1.6 smetta di funzionare su Apple silicon.

<p class="resource-source"><a href="https://support.apple.com/it-it/102527">Le indicazioni di Apple su Rosetta e le app basate su Intel</a>.</p>

## Configura EvaBar sul tuo Mac

1. Apri <strong>menu Apple → Informazioni su questo Mac</strong> per verificare che tu stia usando macOS 13 o successivo e controlla se il tuo Mac ha Apple silicon o un processore Intel.
2. <a href="/#download">Scarica la build di EvaBar</a> corrispondente al tuo processore, decomprimila e sposta l’app in Applicazioni.
`,
    },
    spotlight: {
      title: "Calcolatrice di Spotlight sul Mac vs. EvaBar",
      heading: "La calcolatrice di Spotlight del Mac vs. EvaBar",
      description:
        "Scopri come Spotlight gestisce calcoli e conversioni rapidi e come EvaBar mantiene visibile una calcolatrice flottante mentre lavori.",
      body: `Per un calcolo rapido, premi l’abbreviazione predefinita di Spotlight, <kbd>Comando–Spazio</kbd>, e digita <code>144/12</code> per vedere <strong>12</strong> nella finestra di ricerca. Allo stesso modo puoi inserire una conversione, ad esempio <code>25 cm in inches</code>.

Quando fai più calcoli in un foglio di calcolo, è utile tenere in vista espressione e risultato mentre ti sposti tra le celle. Per questo flusso di lavoro EvaBar ha un pannello flottante che puoi fissare sopra il foglio di calcolo.

## Confronto tra Spotlight ed EvaBar

| Attività | Spotlight | EvaBar |
| --- | --- | --- |
| Abbreviazione predefinita | <kbd>Comando–Spazio</kbd> | <kbd>Ctrl–Shift–Spazio</kbd>. Puoi anche fare clic sull’icona nella barra dei menu. |
| Dove compaiono i risultati | Nella finestra di ricerca di Spotlight. | In un pannello flottante che puoi fissare sopra il tuo spazio di lavoro. |
| Calcoli | Espressioni matematiche e conversioni di valuta, temperatura e misure. | Espressioni matematiche con funzioni come <code>avg()</code> e <code>log()</code>. Premi <kbd>Invio</kbd> per copiare il risultato. |
| Configurazione | Integrata in macOS. | App gratuita e open source per macOS 13 o successivo. |

<p class="resource-source">Vedi la guida di Apple su <a href="https://support.apple.com/it-it/guide/mac-help/mchldd6ba066/mac">calcoli e conversioni in Spotlight</a>.</p>

## Calcolare una media per ogni riga del foglio di calcolo

Supponi che ogni riga richieda la media di tre misurazioni. Con il foglio di calcolo aperto, richiama EvaBar e fai clic sul lucchetto per fissarla. Inserisci <code>avg(12,18,24)</code> e premi <kbd>Invio</kbd> per copiare <strong>18</strong>.

Fai clic sulla cella in cui vuoi il risultato e incollalo. Il pannello fissato resta visibile, così puoi tornare nel campo dell’espressione e inserire le misurazioni per la riga successiva.
`,
    },
    appleCalculator: {
      title: "Calcolatrice Apple vs. EvaBar per Mac",
      heading: "Calcolatrice Apple vs. EvaBar",
      description:
        "Confronta l’app Calcolatrice integrata in macOS con EvaBar su abbreviazione globale, finestra sempre in primo piano e precisione decimale esatta.",
      body: `L’app Calcolatrice integrata in macOS è ottima per il tastierino classico, le modalità scientifica e programmatore e le conversioni. Tuttavia, quando devi eseguire calcoli rapidi mentre lavori in un’altra app, cambiare finestra interrompe il flusso.

EvaBar affianca la Calcolatrice di sistema vivendo nella barra dei menu come barra flottante da tastiera, richiamabile ovunque e fissabile sopra ogni finestra.

## Calcolatrice Apple ed EvaBar a confronto

| Funzione | Calcolatrice Apple | EvaBar |
| --- | --- | --- |
| Apertura | Applicazioni, Dock o Spotlight | Abbreviazione globale (<kbd>Ctrl–Shift–Spazio</kbd>) o icona nella barra dei menu |
| Sempre in primo piano | Finestra standard che passa dietro alle altre app | Un clic sul lucchetto fissa la barra sopra qualsiasi finestra |
| Stile di input | Tastierino a pulsanti, scientifica/programmatore, Note matematiche | Barra espressioni in tempo reale su una riga con oltre 22 funzioni |
| Copia del risultato | Copia manuale con <kbd>Comando–C</kbd> | Premi <kbd>Invio</kbd> per copiare subito il risultato formattato |
| Formato dei numeri | Segue la lingua di sistema | Cifre decimali (0–15) e separatori personalizzati |
| Costo e disponibilità | Preinstallata su macOS | Gratuita, open source (MIT), offline, macOS 13+ |

## Quando usare ciascuna calcolatrice

Usa **Calcolatrice Apple** per la modalità Programmatore (esadecimale/binario), conversioni di valute e unità o Note matematiche su più righe.

Usa **EvaBar** quando vuoi una calcolatrice sempre in primo piano sul Mac che si apra con un’abbreviazione, mantenga la precisione decimale sui numeri grandi e copi con <kbd>Invio</kbd>.

## Inizia subito con EvaBar

1. <a href="/#download">Scarica EvaBar</a> per Mac Apple silicon o Intel.
2. Premi <kbd>Ctrl–Shift–Spazio</kbd>, digita <code>(480 + 96) / 3</code> e premi <kbd>Invio</kbd>.
3. Fissa il pannello con il lucchetto o scopri tutte le <a href="/features/">funzioni e preferenze</a>.
`,
    },
    numiSoulver: {
      title: "Alternativa gratuita a Numi e Soulver per Mac — EvaBar",
      heading: "Numi e Soulver vs. EvaBar",
      description:
        "Confronta calcolatrici a blocco note come Numi e Soulver con EvaBar, una calcolatrice gratuita e open source nella barra dei menu del Mac.",
      body: `Le calcolatrici a blocco note come Soulver e Numi trasformano i calcoli in documenti multiriga con variabili, linguaggio naturale e conversioni di valute o unità.

Se cerchi soprattutto una calcolatrice leggera e gratuita nella barra dei menu che compaia sopra qualsiasi app, risolva un’espressione con esattezza e copi il risultato con un tasto, EvaBar punta dritto a quel flusso rapido.

## Calcolatrici a blocco note ed EvaBar a confronto

| Aspetto | Numi / Soulver | EvaBar |
| --- | --- | --- |
| Flusso principale | Blocco note multiriga con variabili e linguaggio naturale | Barra flottante su una riga per calcoli immediati |
| Linguaggio naturale e unità | Supporta valute, fusi orari e unità | Focalizzata su espressioni matematiche, decimali esatti e funzioni |
| Ingombro | Finestra documento dedicata (Soulver ha anche la barra dei menu) | Barra compatta fissabile o richiudibile cliccando fuori |
| Abbreviazione e copia | Configurabile in base all’app | Abbreviazione globale integrata (<kbd>Ctrl–Shift–Spazio</kbd>) e copia con <kbd>Invio</kbd> |
| Prezzo e licenza | Soulver è a pagamento; Numi open source con build/estensioni a pagamento | Completamente gratuita e open source con licenza MIT |
| Interfaccia | Editor a blocco note dedicati | AppKit nativo con Liquid Glass su macOS 26+, 10 icone e 10 lingue |

## Scegliere lo strumento giusto

Scegli **Soulver** o **Numi** per fogli multiriga in cui le righe richiamano totali precedenti o per conversioni in linguaggio naturale.

Scegli **EvaBar** se vuoi una calcolatrice Mac gratuita, open source e discreta con precisione decimale esatta e copia istantanea negli appunti.

## Prova EvaBar

<a href="/#download">Scarica EvaBar per macOS 13+</a> o consulta la <a href="/guides/calculator-expressions/">guida completa a espressioni e funzioni</a>.
`,
    },
    floating: {
      title: "Come usare una calcolatrice flottante sul Mac — EvaBar",
      heading: "Come usare una calcolatrice flottante sul Mac",
      description:
        "Apri EvaBar con Ctrl–Shift–Spazio, fissa la calcolatrice flottante sopra le altre finestre del Mac e premi Invio per copiare il risultato.",
      figureAlt: "La calcolatrice flottante di EvaBar nell’aspetto Liquid Glass",
      body: `## Aprire la calcolatrice con un’abbreviazione da tastiera

1. <a href="/#download">Scarica EvaBar</a> per il tuo Mac, decomprimila e sposta l’app in Applicazioni. Richiede macOS 13 o successivo.
2. In Applicazioni, apri <strong>EvaBar</strong>. Se macOS blocca la beta, <a href="#open-beta">segui i passaggi per il primo avvio qui sotto</a>.
3. Passa all’app in cui stai lavorando e premi l’abbreviazione predefinita, <kbd>Ctrl–Shift–Spazio</kbd>, per richiamare la calcolatrice. Quando è visibile, puoi anche fare clic sull’icona di EvaBar nella barra dei menu.
4. Digita <code>(480 + 96) / 3</code>. Il risultato si aggiorna mentre digiti. Premi <kbd>Invio</kbd> per copiare <strong>192</strong> e incollalo dove ti serve.

<!-- figure -->

## Tenere la calcolatrice sopra le altre finestre

Se hai altri valori da calcolare, fai clic sul lucchetto prima di tornare al foglio di calcolo, all’editor o al browser. La calcolatrice resta visibile mentre incolli i risultati e svolgi le espressioni rimanenti.

Quando hai finito, sblocca il pannello in modo che un clic all’esterno lo chiuda. Puoi anche premere <kbd>Esc</kbd> con la calcolatrice attiva. Se le preferenze o il pannello delle funzioni sono aperti, <kbd>Esc</kbd> chiude prima quelli. Con quei pannelli chiusi, <kbd>Esc</kbd> nasconde la calcolatrice.

## Cambiare l’abbreviazione o aprire l’app al login

Per usare un’altra abbreviazione da tastiera, apri <strong>… → Preferenze</strong> e avvia la registrazione sotto <strong>Abbreviazione globale</strong>. Premi una combinazione che includa <kbd>Ctrl</kbd>, <kbd>Opzione</kbd> o <kbd>Comando</kbd>. Se l’app segnala che l’abbreviazione non è disponibile, provane un’altra.

Sempre nelle preferenze, puoi anche attivare <strong>Apri al login</strong> per avere EvaBar pronta quando accedi.

<section aria-labelledby="open-beta">

<h2 id="open-beta">Aprire la beta di EvaBar per la prima volta</h2>

I download beta da <a href="https://github.com/MichaelChene/EvaBar/releases">GitHub Releases di EvaBar</a> hanno una firma ad hoc. Non hanno una firma Apple Developer ID né notarizzazione, quindi macOS può bloccare il primo avvio.

1. Apri l’app da Applicazioni una volta e chiudi l’avviso.
2. Apri <strong>Impostazioni di Sistema → Privacy e sicurezza</strong> e scorri fino a <strong>Sicurezza</strong>.
3. Se macOS propone <strong>Apri comunque</strong> per la tua copia di EvaBar scaricata da GitHub Releases, selezionalo, poi conferma e autenticati se richiesto.

Se macOS indica che l’app <strong>è danneggiata e non può essere aperta</strong>, scarica un nuovo ZIP da GitHub Releases ed estrailo di nuovo. Prova ad aprire la copia nuova, poi usa <strong>Apri comunque</strong> se macOS elenca l’app in <strong>Privacy e sicurezza</strong>.

Se nemmeno la copia nuova si apre, <a href="https://github.com/MichaelChene/EvaBar/issues">segnala il problema</a> indicando la tua versione di macOS e il processore del Mac.

<p class="resource-source"><a href="https://support.apple.com/it-it/102445">Le indicazioni di Apple per aprire le app sul Mac</a>.</p>

</section>
`,
    },
    expressions: {
      title: "Espressioni e funzioni della calcolatrice per Mac — EvaBar",
      heading: "Espressioni e funzioni della calcolatrice sul Mac",
      description:
        "Prova le espressioni di EvaBar per sconti, medie, resti, logaritmi e trigonometria. Scopri come formattare i risultati che copi.",
      body: `Digita un’espressione completa nella calcolatrice di EvaBar nella barra dei menu per vedere la risposta aggiornarsi mentre scrivi. Usa il punto per i decimali e la virgola tra gli argomenti delle funzioni.

## Espressioni da provare

| Attività | Espressione | Risultato |
| --- | --- | --- |
| Applicare uno sconto del 15% a 240 | <code>240 * (1 - 15 / 100)</code> | 204 |
| Media di tre valori | <code>avg(12,18,24)</code> | 18 |
| Trovare un resto | <code>17 % 5</code> | 2 |
| Combinare una potenza e una radice quadrata | <code>2^3 + sqrt(81)</code> | 17 |
| Usare un logaritmo in base 3 | <code>log(81,3)</code> | 4 |
| Trovare il seno di 30 gradi | <code>sin(30 * pi / 180)</code> | 0.5 |

L’esempio dello sconto divide per 100 per trasformare il 15% in un decimale. Per calcolare l’importo dello sconto, digita <code>240 * 15 / 100</code> e ottieni <strong>36</strong>. Usa l’operatore <code>%</code> quando vuoi il resto di una divisione, come in <code>17 % 5</code>.

Nell’esempio del seno, <code>30 * pi / 180</code> converte 30 gradi in radianti. Usa la stessa conversione ogni volta che passi un angolo in gradi a <code>sin()</code>, <code>cos()</code> o <code>tan()</code>.

## Riferimento completo di operatori e funzioni

Apri il pannello **f** in EvaBar per consultare l’elenco in qualsiasi momento.

| Categoria | Sintassi | Descrizione |
| --- | --- | --- |
| Operatori | <code>+</code> <code>-</code> <code>*</code> <code>/</code> <code>%</code> <code>^</code> | Addizione, sottrazione, moltiplicazione, divisione, resto e potenza |
| Aritmetica e costanti | <code>abs(x)</code> <code>sqrt(x)</code> <code>pow(x,y)</code> <code>mod(x,y)</code> <code>ln(x)</code> <code>log(x,y)</code> <code>pi</code> | Valore assoluto, radice quadrata, potenza, resto, logaritmo naturale, logaritmo in base y e π |
| Statistica e arrotondamento | <code>min(x,y,...)</code> <code>max(x,y,...)</code> <code>avg(x,y,...)</code> <code>round(x)</code> <code>floor(x)</code> <code>ceil(x)</code> | Minimo, massimo, media, arrotondamento più vicino, per difetto e per eccesso |
| Trigonometria (radianti) | <code>sin(x)</code> <code>cos(x)</code> <code>tan(x)</code> <code>arcsin(x)</code> <code>arccos(x)</code> <code>arctan(x)</code> <code>atan2(y,x)</code> | Funzioni trigonometriche e inverse (alias <code>asin</code>, <code>acos</code>, <code>atan</code>) |

## Precisione decimale esatta e simboli incollati

EvaBar calcola decimali finiti e grandi interi con aritmetica decimale esatta: <code>0.1 + 0.2</code> restituisce esattamente <strong>0.3</strong> e <code>9007199254740992 + 1</code> dà <strong>9,007,199,254,740,993</strong> senza arrotondamenti binari.

Puoi anche incollare formule con <code>×</code>, <code>÷</code>, <code>−</code>, <code>π</code> o notazione scientifica come <code>1.5e6</code>.

## Controllare il formato dei risultati copiati

Una volta ottenuto il risultato, premi <kbd>Invio</kbd> per copiarlo. Se ti serve un formato specifico per un foglio di calcolo o un report, apri <strong>… → Preferenze</strong> e imposta il numero di cifre decimali (0–15) e i separatori decimale e di gruppi. Il formato vale sia per i risultati visualizzati sia per quelli copiati. Continua a usare il punto quando inserisci un decimale in un’espressione, anche se il risultato mostra una virgola. Vedi <a href="/features/#result-format">preferenze del formato risultato</a>.
`,
    },
  },
};
