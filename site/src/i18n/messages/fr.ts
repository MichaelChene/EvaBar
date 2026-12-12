import type { SiteMessages } from "../types";

export const fr: SiteMessages = {
  common: {
    operatingSystem: "macOS 13 ou version ultérieure",
    skipToContent: "Aller au contenu",
    homeLabel: "Accueil EvaBar",
    mainNavLabel: "Navigation principale",
    footerNavLabel: "Navigation de pied de page",
    languageMenuLabel: "Changer de langue",
    languageMenuTitle: "Langue",
    nav: {
      preview: "Aperçu",
      features: "Fonctionnalités",
      quickStart: "Prise en main",
      resources: "Ressources",
      github: "GitHub",
    },
    footer: {
      productHeading: "Produit",
      guidesHeading: "Guides et comparatifs",
      projectHeading: "Projet",
      home: "Accueil",
      download: "Télécharger",
      releases: "Versions",
      issues: "Problèmes",
      license: "Licence MIT",
    },
    breadcrumbLabel: "Fil d’Ariane",
    breadcrumbHome: "Accueil",
    breadcrumbResources: "Ressources",
    articleBack: "Ressources",
    updatedOn: "Mis à jour le {date}",
    relatedPages: "Pages associées",
    downloadEvaBar: "Télécharger EvaBar",
    onThisPage: "Sur cette page",
    author: "Michael Chene",
    shareImageAlt: "EvaBar pour Mac, avec la calculatrice flottante visible au-dessus du bureau",
    screenshotAlt: "Calculatrice flottante d’EvaBar avec l’apparence Liquid Glass",
  },
  home: {
    title: "EvaBar — Calculatrice de barre des menus gratuite pour Mac",
    description:
      "EvaBar (ex-CalcBar2) est une calculatrice de barre des menus gratuite et open source pour Mac. Ouvre-la par raccourci et copie le résultat.",
    eyebrow: "Calcule sans quitter ton flux.",
    heading: "Calculatrice de barre des menus",
    headingAccent: "pour Mac.",
    lead: "EvaBar, anciennement CalcBar2, est gratuite et open source. Ouvre la calculatrice flottante avec un raccourci global, saisis une expression et appuie sur Entrée pour copier le résultat.",
    downloadForMac: "Télécharger pour Mac",
    viewMacDownloads: "Voir les téléchargements",
    releaseNotes: "Notes de version",
    universal: "Universelle",
    universalArchitecture: "Apple silicon et Intel",
    appleSilicon: "Apple silicon",
    appleSiliconArchitecture: "ARM64",
    intel: "Intel",
    intelArchitecture: "x86_64",
    unavailable: "Indisponible",
    requirementsMacOS: "macOS 13+",
    chipAppleSilicon: "Apple silicon",
    chipIntel: "Intel",
    chipJoin: " et ",
    betaDownloads: "Les téléchargements bêta",
    betaNote: "sont distribués sans signature Apple Developer ID ni notarisation.",
    howToOpenBeta: "Comment ouvrir la bêta",
    previewNote: "Dans EvaBar, Liquid Glass est disponible sur macOS 26 et versions ultérieures. {link}",
    appearanceSettings: "Réglages de l’apparence",
    preview: {
      figureLabel: "Aperçu interactif d’EvaBar",
      panelAlt: "Calculatrice flottante EvaBar sur Mac ({appearance}) : {expression} = {result}",
      appearanceGroup: "Apparence de l’aperçu",
      examplesGroup: "Exemples de calculs",
      tryExample: "Essayer un exemple",
      copyResult: "Copier le résultat",
      copied: "Copié !",
      clipboardUnavailable: "Presse-papiers indisponible",
      expressionResult: "Résultat de l’expression",
      appearances: {
        liquidGlass: "Liquid Glass",
        classic: "Classique",
      },
      examples: {
        splitBill: "Partager une addition",
        useFunction: "Utiliser une fonction",
        planBudget: "Planifier un budget",
      },
    },
    features: {
      eyebrow: "Fonctionnalités",
      heading: "Une petite barre qui fait beaucoup.",
      items: [
        {
          heading: "Toujours à un raccourci",
          description: "Ouvre la barre flottante depuis n’importe quelle app, saisis ton expression et appuie sur Entrée pour copier le résultat.",
        },
        {
          heading: "Garde-la sous les yeux",
          description:
            "Clique sur le cadenas pour garder EvaBar au-dessus de ton espace de travail. Déverrouille-le pour fermer la barre en cliquant ailleurs.",
        },
        {
          heading: "Des nombres à ta façon",
          description:
            "Définis le nombre de décimales et choisis tes séparateurs décimal et de groupes dans les préférences.",
        },
      ],
      detailsLink: "Voir toutes les fonctionnalités et préférences",
    },
    quickStart: {
      eyebrow: "Prise en main",
      heading: "Un raccourci.",
      headingAccent: "Partout où tu travailles.",
      shortcutLabel: "Contrôle, Maj, Espace",
      spaceKey: "Espace",
      steps: [
        {
          heading: "Installer EvaBar",
          body: "Décompresse le téléchargement et place l’app dans ton dossier Applications.",
        },
        {
          heading: "Ouvrir la barre",
          body: "Clique sur EvaBar dans la barre des menus ou appuie sur Contrôle–Maj–Espace.",
        },
        {
          heading: "Saisir et copier",
          body: "Saisis un calcul et appuie sur Entrée pour copier le résultat.",
        },
      ],
      betaAside: "Si macOS bloque la bêta, consulte {link}.",
      betaLink: "les instructions de premier lancement",
    },
    faq: {
      heading: "Questions fréquentes",
      macsQuestion: "Quels Mac peuvent exécuter EvaBar ?",
      macsAnswer: "EvaBar nécessite macOS 13 ou version ultérieure.",
      downloadsFor: "Des téléchargements sont disponibles pour les Mac {chips}.",
      macsFallback: "Consulte les {link} pour connaître les modèles de Mac compatibles.",
      freeOfflineQuestion: "EvaBar est-elle gratuite, open source et hors ligne ?",
      freeOfflineAnswer:
        "Oui. EvaBar est gratuite sous licence MIT, fonctionne entièrement hors ligne sur ton Mac et n’inclut ni publicité, ni compte, ni télémétrie.",
      alwaysOnTopQuestion: "Puis-je garder EvaBar toujours au premier plan ?",
      alwaysOnTopAnswer:
        "Oui. Clique sur le cadenas pour épingler la calculatrice flottante au-dessus des tableurs, éditeurs et navigateurs. Voir le <a href=\"/guides/floating-calculator/\">guide de la calculatrice flottante</a>.",
      precisionQuestion: "Comment EvaBar gère-t-elle les grands nombres et la précision ?",
      precisionAnswer:
        "EvaBar utilise l’arithmétique décimale exacte pour les entiers et décimaux finis, évitant les erreurs comme <code>0.1 + 0.2</code> ou au-delà de <code>2^53</code>. Règle le format dans les <a href=\"/features/#result-format\">préférences</a>.",
      expressionsQuestion: "Comment écrire des expressions ?",
      expressionsAnswer:
        "Utilise un point pour les nombres décimaux, des virgules entre les arguments des fonctions et des radians pour la trigonométrie. Essaye <code>avg(12,18,24)</code> ou <code>sin(pi / 2)</code>. Ouvre le panneau <strong>f</strong> ou la <a href=\"/guides/calculator-expressions/\">référence des fonctions</a>.",
      languagesQuestion: "Quelles langues sont disponibles ?",
      languagesAnswer: "EvaBar suit la langue du système par défaut. Choisis {languages} dans les préférences.",
      languagesList:
        "l’anglais, le chinois simplifié, le chinois traditionnel, le japonais, le coréen, l’allemand, le français, l’espagnol, le portugais du Brésil ou l’italien",
    },
    resources: {
      heading: "Guides et comparatifs",
    },
  },
  features: {
    title: "Fonctionnalités d’EvaBar — icônes, raccourcis et plus",
    heading: "Fonctionnalités et préférences d’EvaBar",
    description:
      "Active ou désactive Liquid Glass, change ou masque l’icône de la barre des menus et règle les raccourcis clavier et le format des nombres dans EvaBar.",
    toc: {
      appearance: "Apparence",
      menuBarIcon: "Icône de la barre des menus",
      globalShortcut: "Raccourci global",
      calculatorPanel: "Calculatrice flottante",
      resultFormat: "Format du résultat",
      startupAndLanguage: "Démarrage et langue",
    },
    appearance: {
      heading: "Apparence Liquid Glass et classique",
      paragraphs: [
        "Sur macOS 26 et versions ultérieures, EvaBar utilise Liquid Glass par défaut pour la calculatrice flottante, sa barre d’outils et des contrôles comme les interrupteurs et les menus déroulants. Pour changer l’apparence, ouvre <strong>… → Préférences → Apparence</strong> et utilise l’interrupteur <strong>Liquid Glass</strong> sous <strong>Masquer l’icône de la barre des menus</strong>.",
        "L’apparence classique utilise du verre dépoli pour flouter le fond d’écran derrière la calculatrice flottante. Les versions de macOS prises en charge antérieures utilisent cette apparence par défaut. <a href=\"/#preview\">Compare les deux apparences dans l’aperçu sur le bureau</a>.",
      ],
    },
    menuBarIcon: {
      heading: "Changer ou masquer l’icône de la barre des menus du Mac",
      intro:
        "Clique sur l’icône EvaBar dans la barre des menus de macOS pour ouvrir la calculatrice. Clique à nouveau pour fermer le panneau. L’icône par défaut est <strong>f</strong>. Pour la changer, ouvre <strong>… → Préférences → Apparence → Icône de la barre des menus</strong> et choisis un symbole. La barre des menus se met à jour immédiatement.",
      iconGridLabel: "Icônes de barre des menus disponibles",
      iconLabels: {
        brandMark: "EvaBar (f)",
        plusMinus: "Plus ou moins",
        percent: "Pourcentage",
        numberSign: "Croisillon",
        division: "Division",
        equals: "Égal",
        notEqual: "Différent",
        pi: "Constante pi",
        summation: "Sommation",
        squareRoot: "Racine carrée",
      },
      afterGrid:
        "Active <strong>Masquer l’icône de la barre des menus</strong> pour la retirer de la barre des menus. Utilise ton raccourci configuré pour ouvrir la calculatrice. Si le raccourci est désactivé, rouvre l’app depuis Applications. Désactive le même réglage pour afficher à nouveau l’icône.",
    },
    globalShortcut: {
      heading: "Définir un raccourci global pour la calculatrice",
      body: "Par défaut, c’est <kbd>Contrôle–Maj–Espace</kbd>. Dans <strong>… → Préférences → Raccourci global</strong>, clique sur le raccourci et appuie sur une combinaison qui inclut <kbd>Contrôle</kbd>, <kbd>Option</kbd> ou <kbd>Commande</kbd>. Appuie sur <kbd>Échap</kbd> pour annuler l’enregistrement. Utilise le <strong>×</strong> à côté du raccourci pour le désactiver, ou fais un Ctrl-clic sur le contrôle du raccourci et choisis <strong>Rétablir le raccourci par défaut</strong>.",
    },
    calculatorPanel: {
      heading: "Épingler, calculer et copier",
      items: [
        "<strong>Panneau flottant.</strong> Clique sur le cadenas pour garder la calculatrice visible pendant que tu travailles dans une autre fenêtre. Déverrouille-le pour la fermer en cliquant à l’extérieur.",
        "<strong>Expressions en direct.</strong> Saisis un calcul complet et vois le résultat au fil de la frappe. Utilise les opérations arithmétiques, les puissances, les moyennes, les arrondis, les logarithmes et la trigonométrie. Le bouton <strong>f</strong> dans le panneau ouvre la référence des fonctions.",
        "<strong>Presse-papiers.</strong> Appuie sur <kbd>Entrée</kbd> pendant la saisie d’une expression, ou clique sur le bouton de copie. Quand la calculatrice a le focus et qu’aucun texte d’expression n’est sélectionné, <kbd>Commande–C</kbd> copie aussi le résultat.",
      ],
      link: "Essayer des expressions et des fonctions",
      linkSuffix: ".",
    },
    resultFormat: {
      heading: "Choisir les décimales et les séparateurs",
      body: "<strong>Décimales</strong> propose des réglages de 0 à 15, avec 10 par défaut. Choisis un point ou une virgule comme séparateur décimal, et une virgule, un point ou aucun séparateur de groupes. Ces réglages s’appliquent aux résultats affichés et copiés. Saisis toujours les décimales avec un point dans les expressions.",
    },
    startupAndLanguage: {
      heading: "Ouvrir à la connexion et choisir une langue",
      paragraphs: [
        "Active <strong>Ouvrir à la connexion</strong> pour qu’EvaBar soit prête à l’ouverture de ta session. Si macOS demande une autorisation, utilise <strong>Autoriser dans Réglages Système</strong> pour ouvrir le réglage concerné.",
        "EvaBar suit la langue du système par défaut. Dans <strong>Langue</strong>, choisis l’anglais, le chinois simplifié, le chinois traditionnel, le japonais, le coréen, l’allemand, le français, l’espagnol, le portugais du Brésil ou l’italien.",
      ],
    },
  },
  articles: {
    calcbar: {
      title: "Alternative à CalcBar 1.6 pour Mac — EvaBar",
      heading: "CalcBar 1.6 vs EvaBar",
      description:
        "Compare CalcBar 1.6 et EvaBar : prix, compatibilité macOS, précision des grands nombres, résultats longs, langues de l’interface et Liquid Glass.",
      body: `Si tu utilises CalcBar 1.6 pour faire des calculs rapides pendant que tu travailles, EvaBar te paraîtra familière. Les deux apps permettent d’ouvrir une calculatrice avec un raccourci, de saisir une expression complète et d’épingler le panneau au-dessus des autres fenêtres. Si tu prévois de mettre à jour macOS, vérifie quelles versions ton Mac peut exécuter.

## Principales différences

| Sujet | CalcBar 1.6 | EvaBar |
| --- | --- | --- |
| Prix et distribution | Auparavant vendu sur le Mac App Store | Téléchargements gratuits via GitHub Releases, avec le code source sous licence MIT |
| Version minimale de macOS | macOS 11.1 | macOS 13 |
| Apple silicon | Version Intel via Rosetta sur les versions de macOS prises en charge jusqu’à macOS 27 | Téléchargement natif pour Apple silicon (<code>arm64</code>) |
| Précision des grands nombres | Affiche des résultats en double précision, ce qui peut arrondir les grands entiers. | Conserve les chiffres des grands entiers en arithmétique décimale. <code>9007199254740992 + 1</code> donne <strong>9,007,199,254,740,993</strong> avec la virgule comme séparateur de groupes. |
| Résultats longs | Le champ de résultat tronque le texte qui dépasse sa largeur. | Le panneau s’agrandit et répartit le résultat sur autant de lignes que nécessaire. |
| Langues de l’interface | L’anglais dans la fiche archivée. | Suit la langue du système par défaut. Choisis parmi <a href="/features/#startup-and-language">10 langues d’interface</a> dans les préférences. |
| Apparence | Apparence d’origine du panneau. | Bascule entre <a href="/features/#appearance">le Liquid Glass natif et le verre dépoli classique</a> sur macOS 26 et versions ultérieures. Les versions prises en charge antérieures utilisent le verre dépoli classique. |

<p class="resource-source">La compatibilité et le comportement des résultats reposent sur le bundle CalcBar 1.6 inspecté (build 2.6). Les informations de prix et de langues proviennent de <a href="https://calcbar-k25x9c.appstor.io/">la fiche CalcBar archivée</a>.</p>

## Rosetta et macOS 28 sur Apple silicon

Sur un Mac avec Apple silicon, CalcBar 1.6 dépend de Rosetta pour exécuter sa version Intel. Apple indique qu’à partir de macOS 28, Rosetta ne sera disponible que pour certains jeux anciens. Selon cette politique, CalcBar 1.6 devrait cesser de fonctionner sur Apple silicon.

<p class="resource-source"><a href="https://support.apple.com/fr-fr/102527">Les recommandations d’Apple sur Rosetta et les apps Intel</a>.</p>

## Installer EvaBar sur ton Mac

1. Ouvre <strong>Menu Apple → À propos de ce Mac</strong> pour vérifier que tu utilises macOS 13 ou version ultérieure et savoir si ton Mac dispose d’une puce Apple silicon ou d’un processeur Intel.
2. <a href="/#download">Télécharge la version d’EvaBar</a> correspondant à ton processeur, décompresse-la et place l’app dans Applications.
`,
    },
    spotlight: {
      title: "Calculatrice Spotlight de Mac vs EvaBar",
      heading: "Calculatrice Spotlight de Mac vs EvaBar",
      description:
        "Découvre comment Spotlight gère les calculs et conversions rapides, et comment EvaBar garde une calculatrice flottante visible pendant que tu travailles.",
      body: `Pour un calcul rapide, appuie sur le raccourci par défaut de Spotlight, <kbd>Commande–Espace</kbd>, et saisis <code>144/12</code> pour voir <strong>12</strong> dans la fenêtre de recherche. Tu peux saisir une conversion de la même façon, par exemple <code>25 cm in inches</code>.

Quand tu enchaînes plusieurs calculs dans un tableur, il est utile de garder l’expression et le résultat sous les yeux pendant que tu passes d’une cellule à l’autre. EvaBar dispose d’un panneau flottant que tu peux épingler au-dessus du tableur pour ce type de travail.

## Spotlight et EvaBar en comparaison

| Tâche | Spotlight | EvaBar |
| --- | --- | --- |
| Raccourci par défaut | <kbd>Commande–Espace</kbd> | <kbd>Contrôle–Maj–Espace</kbd>. Tu peux aussi cliquer sur l’icône de la barre des menus. |
| Où apparaissent les résultats | Dans la fenêtre de recherche de Spotlight. | Dans un panneau flottant que tu peux épingler au-dessus de ton espace de travail. |
| Calculs | Expressions mathématiques et conversions de devises, de températures et de mesures. | Expressions mathématiques avec des fonctions comme <code>avg()</code> et <code>log()</code>. Appuie sur <kbd>Entrée</kbd> pour copier le résultat. |
| Configuration | Intégrée à macOS. | App gratuite et open source pour macOS 13 ou version ultérieure. |

<p class="resource-source">Consulte le guide d’Apple sur <a href="https://support.apple.com/fr-fr/guide/mac-help/mchldd6ba066/mac">les calculs et les conversions dans Spotlight</a>.</p>

## Calculer une moyenne pour chaque ligne d’un tableur

Imagine que chaque ligne ait besoin de la moyenne de trois mesures. Le tableur ouvert, ouvre EvaBar et clique sur le cadenas pour l’épingler. Saisis <code>avg(12,18,24)</code> et appuie sur <kbd>Entrée</kbd> pour copier <strong>18</strong>.

Clique sur la cellule qui doit recevoir le résultat et colle-le. Le panneau épinglé reste visible : tu peux donc revenir au champ d’expression et saisir les mesures de la ligne suivante.
`,
    },
    appleCalculator: {
      title: "Calculette Apple vs EvaBar pour Mac",
      heading: "Calculette Apple vs EvaBar",
      description:
        "Compare la Calculette intégrée à macOS avec EvaBar : raccourci global, épinglage au premier plan, barre des menus et précision décimale exacte.",
      body: `L’app Calculette intégrée à macOS est très pratique pour le pavé numérique, les modes scientifique et programmeur ainsi que les conversions. En revanche, pour un calcul rapide au milieu d’un autre travail, changer de fenêtre casse le rythme.

EvaBar complète la Calculette système en restant dans la barre des menus, prête à s’ouvrir par raccourci clavier et à rester épinglée au-dessus de tes fenêtres.

## Calculette Apple et EvaBar en comparaison

| Fonctionnalité | Calculette Apple | EvaBar |
| --- | --- | --- |
| Ouverture | Applications, Dock ou Spotlight | Raccourci global (<kbd>Contrôle–Maj–Espace</kbd>) ou icône de barre des menus |
| Toujours au premier plan | Fenêtre standard qui passe à l’arrière-plan | Un clic sur le cadenas épingle la barre flottante au-dessus de tout |
| Style de saisie | Clavier numérique, modes scientifique/programmeur, Notes mathématiques | Barre d’expression en direct sur une ligne avec plus de 22 fonctions |
| Copie du résultat | Copie manuelle avec <kbd>Commande–C</kbd> | Appuie sur <kbd>Entrée</kbd> pour copier immédiatement le résultat formaté |
| Format des nombres | Suit les réglages régionaux | Décimales (0–15) et séparateurs personnalisés |
| Prix et disponibilité | Préinstallée sur macOS | Gratuite, open source (MIT), hors ligne, macOS 13+ |

## Quand utiliser chacune

Utilise la **Calculette Apple** pour le mode programmeur (hexadécimal, binaire), les conversions de devises et d’unités ou les Notes mathématiques.

Utilise **EvaBar** pour disposer d’une calculatrice toujours au premier plan sur Mac, ouverte d’un raccourci, exacte sur les grands nombres et copiée avec <kbd>Entrée</kbd>.

## Démarrer avec EvaBar

1. <a href="/#download">Télécharge EvaBar</a> pour Mac Apple silicon ou Intel.
2. Appuie sur <kbd>Contrôle–Maj–Espace</kbd>, saisis <code>(480 + 96) / 3</code> et appuie sur <kbd>Entrée</kbd>.
3. Épingle la barre ou explore toutes les <a href="/features/">fonctionnalités et préférences</a>.
`,
    },
    numiSoulver: {
      title: "Alternative gratuite à Numi et Soulver sur Mac — EvaBar",
      heading: "Numi et Soulver vs EvaBar",
      description:
        "Compare les calculatrices bloc-notes Numi et Soulver avec EvaBar, une calculatrice de barre des menus gratuite et open source pour Mac.",
      body: `Les calculatrices bloc-notes comme Soulver et Numi transforment les calculs en documents multilignes avec variables, langage naturel et conversions de devises ou d’unités.

Si tu cherches surtout une calculatrice de barre des menus légère et gratuite qui s’ouvre sur n’importe quelle app, évalue une expression avec précision et copie la réponse d’une touche, EvaBar se concentre sur ce flux rapide.

## Calculatrices bloc-notes et EvaBar en comparaison

| Critère | Numi / Soulver | EvaBar |
| --- | --- | --- |
| Flux principal | Bloc-notes de calcul multiligne avec variables | Barre flottante monoligne pour calculs instantanés |
| Langage naturel et unités | Devises, fuseaux horaires et unités | Expressions mathématiques, décimaux exacts et fonctions |
| Encombrement | Fenêtre document dédiée (mode barre des menus dans Soulver) | Barre compacte épinglable ou masquée au clic extérieur |
| Raccourci et copie | Variable selon la configuration | Raccourci global intégré (<kbd>Contrôle–Maj–Espace</kbd>) et copie avec <kbd>Entrée</kbd> |
| Prix et licence | Soulver est payante ; Numi open source avec versions/extensions payantes | Entièrement gratuite et open source sous licence MIT |
| Interface | Éditeurs bloc-notes dédiés | AppKit natif avec Liquid Glass macOS 26+, 10 icônes et 10 langues |

## Choisir l’outil adapté

Choisis **Soulver** ou **Numi** pour des feuilles multilignes où chaque ligne réutilise les totaux précédents ou pour les conversions en langage naturel.

Choisis **EvaBar** pour une calculatrice Mac gratuite, open source et discrète qui préserve la précision décimale et place la réponse dans le presse-papiers en une seconde.

## Essayer EvaBar

<a href="/#download">Télécharge EvaBar pour macOS 13+</a> ou parcours la <a href="/guides/calculator-expressions/">référence complète des expressions et fonctions</a>.
`,
    },
    floating: {
      title: "Calculatrice flottante sur Mac : comment l’utiliser — EvaBar",
      heading: "Comment utiliser une calculatrice flottante sur Mac",
      description:
        "Ouvre EvaBar avec Contrôle–Maj–Espace, épingle la calculatrice flottante au-dessus des fenêtres du Mac et appuie sur Entrée pour copier le résultat.",
      figureAlt: "Calculatrice flottante d’EvaBar avec l’apparence Liquid Glass",
      body: `## Ouvrir la calculatrice avec un raccourci clavier

1. <a href="/#download">Télécharge EvaBar</a> pour ton Mac, décompresse-la et place l’app dans Applications. macOS 13 ou version ultérieure est requis.
2. Dans Applications, ouvre <strong>EvaBar</strong>. Si macOS bloque la bêta, <a href="#open-beta">suis les étapes de premier lancement ci-dessous</a>.
3. Passe à l’app dans laquelle tu travailles et appuie sur le raccourci par défaut, <kbd>Contrôle–Maj–Espace</kbd>, pour faire apparaître la calculatrice. Tu peux aussi cliquer sur l’icône EvaBar de la barre des menus lorsqu’elle est visible.
4. Saisis <code>(480 + 96) / 3</code>. Le résultat se met à jour au fil de la saisie. Appuie sur <kbd>Entrée</kbd> pour copier <strong>192</strong> et le coller là où tu en as besoin.

<!-- figure -->

## Garder la calculatrice au-dessus des autres fenêtres

S’il te reste des valeurs à calculer, clique sur le cadenas avant de revenir à ton tableur, ton éditeur ou ton navigateur. La calculatrice reste visible pendant que tu colles les résultats et que tu traites les expressions suivantes.

Quand tu as terminé, déverrouille le panneau pour qu’un clic à l’extérieur le ferme. Tu peux aussi appuyer sur <kbd>Échap</kbd> lorsque la calculatrice a le focus. Si les préférences ou le panneau des fonctions sont ouverts, <kbd>Échap</kbd> les ferme d’abord. Ces panneaux fermés, <kbd>Échap</kbd> masque la calculatrice.

## Changer le raccourci ou ouvrir l’app à la connexion

Pour utiliser un autre raccourci clavier, ouvre <strong>… → Préférences</strong> et lance l’enregistrement sous <strong>Raccourci global</strong>. Appuie sur une combinaison qui inclut <kbd>Contrôle</kbd>, <kbd>Option</kbd> ou <kbd>Commande</kbd>. Si l’app indique que le raccourci est indisponible, essaye une autre combinaison.

Pendant que tu es dans les préférences, tu peux aussi activer <strong>Ouvrir à la connexion</strong> pour qu’EvaBar soit prête à l’ouverture de ta session.

<section aria-labelledby="open-beta">

<h2 id="open-beta">Ouvrir la bêta d’EvaBar pour la première fois</h2>

Les téléchargements bêta depuis <a href="https://github.com/MichaelChene/EvaBar/releases">GitHub Releases d’EvaBar</a> sont signés ad hoc. Ils n’ont ni signature Apple Developer ID ni notarisation, macOS peut donc bloquer le premier lancement.

1. Ouvre l’app depuis Applications une première fois et ferme l’alerte.
2. Ouvre <strong>Réglages Système → Confidentialité et sécurité</strong> et fais défiler jusqu’à <strong>Sécurité</strong>.
3. Si macOS propose <strong>Ouvrir quand même</strong> pour ta copie d’EvaBar provenant de GitHub Releases, sélectionne-le, puis confirme et authentifie-toi si demandé.

Si macOS indique que l’app <strong>est endommagée et ne peut pas être ouverte</strong>, télécharge un nouveau ZIP depuis GitHub Releases et extrais-le à nouveau. Essaye d’ouvrir la nouvelle copie, puis utilise <strong>Ouvrir quand même</strong> si macOS liste l’app dans <strong>Confidentialité et sécurité</strong>.

Si la nouvelle copie ne s’ouvre toujours pas, <a href="https://github.com/MichaelChene/EvaBar/issues">signale le problème</a> en précisant ta version de macOS et le processeur de ton Mac.

<p class="resource-source"><a href="https://support.apple.com/fr-fr/102445">Les recommandations d’Apple pour ouvrir des apps sur un Mac</a>.</p>

</section>
`,
    },
    expressions: {
      title: "Expressions et fonctions de calculatrice sur Mac — EvaBar",
      heading: "Expressions et fonctions de calculatrice sur Mac",
      description:
        "Essaie les expressions d’EvaBar pour les remises, les moyennes, les restes, les logarithmes et la trigonométrie. Découvre comment formater tes résultats.",
      body: `Saisis une expression complète dans la calculatrice de barre des menus d’EvaBar pour voir la réponse se mettre à jour au fil de la frappe. Utilise un point pour les décimales et des virgules entre les arguments des fonctions.

## Expressions à essayer

| Tâche | Expression | Résultat |
| --- | --- | --- |
| Appliquer une remise de 15 % sur 240 | <code>240 * (1 - 15 / 100)</code> | 204 |
| Moyenne de trois valeurs | <code>avg(12,18,24)</code> | 18 |
| Trouver un reste | <code>17 % 5</code> | 2 |
| Combiner une puissance et une racine carrée | <code>2^3 + sqrt(81)</code> | 17 |
| Utiliser un logarithme en base 3 | <code>log(81,3)</code> | 4 |
| Trouver le sinus de 30 degrés | <code>sin(30 * pi / 180)</code> | 0.5 |

Dans l’exemple de remise, on divise par 100 pour transformer 15 % en décimal. Pour calculer le montant de la remise lui-même, saisis <code>240 * 15 / 100</code> pour obtenir <strong>36</strong>. Utilise l’opérateur <code>%</code> quand tu veux le reste d’une division, comme dans <code>17 % 5</code>.

Dans l’exemple du sinus, <code>30 * pi / 180</code> convertit 30 degrés en radians. Utilise la même conversion chaque fois que tu passes un angle en degrés à <code>sin()</code>, <code>cos()</code> ou <code>tan()</code>.

## Référence complète des opérateurs et fonctions

Ouvre le panneau **f** dans EvaBar pour consulter cette liste à tout moment.

| Catégorie | Syntaxe | Description |
| --- | --- | --- |
| Opérateurs | <code>+</code> <code>-</code> <code>*</code> <code>/</code> <code>%</code> <code>^</code> | Addition, soustraction, multiplication, division, reste et puissance |
| Arithmétique et constantes | <code>abs(x)</code> <code>sqrt(x)</code> <code>pow(x,y)</code> <code>mod(x,y)</code> <code>ln(x)</code> <code>log(x,y)</code> <code>pi</code> | Valeur absolue, racine carrée, puissance, reste, logarithme naturel, logarithme en base y et π |
| Statistiques et arrondis | <code>min(x,y,...)</code> <code>max(x,y,...)</code> <code>avg(x,y,...)</code> <code>round(x)</code> <code>floor(x)</code> <code>ceil(x)</code> | Minimum, maximum, moyenne, arrondi au plus proche, inférieur et supérieur |
| Trigonométrie (radians) | <code>sin(x)</code> <code>cos(x)</code> <code>tan(x)</code> <code>arcsin(x)</code> <code>arccos(x)</code> <code>arctan(x)</code> <code>atan2(y,x)</code> | Fonctions trigonométriques et inverses (alias <code>asin</code>, <code>acos</code>, <code>atan</code>) |

## Précision décimale exacte et symboles collés

EvaBar effectue une arithmétique décimale exacte pour les décimaux finis et les grands entiers : <code>0.1 + 0.2</code> renvoie exactement <strong>0.3</strong> et <code>9007199254740992 + 1</code> donne <strong>9,007,199,254,740,993</strong> sans arrondi binaire.

Tu peux aussi coller directement des formules contenant <code>×</code>, <code>÷</code>, <code>−</code>, <code>π</code> ou la notation scientifique comme <code>1.5e6</code>.

## Contrôler le format des résultats copiés

Une fois ta réponse obtenue, appuie sur <kbd>Entrée</kbd> pour la copier. Si tu as besoin d’un format précis pour un tableur ou un rapport, ouvre <strong>… → Préférences</strong> et définis le nombre de décimales (0–15) ainsi que les séparateurs décimal et de groupes. Le format s’applique aux résultats affichés comme aux résultats copiés. Continue à utiliser un point pour saisir une décimale dans une expression, même si le résultat s’affiche avec une virgule. Voir les <a href="/features/#result-format">préférences de format</a>.
`,
    },
  },
};
