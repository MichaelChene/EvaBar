export const en = {
  common: {
    operatingSystem: "macOS 13 or later",
    skipToContent: "Skip to content",
    homeLabel: "EvaBar home",
    mainNavLabel: "Main navigation",
    footerNavLabel: "Footer navigation",
    languageMenuLabel: "Change language",
    languageMenuTitle: "Language",
    nav: {
      preview: "Preview",
      features: "Features",
      quickStart: "Quick start",
      resources: "Resources",
      github: "GitHub",
    },
    footer: {
      productHeading: "Product",
      guidesHeading: "Guides & comparisons",
      projectHeading: "Project",
      home: "Home",
      download: "Download",
      releases: "Releases",
      issues: "Issues",
      license: "MIT License",
    },
    breadcrumbLabel: "Breadcrumb",
    breadcrumbHome: "Home",
    breadcrumbResources: "Resources",
    articleBack: "Resources",
    updatedOn: "Updated {date}",
    relatedPages: "Related pages",
    downloadEvaBar: "Download EvaBar",
    onThisPage: "On this page",
    author: "Michael Chene",
    shareImageAlt: "EvaBar for Mac, with the floating calculator bar visible over the desktop",
    screenshotAlt: "EvaBar’s floating calculator in the Liquid Glass appearance",
  },
  home: {
    title: "EvaBar — Free Menu Bar Calculator for Mac",
    description:
      "EvaBar, formerly CalcBar2, is a free, open-source menu bar calculator for Mac. Open it with a global shortcut and press Return to copy the result.",
    eyebrow: "Do the math. Stay in flow.",
    heading: "Menu bar calculator",
    headingAccent: "for Mac.",
    lead: "EvaBar, formerly CalcBar2, is free and open source. Open the floating calculator with a global shortcut, type an expression, and press Return to copy the result.",
    downloadForMac: "Download for Mac",
    viewMacDownloads: "View Mac downloads",
    releaseNotes: "Release notes",
    universal: "Universal",
    universalArchitecture: "Apple silicon and Intel",
    appleSilicon: "Apple silicon",
    appleSiliconArchitecture: "ARM64",
    intel: "Intel",
    intelArchitecture: "x86_64",
    unavailable: "Unavailable",
    requirementsMacOS: "macOS 13+",
    chipAppleSilicon: "Apple silicon",
    chipIntel: "Intel",
    chipJoin: " and ",
    betaDownloads: "Beta downloads",
    betaNote: "are distributed without an Apple Developer ID signature or notarization.",
    howToOpenBeta: "How to open the beta",
    previewNote: "In EvaBar, Liquid Glass is available on macOS 26 and later. {link}",
    appearanceSettings: "Appearance settings",
    preview: {
      figureLabel: "EvaBar interactive preview",
      panelAlt: "EvaBar floating calculator on Mac ({appearance}): {expression} = {result}",
      appearanceGroup: "Preview appearance",
      examplesGroup: "Calculation examples",
      tryExample: "Try an example",
      copyResult: "Copy result",
      copied: "Copied",
      clipboardUnavailable: "Clipboard unavailable",
      expressionResult: "Expression result",
      appearances: {
        liquidGlass: "Liquid Glass",
        classic: "Classic",
      },
      examples: {
        splitBill: "Split a bill",
        useFunction: "Use a function",
        planBudget: "Plan a budget",
      },
    },
    features: {
      eyebrow: "Features",
      heading: "A little bar that does a lot.",
      items: [
        {
          heading: "Always a shortcut away",
          description: "Open the floating bar from any app, type your expression, and press Return to copy the result.",
        },
        {
          heading: "Keep it in view",
          description:
            "Click the lock to keep EvaBar above your workspace. Unlock it to dismiss the bar by clicking anywhere else.",
        },
        {
          heading: "Numbers on your terms",
          description:
            "Set the decimal precision and choose your decimal and thousands separators in Preferences.",
        },
      ],
      detailsLink: "See all features and preferences",
    },
    quickStart: {
      eyebrow: "Quick start",
      heading: "One shortcut.",
      headingAccent: "Any workspace.",
      shortcutLabel: "Control, Shift, Space",
      spaceKey: "Space",
      steps: [
        {
          heading: "Install EvaBar",
          body: "Unzip the download and move the app to your Applications folder.",
        },
        {
          heading: "Open the bar",
          body: "Click EvaBar in the menu bar or press Control–Shift–Space.",
        },
        {
          heading: "Type and copy",
          body: "Enter a calculation and press Return to copy the result.",
        },
      ],
      betaAside: "If macOS blocks the beta, see {link}.",
      betaLink: "first-launch instructions",
    },
    faq: {
      heading: "Common questions",
      macsQuestion: "Which Macs can run EvaBar?",
      macsAnswer: "EvaBar requires macOS 13 or later.",
      downloadsFor: "Downloads are available for {chips} Macs.",
      macsFallback: "See the {link} for supported Mac models.",
      freeOfflineQuestion: "Is EvaBar free, open source, and offline?",
      freeOfflineAnswer:
        "Yes. EvaBar is free under the MIT license, runs completely offline on your Mac, and includes no ads, accounts, or telemetry.",
      alwaysOnTopQuestion: "Can I keep EvaBar always on top of other windows?",
      alwaysOnTopAnswer:
        "Yes. Click the lock button to pin the floating calculator above spreadsheets, editors, and browsers. Read the <a href=\"/guides/floating-calculator/\">floating calculator guide</a> for shortcuts and tips.",
      precisionQuestion: "How does EvaBar handle large numbers and decimal precision?",
      precisionAnswer:
        "EvaBar uses exact decimal arithmetic for integers and finite decimals, avoiding floating-point rounding bugs such as <code>0.1 + 0.2</code> or integers past <code>2^53</code>. Set decimal places and separators in <a href=\"/features/#result-format\">Preferences</a>.",
      expressionsQuestion: "How do I write expressions?",
      expressionsAnswer:
        "Use a period for decimal numbers, commas between function arguments, and radians for trigonometry. Try <code>avg(12,18,24)</code> or <code>sin(pi / 2)</code>. Open the <strong>f</strong> panel or see the <a href=\"/guides/calculator-expressions/\">expression reference</a>.",
      languagesQuestion: "Which languages are available?",
      languagesAnswer: "EvaBar follows your system language by default. Choose {languages} in Preferences.",
      languagesList:
        "English, Simplified Chinese, Traditional Chinese, Japanese, Korean, German, French, Spanish, Brazilian Portuguese, or Italian",
    },
    resources: {
      heading: "Guides and comparisons",
    },
  },
  features: {
    title: "EvaBar Features — Menu Bar Icons, Shortcuts and More",
    heading: "EvaBar features and preferences",
    description:
      "Learn how to switch Liquid Glass on or off, change or hide the menu bar icon, and set keyboard shortcuts and number formatting in EvaBar.",
    toc: {
      appearance: "Appearance",
      menuBarIcon: "Menu bar icon",
      globalShortcut: "Global shortcut",
      calculatorPanel: "Floating calculator",
      resultFormat: "Result format",
      startupAndLanguage: "Startup and language",
    },
    appearance: {
      heading: "Liquid Glass and classic appearance",
      paragraphs: [
        "On macOS 26 and later, EvaBar uses Liquid Glass by default for the floating calculator, its toolbar, and controls such as switches and dropdowns. To change the appearance, open <strong>… → Preferences → Appearance</strong> and use the <strong>Liquid Glass</strong> switch below <strong>Hide menu bar icon</strong>.",
        "The classic appearance uses frosted glass to blur the wallpaper behind the floating calculator. Earlier supported versions of macOS use this appearance by default. <a href=\"/#preview\">Compare both appearances in the desktop preview</a>.",
      ],
    },
    menuBarIcon: {
      heading: "Change or hide the Mac menu bar icon",
      intro:
        "Click the EvaBar icon in the macOS menu bar to open the calculator. Click it again to close the panel. The default icon is <strong>f</strong>. To change it, open <strong>… → Preferences → Appearance → Menu bar icon</strong> and pick a symbol. The menu bar updates immediately.",
      iconGridLabel: "Available menu bar icons",
      iconLabels: {
        brandMark: "EvaBar (f)",
        plusMinus: "Plus or minus",
        percent: "Percent",
        numberSign: "Number sign",
        division: "Division",
        equals: "Equals",
        notEqual: "Not equal",
        pi: "Pi constant",
        summation: "Summation",
        squareRoot: "Square root",
      },
      afterGrid:
        "Turn on <strong>Hide menu bar icon</strong> to remove it from the menu bar. Use your configured shortcut to open the calculator. If the shortcut is disabled, reopen the app from Applications. Turn off the same setting to show the icon again.",
    },
    globalShortcut: {
      heading: "Set a global calculator shortcut",
      body: "The default is <kbd>Control–Shift–Space</kbd>. In <strong>… → Preferences → Global shortcut</strong>, click the shortcut and press a combination that includes <kbd>Control</kbd>, <kbd>Option</kbd>, or <kbd>Command</kbd>. Press <kbd>Esc</kbd> to cancel recording. Use the <strong>×</strong> beside the shortcut to disable it, or Control-click the shortcut control and choose <strong>Restore default shortcut</strong>.",
    },
    calculatorPanel: {
      heading: "Pin, calculate, and copy",
      items: [
        "<strong>Floating panel.</strong> Click the lock to keep the calculator visible while you work in another window. Unlock it to dismiss it by clicking outside.",
        "<strong>Live expressions.</strong> Type a full calculation and see the result as you edit. Use arithmetic, powers, averages, rounding, logarithms, and trigonometry. The <strong>f</strong> button inside the panel opens the function reference.",
        "<strong>Clipboard.</strong> Press <kbd>Return</kbd> while editing an expression, or click the copy button. With the calculator focused and no expression text selected, <kbd>Command–C</kbd> also copies the result.",
      ],
      link: "Try calculator expressions and functions",
      linkSuffix: ".",
    },
    resultFormat: {
      heading: "Choose decimal places and separators",
      body: "<strong>Decimal places</strong> offers settings from 0 to 15, with 10 by default. Choose a period or comma as the decimal separator, and a comma, period, or no grouping separator. These settings apply to displayed and copied results. Always type decimals with a period in expressions.",
    },
    startupAndLanguage: {
      heading: "Launch at login and choose a language",
      paragraphs: [
        "Turn on <strong>Launch at login</strong> to have EvaBar ready when you sign in. If macOS asks for approval, use <strong>Allow in System Settings</strong> to open the relevant setting.",
        "EvaBar follows your system language by default. In <strong>Language</strong>, choose English, Simplified Chinese, Traditional Chinese, Japanese, Korean, German, French, Spanish, Brazilian Portuguese, or Italian.",
      ],
    },
  },
  articles: {
    calcbar: {
      title: "CalcBar 1.6 Alternative for Mac — EvaBar",
      heading: "CalcBar 1.6 vs. EvaBar",
      description:
        "Compare CalcBar 1.6 and EvaBar on price, macOS compatibility, large-number precision, long results, interface languages, and Liquid Glass.",
      body: `If you use CalcBar 1.6 for quick calculations while you work, EvaBar will feel familiar. Both apps let you open a calculator with a shortcut, type a full expression, and pin the panel above other windows. If you’re planning a macOS upgrade, check which builds your Mac can run.

## Key differences

| Topic | CalcBar 1.6 | EvaBar |
| --- | --- | --- |
| Price and distribution | Previously sold on the Mac App Store | Free downloads through GitHub Releases, with source under the MIT license |
| Minimum macOS version | macOS 11.1 | macOS 13 |
| Apple silicon | Intel build via Rosetta on supported macOS versions through macOS 27 | Native Apple silicon download (<code>arm64</code>) |
| Large-number precision | Outputs double-precision results, which can round large integers. | Preserves large integer digits in decimal arithmetic. <code>9007199254740992 + 1</code> gives <strong>9,007,199,254,740,993</strong> with comma grouping. |
| Long results | The result field clips text that exceeds its width. | The panel expands and wraps the result onto as many lines as needed. |
| Interface languages | English in the archived listing. | Follows the system language by default. Choose from <a href="/features/#startup-and-language">10 interface languages</a> in Preferences. |
| Appearance | Original panel appearance. | Switch between <a href="/features/#appearance">native Liquid Glass and classic frosted glass</a> on macOS 26 and later. Earlier supported versions use classic frosted glass. |

<p class="resource-source">Compatibility and result behavior are based on the inspected CalcBar 1.6 bundle (build 2.6). Price and language information comes from the <a href="https://calcbar-k25x9c.appstor.io/">archived CalcBar listing</a>.</p>

## Rosetta and macOS 28 on Apple silicon

On an Apple silicon Mac, CalcBar 1.6 relies on Rosetta to run its Intel build. Apple says that starting with macOS 28, Rosetta will be available only for certain older games. Under that policy, CalcBar 1.6 is expected to stop running on Apple silicon.

<p class="resource-source"><a href="https://support.apple.com/en-us/102527">Apple’s guidance on Rosetta and Intel-based apps</a>.</p>

## Set up EvaBar on your Mac

1. Open <strong>Apple menu → About This Mac</strong> to confirm you’re running macOS 13 or later and check whether your Mac has Apple silicon or an Intel processor.
2. <a href="/#download">Download the EvaBar build</a> that matches your processor, unzip it, and move the app to Applications.
`,
    },
    spotlight: {
      title: "Mac Spotlight Calculator vs. EvaBar",
      heading: "Mac Spotlight Calculator vs. EvaBar",
      description:
        "See how Spotlight handles quick calculations and conversions, and how EvaBar keeps a floating calculator visible while you work.",
      body: `For a quick calculation, press Spotlight’s default shortcut, <kbd>Command–Space</kbd>, and type <code>144/12</code> to see <strong>12</strong> in the search window. You can enter a conversion the same way, such as <code>25 cm in inches</code>.

When you’re working through several calculations in a spreadsheet, it helps to keep the expression and result in view as you move between cells. EvaBar has a floating panel you can pin above the spreadsheet for that workflow.

## Spotlight and EvaBar compared

| Task | Spotlight | EvaBar |
| --- | --- | --- |
| Default shortcut | <kbd>Command–Space</kbd> | <kbd>Control–Shift–Space</kbd>. You can also click the menu bar icon. |
| Where results appear | In the Spotlight search window. | In a floating panel you can pin above your workspace. |
| Calculations | Math expressions and conversions for currency, temperature, and measurements. | Math expressions with functions such as <code>avg()</code> and <code>log()</code>. Press <kbd>Return</kbd> to copy the result. |
| Setup | Built into macOS. | Free, open-source app for macOS 13 or later. |

<p class="resource-source">See Apple’s guide to <a href="https://support.apple.com/en-us/guide/mac-help/mchldd6ba066/mac">calculations and conversions in Spotlight</a>.</p>

## Calculate an average for each spreadsheet row

Suppose each row needs the average of three measurements. With the spreadsheet open, bring up EvaBar and click the lock to pin it. Enter <code>avg(12,18,24)</code> and press <kbd>Return</kbd> to copy <strong>18</strong>.

Click the cell that needs the result and paste it. The pinned panel stays visible, so you can click back into the expression field and enter the measurements for the next row.
`,
    },
    appleCalculator: {
      title: "Apple Calculator vs. EvaBar for Mac",
      heading: "Apple Calculator vs. EvaBar",
      description:
        "Compare the built-in macOS Calculator app with EvaBar on global shortcuts, always-on-top pinning, menu bar footprint, and exact decimal precision.",
      body: `The built-in macOS Calculator app is great for classic keypad entry, scientific and programmer modes, and unit conversions. When you only need to run quick inline formulas while working in another window, however, switching windows and losing focus slows you down.

EvaBar complements the system Calculator by living in your menu bar as a keyboard-first floating bar you can summon from any app and pin above your workspace.

## Apple Calculator and EvaBar compared

| Feature | Apple Calculator | EvaBar |
| --- | --- | --- |
| How to open | Applications, Dock, or Spotlight | Global shortcut (<kbd>Control–Shift–Space</kbd>) or menu bar icon |
| Always on top | Standard window; falls behind other apps when you click away | One-click lock pins the floating bar above any window |
| Input style | Keypad buttons, basic/scientific/programmer modes, Math Notes | Single-line live expression bar with 22+ built-in functions |
| Copying results | Copy manually with <kbd>Command–C</kbd> | Press <kbd>Return</kbd> to copy the formatted result immediately |
| Number formatting | Follows system locale | Custom decimal places (0–15) and decimal/thousands separators |
| Cost & availability | Pre-installed on macOS | Free, open source (MIT), offline, macOS 13+ |

## When to use each calculator

Use **Apple Calculator** when you need Programmer mode (hex/binary/bitwise operations), currency and unit conversions, or multi-line Math Notes.

Use **EvaBar** when you want an always-on-top calculator on Mac that opens with a single keyboard shortcut, stays visible over spreadsheets or code editors, preserves exact decimal precision for large numbers, and copies results on <kbd>Return</kbd>.

## Get started with EvaBar

1. <a href="/#download">Download EvaBar</a> for Apple silicon or Intel Macs.
2. Press <kbd>Control–Shift–Space</kbd> from any app, type an expression such as <code>(480 + 96) / 3</code>, and press <kbd>Return</kbd> to copy the result.
3. Click the lock icon to keep it pinned above your current window. Explore all <a href="/features/">features and preferences</a>.
`,
    },
    numiSoulver: {
      title: "Free Numi & Soulver Alternative for Mac — EvaBar",
      heading: "Numi & Soulver vs. EvaBar",
      description:
        "Compare multi-line notepad calculators like Numi and Soulver with EvaBar, a free, open-source menu bar calculator built for quick global-shortcut math.",
      body: `Notepad calculators such as Soulver and Numi turn calculations into multi-line documents with variables, prose, and currency or unit conversions. They shine when you are modeling a budget or keeping a scratchpad of linked numbers.

If you mostly want a lightweight, free menu bar calculator that pops up over any app, evaluates one expression accurately, and copies the answer with a single keystroke, EvaBar focuses strictly on that fast loop.

## Notepad calculators and EvaBar compared

| Aspect | Numi / Soulver | EvaBar |
| --- | --- | --- |
| Primary workflow | Multi-line calculation notepad with variables and natural language | Single-line floating menu bar calculator for instant math |
| Natural language & units | Supports currencies, time zones, and unit conversions | Focuses on mathematical expressions, exact decimals, and functions |
| Window footprint | Dedicated document window (Soulver also offers a menu bar mode) | Compact floating bar that pins above windows or dismisses on click-away |
| Global shortcut & copy | Configurable depending on the app | Built-in global shortcut (<kbd>Control–Shift–Space</kbd>); <kbd>Return</kbd> copies the result |
| Price & license | Soulver is paid software; Numi is open source with paid extensions/builds | Completely free and open source under the MIT license |
| Interface & design | Custom notepad editors | Native AppKit UI with macOS 26+ Liquid Glass, 10 icons, and 10 languages |

## Choosing the right tool for your workflow

Pick **Soulver** or **Numi** if you need multi-line sheets where later rows reference earlier totals, or if you frequently convert currencies and units in plain English.

Pick **EvaBar** if you want a zero-cost, open-source Mac calculator that stays out of the way until you press a shortcut, keeps exact decimal accuracy for integers and decimals, and puts the formatted answer straight onto your clipboard.

## Try EvaBar in seconds

<a href="/#download">Download EvaBar for macOS 13+</a>, open it with <kbd>Control–Shift–Space</kbd>, or browse the <a href="/guides/calculator-expressions/">complete expression and function reference</a>.
`,
    },
    floating: {
      title: "How to Use a Floating Calculator on Mac — EvaBar",
      heading: "How to use a floating calculator on Mac",
      description:
        "Open EvaBar with Control–Shift–Space, pin the floating calculator above other Mac windows, and press Return to copy the result.",
      figureAlt: "EvaBar’s floating calculator in the Liquid Glass appearance",
      body: `## Open the calculator with a keyboard shortcut

1. <a href="/#download">Download EvaBar</a> for your Mac, unzip it, and move the app to Applications. It requires macOS 13 or later.
2. In Applications, open <strong>EvaBar</strong>. If macOS blocks the beta, <a href="#open-beta">follow the first-launch steps below</a>.
3. Switch to the app you’re working in and press the default shortcut, <kbd>Control–Shift–Space</kbd>, to bring up the calculator. You can also click the EvaBar menu bar icon when it’s visible.
4. Type <code>(480 + 96) / 3</code>. The result updates as you type. Press <kbd>Return</kbd> to copy <strong>192</strong> and paste it where you need it.

<!-- figure -->

## Keep the calculator above other windows

If you have more values to calculate, click the lock before returning to your spreadsheet, editor, or browser. The calculator stays visible while you paste results and work through the remaining expressions.

When you’re done, unlock the panel so a click outside it dismisses it. You can also press <kbd>Esc</kbd> while the calculator has focus. If Preferences or the function panel is open, <kbd>Esc</kbd> closes it first. With those panels closed, <kbd>Esc</kbd> hides the calculator.

## Change the shortcut or open the app at login

To use a different keyboard shortcut, open <strong>… → Preferences</strong> and start recording under <strong>Global shortcut</strong>. Press a combination that includes <kbd>Control</kbd>, <kbd>Option</kbd>, or <kbd>Command</kbd>. If the app reports that the shortcut is unavailable, try another combination.

While you’re in Preferences, you can also turn on <strong>Launch at login</strong> to have EvaBar ready when you sign in.

<section aria-labelledby="open-beta">

<h2 id="open-beta">Open the EvaBar beta for the first time</h2>

The beta downloads from <a href="https://github.com/MichaelChene/EvaBar/releases">EvaBar’s GitHub Releases</a> are ad hoc signed. They lack an Apple Developer ID signature and notarization, so macOS may block the first launch.

1. Open the app from Applications once and dismiss the alert.
2. Open <strong>System Settings → Privacy &amp; Security</strong> and scroll to <strong>Security</strong>.
3. If macOS offers <strong>Open Anyway</strong> for your copy of EvaBar from GitHub Releases, select it, then confirm and authenticate if prompted.

If macOS says <strong>the app is damaged and can’t be opened</strong>, download a fresh ZIP from GitHub Releases and extract it again. Try opening the fresh copy, then use <strong>Open Anyway</strong> if macOS lists the app under <strong>Privacy &amp; Security</strong>.

If the fresh copy still won’t open, <a href="https://github.com/MichaelChene/EvaBar/issues">report the issue</a> with your macOS version and Mac processor.

<p class="resource-source"><a href="https://support.apple.com/en-us/102445">Apple’s guidance on opening apps on a Mac</a>.</p>

</section>
`,
    },
    expressions: {
      title: "Mac Calculator Expressions and Functions — EvaBar",
      heading: "Calculator expressions and functions on Mac",
      description:
        "Try EvaBar expressions for discounts, averages, remainders, logarithms, and trigonometry. Learn how to format the results you copy.",
      body: `Enter a full expression in EvaBar’s menu bar calculator to see the answer update as you type. Use a period for decimals and commas between function arguments.

## Expressions to try

| Task | Expression | Result |
| --- | --- | --- |
| Apply a 15% discount to 240 | <code>240 * (1 - 15 / 100)</code> | 204 |
| Average three values | <code>avg(12,18,24)</code> | 18 |
| Find a remainder | <code>17 % 5</code> | 2 |
| Combine a power and a square root | <code>2^3 + sqrt(81)</code> | 17 |
| Use a base-3 logarithm | <code>log(81,3)</code> | 4 |
| Find the sine of 30 degrees | <code>sin(30 * pi / 180)</code> | 0.5 |

The discount example divides by 100 to turn 15% into a decimal. To calculate the discount amount itself, enter <code>240 * 15 / 100</code> to get <strong>36</strong>. Use the <code>%</code> operator when you want the remainder of a division, as in <code>17 % 5</code>.

In the sine example, <code>30 * pi / 180</code> converts 30 degrees to radians. Use the same conversion whenever you pass an angle in degrees to <code>sin()</code>, <code>cos()</code>, or <code>tan()</code>.

## Complete function and operator reference

Open the **f** panel inside EvaBar to browse these functions at any time.

| Category | Syntax | Description |
| --- | --- | --- |
| Operators | <code>+</code> <code>-</code> <code>*</code> <code>/</code> <code>%</code> <code>^</code> | Addition, subtraction, multiplication, division, remainder, and exponentiation |
| Arithmetic & constants | <code>abs(x)</code> <code>sqrt(x)</code> <code>pow(x,y)</code> <code>mod(x,y)</code> <code>ln(x)</code> <code>log(x,y)</code> <code>pi</code> | Absolute value, square root, power, remainder, natural log, custom-base log, and π |
| Statistics & rounding | <code>min(x,y,...)</code> <code>max(x,y,...)</code> <code>avg(x,y,...)</code> <code>round(x)</code> <code>floor(x)</code> <code>ceil(x)</code> | Minimum, maximum, average, nearest integer, round down, and round up |
| Trigonometry (radians) | <code>sin(x)</code> <code>cos(x)</code> <code>tan(x)</code> <code>arcsin(x)</code> <code>arccos(x)</code> <code>arctan(x)</code> <code>atan2(y,x)</code> | Trigonometric and inverse trig functions (<code>asin</code>, <code>acos</code>, <code>atan</code> aliases supported) |

## Exact decimal precision and pasted symbols

EvaBar evaluates exact decimal arithmetic for finite decimals and large integers instead of relying only on IEEE-754 binary floating-point numbers. That means <code>0.1 + 0.2</code> returns <strong>0.3</strong> and <code>9007199254740992 + 1</code> returns <strong>9,007,199,254,740,993</strong> without rounding.

You can also paste formulas containing <code>×</code>, <code>÷</code>, <code>−</code>, <code>π</code>, or scientific notation such as <code>1.5e6</code> directly into the bar.

## Control the format of copied results

Once you have your answer, press <kbd>Return</kbd> to copy it. If you need a specific format for a spreadsheet or report, open <strong>… → Preferences</strong> and set the number of decimal places (0–15) and the decimal and thousands separators. The format applies to both displayed and copied results. Keep using a period when you enter a decimal in an expression, even if the result displays a comma. See <a href="/features/#result-format">result format preferences</a> for details.
`,
    },
  },
};
