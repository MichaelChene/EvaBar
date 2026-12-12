import type { SiteMessages } from "../types";

export const zhTw: SiteMessages = {
  common: {
    operatingSystem: "macOS 13 或以上版本",
    skipToContent: "跳至主要內容",
    homeLabel: "EvaBar 首頁",
    mainNavLabel: "主要導覽",
    footerNavLabel: "頁尾導覽",
    languageMenuLabel: "變更語言",
    languageMenuTitle: "語言",
    nav: {
      preview: "預覽",
      features: "功能",
      quickStart: "快速開始",
      resources: "資源",
      github: "GitHub",
    },
    footer: {
      productHeading: "產品",
      guidesHeading: "指南與比較",
      projectHeading: "專案",
      home: "首頁",
      download: "下載",
      releases: "版本發行",
      issues: "問題回報",
      license: "MIT 授權條款",
    },
    breadcrumbLabel: "麵包屑導覽",
    breadcrumbHome: "首頁",
    breadcrumbResources: "資源",
    articleBack: "資源",
    updatedOn: "更新於 {date}",
    relatedPages: "相關頁面",
    downloadEvaBar: "下載 EvaBar",
    onThisPage: "本頁內容",
    author: "Michael Chene",
    shareImageAlt: "Mac 版 EvaBar，浮動計算機列顯示在桌面上",
    screenshotAlt: "EvaBar 的浮動計算機，採用液態玻璃外觀",
  },
  home: {
    title: "EvaBar — 免費 Mac 選單列計算機",
    description:
      "EvaBar（前身 CalcBar2）是免費且開源的 Mac 選單列計算機。用全域快速鍵開啟，輸入算式後按 Return 即可拷貝結果。",
    eyebrow: "算得快，思緒不中斷。",
    heading: "選單列計算機",
    headingAccent: "專為 Mac 打造。",
    lead: "EvaBar（前身 CalcBar2）免費且開源。用全域快速鍵開啟浮動計算機，輸入算式後按 Return 即可拷貝結果。",
    downloadForMac: "下載 Mac 版",
    viewMacDownloads: "查看 Mac 版下載",
    releaseNotes: "版本資訊",
    universal: "通用版本",
    universalArchitecture: "Apple 晶片與 Intel",
    appleSilicon: "Apple 晶片",
    appleSiliconArchitecture: "ARM64",
    intel: "Intel",
    intelArchitecture: "x86_64",
    unavailable: "暫不提供",
    requirementsMacOS: "macOS 13+",
    chipAppleSilicon: "Apple 晶片",
    chipIntel: "Intel",
    chipJoin: "與 ",
    betaDownloads: "Beta 版下載",
    betaNote: "未經 Apple Developer ID 簽章，也未經公證。",
    howToOpenBeta: "如何開啟 Beta 版",
    previewNote: "在 EvaBar 中，液態玻璃需 macOS 26 或以上版本才能使用。{link}",
    appearanceSettings: "外觀設定",
    preview: {
      figureLabel: "EvaBar 互動預覽",
      panelAlt: "Mac 版 EvaBar 浮動計算機（{appearance}外觀）：{expression} = {result}",
      appearanceGroup: "預覽外觀",
      examplesGroup: "計算範例",
      tryExample: "試試範例",
      copyResult: "拷貝結果",
      copied: "已拷貝",
      clipboardUnavailable: "剪貼板無法使用",
      expressionResult: "算式結果",
      appearances: {
        liquidGlass: "液態玻璃",
        classic: "經典",
      },
      examples: {
        splitBill: "分攤帳單",
        useFunction: "使用函數",
        planBudget: "規劃預算",
      },
    },
    features: {
      eyebrow: "功能",
      heading: "小小一條，本事不少。",
      items: [
        {
          heading: "一個快速鍵，隨時待命",
          description: "在任何 App 中開啟浮動列，輸入算式，按 Return 即可拷貝結果。",
        },
        {
          heading: "釘選後持續顯示",
          description:
            "按一下鎖頭，讓 EvaBar 常駐在工作區最上層；解除鎖定後，點擊其他任何位置即可關閉。",
        },
        {
          heading: "數字格式，由你決定",
          description:
            "在偏好設定中調整小數位數，並選擇小數分隔符號與分組分隔符號。",
        },
      ],
      detailsLink: "查看所有功能與偏好設定",
    },
    quickStart: {
      eyebrow: "快速開始",
      heading: "一個快速鍵。",
      headingAccent: "任何工作區。",
      shortcutLabel: "Control、Shift、空白鍵",
      spaceKey: "空白鍵",
      steps: [
        {
          heading: "安裝 EvaBar",
          body: "解壓縮下載的檔案，並將 App 移至「應用程式」資料夾。",
        },
        {
          heading: "開啟浮動列",
          body: "按一下選單列中的 EvaBar，或按下 Control–Shift–空白鍵。",
        },
        {
          heading: "輸入並拷貝",
          body: "輸入算式，按 Return 即可拷貝結果。",
        },
      ],
      betaAside: "如果 macOS 阻擋 Beta 版，請參閱{link}。",
      betaLink: "首次開啟說明",
    },
    faq: {
      heading: "常見問題",
      macsQuestion: "哪些 Mac 可以執行 EvaBar？",
      macsAnswer: "EvaBar 需使用 macOS 13 或以上版本。",
      downloadsFor: "提供 {chips} Mac 的下載。",
      macsFallback: "請參閱{link}，了解支援的 Mac 機型。",
      freeOfflineQuestion: "EvaBar 是否免費、開源且完全離線？",
      freeOfflineAnswer:
        "是的。EvaBar 以 MIT 授權條款免費開源，完全在 Mac 上離線執行，無廣告、無帳號，也不收集遙測資料。",
      alwaysOnTopQuestion: "可以讓 EvaBar 釘選置頂在其他視窗上方嗎？",
      alwaysOnTopAnswer:
        "可以。按一下鎖頭就能將浮動計算機釘選在試算表、編輯器或瀏覽器之上。詳情請參閱<a href=\"/guides/floating-calculator/\">浮動計算機指南</a>。",
      precisionQuestion: "EvaBar 如何處理大整數與小數精度？",
      precisionAnswer:
        "EvaBar 對整數與有限小數採用精確十進位運算，避免 <code>0.1 + 0.2</code> 或超過 <code>2^53</code> 的浮點捨入誤差。可在<a href=\"/features/#result-format\">偏好設定</a>自訂小數位數與分隔符號。",
      expressionsQuestion: "如何輸入算式？",
      expressionsAnswer:
        "小數請使用句點，函數參數之間以逗號分隔，三角函數則使用弧度。試試 <code>avg(12,18,24)</code> 或 <code>sin(pi / 2)</code>。開啟 <strong>f</strong> 面板或查看<a href=\"/guides/calculator-expressions/\">完整函數參考</a>。",
      languagesQuestion: "支援哪些語言？",
      languagesAnswer: "EvaBar 預設跟隨系統語言。你可以在偏好設定中選擇{languages}。",
      languagesList:
        "英文、簡體中文、繁體中文、日文、韓文、德文、法文、西班牙文、巴西葡萄牙文或義大利文",
    },
    resources: {
      heading: "指南與比較",
    },
  },
  features: {
    title: "EvaBar 功能 — 選單列圖示、全域快速鍵與偏好設定",
    heading: "EvaBar 功能與偏好設定",
    description:
      "了解如何開啟或關閉液態玻璃、變更或隱藏選單列圖示，以及設定全域快速鍵、小數位數與介面語言。",
    toc: {
      appearance: "外觀",
      menuBarIcon: "選單列圖示",
      globalShortcut: "全域快速鍵",
      calculatorPanel: "浮動計算機",
      resultFormat: "結果格式",
      startupAndLanguage: "啟動與語言",
    },
    appearance: {
      heading: "液態玻璃與經典外觀",
      paragraphs: [
        "在 macOS 26 或以上版本中，EvaBar 的浮動計算機、工具列，以及開關與下拉式選單等控制項，預設採用液態玻璃。若要變更外觀，請開啟 <strong>… → 偏好設定 → 外觀</strong>，並使用 <strong>隱藏選單列圖示</strong> 下方的 <strong>液態玻璃</strong> 開關。",
        "經典外觀以毛玻璃模糊浮動計算機後方的桌布。較早支援的 macOS 版本預設採用此種外觀。<a href=\"/#preview\">在桌面預覽中比較兩種外觀</a>。",
      ],
    },
    menuBarIcon: {
      heading: "變更或隱藏 Mac 選單列圖示",
      intro:
        "按一下 macOS 選單列中的 EvaBar 圖示即可開啟計算機，再按一下則關閉面板。預設圖示為 <strong>f</strong>。若要變更，請開啟 <strong>… → 偏好設定 → 外觀 → 選單列圖示</strong> 並選擇符號，選單列會立即更新。",
      iconGridLabel: "可用的選單列圖示",
      iconLabels: {
        brandMark: "EvaBar (f)",
        plusMinus: "正負號",
        percent: "百分比符號",
        numberSign: "井字號",
        division: "除法",
        equals: "等於",
        notEqual: "不等於",
        pi: "圓周率常數",
        summation: "加總",
        squareRoot: "平方根",
      },
      afterGrid:
        "開啟 <strong>隱藏選單列圖示</strong> 即可從選單列移除圖示。此時請使用你設定的快速鍵開啟計算機；若快速鍵已停用，請從「應用程式」重新開啟 App。關閉同一設定即可再次顯示圖示。",
    },
    globalShortcut: {
      heading: "設定全域計算機快速鍵",
      body: "預設為 <kbd>Control–Shift–空白鍵</kbd>。在 <strong>… → 偏好設定 → 全域快速鍵</strong> 中按一下快速鍵，並按下包含 <kbd>Control</kbd>、<kbd>Option</kbd> 或 <kbd>Command</kbd> 的組合鍵。按 <kbd>Esc</kbd> 可取消錄製。使用快速鍵旁的 <strong>×</strong> 可停用快速鍵，或在快速鍵控制項上按住 Control 鍵並按一下，然後選擇 <strong>回復預設快速鍵</strong>。",
    },
    calculatorPanel: {
      heading: "釘選、計算與拷貝",
      items: [
        "<strong>浮動面板。</strong> 按一下鎖頭，即可在操作其他視窗時讓計算機持續顯示；解除鎖定後，點擊面板外側即可關閉。",
        "<strong>即時算式。</strong> 輸入完整算式，編輯時就能看到結果。支援四則運算、乘冪、平均值、取整、對數與三角函數。面板內的 <strong>f</strong> 按鈕可開啟函數參考。",
        "<strong>剪貼板。</strong> 編輯算式時按 <kbd>Return</kbd>，或按一下拷貝按鈕。當計算機取得焦點且未選取任何算式文字時，<kbd>Command–C</kbd> 也會拷貝結果。",
      ],
      link: "試用計算機的算式與函數",
      linkSuffix: "。",
    },
    resultFormat: {
      heading: "選擇小數位數與分隔符號",
      body: "<strong>小數位數</strong> 提供 0 到 15 的設定，預設為 10。小數分隔符號可選擇句點或逗號，分組分隔符號則可選擇逗號、句點或不使用。這些設定會套用於顯示與拷貝的結果。在算式中輸入小數時，請一律使用句點。",
    },
    startupAndLanguage: {
      heading: "登入時啟動並選擇語言",
      paragraphs: [
        "開啟 <strong>登入時啟動</strong>，EvaBar 就會在你登入時準備就緒。若 macOS 要求核准，請使用 <strong>在系統設定中允許</strong> 開啟相關設定。",
        "EvaBar 預設跟隨系統語言。你可以在 <strong>語言</strong> 中選擇英文、簡體中文、繁體中文、日文、韓文、德文、法文、西班牙文、巴西葡萄牙文或義大利文。",
      ],
    },
  },
  articles: {
    calcbar: {
      title: "CalcBar 1.6 的 Mac 替代方案 — EvaBar",
      heading: "CalcBar 1.6 與 EvaBar 的比較",
      description:
        "從價格、macOS 相容性、大數精度、長結果顯示、介面語言與液態玻璃外觀，比較 CalcBar 1.6 與免費開源的 EvaBar。",
      body: `如果你習慣在工作中用 CalcBar 1.6 快速計算，EvaBar 會讓你感到熟悉。兩款 App 都能用快速鍵開啟計算機、輸入完整算式，並將面板釘選在其他視窗之上。若你正打算升級 macOS，請先確認你的 Mac 能執行哪些版本。

## 主要差異

| 項目 | CalcBar 1.6 | EvaBar |
| --- | --- | --- |
| 價格與發行方式 | 曾在 Mac App Store 販售 | 透過 GitHub Releases 免費下載，原始碼採用 MIT 授權 |
| 最低 macOS 版本 | macOS 11.1 | macOS 13 |
| Apple 晶片 | 在 macOS 27 及更早的支援版本中，透過 Rosetta 執行 Intel 版本 | 原生 Apple 晶片下載（<code>arm64</code>） |
| 大數精度 | 輸出雙精度結果，大整數可能被四捨五入。 | 十進位運算會保留大整數位數。在逗號分組下，<code>9007199254740992 + 1</code> 會得到 <strong>9,007,199,254,740,993</strong>。 |
| 長結果 | 結果欄位會截掉超出寬度的文字。 | 面板會自動展開，並依需要將結果換行顯示。 |
| 介面語言 | 封存頁面顯示為英文。 | 預設跟隨系統語言。可在偏好設定中從 <a href="/features/#startup-and-language">10 種介面語言</a> 中選擇。 |
| 外觀 | 原始面板外觀。 | 在 macOS 26 或以上版本可切換 <a href="/features/#appearance">原生液態玻璃與經典毛玻璃</a>。較早的支援版本使用經典毛玻璃。 |

<p class="resource-source">相容性與結果行為依據實際檢視的 CalcBar 1.6 App 套件（build 2.6）。價格與語言資訊來自<a href="https://calcbar-k25x9c.appstor.io/">封存的 CalcBar 頁面</a>。</p>

## Apple 晶片上的 Rosetta 與 macOS 28

在 Apple 晶片 Mac 上，CalcBar 1.6 必須透過 Rosetta 才能執行其 Intel 版本。Apple 表示，自 macOS 28 起，Rosetta 將僅提供給部分較舊的遊戲使用。在此政策下，CalcBar 1.6 預計將無法繼續在 Apple 晶片上執行。

<p class="resource-source"><a href="https://support.apple.com/zh-tw/102527">Apple 關於 Rosetta 與 Intel 架構 App 的說明</a>。</p>

## 在你的 Mac 上設定 EvaBar

1. 開啟 <strong>Apple 選單 → 關於這台 Mac</strong>，確認系統為 macOS 13 或以上版本，並查看你的 Mac 採用 Apple 晶片或 Intel 處理器。
2. <a href="/#download">下載符合你處理器的 EvaBar 版本</a>，解壓縮後將 App 移至「應用程式」。
`,
    },
    spotlight: {
      title: "Mac Spotlight 計算機與 EvaBar 比較",
      heading: "Mac Spotlight 計算機與 EvaBar 的比較",
      description:
        "了解 Spotlight 如何處理快速計算與單位換算，以及 EvaBar 如何用可釘選的浮動計算機，讓算式與結果在工作中持續顯示。",
      body: `需要快速計算時，按下 Spotlight 的預設快速鍵 <kbd>Command–空白鍵</kbd>，輸入 <code>144/12</code>，搜尋視窗中就會顯示 <strong>12</strong>。單位換算也可以用同樣的方式輸入，例如 <code>25 cm in inches</code>。

當你在試算表中連續處理多項計算時，若能在儲存格之間移動時持續看到算式與結果，會方便許多。EvaBar 提供可釘選在試算表上方的浮動面板，正好適合這樣的工作流程。

## Spotlight 與 EvaBar 比較

| 用途 | Spotlight | EvaBar |
| --- | --- | --- |
| 預設快速鍵 | <kbd>Command–空白鍵</kbd> | <kbd>Control–Shift–空白鍵</kbd>。你也可以按一下選單列圖示。 |
| 結果顯示位置 | Spotlight 搜尋視窗中。 | 可釘選在工作區上方的浮動面板中。 |
| 計算功能 | 數學算式，以及貨幣、溫度與度量單位換算。 | 支援 <code>avg()</code>、<code>log()</code> 等函數的數學算式。按 <kbd>Return</kbd> 即可拷貝結果。 |
| 安裝方式 | 內建於 macOS。 | 免費開源 App，支援 macOS 13 或以上版本。 |

<p class="resource-source">參閱 Apple 的<a href="https://support.apple.com/zh-tw/guide/mac-help/mchldd6ba066/mac">Spotlight 計算與換算</a>說明。</p>

## 為試算表每一列計算平均值

假設每一列都需要三筆測量值的平均。開啟試算表後，叫出 EvaBar 並按一下鎖頭釘選。輸入 <code>avg(12,18,24)</code>，按 <kbd>Return</kbd> 即可拷貝 <strong>18</strong>。

按一下要填入結果的儲存格並貼上。釘選的面板會持續顯示，因此你可以再點回算式欄位，輸入下一列的測量值。
`,
    },
    appleCalculator: {
      title: "Mac 內建計算機與 EvaBar 比較 — 置頂與快速鍵計算機",
      heading: "Mac 內建計算機與 EvaBar 的比較",
      description:
        "從全域快速鍵、浮動視窗置頂、選單列型態與精確十進位運算，比較 macOS 內建計算機與 EvaBar。",
      body: `macOS 內建的「計算機」很適合傳統按鍵操作、科學與程式設計師模式及單位換算。但當你只想在處理文件或試算表時快速算個公式，切換視窗並打斷焦點會讓節奏變慢。

EvaBar 駐留在選單列，以鍵盤優先的浮動列型態提供全域快速鍵呼出與視窗釘選置頂，正好補足內建計算機的使用情境。

## Mac 內建計算機與 EvaBar 比較

| 功能 | macOS 內建計算機 | EvaBar |
| --- | --- | --- |
| 開啟方式 | 應用程式、Dock 或 Spotlight | 全域快速鍵（<kbd>Control–Shift–空白鍵</kbd>）或選單列圖示 |
| 視窗置頂 | 一般視窗，點選其他 App 會退到後方 | 按一下鎖頭即可釘選在任何視窗上方 |
| 輸入方式 | 按鍵介面、科學/程式設計師模式與數學備忘錄 | 單行即時算式列，內建 22+ 數學與統計函數 |
| 拷貝結果 | 手動按 <kbd>Command–C</kbd> 拷貝 | 按 <kbd>Return</kbd> 立即拷貝格式化結果 |
| 數字格式 | 跟隨系統地區設定 | 自訂 0–15 位小數與小數點/千分位分隔符號 |
| 費用與授權 | macOS 內建 | 免費開源（MIT）、完全離線，支援 macOS 13+ |

## 各自適合的使用情境

需要程式設計師模式（十六進位/二進位/位元運算）、貨幣與單位換算或數學備忘錄時，適合使用 **macOS 內建計算機**。

想要隨時用快速鍵開啟、釘選浮動在試算表或編輯器上方、保留大數精確十進位並按 Return 直接拷貝時，**EvaBar** 更有效率。

## 立即開始使用 EvaBar

1. <a href="/#download">下載 EvaBar</a>（原生支援 Apple 晶片與 Intel Mac）。
2. 在任何 App 按下 <kbd>Control–Shift–空白鍵</kbd>，輸入 <code>(480 + 96) / 3</code>，按 <kbd>Return</kbd> 拷貝結果。
3. 按一下鎖頭固定面板，或瀏覽全部<a href="/features/">功能與偏好設定</a>。
`,
    },
    numiSoulver: {
      title: "免費開源的 Numi 與 Soulver 替代方案 — EvaBar",
      heading: "Numi、Soulver 與 EvaBar 的比較",
      description:
        "比較多行記事本計算機 Numi、Soulver 與免費開源的 Mac 選單列計算機 EvaBar，找到最合適的工具。",
      body: `Soulver 與 Numi 等記事本式計算機將計算化為多行文件，支援變數、自然語言文字以及貨幣與單位換算，非常適合預算規劃或需要保存草稿的多步驟計算。

如果你多半只需要一款輕巧免費的選單列計算機，透過快速鍵即時彈出、精確算出單行算式並一鍵拷貝答案，EvaBar 專注於把這段快速流程做到俐落純粹。

## 記事本計算機與 EvaBar 比較

| 面向 | Numi / Soulver | EvaBar |
| --- | --- | --- |
| 主要流程 | 支援變數與自然語言的多行計算記事本 | 單行即時計算的浮動選單列計算機 |
| 自然語言與換算 | 支援貨幣、時區與單位換算 | 專注於數學算式、精確十進位與科學函數 |
| 視窗佔用 | 獨立文件視窗（Soulver 亦支援選單列模式） | 精巧浮動列，可釘選置頂或點選外側關閉 |
| 快速鍵與拷貝 | 視 App 設定而定 | 內建全域快速鍵（<kbd>Control–Shift–空白鍵</kbd>），按 <kbd>Return</kbd> 拷貝 |
| 價格與授權 | Soulver 為付費軟體；Numi 開源並提供付費延伸/版本 | 完全免費，採用 MIT 開源授權 |
| 介面設計 | 自訂記事本介面 | 原生 AppKit，支援 macOS 26+ 液態玻璃、10 款圖示與 10 種語言 |

## 依工作流程選擇工具

若需要多行相互參照的計算草稿或自然語言匯率與單位換算，建議選擇 **Soulver** 或 **Numi**。

若你偏好零費用、開源、不佔畫面空間、按快速鍵即可算完拷貝且具備精確十進位精度的 Mac 選單列計算機，**EvaBar** 正是理想選擇。

## 立即體驗 EvaBar

<a href="/#download">下載 macOS 13+ 適用的 EvaBar</a>，或瀏覽<a href="/guides/calculator-expressions/">完整算式與函數參考</a>。
`,
    },
    floating: {
      title: "如何在 Mac 上使用浮動計算機 — EvaBar",
      heading: "如何在 Mac 上使用浮動計算機",
      description:
        "按 Control–Shift–空白鍵 開啟 EvaBar，將浮動計算機釘選在其他 Mac 視窗之上，再按 Return 拷貝結果，計算不必中斷。",
      figureAlt: "EvaBar 的浮動計算機，採用液態玻璃外觀",
      body: `## 用鍵盤快速鍵開啟計算機

1. 為你的 Mac <a href="/#download">下載 EvaBar</a>，解壓縮後將 App 移至「應用程式」。需使用 macOS 13 或以上版本。
2. 在「應用程式」中開啟 <strong>EvaBar</strong>。如果 macOS 阻擋 Beta 版，請<a href="#open-beta">依照下方的首次開啟步驟操作</a>。
3. 切換到正在使用的 App，按下預設快速鍵 <kbd>Control–Shift–空白鍵</kbd> 叫出計算機。選單列圖示顯示時，也可以直接按一下 EvaBar 圖示。
4. 輸入 <code>(480 + 96) / 3</code>，結果會隨著輸入即時更新。按 <kbd>Return</kbd> 拷貝 <strong>192</strong>，再貼到需要的地方。

<!-- figure -->

## 讓計算機常駐在其他視窗之上

如果還有其他數值要計算，請在回到試算表、編輯器或瀏覽器之前先按一下鎖頭。這麼一來，你在貼上結果、繼續處理其餘算式時，計算機都會持續顯示。

完成後，解除面板鎖定，之後點擊面板外側即可關閉。你也可以在計算機取得焦點時按 <kbd>Esc</kbd>。若偏好設定或函數面板已開啟，<kbd>Esc</kbd> 會先關閉該面板；這些面板都關閉後，<kbd>Esc</kbd> 便會隱藏計算機。

## 變更快速鍵或設定登入時開啟

若要改用其他鍵盤快速鍵，請開啟 <strong>… → 偏好設定</strong>，並在 <strong>全域快速鍵</strong> 中開始錄製。按下包含 <kbd>Control</kbd>、<kbd>Option</kbd> 或 <kbd>Command</kbd> 的組合鍵。若 App 顯示該快速鍵無法使用，請試試其他組合。

在偏好設定中，你也可以開啟 <strong>登入時啟動</strong>，讓 EvaBar 在你登入時就準備就緒。

<section aria-labelledby="open-beta">

<h2 id="open-beta">首次開啟 EvaBar Beta 版</h2>

從 <a href="https://github.com/MichaelChene/EvaBar/releases">EvaBar 的 GitHub Releases</a> 下載的 Beta 版採用臨時簽署，缺少 Apple Developer ID 簽章與公證，因此 macOS 可能會阻擋首次啟動。

1. 先從「應用程式」開啟 App 一次，並關閉提示訊息。
2. 開啟 <strong>系統設定 → 隱私權與安全性</strong>，捲動至 <strong>安全性</strong>。
3. 如果 macOS 為你從 GitHub Releases 取得的 EvaBar 提供 <strong>仍要打開</strong> 選項，請選擇它，然後依提示確認並進行驗證。

如果 macOS 顯示 <strong>App 已損毀、無法打開</strong>，請從 GitHub Releases 重新下載 ZIP 檔並再次解壓縮。先試著開啟新的副本，若 macOS 在 <strong>隱私權與安全性</strong> 中列出此 App，再使用 <strong>仍要打開</strong>。

如果新的副本仍無法開啟，請連同你的 macOS 版本與 Mac 處理器資訊<a href="https://github.com/MichaelChene/EvaBar/issues">回報問題</a>。

<p class="resource-source"><a href="https://support.apple.com/zh-tw/102445">Apple 關於在 Mac 上開啟 App 的說明</a>。</p>

</section>
`,
    },
    expressions: {
      title: "Mac 計算機算式與函數 — EvaBar",
      heading: "Mac 上的計算機算式與函數",
      description:
        "試試 EvaBar 的折扣、平均值、餘數、對數與三角函數算式，並了解如何設定小數位數與分隔符號，格式化拷貝的結果。",
      body: `在 EvaBar 的選單列計算機中輸入完整算式，答案會隨著輸入即時更新。小數請使用句點，函數參數之間則以逗號分隔。

## 值得一試的算式

| 用途 | 算式 | 結果 |
| --- | --- | --- |
| 對 240 套用 15% 折扣 | <code>240 * (1 - 15 / 100)</code> | 204 |
| 三筆數值的平均值 | <code>avg(12,18,24)</code> | 18 |
| 求餘數 | <code>17 % 5</code> | 2 |
| 結合乘冪與平方根 | <code>2^3 + sqrt(81)</code> | 17 |
| 以 3 為底求對數 | <code>log(81,3)</code> | 4 |
| 求 30 度的正弦值 | <code>sin(30 * pi / 180)</code> | 0.5 |

折扣範例會除以 100，將 15% 轉為小數。若只想算出折扣金額，請輸入 <code>240 * 15 / 100</code>，即可得到 <strong>36</strong>。需要取除法餘數時，請使用 <code>%</code> 運算子，例如 <code>17 % 5</code>。

在正弦範例中，<code>30 * pi / 180</code> 會將 30 度轉換為弧度。當你要把以度為單位的角度傳給 <code>sin()</code>、<code>cos()</code> 或 <code>tan()</code> 時，都需要做同樣的轉換。

## 完整運算子與函數參考

隨時在 EvaBar 中按一下 **f** 按鈕即可查看內建清單。

| 類別 | 語法 | 說明 |
| --- | --- | --- |
| 運算子 | <code>+</code> <code>-</code> <code>*</code> <code>/</code> <code>%</code> <code>^</code> | 加、減、乘、除、求餘數與次方 |
| 算術與常數 | <code>abs(x)</code> <code>sqrt(x)</code> <code>pow(x,y)</code> <code>mod(x,y)</code> <code>ln(x)</code> <code>log(x,y)</code> <code>pi</code> | 絕對值、平方根、次方、餘數、自然對數、自訂底對數與圓周率 π |
| 統計與取整 | <code>min(x,y,...)</code> <code>max(x,y,...)</code> <code>avg(x,y,...)</code> <code>round(x)</code> <code>floor(x)</code> <code>ceil(x)</code> | 最小值、最大值、平均值、四捨五入、無條件捨去與無條件進位 |
| 三角函數（弧度） | <code>sin(x)</code> <code>cos(x)</code> <code>tan(x)</code> <code>arcsin(x)</code> <code>arccos(x)</code> <code>arctan(x)</code> <code>atan2(y,x)</code> | 三角與反三角函數（支援 <code>asin</code>、<code>acos</code>、<code>atan</code> 簡寫） |

## 精確十進位運算與貼上符號

EvaBar 對有限小數與大整數採用精確十進位運算，而不只依賴 IEEE-754 二進位浮點數。因此 <code>0.1 + 0.2</code> 會精確得到 <strong>0.3</strong>，<code>9007199254740992 + 1</code> 也能完整呈現 <strong>9,007,199,254,740,993</strong>，不會被捨入。

你也可以直接貼上含有 <code>×</code>、<code>÷</code>、<code>−</code>、<code>π</code> 或科學記號（例如 <code>1.5e6</code>）的算式。

## 控制拷貝結果的格式

算出答案後，按 <kbd>Return</kbd> 即可拷貝。若試算表或報告需要特定格式，請開啟 <strong>… → 偏好設定</strong>，設定小數位數（0–15）以及小數分隔符號與分組分隔符號。此格式會同時套用於顯示與拷貝的結果。即使結果以逗號顯示，在算式中輸入小數時仍請使用句點。詳情請見<a href="/features/#result-format">結果格式偏好設定</a>。
`,
    },
  },
};
