import type { SiteMessages } from "../types";

export const ja: SiteMessages = {
  common: {
    operatingSystem: "macOS 13 以降",
    skipToContent: "コンテンツにスキップ",
    homeLabel: "EvaBar ホーム",
    mainNavLabel: "メインナビゲーション",
    footerNavLabel: "フッターナビゲーション",
    languageMenuLabel: "言語を変更",
    languageMenuTitle: "言語",
    nav: {
      preview: "プレビュー",
      features: "機能",
      quickStart: "クイックスタート",
      resources: "リソース",
      github: "GitHub",
    },
    footer: {
      releases: "リリース",
      issues: "イシュー",
      license: "MIT ライセンス",
    },
    breadcrumbHome: "ホーム",
    breadcrumbResources: "リソース",
    articleBack: "リソース",
    relatedPages: "関連ページ",
    downloadEvaBar: "EvaBar をダウンロード",
    onThisPage: "このページの内容",
    author: "Michael Chene",
    shareImageAlt: "デスクトップ上にフローティング計算機バーを表示した Mac 版 EvaBar",
    screenshotAlt: "Liquid Glass 外観の EvaBar フローティング計算機",
  },
  home: {
    title: "EvaBar — Mac の無料メニューバー計算機",
    description:
      "EvaBar（旧 CalcBar2）は、Mac 向けの無料・オープンソースのメニューバー計算機です。グローバルショートカットで呼び出し、Return キーを押すだけで結果をコピーできます。",
    eyebrow: "計算はサッと。作業は止めない。",
    heading: "メニューバー計算機",
    headingAccent: "Mac のための。",
    lead: "EvaBar（旧 CalcBar2）は無料のオープンソースアプリです。グローバルショートカットでフローティング計算機を開き、式を入力して Return キーを押すだけで結果をコピーできます。",
    downloadForMac: "Mac 版をダウンロード",
    viewMacDownloads: "Mac 版のダウンロードを見る",
    releaseNotes: "リリースノート",
    universal: "ユニバーサル",
    universalArchitecture: "Appleシリコンと Intel",
    appleSilicon: "Appleシリコン",
    appleSiliconArchitecture: "ARM64",
    intel: "Intel",
    intelArchitecture: "x86_64",
    unavailable: "提供なし",
    requirementsMacOS: "macOS 13 以降",
    chipAppleSilicon: "Appleシリコン",
    chipIntel: "Intel",
    chipJoin: " と ",
    betaDownloads: "Beta 版のダウンロード",
    betaNote: "は、Apple Developer ID の署名や公証なしで配布されています。",
    howToOpenBeta: "Beta 版を開く方法",
    previewNote: "EvaBar では、Liquid Glass は macOS 26 以降で利用できます。{link}",
    appearanceSettings: "外観設定",
    preview: {
      figureLabel: "EvaBar のインタラクティブプレビュー",
      appearanceGroup: "プレビューの外観",
      examplesGroup: "計算例",
      tryExample: "例を試す",
      copyResult: "結果をコピー",
      copied: "コピー済み",
      clipboardUnavailable: "クリップボードを利用できません",
      expressionResult: "式の結果",
      appearances: {
        liquidGlass: "Liquid Glass",
        classic: "クラシック",
      },
      examples: {
        splitBill: "割り勘を計算",
        useFunction: "関数を使う",
        planBudget: "予算を立てる",
      },
    },
    features: {
      eyebrow: "機能",
      heading: "小さなバーに、たくさんの機能。",
      items: [
        {
          heading: "いつでもショートカットひとつで",
          description:
            "どのアプリからでもフローティングバーを呼び出し、式を入力して Return キーを押せば結果をコピーできます。",
        },
        {
          heading: "画面に表示したまま",
          description:
            "ロックをクリックすると、EvaBar が作業中のウィンドウの上に表示されたままになります。ロックを解除すれば、ほかの場所をクリックするだけで閉じられます。",
        },
        {
          heading: "数値の表示は思いのまま",
          description:
            "設定で小数点以下の桁数を指定し、小数点記号と桁区切り記号を選べます。",
        },
      ],
      detailsLink: "すべての機能と設定を見る",
    },
    quickStart: {
      eyebrow: "クイックスタート",
      heading: "ショートカットひとつ。",
      headingAccent: "どんな作業スペースでも。",
      shortcutLabel: "Control、Shift、スペース",
      spaceKey: "スペース",
      steps: [
        {
          heading: "EvaBar をインストール",
          body: "ダウンロードした ZIP を展開し、アプリを「アプリケーション」フォルダに移動します。",
        },
        {
          heading: "バーを開く",
          body: "メニューバーの EvaBar をクリックするか、Control–Shift–スペースを押します。",
        },
        {
          heading: "入力してコピー",
          body: "計算式を入力し、Return キーを押すと結果がコピーされます。",
        },
      ],
      betaAside: "macOS で Beta 版がブロックされた場合は、{link}をご覧ください。",
      betaLink: "初回起動時の手順",
    },
    faq: {
      heading: "よくある質問",
      macsQuestion: "EvaBar はどの Mac で使えますか？",
      macsAnswer: "EvaBar には macOS 13 以降が必要です。",
      downloadsFor: "ダウンロードは {chips} 向けに提供されています。",
      macsFallback: "対応する Mac のモデルについては{link}をご覧ください。",
      expressionsQuestion: "式はどのように入力しますか？",
      expressionsAnswer:
        "小数にはピリオド、関数の引数の区切りにはカンマ、三角関数にはラジアンを使用します。<code>avg(12,18,24)</code> や <code>sin(pi / 2)</code> を試してみてください。使用できる関数は <strong>f</strong> パネルで確認できます。",
      languagesQuestion: "どの言語に対応していますか？",
      languagesAnswer:
        "EvaBar はデフォルトでシステム言語に合わせて表示されます。設定で{languages}から選択できます。",
      languagesList:
        "英語、簡体字中国語、繁体字中国語、日本語、韓国語、ドイツ語、フランス語、スペイン語、ポルトガル語（ブラジル）、イタリア語",
    },
    resources: {
      heading: "ガイドと比較",
    },
  },
  features: {
    title: "EvaBar の機能 — メニューバーアイコンとショートカットの設定",
    heading: "EvaBar の機能と設定",
    description:
      "EvaBar で Liquid Glass を切り替える方法、メニューバーアイコンの変更や非表示、キーボードショートカットや数値の書式の設定方法を紹介します。",
    toc: {
      appearance: "外観",
      menuBarIcon: "メニューバーアイコン",
      globalShortcut: "グローバルショートカット",
      calculatorPanel: "フローティング計算機",
      resultFormat: "結果の書式",
      startupAndLanguage: "起動と言語",
    },
    appearance: {
      heading: "Liquid Glass とクラシック外観",
      paragraphs: [
        "macOS 26 以降では、EvaBar はフローティング計算機、そのツールバー、スイッチやドロップダウンなどのコントロールにデフォルトで Liquid Glass を使用します。外観を変更するには、<strong>… → 設定 → 外観</strong>を開き、<strong>メニューバーアイコンを隠す</strong>の下にある <strong>Liquid Glass</strong> スイッチを操作します。",
        "クラシック外観では、すりガラス効果でフローティング計算機の後ろの壁紙をぼかします。サポート対象の以前のバージョンの macOS では、この外観がデフォルトで使用されます。<a href=\"/#preview\">デスクトップのプレビューで両方の外観を比較できます</a>。",
      ],
    },
    menuBarIcon: {
      heading: "Mac のメニューバーアイコンを変更・非表示にする",
      intro:
        "macOS のメニューバーにある EvaBar アイコンをクリックすると計算機が開きます。もう一度クリックするとパネルが閉じます。デフォルトのアイコンは <strong>f</strong> です。変更するには、<strong>… → 設定 → 外観 → メニューバーアイコン</strong>を開いてシンボルを選択します。メニューバーの表示はすぐに更新されます。",
      iconGridLabel: "選択できるメニューバーアイコン",
      iconLabels: {
        brandMark: "EvaBar (f)",
        plusMinus: "プラスマイナス",
        percent: "パーセント",
        numberSign: "番号記号",
        division: "除算",
        equals: "等しい",
        notEqual: "等しくない",
        pi: "円周率の定数",
        summation: "総和",
        squareRoot: "平方根",
      },
      afterGrid:
        "<strong>メニューバーアイコンを隠す</strong>をオンにすると、アイコンがメニューバーから削除されます。計算機は設定済みのショートカットで開けます。ショートカットを無効にしている場合は、「アプリケーション」フォルダからアプリを開き直してください。同じ設定をオフにすると、アイコンが再び表示されます。",
    },
    globalShortcut: {
      heading: "計算機のグローバルショートカットを設定する",
      body: "デフォルトは <kbd>Control–Shift–スペース</kbd> です。<strong>… → 設定 → グローバルショートカット</strong>でショートカットをクリックし、<kbd>Control</kbd>、<kbd>Option</kbd>、<kbd>Command</kbd> のいずれかを含む組み合わせを押します。登録をキャンセルするには <kbd>Esc</kbd> を押します。ショートカットの横にある <strong>×</strong> で無効にするか、ショートカットの項目を Control キーを押しながらクリックして <strong>デフォルトのショートカットに戻す</strong>を選択します。",
    },
    calculatorPanel: {
      heading: "固定して、計算して、コピー",
      items: [
        "<strong>フローティングパネル。</strong>ロックをクリックすると、ほかのウィンドウで作業している間も計算機が表示されたままになります。ロックを解除すると、外側をクリックするだけで閉じられます。",
        "<strong>リアルタイムの式。</strong>計算式をまとめて入力すると、編集しながら結果を確認できます。四則演算、累乗、平均、丸め、対数、三角関数に対応しています。パネル内の <strong>f</strong> ボタンで関数の一覧を開けます。",
        "<strong>クリップボード。</strong>式の編集中に <kbd>Return</kbd> を押すか、コピーボタンをクリックします。計算機にフォーカスがあり、式のテキストが選択されていない状態では、<kbd>Command–C</kbd> でも結果をコピーできます。",
      ],
      link: "計算式と関数を試してみる",
      linkSuffix: "。",
    },
    resultFormat: {
      heading: "小数点以下の桁数と記号を選ぶ",
      body: "<strong>小数点以下の桁数</strong>は 0〜15 から設定でき、デフォルトは 10 です。小数点記号はピリオドまたはコンマ、桁区切り記号はコンマ、ピリオド、なしから選べます。これらの設定は、表示される結果とコピーされる結果の両方に適用されます。式に小数を入力するときは、常にピリオドを使用してください。",
    },
    startupAndLanguage: {
      heading: "ログイン時の起動と言語の選択",
      paragraphs: [
        "<strong>ログイン時に起動</strong>をオンにすると、ログインしたときに EvaBar をすぐ使える状態になります。macOS から承認を求められた場合は、<strong>システム設定で許可</strong>をクリックして該当する設定を開きます。",
        "EvaBar はデフォルトでシステム言語に合わせて表示されます。<strong>言語</strong>で、英語、簡体字中国語、繁体字中国語、日本語、韓国語、ドイツ語、フランス語、スペイン語、ポルトガル語（ブラジル）、イタリア語から選択できます。",
      ],
    },
  },
  articles: {
    calcbar: {
      title: "Mac 向け CalcBar 1.6 の代替 — EvaBar",
      heading: "CalcBar 1.6 と EvaBar の比較",
      description:
        "CalcBar 1.6 と EvaBar を、価格、macOS への対応、大きな数値の精度、長い結果、表示言語、Liquid Glass の点で比較します。",
      body: `作業中にちょっとした計算をするのに CalcBar 1.6 を使っているなら、EvaBar もきっと使い慣れた感覚で使えます。どちらのアプリも、ショートカットで計算機を開き、式をまとめて入力し、パネルをほかのウィンドウの上に固定できます。macOS のアップグレードを予定している場合は、お使いの Mac で実行できるビルドを確認しておきましょう。

## 主な違い

| 項目 | CalcBar 1.6 | EvaBar |
| --- | --- | --- |
| 価格と配布方法 | 以前は Mac App Store で販売 | GitHub Releases から無料でダウンロードでき、ソースコードは MIT ライセンスで公開 |
| 最低 macOS バージョン | macOS 11.1 | macOS 13 |
| Appleシリコン | macOS 27 までの対応バージョンで Rosetta 経由の Intel ビルド | Appleシリコン向けネイティブ版をダウンロード（<code>arm64</code>） |
| 大きな数値の精度 | 倍精度で結果を出力するため、大きな整数が丸められることがあります。 | 十進演算で大きな整数の桁を保持します。桁区切りにコンマを使うと、<code>9007199254740992 + 1</code> は<strong>9,007,199,254,740,993</strong>になります。 |
| 長い結果 | 結果フィールドは幅を超えたテキストを切り取ります。 | パネルが広がり、結果は必要な行数で折り返されます。 |
| 表示言語 | アーカイブされた掲載情報では英語のみ。 | デフォルトでシステム言語に従います。設定で<a href="/features/#startup-and-language">10 種類の表示言語</a>から選択できます。 |
| 外観 | 従来のパネル外観。 | macOS 26 以降では<a href="/features/#appearance">ネイティブの Liquid Glass とクラシックなすりガラス</a>を切り替えられます。以前の対応バージョンではクラシックなすりガラスを使用します。 |

<p class="resource-source">互換性と結果の表示動作は、実際に確認した CalcBar 1.6 のバンドル（ビルド 2.6）に基づいています。価格と言語の情報は<a href="https://calcbar-k25x9c.appstor.io/">アーカイブされた CalcBar の掲載情報</a>によるものです。</p>

## Appleシリコン搭載 Mac での Rosetta と macOS 28

Appleシリコン搭載の Mac では、CalcBar 1.6 は Intel ビルドを実行するために Rosetta に依存しています。Apple によると、macOS 28 以降、Rosetta は一部の古いゲームでのみ利用できるようになります。この方針により、CalcBar 1.6 は Appleシリコン搭載の Mac で動作しなくなると見込まれます。

<p class="resource-source"><a href="https://support.apple.com/en-us/102527">Rosetta と Intel ベースのアプリに関する Apple の説明</a>。</p>

## Mac で EvaBar をセットアップする

1. <strong>Apple メニュー → この Mac について</strong>を開き、macOS 13 以降であること、およびお使いの Mac に Appleシリコンと Intel プロセッサのどちらが搭載されているかを確認します。
2. プロセッサに合った<a href="/#download">EvaBar のビルドをダウンロード</a>し、展開してアプリを「アプリケーション」フォルダに移動します。
`,
    },
    spotlight: {
      title: "Mac の Spotlight 計算機と EvaBar の比較",
      heading: "Mac の Spotlight 計算機 vs. EvaBar",
      description:
        "Mac の Spotlight で簡単な計算や単位変換を行う方法と、EvaBar ならフローティング計算機を作業中ずっと表示しておける方法を紹介します。",
      body: `ちょっとした計算なら、Spotlight のデフォルトのショートカット <kbd>Command–スペース</kbd> を押し、<code>144/12</code> と入力すると、検索ウィンドウに <strong>12</strong> と表示されます。<code>25 cm in inches</code> のような単位変換も同じように入力できます。

スプレッドシートでいくつもの計算をするときは、セルを移動しながら式と結果を表示しておけると便利です。EvaBar にはフローティングパネルがあり、そのような作業のためにスプレッドシートの上に固定できます。

## Spotlight と EvaBar の比較

| やりたいこと | Spotlight | EvaBar |
| --- | --- | --- |
| デフォルトのショートカット | <kbd>Command–スペース</kbd> | <kbd>Control–Shift–スペース</kbd>。メニューバーのアイコンをクリックしても開けます。 |
| 結果の表示場所 | Spotlight の検索ウィンドウ内。 | 作業スペースの上に固定できるフローティングパネル内。 |
| 計算 | 数式と、通貨・温度・長さなどの換算。 | <code>avg()</code> や <code>log()</code> などの関数を使った数式。<kbd>Return</kbd> を押すと結果をコピーできます。 |
| 導入 | macOS に標準搭載。 | macOS 13 以降向けの無料オープンソースアプリ。 |

<p class="resource-source"><a href="https://support.apple.com/en-us/guide/mac-help/mchldd6ba066/mac">Spotlight での計算と換算</a>に関する Apple のガイドをご覧ください。</p>

## スプレッドシートの行ごとに平均を計算する

各行で 3 つの測定値の平均が必要だとします。スプレッドシートを開いたまま EvaBar を呼び出し、ロックをクリックして固定します。<code>avg(12,18,24)</code> と入力して <kbd>Return</kbd> を押すと、<strong>18</strong> がコピーされます。

結果を入れたいセルをクリックして貼り付けます。固定したパネルは表示されたままなので、式の入力欄をクリックして次の行の測定値を入力できます。
`,
    },
    floating: {
      title: "Mac でフローティング計算機を使う方法 — EvaBar",
      heading: "Mac でフローティング計算機を使う方法",
      description:
        "Control–Shift–スペースで EvaBar を開き、フローティング計算機をほかの Mac のウィンドウの上に固定し、Return キーで結果をコピーする方法を紹介します。",
      figureAlt: "Liquid Glass 外観の EvaBar フローティング計算機",
      body: `## キーボードショートカットで計算機を開く

1. お使いの Mac 向けに<a href="/#download">EvaBar をダウンロード</a>し、展開してアプリを「アプリケーション」フォルダに移動します。macOS 13 以降が必要です。
2. 「アプリケーション」フォルダで <strong>EvaBar</strong> を開きます。macOS が Beta 版をブロックする場合は、<a href="#open-beta">下記の初回起動の手順</a>に従ってください。
3. 作業中のアプリに切り替え、デフォルトのショートカット <kbd>Control–Shift–スペース</kbd> を押して計算機を呼び出します。EvaBar のメニューバーアイコンが表示されている場合は、それをクリックしても開けます。
4. <code>(480 + 96) / 3</code> と入力します。結果は入力と同時に更新されます。<kbd>Return</kbd> を押すと <strong>192</strong> がコピーされるので、必要な場所に貼り付けます。

<!-- figure -->

## 計算機をほかのウィンドウの上に表示したままにする

計算する値がほかにもある場合は、スプレッドシートやエディタ、ブラウザに戻る前にロックをクリックします。結果を貼り付けたり、残りの式を計算したりしている間も、計算機は表示されたままです。

作業が終わったらパネルのロックを解除すると、外側をクリックするだけで閉じられます。計算機にフォーカスがあるときに <kbd>Esc</kbd> を押しても閉じられます。設定や関数パネルが開いている場合は、<kbd>Esc</kbd> でまずそちらが閉じます。それらのパネルが閉じている状態では、<kbd>Esc</kbd> で計算機が非表示になります。

## ショートカットを変更する、またはログイン時にアプリを開く

別のキーボードショートカットを使うには、<strong>… → 設定</strong>を開き、<strong>グローバルショートカット</strong>で登録を開始します。<kbd>Control</kbd>、<kbd>Option</kbd>、<kbd>Command</kbd> のいずれかを含む組み合わせを押してください。ショートカットが使用できないというメッセージが表示された場合は、別の組み合わせを試します。

設定を開いたついでに、<strong>ログイン時に起動</strong>をオンにしておくと、ログインしたときに EvaBar をすぐ使える状態になります。

<section aria-labelledby="open-beta">

<h2 id="open-beta">EvaBar の Beta 版を初めて開く</h2>

Beta 版は<a href="https://github.com/MichaelChene/EvaBar/releases">EvaBar の GitHub Releases</a> からダウンロードでき、アドホック署名されています。Apple Developer ID の署名と公証がないため、macOS が初回の起動をブロックすることがあります。

1. 「アプリケーション」フォルダからアプリを一度開き、警告を閉じます。
2. <strong>システム設定 → プライバシーとセキュリティ</strong>を開き、<strong>セキュリティ</strong>までスクロールします。
3. GitHub Releases からダウンロードした EvaBar に対して macOS が<strong>このまま開く</strong>を表示した場合は、それを選び、プロンプトが表示されたら確認して認証します。

macOS が<strong>アプリが壊れているため開けない</strong>と表示した場合は、GitHub Releases から新しい ZIP をダウンロードし、もう一度展開します。新しいコピーを開いてみて、macOS が<strong>プライバシーとセキュリティ</strong>にアプリを表示する場合は<strong>このまま開く</strong>を使用します。

新しいコピーでも開けない場合は、macOS のバージョンと Mac のプロセッサを添えて<a href="https://github.com/MichaelChene/EvaBar/issues">問題を報告してください</a>。

<p class="resource-source"><a href="https://support.apple.com/en-us/102445">Mac でアプリを開く方法に関する Apple のガイダンス</a>。</p>

</section>
`,
    },
    expressions: {
      title: "Mac のメニューバー計算機の式と関数 — EvaBar",
      heading: "Mac の計算機で使える式と関数",
      description:
        "割引、平均、剰余、対数、三角関数の計算式を EvaBar のメニューバー計算機で試してみましょう。コピーする結果の書式を整える方法も解説します。",
      body: `EvaBar のメニューバー計算機で式をまとめて入力すると、入力しながら答えが更新されます。小数にはピリオド、関数の引数の区切りにはカンマを使用します。

## 試してみたい式

| やりたいこと | 式 | 結果 |
| --- | --- | --- |
| 240 に 15% の割引を適用 | <code>240 * (1 - 15 / 100)</code> | 204 |
| 3 つの値の平均 | <code>avg(12,18,24)</code> | 18 |
| 剰余を求める | <code>17 % 5</code> | 2 |
| 累乗と平方根を組み合わせる | <code>2^3 + sqrt(81)</code> | 17 |
| 底が 3 の対数を使う | <code>log(81,3)</code> | 4 |
| 30 度の正弦を求める | <code>sin(30 * pi / 180)</code> | 0.5 |

割引の例では、15% を小数に直すために 100 で割っています。割引額そのものを計算するには、<code>240 * 15 / 100</code> と入力すると <strong>36</strong> が得られます。除算の余りを求めたいときは、<code>17 % 5</code> のように <code>%</code> 演算子を使います。

正弦の例では、<code>30 * pi / 180</code> で 30 度をラジアンに変換しています。<code>sin()</code>、<code>cos()</code>、<code>tan()</code> に度単位の角度を渡すときは、同じように変換してください。

## アプリ内で関数を探す

上記の例以外の関数が必要な場合は、<strong>f</strong> パネルを開いて組み込みのリファレンスを確認してください。<code>avg()</code> のほかにも、リスト内の最小値と最大値を求める <code>min()</code> と <code>max()</code> があります。最も近い整数に丸める <code>round()</code>、切り捨てと切り上げを行う <code>floor()</code> と <code>ceil()</code> も利用できます。

## コピーする結果の書式を整える

答えが出たら、<kbd>Return</kbd> を押してコピーします。スプレッドシートやレポート用に特定の書式が必要な場合は、<strong>… → 設定</strong>を開き、小数点以下の桁数、小数点記号、桁区切り記号を設定します。この書式は、表示される結果とコピーされる結果の両方に適用されます。結果がコンマで表示される場合でも、式に小数を入力するときはピリオドを使ってください。
`,
    },
  },
};
