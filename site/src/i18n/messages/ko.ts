import type { SiteMessages } from "../types";

export const ko: SiteMessages = {
  common: {
    operatingSystem: "macOS 13 이상",
    skipToContent: "본문으로 건너뛰기",
    homeLabel: "EvaBar 홈",
    mainNavLabel: "주 메뉴",
    footerNavLabel: "바닥글 메뉴",
    languageMenuLabel: "언어 변경",
    languageMenuTitle: "언어",
    nav: {
      preview: "미리보기",
      features: "기능",
      quickStart: "빠른 시작",
      resources: "리소스",
      github: "GitHub",
    },
    footer: {
      releases: "릴리스",
      issues: "이슈",
      license: "MIT 라이선스",
    },
    breadcrumbHome: "홈",
    breadcrumbResources: "리소스",
    articleBack: "리소스",
    relatedPages: "관련 페이지",
    downloadEvaBar: "EvaBar 다운로드",
    onThisPage: "이 페이지의 내용",
    author: "Michael Chene",
    shareImageAlt: "Mac용 EvaBar, 데스크톱 위에 플로팅 계산기 바가 표시된 모습",
    screenshotAlt: "Liquid Glass 모양이 적용된 EvaBar의 플로팅 계산기",
  },
  home: {
    title: "EvaBar — Mac용 무료 메뉴 막대 계산기",
    description:
      "EvaBar(구 CalcBar2)는 Mac용 무료 오픈 소스 메뉴 막대 계산기입니다. 전역 단축키로 열고 Return을 눌러 결과를 복사하세요.",
    eyebrow: "계산은 빠르게, 흐름은 그대로.",
    heading: "메뉴 막대 계산기",
    headingAccent: "Mac용.",
    lead: "EvaBar(구 CalcBar2)는 무료 오픈 소스입니다. 전역 단축키로 플로팅 계산기를 열고 수식을 입력한 뒤 Return을 눌러 결과를 복사하세요.",
    downloadForMac: "Mac용 다운로드",
    viewMacDownloads: "Mac 다운로드 보기",
    releaseNotes: "릴리스 노트",
    universal: "유니버설",
    universalArchitecture: "Apple silicon 및 Intel",
    appleSilicon: "Apple silicon",
    appleSiliconArchitecture: "ARM64",
    intel: "Intel",
    intelArchitecture: "x86_64",
    unavailable: "사용할 수 없음",
    requirementsMacOS: "macOS 13 이상",
    chipAppleSilicon: "Apple silicon",
    chipIntel: "Intel",
    chipJoin: " 및 ",
    betaDownloads: "Beta 다운로드",
    betaNote: "는 Apple Developer ID 서명과 공증 없이 배포됩니다.",
    howToOpenBeta: "Beta 버전 여는 방법",
    previewNote: "EvaBar에서 Liquid Glass는 macOS 26 이상에서 사용할 수 있습니다. {link}",
    appearanceSettings: "모양 설정",
    preview: {
      figureLabel: "EvaBar 대화형 미리보기",
      appearanceGroup: "미리보기 모양",
      examplesGroup: "계산 예시",
      tryExample: "예시 사용해 보기",
      copyResult: "결과 복사",
      copied: "복사됨",
      clipboardUnavailable: "클립보드를 사용할 수 없음",
      expressionResult: "수식 결과",
      appearances: {
        liquidGlass: "Liquid Glass",
        classic: "클래식",
      },
      examples: {
        splitBill: "결제 금액 나누기",
        useFunction: "함수 사용하기",
        planBudget: "예산 계획하기",
      },
    },
    features: {
      eyebrow: "기능",
      heading: "작은 바, 많은 일.",
      items: [
        {
          heading: "언제나 단축키 하나로",
          description: "어떤 앱에서든 플로팅 바를 열고 수식을 입력한 뒤 Return을 눌러 결과를 복사하세요.",
        },
        {
          heading: "화면에 고정해 두세요",
          description:
            "자물쇠를 클릭하면 EvaBar가 작업 공간 위에 계속 표시됩니다. 자물쇠를 풀면 바깥을 클릭해 바를 닫을 수 있습니다.",
        },
        {
          heading: "숫자 표시는 원하는 방식으로",
          description:
            "환경설정에서 소수 자릿수와 소수 구분 기호, 자릿수 구분 기호를 설정하세요.",
        },
      ],
      detailsLink: "모든 기능과 환경설정 보기",
    },
    quickStart: {
      eyebrow: "빠른 시작",
      heading: "단축키 하나.",
      headingAccent: "어떤 작업 공간에서든.",
      shortcutLabel: "Control, Shift, 스페이스",
      spaceKey: "스페이스",
      steps: [
        {
          heading: "EvaBar 설치",
          body: "다운로드한 파일의 압축을 풀고 앱을 응용 프로그램 폴더로 이동하세요.",
        },
        {
          heading: "바 열기",
          body: "메뉴 막대에서 EvaBar를 클릭하거나 Control–Shift–스페이스를 누르세요.",
        },
        {
          heading: "입력하고 복사",
          body: "계산식을 입력하고 Return을 눌러 결과를 복사하세요.",
        },
      ],
      betaAside: "macOS에서 Beta 버전이 차단되면 {link}을 참조하세요.",
      betaLink: "첫 실행 방법",
    },
    faq: {
      heading: "자주 묻는 질문",
      macsQuestion: "어떤 Mac에서 EvaBar를 사용할 수 있나요?",
      macsAnswer: "EvaBar를 사용하려면 macOS 13 이상이 필요합니다.",
      downloadsFor: "{chips} Mac용 다운로드를 제공합니다.",
      macsFallback: "지원되는 Mac 모델은 {link}에서 확인하세요.",
      expressionsQuestion: "수식은 어떻게 작성하나요?",
      expressionsAnswer:
        "소수는 마침표로 표기하고, 함수 인수는 쉼표로 구분하며, 삼각함수는 라디안을 사용합니다. <code>avg(12,18,24)</code> 또는 <code>sin(pi / 2)</code>를 사용해 보세요. <strong>f</strong> 패널을 열면 사용 가능한 함수를 볼 수 있습니다.",
      languagesQuestion: "어떤 언어를 지원하나요?",
      languagesAnswer: "EvaBar는 기본적으로 시스템 언어를 따릅니다. 환경설정에서 {languages} 중에서 선택하세요.",
      languagesList:
        "영어, 중국어(간체), 중국어(번체), 일본어, 한국어, 독일어, 프랑스어, 스페인어, 브라질 포르투갈어, 이탈리아어",
    },
    resources: {
      heading: "가이드 및 비교",
    },
  },
  features: {
    title: "EvaBar 기능 — 메뉴 막대 아이콘과 전역 단축키",
    heading: "EvaBar 기능 및 환경설정",
    description:
      "EvaBar에서 Liquid Glass를 켜거나 끄는 방법, 메뉴 막대 아이콘을 변경하거나 가리는 방법, 키보드 단축키와 숫자 형식을 설정하는 방법을 알아보세요.",
    toc: {
      appearance: "모양",
      menuBarIcon: "메뉴 막대 아이콘",
      globalShortcut: "전역 단축키",
      calculatorPanel: "플로팅 계산기",
      resultFormat: "결과 형식",
      startupAndLanguage: "시작 및 언어",
    },
    appearance: {
      heading: "Liquid Glass와 클래식 모양",
      paragraphs: [
        "macOS 26 이상에서 EvaBar는 플로팅 계산기, 도구 막대, 스위치와 드롭다운 같은 제어 항목에 Liquid Glass를 기본으로 사용합니다. 모양을 변경하려면 <strong>… → 환경설정 → 모양</strong>을 열고 <strong>메뉴 막대 아이콘 가리기</strong> 아래의 <strong>Liquid Glass</strong> 스위치를 사용하세요.",
        "클래식 모양은 반투명 유리 효과로 플로팅 계산기 뒤의 배경 화면을 흐리게 처리합니다. 지원되는 이전 macOS 버전에서는 이 모양이 기본으로 사용됩니다. <a href=\"/#preview\">데스크톱 미리보기에서 두 모양을 비교해 보세요</a>.",
      ],
    },
    menuBarIcon: {
      heading: "Mac 메뉴 막대 아이콘 변경 및 가리기",
      intro:
        "macOS 메뉴 막대에서 EvaBar 아이콘을 클릭하면 계산기가 열립니다. 다시 클릭하면 패널이 닫힙니다. 기본 아이콘은 <strong>f</strong>입니다. 변경하려면 <strong>… → 환경설정 → 모양 → 메뉴 막대 아이콘</strong>을 열고 원하는 기호를 선택하세요. 메뉴 막대에 즉시 반영됩니다.",
      iconGridLabel: "사용 가능한 메뉴 막대 아이콘",
      iconLabels: {
        brandMark: "EvaBar (f)",
        plusMinus: "플러스마이너스",
        percent: "퍼센트",
        numberSign: "번호 기호",
        division: "나눗셈",
        equals: "같음",
        notEqual: "같지 않음",
        pi: "원주율 상수",
        summation: "합계",
        squareRoot: "제곱근",
      },
      afterGrid:
        "<strong>메뉴 막대 아이콘 가리기</strong>를 켜면 메뉴 막대에서 아이콘이 사라집니다. 이때는 설정한 단축키로 계산기를 여세요. 단축키를 사용하지 않는 경우 응용 프로그램에서 앱을 다시 열면 됩니다. 같은 설정을 끄면 아이콘이 다시 표시됩니다.",
    },
    globalShortcut: {
      heading: "전역 계산기 단축키 설정",
      body: "기본값은 <kbd>Control–Shift–스페이스</kbd>입니다. <strong>… → 환경설정 → 전역 단축키</strong>에서 단축키를 클릭하고 <kbd>Control</kbd>, <kbd>Option</kbd>, <kbd>Command</kbd> 중 하나를 포함한 조합을 누르세요. <kbd>Esc</kbd>를 누르면 기록이 취소됩니다. 단축키 옆의 <strong>×</strong>를 눌러 단축키를 끄거나, 단축키 컨트롤을 Control-클릭한 뒤 <strong>기본 단축키 복원</strong>을 선택하세요.",
    },
    calculatorPanel: {
      heading: "고정하고, 계산하고, 복사하기",
      items: [
        "<strong>플로팅 패널.</strong> 자물쇠를 클릭하면 다른 창에서 작업하는 동안에도 계산기가 계속 표시됩니다. 자물쇠를 풀면 바깥을 클릭해 닫을 수 있습니다.",
        "<strong>실시간 수식.</strong> 계산식을 입력하면 수정하는 동안 결과가 바로 표시됩니다. 사칙연산, 거듭제곱, 평균, 반올림, 로그, 삼각함수를 사용할 수 있습니다. 패널 안의 <strong>f</strong> 버튼을 누르면 함수 참조를 열 수 있습니다.",
        "<strong>클립보드.</strong> 수식을 편집하는 중에 <kbd>Return</kbd>을 누르거나 복사 버튼을 클릭하세요. 계산기에 포커스가 있고 수식 텍스트가 선택되어 있지 않다면 <kbd>Command–C</kbd>로도 결과를 복사할 수 있습니다.",
      ],
      link: "계산기 수식과 함수 사용해 보기",
      linkSuffix: ".",
    },
    resultFormat: {
      heading: "소수 자릿수와 구분 기호 선택",
      body: "<strong>소수 자릿수</strong>는 0에서 15까지 설정할 수 있으며 기본값은 10입니다. 소수 구분 기호로 마침표 또는 쉼표를 선택하고, 자릿수 구분 기호로 쉼표, 마침표, 또는 사용 안 함을 선택하세요. 이 설정은 표시되는 결과와 복사되는 결과에 모두 적용됩니다. 수식에 소수를 입력할 때는 항상 마침표를 사용하세요.",
    },
    startupAndLanguage: {
      heading: "로그인 시 실행 및 언어 선택",
      paragraphs: [
        "<strong>로그인 시 실행</strong>을 켜면 로그인할 때 EvaBar를 바로 사용할 수 있습니다. macOS가 승인을 요청하면 <strong>시스템 설정에서 허용</strong>을 눌러 해당 설정을 여세요.",
        "EvaBar는 기본적으로 시스템 언어를 따릅니다. <strong>언어</strong>에서 영어, 중국어(간체), 중국어(번체), 일본어, 한국어, 독일어, 프랑스어, 스페인어, 브라질 포르투갈어, 이탈리아어 중에서 선택하세요.",
      ],
    },
  },
  articles: {
    calcbar: {
      title: "Mac용 CalcBar 1.6 대안 — EvaBar",
      heading: "CalcBar 1.6과 EvaBar 비교",
      description:
        "CalcBar 1.6과 EvaBar를 가격, macOS 호환성, 큰 수 정밀도, 긴 결과, 인터페이스 언어, Liquid Glass 측면에서 비교합니다.",
      body: `작업 중 빠른 계산을 위해 CalcBar 1.6을 사용하고 있다면 EvaBar가 익숙하게 느껴질 것입니다. 두 앱 모두 단축키로 계산기를 열고, 수식을 입력하고, 패널을 다른 창 위에 고정할 수 있습니다. macOS 업그레이드를 계획하고 있다면 Mac에서 실행할 수 있는 빌드를 확인하세요.

## 주요 차이점

| 항목 | CalcBar 1.6 | EvaBar |
| --- | --- | --- |
| 가격 및 배포 | 이전에 Mac App Store에서 판매 | GitHub Releases를 통한 무료 다운로드, MIT 라이선스로 소스 공개 |
| 최소 macOS 버전 | macOS 11.1 | macOS 13 |
| Apple silicon | macOS 27까지 지원되는 macOS 버전에서 Rosetta를 통해 Intel 빌드 실행 | Apple silicon 네이티브 다운로드 (<code>arm64</code>) |
| 큰 수 정밀도 | 배정밀도 결과를 출력하므로 큰 정수가 반올림될 수 있습니다. | 소수 연산에서 큰 정수의 자릿수를 유지합니다. <code>9007199254740992 + 1</code>은 쉼표를 자릿수 구분 기호로 사용할 때 <strong>9,007,199,254,740,993</strong>이 됩니다. |
| 긴 결과 | 결과 필드가 폭을 넘는 텍스트를 잘라냅니다. | 패널이 확장되어 결과가 필요한 만큼 여러 줄로 표시됩니다. |
| 인터페이스 언어 | 보관된 목록 기준 영어. | 기본적으로 시스템 언어를 따릅니다. 환경설정에서 <a href="/features/#startup-and-language">10개 인터페이스 언어</a> 중에서 선택할 수 있습니다. |
| 모양 | 기존 패널 모양. | macOS 26 이상에서 <a href="/features/#appearance">네이티브 Liquid Glass와 클래식 반투명 유리</a> 중에서 선택할 수 있습니다. 지원되는 이전 버전에서는 클래식 반투명 유리를 사용합니다. |

<p class="resource-source">호환성과 결과 동작은 직접 확인한 CalcBar 1.6 번들(빌드 2.6)을 기준으로 합니다. 가격과 언어 정보는 <a href="https://calcbar-k25x9c.appstor.io/">보관된 CalcBar 목록</a>에서 가져왔습니다.</p>

## Apple silicon에서의 Rosetta와 macOS 28

Apple silicon Mac에서 CalcBar 1.6은 Intel 빌드를 실행하기 위해 Rosetta에 의존합니다. Apple에 따르면 macOS 28부터 Rosetta는 일부 오래된 게임에만 제공됩니다. 이 정책에 따라 CalcBar 1.6은 Apple silicon에서 더 이상 실행되지 않을 것으로 예상됩니다.

<p class="resource-source">Rosetta와 Intel 기반 앱에 관한 <a href="https://support.apple.com/en-us/102527">Apple의 안내</a>.</p>

## Mac에서 EvaBar 설정하기

1. <strong>Apple 메뉴 → 이 Mac에 관하여</strong>를 열어 macOS 13 이상인지 확인하고, Mac이 Apple silicon인지 Intel 프로세서인지 확인하세요.
2. 프로세서에 맞는 <a href="/#download">EvaBar 빌드를 다운로드</a>한 뒤 압축을 풀고 앱을 응용 프로그램 폴더로 이동하세요.
`,
    },
    spotlight: {
      title: "Mac Spotlight 계산기와 EvaBar 비교",
      heading: "Mac Spotlight 계산기와 EvaBar 비교",
      description:
        "Spotlight가 간단한 계산과 단위 변환을 처리하는 방식과, EvaBar가 작업 중에도 플로팅 계산기를 계속 표시하는 방법을 알아보세요.",
      body: `간단한 계산이 필요하면 Spotlight 기본 단축키인 <kbd>Command–스페이스</kbd>를 누르고 <code>144/12</code>를 입력하면 검색 창에 <strong>12</strong>가 표시됩니다. <code>25 cm in inches</code>처럼 변환도 같은 방식으로 입력할 수 있습니다.

스프레드시트에서 여러 계산을 처리할 때는 셀 사이를 이동하면서 수식과 결과를 계속 볼 수 있으면 편리합니다. EvaBar에는 이런 작업을 위해 스프레드시트 위에 고정할 수 있는 플로팅 패널이 있습니다.

## Spotlight와 EvaBar 비교

| 작업 | Spotlight | EvaBar |
| --- | --- | --- |
| 기본 단축키 | <kbd>Command–스페이스</kbd> | <kbd>Control–Shift–스페이스</kbd>. 메뉴 막대 아이콘을 클릭해도 됩니다. |
| 결과 표시 위치 | Spotlight 검색 창 | 작업 공간 위에 고정할 수 있는 플로팅 패널 |
| 계산 | 통화, 온도, 길이 등의 변환과 수학 수식 | <code>avg()</code>, <code>log()</code> 같은 함수를 지원하는 수학 수식. <kbd>Return</kbd>을 눌러 결과를 복사합니다. |
| 설정 | macOS에 내장 | macOS 13 이상을 지원하는 무료 오픈 소스 앱 |

<p class="resource-source">Spotlight의 계산 및 변환에 관한 <a href="https://support.apple.com/en-us/guide/mac-help/mchldd6ba066/mac">Apple 안내서</a>를 참조하세요.</p>

## 스프레드시트의 각 행 평균 계산하기

각 행에 세 개 측정값의 평균이 필요하다고 가정해 봅시다. 스프레드시트를 열어 둔 상태에서 EvaBar를 열고 자물쇠를 클릭해 고정하세요. <code>avg(12,18,24)</code>를 입력하고 <kbd>Return</kbd>을 눌러 <strong>18</strong>을 복사합니다.

결과가 필요한 셀을 클릭해 붙여넣으세요. 고정된 패널은 계속 표시되므로 수식 입력란을 다시 클릭해 다음 행의 측정값을 입력할 수 있습니다.
`,
    },
    floating: {
      title: "Mac에서 플로팅 계산기 사용하는 방법 — EvaBar",
      heading: "Mac에서 플로팅 계산기 사용하는 방법",
      description:
        "Control–Shift–스페이스로 EvaBar를 열고, 플로팅 계산기를 다른 Mac 창 위에 고정한 뒤 Return을 눌러 결과를 복사하는 방법을 알아보세요.",
      figureAlt: "Liquid Glass 모양이 적용된 EvaBar의 플로팅 계산기",
      body: `## 키보드 단축키로 계산기 열기

1. Mac용 <a href="/#download">EvaBar를 다운로드</a>한 뒤 압축을 풀고 앱을 응용 프로그램 폴더로 이동하세요. macOS 13 이상이 필요합니다.
2. 응용 프로그램에서 <strong>EvaBar</strong>를 여세요. macOS에서 Beta 버전이 차단되면 <a href="#open-beta">아래 첫 실행 단계를 따르세요</a>.
3. 작업 중인 앱으로 전환한 뒤 기본 단축키인 <kbd>Control–Shift–스페이스</kbd>를 눌러 계산기를 불러오세요. 메뉴 막대 아이콘이 표시되어 있다면 EvaBar 아이콘을 클릭해도 됩니다.
4. <code>(480 + 96) / 3</code>을 입력하세요. 입력하는 동안 결과가 갱신됩니다. <kbd>Return</kbd>을 눌러 <strong>192</strong>를 복사하고 필요한 곳에 붙여넣으세요.

<!-- figure -->

## 계산기를 다른 창 위에 고정하기

계산할 값이 더 있다면 스프레드시트, 편집기, 브라우저로 돌아가기 전에 자물쇠를 클릭하세요. 결과를 붙여넣고 남은 수식을 처리하는 동안 계산기가 계속 표시됩니다.

작업이 끝나면 패널의 자물쇠를 풀어 바깥을 클릭하면 닫히도록 하세요. 계산기에 포커스가 있을 때 <kbd>Esc</kbd>를 눌러도 됩니다. 환경설정이나 함수 패널이 열려 있으면 <kbd>Esc</kbd>는 먼저 해당 패널을 닫습니다. 그 패널들이 닫힌 상태에서 <kbd>Esc</kbd>를 누르면 계산기가 숨겨집니다.

## 단축키 변경 또는 로그인 시 앱 열기

다른 키보드 단축키를 사용하려면 <strong>… → 환경설정</strong>을 열고 <strong>전역 단축키</strong>에서 기록을 시작하세요. <kbd>Control</kbd>, <kbd>Option</kbd>, <kbd>Command</kbd> 중 하나를 포함한 조합을 누르세요. 앱에서 해당 단축키를 사용할 수 없다는 메시지가 표시되면 다른 조합을 시도하세요.

환경설정에서 <strong>로그인 시 실행</strong>을 켜면 로그인할 때 EvaBar를 바로 사용할 수 있습니다.

<section aria-labelledby="open-beta">

<h2 id="open-beta">EvaBar Beta 버전 처음 열기</h2>

<a href="https://github.com/MichaelChene/EvaBar/releases">EvaBar의 GitHub Releases</a>에서 받은 Beta 다운로드는 임시 서명(ad hoc)되어 있습니다. Apple Developer ID 서명과 공증이 없으므로 macOS가 첫 실행을 차단할 수 있습니다.

1. 응용 프로그램에서 앱을 한 번 열고 경고를 닫으세요.
2. <strong>시스템 설정 → 개인정보 보호 및 보안</strong>을 열고 <strong>보안</strong> 항목으로 스크롤하세요.
3. macOS가 GitHub Releases에서 받은 EvaBar에 대해 <strong>확인 없이 열기</strong>를 표시하면 이를 선택하고, 메시지가 표시되면 확인 후 인증하세요.

macOS에서 앱이 <strong>손상되어 열 수 없다</strong>는 메시지가 표시되면 GitHub Releases에서 새 ZIP 파일을 다운로드해 다시 압축을 푸세요. 새로 받은 사본을 열어 보고, macOS가 <strong>개인정보 보호 및 보안</strong>에 앱을 표시하면 <strong>확인 없이 열기</strong>를 사용하세요.

새 사본도 열리지 않으면 macOS 버전과 Mac 프로세서를 함께 적어 <a href="https://github.com/MichaelChene/EvaBar/issues">문제를 신고</a>해 주세요.

<p class="resource-source">Mac에서 앱을 여는 방법에 관한 <a href="https://support.apple.com/en-us/102445">Apple의 안내</a>.</p>

</section>
`,
    },
    expressions: {
      title: "Mac 계산기 수식과 함수 — EvaBar",
      heading: "Mac에서 계산기 수식과 함수 사용하기",
      description:
        "할인, 평균, 나머지, 로그, 삼각함수를 계산하는 EvaBar 수식을 사용해 보세요. 복사한 결과의 형식을 지정하는 방법도 알아봅니다.",
      body: `EvaBar의 메뉴 막대 계산기에 수식을 입력하면 입력하는 동안 결과가 갱신됩니다. 소수는 마침표로, 함수 인수는 쉼표로 구분하세요.

## 사용해 볼 수식

| 작업 | 수식 | 결과 |
| --- | --- | --- |
| 240에 15% 할인 적용 | <code>240 * (1 - 15 / 100)</code> | 204 |
| 세 값의 평균 | <code>avg(12,18,24)</code> | 18 |
| 나머지 구하기 | <code>17 % 5</code> | 2 |
| 거듭제곱과 제곱근 조합 | <code>2^3 + sqrt(81)</code> | 17 |
| 밑이 3인 로그 | <code>log(81,3)</code> | 4 |
| 30도의 사인 | <code>sin(30 * pi / 180)</code> | 0.5 |

할인 예시는 15%를 소수로 바꾸기 위해 100으로 나눕니다. 할인 금액 자체를 계산하려면 <code>240 * 15 / 100</code>을 입력해 <strong>36</strong>을 얻으세요. <code>17 % 5</code>처럼 나눗셈의 나머지가 필요할 때는 <code>%</code> 연산자를 사용하세요.

사인 예시에서 <code>30 * pi / 180</code>은 30도를 라디안으로 변환합니다. <code>sin()</code>, <code>cos()</code>, <code>tan()</code>에 각도를 도 단위로 전달할 때는 항상 같은 변환을 사용하세요.

## 앱에서 함수 찾기

위 예시 외의 함수가 필요하면 <strong>f</strong> 패널을 열어 내장 참조를 확인하세요. <code>avg()</code>와 함께 목록에서 가장 작은 값과 가장 큰 값을 구하는 <code>min()</code>, <code>max()</code>도 있습니다. 가장 가까운 정수로 반올림하려면 <code>round()</code>를, 내림과 올림에는 각각 <code>floor()</code>와 <code>ceil()</code>을 사용하세요.

## 복사한 결과의 형식 지정

결과가 나오면 <kbd>Return</kbd>을 눌러 복사하세요. 스프레드시트나 보고서에 특정 형식이 필요하면 <strong>… → 환경설정</strong>을 열어 소수 자릿수와 소수 구분 기호, 자릿수 구분 기호를 설정하세요. 이 형식은 표시되는 결과와 복사되는 결과에 모두 적용됩니다. 결과가 쉼표로 표시되더라도 수식에 소수를 입력할 때는 계속 마침표를 사용하세요.
`,
    },
  },
};
