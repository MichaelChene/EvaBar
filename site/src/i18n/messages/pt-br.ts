import type { SiteMessages } from "../types";

export const ptBr: SiteMessages = {
  common: {
    operatingSystem: "macOS 13 ou posterior",
    skipToContent: "Pular para o conteúdo",
    homeLabel: "Página inicial do EvaBar",
    mainNavLabel: "Navegação principal",
    footerNavLabel: "Navegação do rodapé",
    languageMenuLabel: "Alterar idioma",
    languageMenuTitle: "Idioma",
    nav: {
      preview: "Prévia",
      features: "Funcionalidades",
      quickStart: "Início rápido",
      resources: "Recursos",
      github: "GitHub",
    },
    footer: {
      releases: "Versões",
      issues: "Problemas",
      license: "Licença MIT",
    },
    breadcrumbHome: "Início",
    breadcrumbResources: "Recursos",
    articleBack: "Recursos",
    relatedPages: "Páginas relacionadas",
    downloadEvaBar: "Baixar EvaBar",
    onThisPage: "Nesta página",
    author: "Michael Chene",
    shareImageAlt: "EvaBar para Mac, com a barra da calculadora flutuante visível sobre a área de trabalho",
    screenshotAlt: "Calculadora flutuante do EvaBar na aparência Liquid Glass",
  },
  home: {
    title: "EvaBar — Calculadora gratuita da barra de menus para Mac",
    description:
      "EvaBar, antes CalcBar2, é uma calculadora gratuita e de código aberto para a barra de menus do Mac. Abra com um atalho global e copie o resultado.",
    eyebrow: "Faça as contas. Siga no fluxo.",
    heading: "Calculadora da barra de menus",
    headingAccent: "para Mac.",
    lead: "O EvaBar, antes CalcBar2, é gratuito e de código aberto. Abra a calculadora flutuante com um atalho global, digite uma expressão e pressione Return para copiar o resultado.",
    downloadForMac: "Baixar para Mac",
    viewMacDownloads: "Ver downloads para Mac",
    releaseNotes: "Notas da versão",
    universal: "Universal",
    universalArchitecture: "Apple silicon e Intel",
    appleSilicon: "Apple silicon",
    appleSiliconArchitecture: "ARM64",
    intel: "Intel",
    intelArchitecture: "x86_64",
    unavailable: "Indisponível",
    requirementsMacOS: "macOS 13+",
    chipAppleSilicon: "Apple silicon",
    chipIntel: "Intel",
    chipJoin: " e ",
    betaDownloads: "Downloads da versão beta",
    betaNote: "são distribuídos sem assinatura do Apple Developer ID nem notarização.",
    howToOpenBeta: "Como abrir a versão beta",
    previewNote: "No EvaBar, o Liquid Glass está disponível no macOS 26 ou posterior. {link}",
    appearanceSettings: "Ajustes de aparência",
    preview: {
      figureLabel: "Prévia interativa do EvaBar",
      appearanceGroup: "Aparência da prévia",
      examplesGroup: "Exemplos de cálculo",
      tryExample: "Teste um exemplo",
      copyResult: "Copiar resultado",
      copied: "Copiado!",
      clipboardUnavailable: "Área de transferência indisponível",
      expressionResult: "Resultado da expressão",
      appearances: {
        liquidGlass: "Liquid Glass",
        classic: "Clássica",
      },
      examples: {
        splitBill: "Dividir a conta",
        useFunction: "Usar uma função",
        planBudget: "Planejar um orçamento",
      },
    },
    features: {
      eyebrow: "Funcionalidades",
      heading: "Uma barra pequena que faz muita coisa.",
      items: [
        {
          heading: "Sempre a um atalho de distância",
          description: "Abra a barra flutuante em qualquer app, digite sua expressão e pressione Return para copiar o resultado.",
        },
        {
          heading: "Mantenha sempre à vista",
          description:
            "Clique no cadeado para manter o EvaBar acima do seu espaço de trabalho. Desbloqueie para dispensar a barra clicando em qualquer outro lugar.",
        },
        {
          heading: "Números do seu jeito",
          description:
            "Defina a precisão decimal e escolha os separadores decimal e de grupos nas Preferências.",
        },
      ],
      detailsLink: "Ver todas as funcionalidades e preferências",
    },
    quickStart: {
      eyebrow: "Início rápido",
      heading: "Um atalho.",
      headingAccent: "Qualquer espaço de trabalho.",
      shortcutLabel: "Control, Shift, Espaço",
      spaceKey: "Espaço",
      steps: [
        {
          heading: "Instale o EvaBar",
          body: "Descompacte o download e mova o app para a pasta Aplicativos.",
        },
        {
          heading: "Abra a barra",
          body: "Clique em EvaBar na barra de menus ou pressione Control–Shift–Espaço.",
        },
        {
          heading: "Digite e copie",
          body: "Digite um cálculo e pressione Return para copiar o resultado.",
        },
      ],
      betaAside: "Se o macOS bloquear a versão beta, consulte {link}.",
      betaLink: "as instruções de primeira abertura",
    },
    faq: {
      heading: "Perguntas frequentes",
      macsQuestion: "Quais Macs podem executar o EvaBar?",
      macsAnswer: "O EvaBar requer macOS 13 ou posterior.",
      downloadsFor: "Há downloads para Macs com {chips}.",
      macsFallback: "Consulte as {link} para ver os modelos de Mac compatíveis.",
      expressionsQuestion: "Como escrevo expressões?",
      expressionsAnswer:
        "Use ponto para números decimais, vírgulas entre os argumentos de funções e radianos para trigonometria. Experimente <code>avg(12,18,24)</code> ou <code>sin(pi / 2)</code>. Abra o painel <strong>f</strong> para ver as funções disponíveis.",
      languagesQuestion: "Quais idiomas estão disponíveis?",
      languagesAnswer: "O EvaBar segue o idioma do sistema por padrão. Escolha entre {languages} nas Preferências.",
      languagesList:
        "inglês, chinês simplificado, chinês tradicional, japonês, coreano, alemão, francês, espanhol, português (Brasil) ou italiano",
    },
    resources: {
      heading: "Guias e comparações",
    },
  },
  features: {
    title: "Funcionalidades do EvaBar — ícones, atalhos e mais",
    heading: "Funcionalidades e preferências do EvaBar",
    description:
      "Saiba como ativar o Liquid Glass, alterar ou ocultar o ícone da barra de menus e definir atalhos e a formatação de números no EvaBar.",
    toc: {
      appearance: "Aparência",
      menuBarIcon: "Ícone da barra de menus",
      globalShortcut: "Atalho global",
      calculatorPanel: "Calculadora flutuante",
      resultFormat: "Formato do resultado",
      startupAndLanguage: "Início e idioma",
    },
    appearance: {
      heading: "Aparência Liquid Glass e clássica",
      paragraphs: [
        "No macOS 26 ou posterior, o EvaBar usa o Liquid Glass por padrão na calculadora flutuante, na sua barra de ferramentas e em controles como interruptores e menus suspensos. Para mudar a aparência, abra <strong>… → Preferências → Aparência</strong> e use o interruptor <strong>Liquid Glass</strong> abaixo de <strong>Ocultar ícone da barra de menus</strong>.",
        "A aparência clássica usa vidro fosco para desfocar o papel de parede atrás da calculadora flutuante. Versões anteriores do macOS compatíveis usam essa aparência por padrão. <a href=\"/#preview\">Compare as duas aparências na prévia da área de trabalho</a>.",
      ],
    },
    menuBarIcon: {
      heading: "Alterar ou ocultar o ícone da barra de menus do Mac",
      intro:
        "Clique no ícone do EvaBar na barra de menus do macOS para abrir a calculadora. Clique novamente para fechar o painel. O ícone padrão é <strong>f</strong>. Para alterá-lo, abra <strong>… → Preferências → Aparência → Ícone da barra de menus</strong> e escolha um símbolo. A barra de menus é atualizada na hora.",
      iconGridLabel: "Ícones da barra de menus disponíveis",
      iconLabels: {
        brandMark: "EvaBar (f)",
        plusMinus: "Mais ou menos",
        percent: "Porcentagem",
        numberSign: "Cerquilha",
        division: "Divisão",
        equals: "Igual",
        notEqual: "Diferente",
        pi: "Constante pi",
        summation: "Somatório",
        squareRoot: "Raiz quadrada",
      },
      afterGrid:
        "Ative <strong>Ocultar ícone da barra de menus</strong> para removê-lo da barra de menus. Use o atalho configurado para abrir a calculadora. Se o atalho estiver desativado, abra o app novamente pela pasta Aplicativos. Desative o mesmo ajuste para mostrar o ícone outra vez.",
    },
    globalShortcut: {
      heading: "Defina um atalho global para a calculadora",
      body: "O padrão é <kbd>Control–Shift–Espaço</kbd>. Em <strong>… → Preferências → Atalho global</strong>, clique no atalho e pressione uma combinação que inclua <kbd>Control</kbd>, <kbd>Option</kbd> ou <kbd>Command</kbd>. Pressione <kbd>Esc</kbd> para cancelar a gravação. Use o <strong>×</strong> ao lado do atalho para desativá-lo, ou clique com a tecla Control no controle do atalho e escolha <strong>Restaurar atalho padrão</strong>.",
    },
    calculatorPanel: {
      heading: "Fixe, calcule e copie",
      items: [
        "<strong>Painel flutuante.</strong> Clique no cadeado para manter a calculadora visível enquanto você trabalha em outra janela. Desbloqueie para dispensá-la clicando fora.",
        "<strong>Expressões em tempo real.</strong> Digite um cálculo completo e veja o resultado enquanto edita. Use aritmética, potências, médias, arredondamento, logaritmos e trigonometria. O botão <strong>f</strong> dentro do painel abre a referência de funções.",
        "<strong>Área de transferência.</strong> Pressione <kbd>Return</kbd> enquanto edita uma expressão, ou clique no botão de copiar. Com a calculadora em foco e nenhum texto da expressão selecionado, <kbd>Command–C</kbd> também copia o resultado.",
      ],
      link: "Teste expressões e funções da calculadora",
      linkSuffix: ".",
    },
    resultFormat: {
      heading: "Escolha casas decimais e separadores",
      body: "<strong>Casas decimais</strong> oferece ajustes de 0 a 15, com 10 por padrão. Escolha ponto ou vírgula como separador decimal e vírgula, ponto ou nenhum separador de grupos. Esses ajustes valem para os resultados exibidos e copiados. Sempre digite decimais com ponto nas expressões.",
    },
    startupAndLanguage: {
      heading: "Abrir ao iniciar sessão e escolher um idioma",
      paragraphs: [
        "Ative <strong>Abrir ao iniciar sessão</strong> para ter o EvaBar pronto quando você entrar na sua conta. Se o macOS pedir aprovação, use <strong>Permitir nos Ajustes do Sistema</strong> para abrir o ajuste correspondente.",
        "O EvaBar segue o idioma do sistema por padrão. Em <strong>Idioma</strong>, escolha inglês, chinês simplificado, chinês tradicional, japonês, coreano, alemão, francês, espanhol, português (Brasil) ou italiano.",
      ],
    },
  },
  articles: {
    calcbar: {
      title: "Alternativa ao CalcBar 1.6 para Mac — EvaBar",
      heading: "CalcBar 1.6 vs. EvaBar",
      description:
        "Compare o CalcBar 1.6 e o EvaBar em preço, compatibilidade com o macOS, precisão de números grandes, resultados longos, idiomas da interface e Liquid Glass.",
      body: `Se você usa o CalcBar 1.6 para fazer cálculos rápidos enquanto trabalha, o EvaBar vai parecer familiar. Os dois apps permitem abrir uma calculadora com um atalho, digitar uma expressão completa e fixar o painel sobre outras janelas. Se você pretende atualizar o macOS, verifique quais builds o seu Mac pode executar.

## Principais diferenças

| Tópico | CalcBar 1.6 | EvaBar |
| --- | --- | --- |
| Preço e distribuição | Antes vendido na Mac App Store | Downloads gratuitos pelo GitHub Releases, com código-fonte sob a licença MIT |
| Versão mínima do macOS | macOS 11.1 | macOS 13 |
| Apple silicon | Build Intel via Rosetta nas versões do macOS compatíveis até o macOS 27 | Download nativo para Apple silicon (<code>arm64</code>) |
| Precisão de números grandes | Gera resultados em precisão dupla, o que pode arredondar inteiros grandes. | Preserva os dígitos de inteiros grandes na aritmética decimal. <code>9007199254740992 + 1</code> resulta em <strong>9,007,199,254,740,993</strong> com separador de grupos por vírgula. |
| Resultados longos | O campo de resultado corta o texto que excede a largura. | O painel se expande e quebra o resultado em quantas linhas forem necessárias. |
| Idiomas da interface | Inglês na listagem arquivada. | Segue o idioma do sistema por padrão. Escolha entre <a href="/features/#startup-and-language">10 idiomas de interface</a> nas Preferências. |
| Aparência | Aparência original do painel. | Alterne entre <a href="/features/#appearance">Liquid Glass nativo e vidro fosco clássico</a> no macOS 26 ou posterior. Versões anteriores compatíveis usam vidro fosco clássico. |

<p class="resource-source">A compatibilidade e o comportamento dos resultados se baseiam no bundle inspecionado do CalcBar 1.6 (build 2.6). As informações de preço e de idiomas vêm da <a href="https://calcbar-k25x9c.appstor.io/">listagem arquivada do CalcBar</a>.</p>

## Rosetta e macOS 28 em Apple silicon

Em um Mac com Apple silicon, o CalcBar 1.6 depende do Rosetta para executar seu build Intel. A Apple informa que, a partir do macOS 28, o Rosetta estará disponível apenas para alguns jogos mais antigos. Com essa política, espera-se que o CalcBar 1.6 deixe de funcionar em Apple silicon.

<p class="resource-source"><a href="https://support.apple.com/en-us/102527">Orientação da Apple sobre o Rosetta e apps baseados em Intel</a>.</p>

## Configure o EvaBar no seu Mac

1. Abra <strong>menu Apple → Sobre este Mac</strong> para confirmar que você usa macOS 13 ou posterior e verificar se o seu Mac tem Apple silicon ou um processador Intel.
2. <a href="/#download">Baixe o build do EvaBar</a> compatível com o seu processador, descompacte-o e mova o app para a pasta Aplicativos.
`,
    },
    spotlight: {
      title: "Calculadora do Spotlight do Mac vs. EvaBar",
      heading: "Calculadora do Spotlight do Mac vs. EvaBar",
      description:
        "Veja como o Spotlight lida com cálculos e conversões rápidas e como o EvaBar mantém uma calculadora flutuante visível enquanto você trabalha.",
      body: `Para um cálculo rápido, pressione o atalho padrão do Spotlight, <kbd>Command–Espaço</kbd>, e digite <code>144/12</code> para ver <strong>12</strong> na janela de busca. Você pode inserir uma conversão do mesmo jeito, como <code>25 cm in inches</code>.

Quando você faz vários cálculos em uma planilha, ajuda manter a expressão e o resultado à vista enquanto se move entre as células. O EvaBar tem um painel flutuante que você pode fixar acima da planilha para esse fluxo de trabalho.

## Spotlight e EvaBar em comparação

| Tarefa | Spotlight | EvaBar |
| --- | --- | --- |
| Atalho padrão | <kbd>Command–Espaço</kbd> | <kbd>Control–Shift–Espaço</kbd>. Você também pode clicar no ícone da barra de menus. |
| Onde os resultados aparecem | Na janela de busca do Spotlight. | Em um painel flutuante que você pode fixar acima do seu espaço de trabalho. |
| Cálculos | Expressões matemáticas e conversões de moeda, temperatura e medidas. | Expressões matemáticas com funções como <code>avg()</code> e <code>log()</code>. Pressione <kbd>Return</kbd> para copiar o resultado. |
| Configuração | Integrado ao macOS. | App gratuito e de código aberto para macOS 13 ou posterior. |

<p class="resource-source">Consulte o guia da Apple sobre <a href="https://support.apple.com/en-us/guide/mac-help/mchldd6ba066/mac">cálculos e conversões no Spotlight</a>.</p>

## Calcule a média de cada linha da planilha

Suponha que cada linha precise da média de três medições. Com a planilha aberta, abra o EvaBar e clique no cadeado para fixá-lo. Digite <code>avg(12,18,24)</code> e pressione <kbd>Return</kbd> para copiar <strong>18</strong>.

Clique na célula que precisa do resultado e cole. O painel fixado continua visível, então você pode voltar ao campo de expressão e inserir as medições da próxima linha.
`,
    },
    floating: {
      title: "Calculadora flutuante no Mac: como usar — EvaBar",
      heading: "Como usar uma calculadora flutuante no Mac",
      description:
        "Abra o EvaBar com Control–Shift–Espaço, fixe a calculadora flutuante sobre as outras janelas do Mac e pressione Return para copiar o resultado.",
      figureAlt: "Calculadora flutuante do EvaBar na aparência Liquid Glass",
      body: `## Abra a calculadora com um atalho de teclado

1. <a href="/#download">Baixe o EvaBar</a> para o seu Mac, descompacte-o e mova o app para a pasta Aplicativos. Ele requer macOS 13 ou posterior.
2. Na pasta Aplicativos, abra <strong>EvaBar</strong>. Se o macOS bloquear a versão beta, <a href="#open-beta">siga as etapas de primeira abertura abaixo</a>.
3. Volte para o app em que está trabalhando e pressione o atalho padrão, <kbd>Control–Shift–Espaço</kbd>, para abrir a calculadora. Você também pode clicar no ícone do EvaBar na barra de menus quando ele estiver visível.
4. Digite <code>(480 + 96) / 3</code>. O resultado é atualizado enquanto você digita. Pressione <kbd>Return</kbd> para copiar <strong>192</strong> e colar onde precisar.

<!-- figure -->

## Mantenha a calculadora acima das outras janelas

Se ainda tiver valores para calcular, clique no cadeado antes de voltar à planilha, ao editor ou ao navegador. A calculadora continua visível enquanto você cola resultados e resolve as expressões restantes.

Quando terminar, desbloqueie o painel para que um clique fora dele o feche. Você também pode pressionar <kbd>Esc</kbd> enquanto a calculadora estiver em foco. Se as Preferências ou o painel de funções estiverem abertos, <kbd>Esc</kbd> fecha primeiro esse painel. Com esses painéis fechados, <kbd>Esc</kbd> oculta a calculadora.

## Altere o atalho ou abra o app ao iniciar sessão

Para usar outro atalho de teclado, abra <strong>… → Preferências</strong> e comece a gravar em <strong>Atalho global</strong>. Pressione uma combinação que inclua <kbd>Control</kbd>, <kbd>Option</kbd> ou <kbd>Command</kbd>. Se o app informar que o atalho está indisponível, tente outra combinação.

Ainda nas Preferências, você pode ativar <strong>Abrir ao iniciar sessão</strong> para ter o EvaBar pronto quando entrar na sua conta.

<section aria-labelledby="open-beta">

<h2 id="open-beta">Abra a versão beta do EvaBar pela primeira vez</h2>

Os downloads da versão beta no <a href="https://github.com/MichaelChene/EvaBar/releases">GitHub Releases do EvaBar</a> têm assinatura ad hoc. Eles não têm assinatura do Apple Developer ID nem notarização, então o macOS pode bloquear a primeira abertura.

1. Abra o app pela pasta Aplicativos uma vez e dispense o alerta.
2. Abra <strong>Ajustes do Sistema → Privacidade e Segurança</strong> e vá até <strong>Segurança</strong>.
3. Se o macOS oferecer <strong>Abrir mesmo assim</strong> para a sua cópia do EvaBar baixada do GitHub Releases, selecione a opção, confirme e autentique se solicitado.

Se o macOS informar que o aplicativo <strong>está danificado e não pode ser aberto</strong>, baixe um ZIP novo do GitHub Releases e extraia novamente. Tente abrir a cópia nova e use <strong>Abrir mesmo assim</strong> se o macOS listar o app em <strong>Privacidade e Segurança</strong>.

Se a cópia nova ainda não abrir, <a href="https://github.com/MichaelChene/EvaBar/issues">relate o problema</a> com a versão do macOS e o processador do seu Mac.

<p class="resource-source"><a href="https://support.apple.com/en-us/102445">Orientação da Apple sobre como abrir apps no Mac</a>.</p>

</section>
`,
    },
    expressions: {
      title: "Expressões e funções de calculadora no Mac — EvaBar",
      heading: "Expressões e funções de calculadora no Mac",
      description:
        "Teste expressões do EvaBar para descontos, médias, restos, logaritmos e trigonometria. Saiba como formatar os resultados que você copia.",
      body: `Digite uma expressão completa na calculadora da barra de menus do EvaBar e veja a resposta ser atualizada enquanto você digita. Use ponto para decimais e vírgulas entre os argumentos de funções.

## Expressões para testar

| Tarefa | Expressão | Resultado |
| --- | --- | --- |
| Aplicar 15% de desconto a 240 | <code>240 * (1 - 15 / 100)</code> | 204 |
| Calcular a média de três valores | <code>avg(12,18,24)</code> | 18 |
| Encontrar um resto | <code>17 % 5</code> | 2 |
| Combinar uma potência e uma raiz quadrada | <code>2^3 + sqrt(81)</code> | 17 |
| Usar um logaritmo na base 3 | <code>log(81,3)</code> | 4 |
| Encontrar o seno de 30 graus | <code>sin(30 * pi / 180)</code> | 0.5 |

O exemplo do desconto divide por 100 para transformar 15% em decimal. Para calcular o valor do desconto em si, digite <code>240 * 15 / 100</code> e obtenha <strong>36</strong>. Use o operador <code>%</code> quando quiser o resto de uma divisão, como em <code>17 % 5</code>.

No exemplo do seno, <code>30 * pi / 180</code> converte 30 graus em radianos. Use a mesma conversão sempre que passar um ângulo em graus para <code>sin()</code>, <code>cos()</code> ou <code>tan()</code>.

## Encontre funções no app

Se precisar de uma função além dos exemplos acima, abra o painel <strong>f</strong> para consultar a referência integrada. Além de <code>avg()</code>, você encontra <code>min()</code> e <code>max()</code> para o menor e o maior valor de uma lista. Use <code>round()</code> para o inteiro mais próximo, ou <code>floor()</code> e <code>ceil()</code> para arredondar para baixo e para cima, respectivamente.

## Controle o formato dos resultados copiados

Quando tiver a resposta, pressione <kbd>Return</kbd> para copiá-la. Se precisar de um formato específico para uma planilha ou relatório, abra <strong>… → Preferências</strong> e defina o número de casas decimais e os separadores decimal e de grupos. O formato vale para os resultados exibidos e copiados. Continue usando ponto ao digitar um decimal em uma expressão, mesmo que o resultado exiba vírgula.
`,
    },
  },
};
