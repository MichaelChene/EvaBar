import type { SiteMessages } from "../types";

export const zhCn: SiteMessages = {
  common: {
    operatingSystem: "macOS 13 或更高版本",
    skipToContent: "跳到主要内容",
    homeLabel: "EvaBar 首页",
    mainNavLabel: "主导航",
    footerNavLabel: "页脚导航",
    languageMenuLabel: "切换语言",
    languageMenuTitle: "语言",
    nav: {
      preview: "预览",
      features: "功能",
      quickStart: "快速开始",
      resources: "资源",
      github: "GitHub",
    },
    footer: {
      productHeading: "产品",
      guidesHeading: "指南与对比",
      projectHeading: "项目",
      home: "首页",
      download: "下载",
      releases: "版本发布",
      issues: "问题反馈",
      license: "MIT 许可证",
    },
    breadcrumbLabel: "面包屑导航",
    breadcrumbHome: "首页",
    breadcrumbResources: "资源",
    articleBack: "资源",
    updatedOn: "更新于 {date}",
    relatedPages: "相关页面",
    downloadEvaBar: "下载 EvaBar",
    onThisPage: "本页内容",
    author: "Michael Chene",
    shareImageAlt: "Mac 版 EvaBar，桌面上显示着浮动计算器栏",
    screenshotAlt: "EvaBar 的浮动计算器，采用液态玻璃外观",
  },
  home: {
    title: "EvaBar — 免费开源的 Mac 菜单栏计算器",
    description:
      "EvaBar（原 CalcBar2）是一款免费开源的 Mac 菜单栏计算器。用全局快捷键呼出浮动计算器，输入表达式后按 Return 即可复制结果。",
    eyebrow: "算好数，思路不中断。",
    heading: "菜单栏计算器",
    headingAccent: "专为 Mac 打造。",
    lead: "EvaBar（原 CalcBar2）免费且开源。用全局快捷键呼出浮动计算器，输入表达式，按 Return 复制结果。",
    downloadForMac: "下载 Mac 版",
    viewMacDownloads: "查看 Mac 版下载",
    releaseNotes: "发布说明",
    universal: "通用版",
    universalArchitecture: "Apple 芯片与 Intel",
    appleSilicon: "Apple 芯片",
    appleSiliconArchitecture: "ARM64",
    intel: "Intel",
    intelArchitecture: "x86_64",
    unavailable: "暂无",
    requirementsMacOS: "macOS 13+",
    chipAppleSilicon: "Apple 芯片",
    chipIntel: "Intel",
    chipJoin: "和 ",
    betaDownloads: "Beta 版下载",
    betaNote: "未附带 Apple Developer ID 签名，也未经过公证。",
    howToOpenBeta: "如何打开 Beta 版",
    previewNote: "在 EvaBar 中，液态玻璃外观适用于 macOS 26 及更高版本。{link}",
    appearanceSettings: "外观设置",
    preview: {
      figureLabel: "EvaBar 交互预览",
      panelAlt: "Mac 版 EvaBar 浮动计算器（{appearance}外观）：{expression} = {result}",
      appearanceGroup: "预览外观",
      examplesGroup: "计算示例",
      tryExample: "试试示例",
      copyResult: "复制结果",
      copied: "已复制",
      clipboardUnavailable: "剪贴板不可用",
      expressionResult: "表达式结果",
      appearances: {
        liquidGlass: "液态玻璃",
        classic: "经典",
      },
      examples: {
        splitBill: "分摊账单",
        useFunction: "使用函数",
        planBudget: "规划预算",
      },
    },
    features: {
      eyebrow: "功能",
      heading: "小巧一栏，功能俱全。",
      items: [
        {
          heading: "随时一键呼出",
          description: "在任意应用中呼出浮动栏，输入表达式，按 Return 复制结果。",
        },
        {
          heading: "让它常驻眼前",
          description:
            "点击锁定，让 EvaBar 始终显示在工作区上方；解锁后，点击其他任意位置即可关闭。",
        },
        {
          heading: "数字格式由你决定",
          description:
            "在偏好设置中调整小数位数，并选择小数分隔符和分组分隔符。",
        },
      ],
      detailsLink: "查看全部功能与偏好设置",
    },
    quickStart: {
      eyebrow: "快速开始",
      heading: "一个快捷键。",
      headingAccent: "任意工作区。",
      shortcutLabel: "Control、Shift、空格",
      spaceKey: "空格",
      steps: [
        {
          heading: "安装 EvaBar",
          body: "解压下载的文件，将应用移动到“应用程序”文件夹。",
        },
        {
          heading: "呼出计算栏",
          body: "点击菜单栏中的 EvaBar，或按 Control–Shift–空格。",
        },
        {
          heading: "输入并复制",
          body: "输入算式，按 Return 复制结果。",
        },
      ],
      betaAside: "如果 macOS 阻止 Beta 版运行，请参阅{link}。",
      betaLink: "首次启动说明",
    },
    faq: {
      heading: "常见问题",
      macsQuestion: "哪些 Mac 可以运行 EvaBar？",
      macsAnswer: "EvaBar 需要 macOS 13 或更高版本。",
      downloadsFor: "下载适用于 {chips} Mac。",
      macsFallback: "支持的 Mac 机型请参阅{link}。",
      freeOfflineQuestion: "EvaBar 是否完全免费、开源且离线运行？",
      freeOfflineAnswer:
        "是的。EvaBar 采用 MIT 许可证免费开源，完全在本地离线运行，不含广告、账号或遥测统计。",
      alwaysOnTopQuestion: "可以让 EvaBar 悬浮置顶在其他窗口上方吗？",
      alwaysOnTopAnswer:
        "可以。点击锁定按钮即可将浮动计算器置顶在表格、编辑器或浏览器上方。详情请参阅<a href=\"/guides/floating-calculator/\">浮动计算器使用指南</a>。",
      precisionQuestion: "EvaBar 如何处理大整数与小数精度？",
      precisionAnswer:
        "EvaBar 对整数和有限小数采用精确十进制运算，避免 <code>0.1 + 0.2</code> 或超过 <code>2^53</code> 时的浮点精度误差。可在<a href=\"/features/#result-format\">偏好设置</a>中调整小数位与分隔符。",
      expressionsQuestion: "如何输入表达式？",
      expressionsAnswer:
        "输入小数时使用英文小数点（.），函数参数之间用逗号分隔，三角函数使用弧度。试试 <code>avg(12,18,24)</code> 或 <code>sin(pi / 2)</code>。打开 <strong>f</strong> 面板或查看<a href=\"/guides/calculator-expressions/\">完整函数参考</a>。",
      languagesQuestion: "支持哪些语言？",
      languagesAnswer: "EvaBar 默认跟随系统语言。可在偏好设置中选择{languages}。",
      languagesList:
        "英语、简体中文、繁体中文、日语、韩语、德语、法语、西班牙语、巴西葡萄牙语或意大利语",
    },
    resources: {
      heading: "指南与对比",
    },
  },
  features: {
    title: "EvaBar 功能 — 菜单栏图标、全局快捷键与偏好设置",
    heading: "EvaBar 功能与偏好设置",
    description:
      "了解如何开启或关闭液态玻璃外观、更改或隐藏菜单栏图标，并在 EvaBar 中设置全局快捷键和数字格式。",
    toc: {
      appearance: "外观",
      menuBarIcon: "菜单栏图标",
      globalShortcut: "全局快捷键",
      calculatorPanel: "浮动计算器",
      resultFormat: "结果格式",
      startupAndLanguage: "启动与语言",
    },
    appearance: {
      heading: "液态玻璃与经典外观",
      paragraphs: [
        "在 macOS 26 及更高版本中，EvaBar 的浮动计算器、工具栏以及开关和下拉菜单等控件默认使用液态玻璃。要更改外观，请打开 <strong>… → 偏好设置 → 外观</strong>，然后使用 <strong>隐藏菜单栏图标</strong> 下方的 <strong>液态玻璃</strong> 开关。",
        "经典外观使用毛玻璃模糊浮动计算器背后的壁纸。较早支持的 macOS 版本默认使用此外观。<a href=\"/#preview\">在桌面预览中对比两种外观</a>。",
      ],
    },
    menuBarIcon: {
      heading: "更改或隐藏 Mac 菜单栏图标",
      intro:
        "点击 macOS 菜单栏中的 EvaBar 图标即可打开计算器，再次点击可关闭面板。默认图标为 <strong>f</strong>。要更改图标，请打开 <strong>… → 偏好设置 → 外观 → 菜单栏图标</strong> 并选择符号。菜单栏会立即更新。",
      iconGridLabel: "可用的菜单栏图标",
      iconLabels: {
        brandMark: "EvaBar (f)",
        plusMinus: "加减号",
        percent: "百分号",
        numberSign: "井号",
        division: "除号",
        equals: "等号",
        notEqual: "不等号",
        pi: "圆周率常量",
        summation: "求和",
        squareRoot: "平方根",
      },
      afterGrid:
        "打开 <strong>隐藏菜单栏图标</strong> 即可将其从菜单栏移除。此时可用已设置的快捷键打开计算器。如果快捷键已停用，请从“应用程序”重新打开应用。关闭同一设置即可重新显示图标。",
    },
    globalShortcut: {
      heading: "设置全局计算器快捷键",
      body: "默认快捷键为 <kbd>Control–Shift–空格</kbd>。在 <strong>… → 偏好设置 → 全局快捷键</strong> 中点击快捷键，然后按下包含 <kbd>Control</kbd>、<kbd>Option</kbd> 或 <kbd>Command</kbd> 的组合键。按 <kbd>Esc</kbd> 取消录制。使用快捷键旁的 <strong>×</strong> 可停用它，或按住 Control 键点按快捷键控件，然后选择 <strong>恢复默认快捷键</strong>。",
    },
    calculatorPanel: {
      heading: "固定、计算与复制",
      items: [
        "<strong>浮动面板。</strong> 点击锁定，让计算器在你操作其他窗口时保持可见。解锁后，点击面板外部即可关闭。",
        "<strong>实时表达式。</strong> 输入完整算式，编辑时即可看到结果。支持四则运算、乘方、平均值、取整、对数和三角函数。面板内的 <strong>f</strong> 按钮可打开函数参考。",
        "<strong>剪贴板。</strong> 编辑表达式时按 <kbd>Return</kbd>，或点击复制按钮。计算器处于焦点状态且未选中表达式文本时，<kbd>Command–C</kbd> 也会复制结果。",
      ],
      link: "试用计算器表达式与函数",
      linkSuffix: "。",
    },
    resultFormat: {
      heading: "选择小数位数与分隔符",
      body: "<strong>小数位数</strong> 提供 0 到 15 的设置，默认为 10。小数分隔符可选点号（.）或逗号（,），分组分隔符可选逗号（,）、点号（.）或不分组。这些设置适用于显示和复制的结果。在表达式中输入小数时，请使用英文小数点（.）。",
    },
    startupAndLanguage: {
      heading: "登录时启动并选择语言",
      paragraphs: [
        "打开 <strong>登录时启动</strong>，登录后 EvaBar 即已就绪。如果 macOS 要求批准，请使用 <strong>在系统设置中允许</strong> 打开相关设置。",
        "EvaBar 默认跟随系统语言。在 <strong>语言</strong> 中选择英语、简体中文、繁体中文、日语、韩语、德语、法语、西班牙语、巴西葡萄牙语或意大利语。",
      ],
    },
  },
  articles: {
    calcbar: {
      title: "适用于 Mac 的 CalcBar 1.6 替代方案 — EvaBar",
      heading: "CalcBar 1.6 与 EvaBar 对比",
      description:
        "从价格、macOS 兼容性、大数精度、长结果、界面语言和液态玻璃外观等方面，对比 CalcBar 1.6 与免费开源的 EvaBar。",
      body: `如果你在工作时用 CalcBar 1.6 做快速计算，EvaBar 会让你感到熟悉。两款应用都能通过快捷键呼出计算器、输入完整表达式，并把面板固定在其他窗口上方。如果你打算升级 macOS，请先确认你的 Mac 能运行哪些版本。

## 主要差异

| 项目 | CalcBar 1.6 | EvaBar |
| --- | --- | --- |
| 价格与分发 | 曾在 Mac App Store 销售 | 通过 GitHub Releases 免费下载，源代码采用 MIT 许可证 |
| 最低 macOS 版本 | macOS 11.1 | macOS 13 |
| Apple 芯片 | 在 macOS 27 及更早的支持版本上，通过 Rosetta 运行 Intel 版本 | 原生 Apple 芯片下载（<code>arm64</code>） |
| 大数精度 | 输出双精度结果，大整数可能被四舍五入。 | 在十进制运算中保留大整数的全部数位。使用逗号分组时，<code>9007199254740992 + 1</code> 得到 <strong>9,007,199,254,740,993</strong>。 |
| 长结果 | 结果字段会裁切超出宽度的文本。 | 面板会展开，并按需要将结果换行显示。 |
| 界面语言 | 存档页面中为英语。 | 默认跟随系统语言。可在偏好设置中从 <a href="/features/#startup-and-language">10 种界面语言</a> 中选择。 |
| 外观 | 原始面板外观。 | 在 macOS 26 及更高版本中，可在 <a href="/features/#appearance">原生液态玻璃与经典毛玻璃</a> 之间切换。较早支持的版本使用经典毛玻璃。 |

<p class="resource-source">兼容性与结果表现基于对 CalcBar 1.6 安装包的检查（build 2.6）。价格与语言信息来自 <a href="https://calcbar-k25x9c.appstor.io/">CalcBar 存档页面</a>。</p>

## Apple 芯片上的 Rosetta 与 macOS 28

在 Apple 芯片 Mac 上，CalcBar 1.6 依赖 Rosetta 运行其 Intel 版本。Apple 表示，从 macOS 28 开始，Rosetta 将仅提供给部分旧款游戏。根据这一政策，CalcBar 1.6 预计将无法继续在 Apple 芯片上运行。

<p class="resource-source"><a href="https://support.apple.com/zh-cn/102527">Apple 关于 Rosetta 与 Intel 应用的说明</a>。</p>

## 在你的 Mac 上设置 EvaBar

1. 打开 <strong>苹果菜单 → 关于本机</strong>，确认系统为 macOS 13 或更高版本，并查看你的 Mac 使用的是 Apple 芯片还是 Intel 处理器。
2. <a href="/#download">下载与你的处理器匹配的 EvaBar 版本</a>，解压后将应用移动到“应用程序”文件夹。
`,
    },
    spotlight: {
      title: "Mac Spotlight（聚焦）计算器与 EvaBar 对比",
      heading: "Mac Spotlight（聚焦）计算器与 EvaBar 对比",
      description:
        "对比 Mac Spotlight（聚焦）快速计算与 EvaBar 可置顶菜单栏悬浮计算器，看哪款更适合连续计算与一键复制。",
      body: `要做一次快速计算，按下 Spotlight（聚焦）的默认快捷键 <kbd>Command–空格</kbd>，输入 <code>144/12</code>，即可在搜索窗口中看到 <strong>12</strong>。换算也可以用同样方式输入，例如 <code>25 cm in inches</code>。

当你在电子表格中连续处理多项计算时，在单元格之间切换的同时保持表达式和结果可见会很有帮助。EvaBar 提供了可置顶固定在电子表格上方的悬浮浮动面板，正好适合这种工作方式。

## Spotlight（聚焦）与 EvaBar 对比

| 任务 | Spotlight（聚焦） | EvaBar |
| --- | --- | --- |
| 默认快捷键 | <kbd>Command–空格</kbd> | <kbd>Control–Shift–空格</kbd>。你也可以点击菜单栏图标。 |
| 结果显示位置 | Spotlight 搜索窗口中，点击其他窗口即消失。 | 可置顶固定在工作区上方的浮动面板中。 |
| 计算能力 | 数学表达式，以及货币、温度和度量单位换算。 | 支持 <code>avg()</code>、<code>log()</code> 等 22+ 函数的精确十进制运算。按 <kbd>Return</kbd> 复制结果。 |
| 安装方式 | 内置于 macOS。 | 面向 macOS 13 或更高版本的免费开源应用。 |

<p class="resource-source">参见 Apple 关于 <a href="https://support.apple.com/zh-cn/guide/mac-help/mchldd6ba066/mac">聚焦（Spotlight）中的计算与换算</a> 的指南。</p>

## 为电子表格的每一行计算平均值

假设每一行都需要三个测量值的平均值。打开电子表格，呼出 EvaBar 并点击锁定将其置顶固定。输入 <code>avg(12,18,24)</code>，按 <kbd>Return</kbd> 复制 <strong>18</strong>。

点击需要结果的单元格并粘贴。固定后的面板会保持可见，因此你可以点回表达式输入框，输入下一行的测量值。
`,
    },
    appleCalculator: {
      title: "Mac 自带计算器与 EvaBar 对比 — 置顶与快捷键计算器",
      heading: "Mac 自带计算器与 EvaBar 对比",
      description:
        "从全局快捷键、窗口悬浮置顶、菜单栏形态与精确十进制等方面，对比 macOS 系统自带计算器与 EvaBar。",
      body: `macOS 自带的「计算器」应用很适合传统按键输入、科学计算、程序员进制转换以及单位换算。但如果你经常需要在写文档、看表格或写代码时随手算一个公式，频繁切换窗口与焦点很容易打断思路。

EvaBar 作为常驻菜单栏的键盘优先悬浮计算器，可以随时用全局快捷键呼出并置顶在其他窗口上方，与系统自带计算器形成互补。

## macOS 自带计算器与 EvaBar 对比

| 功能 | macOS 自带计算器 | EvaBar |
| --- | --- | --- |
| 呼出方式 | 应用程序、程序坞或 Spotlight | 全局快捷键（<kbd>Control–Shift–空格</kbd>）或菜单栏图标 |
| 窗口置顶 | 普通应用窗口，切到其他应用会被遮挡 | 点击锁头即可悬浮置顶在任意窗口上方 |
| 输入方式 | 按钮键盘、科学/程序员模式与数学笔记 | 单行实时表达式栏，内置 22+ 数学与统计函数 |
| 复制结果 | 需手动按 <kbd>Command–C</kbd> | 按 <kbd>Return</kbd> 立即复制格式化结果 |
| 数字格式 | 跟随系统地区设置 | 自定义 0–15 位小数及小数点/千分位分隔符 |
| 价格与授权 | 预装于 macOS | 免费开源（MIT）、纯离线，支持 macOS 13+ |

## 各自适合的使用场景

需要程序员模式（十六进制/二进制/位运算）、货币与单位换算或手写数学笔记时，使用 **macOS 自带计算器** 更合适。

需要一款可随时用快捷键呼出、可置顶悬浮在表格或编辑器上方、大数不丢精度且按回车即复制的 Mac 菜单栏计算器时，使用 **EvaBar** 效率更高。

## 开始使用 EvaBar

1. <a href="/#download">下载 EvaBar</a>（原生支持 Apple 芯片与 Intel Mac）。
2. 在任意应用中按 <kbd>Control–Shift–空格</kbd>，输入 <code>(480 + 96) / 3</code>，按 <kbd>Return</kbd> 复制结果。
3. 点击锁头保持置顶。查看全部<a href="/features/">功能与偏好设置</a>。
`,
    },
    numiSoulver: {
      title: "免费开源的 Numi 与 Soulver 替代方案 — EvaBar",
      heading: "Numi、Soulver 与 EvaBar 对比",
      description:
        "对比多行记事本计算器 Numi、Soulver 与免费开源的 Mac 菜单栏快捷键计算器 EvaBar，帮你选对工具。",
      body: `Soulver 和 Numi 这类记事本式计算器把计算变成了多行文档，支持变量引用、自然语言描述以及货币和单位换算，非常适合做多步骤预算建模或长期保存草稿。

如果你大多数时候只是想找一款轻量、免费的 Mac 菜单栏计算器，随时按快捷键在当前应用上方弹出、算完一个表达式并一键复制结果，EvaBar 专注把这一高频闭环做到极致。

## 记事本计算器与 EvaBar 对比

| 维度 | Numi / Soulver | EvaBar |
| --- | --- | --- |
| 核心形态 | 支持变量与自然语言的多行计算记事本 | 极简轻量的单行悬浮菜单栏计算器 |
| 自然语言与换算 | 支持货币汇率、时区与单位换算 | 聚焦数学表达式、精确十进制与科学函数 |
| 窗口占用 | 独立文档窗口（Soulver 亦提供菜单栏模式） | 小巧悬浮条，可置顶或点击外部自动隐藏 |
| 快捷键与复制 | 视应用配置而定 | 内置全局快捷键（<kbd>Control–Shift–空格</kbd>），按 <kbd>Return</kbd> 即复制 |
| 价格与许可 | Soulver 为付费软件；Numi 开源且含付费构建/扩展 | 完全免费，MIT 许可证开源 |
| 界面设计 | 自定义记事本界面 | 原生 AppKit，支持 macOS 26+ 液态玻璃、10 款图标与 10 种语言 |

## 按工作流选择工具

如果你需要多行公式联动、保存计算文档，或经常用自然语言做汇率/单位换算，选 **Soulver** 或 **Numi** 会更得心应手。

如果你想要一款零成本、开源、不占视线、呼出即算且保证精确十进制精度的 Mac 菜单栏计算器，**EvaBar** 正好契合。

## 立即体验 EvaBar

<a href="/#download">下载适用于 macOS 13+ 的 EvaBar</a>，或查看<a href="/guides/calculator-expressions/">完整表达式与函数参考</a>。
`,
    },
    floating: {
      title: "如何在 Mac 上使用浮动计算器 — EvaBar",
      heading: "如何在 Mac 上使用浮动计算器",
      description:
        "按 Control–Shift–空格 呼出 EvaBar 的菜单栏计算器，把浮动面板固定在其他窗口上方，再按 Return 复制结果。",
      figureAlt: "EvaBar 的浮动计算器，采用液态玻璃外观",
      body: `## 用键盘快捷键打开计算器

1. 为你的 Mac <a href="/#download">下载 EvaBar</a>，解压后将应用移动到“应用程序”。它需要 macOS 13 或更高版本。
2. 在“应用程序”中打开 <strong>EvaBar</strong>。如果 macOS 阻止 Beta 版运行，请<a href="#open-beta">按下面的首次启动步骤操作</a>。
3. 切换到正在使用的应用，按默认快捷键 <kbd>Control–Shift–空格</kbd> 呼出计算器。菜单栏图标可见时，也可以点击 EvaBar 图标。
4. 输入 <code>(480 + 96) / 3</code>。结果会随输入实时更新。按 <kbd>Return</kbd> 复制 <strong>192</strong>，再粘贴到需要的位置。

<!-- figure -->

## 让计算器保持在其他窗口上方

如果还有更多数值要计算，请在返回电子表格、编辑器或浏览器之前点击锁定。这样在你粘贴结果、继续处理剩余表达式时，计算器会一直可见。

完成后，解锁面板，这样点击面板外部即可关闭。计算器处于焦点时，也可以按 <kbd>Esc</kbd>。如果偏好设置或函数面板已打开，<kbd>Esc</kbd> 会先关闭它。这些面板关闭后，<kbd>Esc</kbd> 会隐藏计算器。

## 更改快捷键或在登录时打开应用

如需使用其他键盘快捷键，请打开 <strong>… → 偏好设置</strong>，在 <strong>全局快捷键</strong> 下开始录制。按下包含 <kbd>Control</kbd>、<kbd>Option</kbd> 或 <kbd>Command</kbd> 的组合键。如果应用提示该快捷键不可用，请尝试其他组合。

在偏好设置中，你还可以打开 <strong>登录时启动</strong>，让 EvaBar 在你登录后即已就绪。

<section aria-labelledby="open-beta">

<h2 id="open-beta">首次打开 EvaBar Beta 版</h2>

从 <a href="https://github.com/MichaelChene/EvaBar/releases">EvaBar 的 GitHub Releases</a> 下载的 Beta 版采用临时签名，缺少 Apple Developer ID 签名和公证，因此 macOS 可能阻止首次启动。

1. 从“应用程序”打开应用一次，然后关闭提示。
2. 打开 <strong>系统设置 → 隐私与安全性</strong>，向下滚动到 <strong>安全性</strong>。
3. 如果 macOS 为你的 EvaBar 副本（来自 GitHub Releases）提供 <strong>仍要打开</strong>，请选择它，然后按提示确认并验证。

如果 macOS 提示 <strong>应用已损坏、无法打开</strong>，请从 GitHub Releases 重新下载 ZIP 并再次解压。先尝试打开新的副本，如果 macOS 在 <strong>隐私与安全性</strong> 中列出了该应用，再使用 <strong>仍要打开</strong>。

如果新副本仍无法打开，请<a href="https://github.com/MichaelChene/EvaBar/issues">报告问题</a>，并附上你的 macOS 版本和 Mac 处理器。

<p class="resource-source"><a href="https://support.apple.com/zh-cn/102445">Apple 关于在 Mac 上打开应用的说明</a>。</p>

</section>
`,
    },
    expressions: {
      title: "Mac 计算器表达式与函数 — EvaBar",
      heading: "Mac 上的计算器表达式与函数",
      description:
        "试用 EvaBar 的折扣、平均值、余数、对数和三角函数表达式，并了解如何设置小数位数与分隔符，格式化复制的结果。",
      body: `在 EvaBar 的菜单栏计算器中输入完整表达式，答案会随输入实时更新。输入小数时使用英文小数点（.），函数参数之间用逗号分隔。

## 可以试试的表达式

| 任务 | 表达式 | 结果 |
| --- | --- | --- |
| 对 240 应用 15% 折扣 | <code>240 * (1 - 15 / 100)</code> | 204 |
| 计算三个值的平均值 | <code>avg(12,18,24)</code> | 18 |
| 求余数 | <code>17 % 5</code> | 2 |
| 组合乘方与平方根 | <code>2^3 + sqrt(81)</code> | 17 |
| 计算以 3 为底的对数 | <code>log(81,3)</code> | 4 |
| 求 30 度的正弦值 | <code>sin(30 * pi / 180)</code> | 0.5 |

折扣示例中除以 100，是为了把 15% 转换为小数。若要计算折扣金额本身，请输入 <code>240 * 15 / 100</code>，得到 <strong>36</strong>。需要除法余数时，请使用 <code>%</code> 运算符，例如 <code>17 % 5</code>。

在正弦示例中，<code>30 * pi / 180</code> 将 30 度转换为弧度。向 <code>sin()</code>、<code>cos()</code> 或 <code>tan()</code> 传入以度为单位的角度时，都请做同样的转换。

## 完整运算符与函数参考

在 EvaBar 中随时点击 **f** 按钮即可查看以下内置参考。

| 类别 | 语法 | 说明 |
| --- | --- | --- |
| 运算符 | <code>+</code> <code>-</code> <code>*</code> <code>/</code> <code>%</code> <code>^</code> | 加、减、乘、除、求余数与乘方 |
| 算术与常量 | <code>abs(x)</code> <code>sqrt(x)</code> <code>pow(x,y)</code> <code>mod(x,y)</code> <code>ln(x)</code> <code>log(x,y)</code> <code>pi</code> | 绝对值、平方根、幂、余数、自然对数、任意底对数与圆周率 π |
| 统计与取整 | <code>min(x,y,...)</code> <code>max(x,y,...)</code> <code>avg(x,y,...)</code> <code>round(x)</code> <code>floor(x)</code> <code>ceil(x)</code> | 最小值、最大值、平均值、四舍五入、向下取整与向上取整 |
| 三角函数（弧度） | <code>sin(x)</code> <code>cos(x)</code> <code>tan(x)</code> <code>arcsin(x)</code> <code>arccos(x)</code> <code>arctan(x)</code> <code>atan2(y,x)</code> | 三角与反三角函数（支持 <code>asin</code>、<code>acos</code>、<code>atan</code> 简写） |

## 精确十进制运算与符号粘贴

EvaBar 对有限小数和大整数采用精确十进制运算，而非只依赖 IEEE-754 二进制浮点数。因此 <code>0.1 + 0.2</code> 会精确得到 <strong>0.3</strong>，<code>9007199254740992 + 1</code> 也会完整保留为 <strong>9,007,199,254,740,993</strong>，不会出现舍入误差。

你还可以直接粘贴包含 <code>×</code>、<code>÷</code>、<code>−</code>、<code>π</code> 或科学计数法（如 <code>1.5e6</code>）的算式。

## 控制复制结果的格式

得到答案后，按 <kbd>Return</kbd> 复制。如果电子表格或报告需要特定格式，请打开 <strong>… → 偏好设置</strong>，设置小数位数（0–15）以及小数分隔符和分组分隔符。该格式同时适用于显示和复制的结果。即使结果以逗号作为小数分隔符，输入时仍请使用英文小数点（.）。详见<a href="/features/#result-format">结果格式偏好设置</a>。
`,
    },
  },
};
