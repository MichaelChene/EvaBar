import type { SiteMessages } from "../types";

export const es: SiteMessages = {
  common: {
    operatingSystem: "macOS 13 o posterior",
    skipToContent: "Saltar al contenido",
    homeLabel: "Inicio de EvaBar",
    mainNavLabel: "Navegación principal",
    footerNavLabel: "Navegación del pie de página",
    languageMenuLabel: "Cambiar idioma",
    languageMenuTitle: "Idioma",
    nav: {
      preview: "Vista previa",
      features: "Funciones",
      quickStart: "Inicio rápido",
      resources: "Recursos",
      github: "GitHub",
    },
    footer: {
      productHeading: "Producto",
      guidesHeading: "Guías y comparativas",
      projectHeading: "Proyecto",
      home: "Inicio",
      download: "Descargar",
      releases: "Versiones",
      issues: "Problemas",
      license: "Licencia MIT",
    },
    breadcrumbLabel: "Ruta de navegación",
    breadcrumbHome: "Inicio",
    breadcrumbResources: "Recursos",
    articleBack: "Recursos",
    updatedOn: "Actualizado: {date}",
    relatedPages: "Páginas relacionadas",
    downloadEvaBar: "Descargar EvaBar",
    onThisPage: "En esta página",
    author: "Michael Chene",
    shareImageAlt: "EvaBar para Mac, con la calculadora flotante visible sobre el escritorio",
    screenshotAlt: "La calculadora flotante de EvaBar con el aspecto Liquid Glass",
  },
  home: {
    title: "EvaBar — Calculadora gratuita de la barra de menús para Mac",
    description:
      "EvaBar, antes CalcBar2, es una calculadora gratuita y de código abierto para la barra de menús del Mac. Ábrela con un atajo global y copia el resultado.",
    eyebrow: "Haz las cuentas. Sin perder el ritmo.",
    heading: "Calculadora de la barra de menús",
    headingAccent: "para Mac.",
    lead: "EvaBar, antes CalcBar2, es gratuita y de código abierto. Abre la calculadora flotante con un atajo global, escribe una expresión y pulsa Intro para copiar el resultado.",
    downloadForMac: "Descargar para Mac",
    viewMacDownloads: "Ver descargas para Mac",
    releaseNotes: "Notas de la versión",
    universal: "Universal",
    universalArchitecture: "Apple silicon e Intel",
    appleSilicon: "Apple silicon",
    appleSiliconArchitecture: "ARM64",
    intel: "Intel",
    intelArchitecture: "x86_64",
    unavailable: "No disponible",
    requirementsMacOS: "macOS 13+",
    chipAppleSilicon: "Apple silicon",
    chipIntel: "Intel",
    chipJoin: " y ",
    betaDownloads: "Las descargas beta",
    betaNote: "se distribuyen sin firma de Apple Developer ID ni notarización.",
    howToOpenBeta: "Cómo abrir la beta",
    previewNote: "En EvaBar, Liquid Glass está disponible en macOS 26 y versiones posteriores. {link}",
    appearanceSettings: "Ajustes de aspecto",
    preview: {
      figureLabel: "Vista previa interactiva de EvaBar",
      panelAlt: "Calculadora flotante EvaBar en Mac ({appearance}): {expression} = {result}",
      appearanceGroup: "Aspecto de la vista previa",
      examplesGroup: "Ejemplos de cálculo",
      tryExample: "Prueba un ejemplo",
      copyResult: "Copiar el resultado",
      copied: "¡Copiado!",
      clipboardUnavailable: "Portapapeles no disponible",
      expressionResult: "Resultado de la expresión",
      appearances: {
        liquidGlass: "Liquid Glass",
        classic: "Clásico",
      },
      examples: {
        splitBill: "Dividir una cuenta",
        useFunction: "Usar una función",
        planBudget: "Planificar un presupuesto",
      },
    },
    features: {
      eyebrow: "Funciones",
      heading: "Una barra pequeña que hace mucho.",
      items: [
        {
          heading: "Siempre a un atajo de distancia",
          description: "Abre la barra flotante desde cualquier app, escribe tu expresión y pulsa Intro para copiar el resultado.",
        },
        {
          heading: "Mantenla a la vista",
          description:
            "Haz clic en el candado para mantener EvaBar sobre tu espacio de trabajo. Desbloquéala para cerrar la barra al hacer clic en cualquier otro sitio.",
        },
        {
          heading: "Los números, a tu manera",
          description:
            "Ajusta la precisión decimal y elige los separadores decimal y de grupos en Preferencias.",
        },
      ],
      detailsLink: "Ver todas las funciones y preferencias",
    },
    quickStart: {
      eyebrow: "Inicio rápido",
      heading: "Un atajo.",
      headingAccent: "Cualquier espacio de trabajo.",
      shortcutLabel: "Control, Mayúsculas, Espacio",
      spaceKey: "Espacio",
      steps: [
        {
          heading: "Instala EvaBar",
          body: "Descomprime la descarga y mueve la app a la carpeta Aplicaciones.",
        },
        {
          heading: "Abre la barra",
          body: "Haz clic en EvaBar en la barra de menús o pulsa Control–Mayúsculas–Espacio.",
        },
        {
          heading: "Escribe y copia",
          body: "Introduce un cálculo y pulsa Intro para copiar el resultado.",
        },
      ],
      betaAside: "Si macOS bloquea la beta, consulta {link}.",
      betaLink: "las instrucciones para el primer inicio",
    },
    faq: {
      heading: "Preguntas frecuentes",
      macsQuestion: "¿Qué Macs pueden ejecutar EvaBar?",
      macsAnswer: "EvaBar requiere macOS 13 o posterior.",
      downloadsFor: "Hay descargas disponibles para Macs con {chips}.",
      macsFallback: "Consulta las {link} para ver los modelos de Mac compatibles.",
      freeOfflineQuestion: "¿Es EvaBar gratuita, de código abierto y sin conexión?",
      freeOfflineAnswer:
        "Sí. EvaBar es gratuita bajo la licencia MIT, funciona totalmente sin conexión en tu Mac y no incluye anuncios, cuentas ni telemetría.",
      alwaysOnTopQuestion: "¿Puedo mantener EvaBar siempre visible sobre otras ventanas?",
      alwaysOnTopAnswer:
        "Sí. Haz clic en el candado para fijar la calculadora flotante sobre hojas de cálculo, editores o navegadores. Consulta la <a href=\"/guides/floating-calculator/\">guía de calculadora flotante</a>.",
      precisionQuestion: "¿Cómo gestiona EvaBar los números grandes y los decimales?",
      precisionAnswer:
        "Usa aritmética decimal exacta para enteros y decimales finitos, evitando errores como <code>0.1 + 0.2</code> o enteros mayores a <code>2^53</code>. Configura el formato en <a href=\"/features/#result-format\">Preferencias</a>.",
      expressionsQuestion: "¿Cómo escribo las expresiones?",
      expressionsAnswer:
        "Usa un punto para los números decimales, comas entre los argumentos de las funciones y radianes para la trigonometría. Prueba <code>avg(12,18,24)</code> o <code>sin(pi / 2)</code>. Abre el panel <strong>f</strong> o consulta la <a href=\"/guides/calculator-expressions/\">referencia de funciones</a>.",
      languagesQuestion: "¿Qué idiomas hay disponibles?",
      languagesAnswer: "EvaBar usa el idioma del sistema de forma predeterminada. Elige {languages} en Preferencias.",
      languagesList:
        "inglés, chino simplificado, chino tradicional, japonés, coreano, alemán, francés, español, portugués de Brasil o italiano",
    },
    resources: {
      heading: "Guías y comparativas",
    },
  },
  features: {
    title: "Funciones de EvaBar — Iconos, atajos y preferencias",
    heading: "Funciones y preferencias de EvaBar",
    description:
      "Aprende a activar Liquid Glass, cambiar u ocultar el icono de la barra de menús y configurar atajos y el formato de números en EvaBar.",
    toc: {
      appearance: "Aspecto",
      menuBarIcon: "Icono de la barra de menús",
      globalShortcut: "Atajo global",
      calculatorPanel: "Calculadora flotante",
      resultFormat: "Formato del resultado",
      startupAndLanguage: "Inicio e idioma",
    },
    appearance: {
      heading: "Aspecto Liquid Glass y clásico",
      paragraphs: [
        "En macOS 26 y versiones posteriores, EvaBar usa Liquid Glass de forma predeterminada para la calculadora flotante, su barra de herramientas y controles como interruptores y menús desplegables. Para cambiar el aspecto, abre <strong>… → Preferencias → Aspecto</strong> y usa el interruptor <strong>Liquid Glass</strong> bajo <strong>Ocultar el icono de la barra de menús</strong>.",
        "El aspecto clásico usa vidrio esmerilado para desenfocar el fondo de pantalla tras la calculadora flotante. Las versiones anteriores compatibles de macOS usan este aspecto de forma predeterminada. <a href=\"/#preview\">Compara ambos aspectos en la vista previa del escritorio</a>.",
      ],
    },
    menuBarIcon: {
      heading: "Cambiar u ocultar el icono de la barra de menús del Mac",
      intro:
        "Haz clic en el icono de EvaBar en la barra de menús de macOS para abrir la calculadora. Vuelve a hacer clic para cerrar el panel. El icono predeterminado es <strong>f</strong>. Para cambiarlo, abre <strong>… → Preferencias → Aspecto → Icono de la barra de menús</strong> y elige un símbolo. La barra de menús se actualiza al instante.",
      iconGridLabel: "Iconos disponibles de la barra de menús",
      iconLabels: {
        brandMark: "EvaBar (f)",
        plusMinus: "Más o menos",
        percent: "Porcentaje",
        numberSign: "Almohadilla",
        division: "División",
        equals: "Igual",
        notEqual: "Distinto",
        pi: "Constante pi",
        summation: "Sumatoria",
        squareRoot: "Raíz cuadrada",
      },
      afterGrid:
        "Activa <strong>Ocultar el icono de la barra de menús</strong> para quitarlo de la barra. Usa el atajo que hayas configurado para abrir la calculadora. Si el atajo está desactivado, vuelve a abrir la app desde Aplicaciones. Desactiva el mismo ajuste para mostrar de nuevo el icono.",
    },
    globalShortcut: {
      heading: "Configurar un atajo global para la calculadora",
      body: "El atajo predeterminado es <kbd>Control–Mayúsculas–Espacio</kbd>. En <strong>… → Preferencias → Atajo global</strong>, haz clic en el atajo y pulsa una combinación que incluya <kbd>Control</kbd>, <kbd>Opción</kbd> o <kbd>Comando</kbd>. Pulsa <kbd>Esc</kbd> para cancelar la grabación. Usa la <strong>×</strong> que hay junto al atajo para desactivarlo, o haz Control-clic en el control del atajo y elige <strong>Restablecer el atajo predeterminado</strong>.",
    },
    calculatorPanel: {
      heading: "Fijar, calcular y copiar",
      items: [
        "<strong>Panel flotante.</strong> Haz clic en el candado para mantener la calculadora visible mientras trabajas en otra ventana. Desbloquéalo para cerrarla al hacer clic fuera.",
        "<strong>Expresiones en directo.</strong> Escribe un cálculo completo y ve el resultado mientras editas. Usa aritmética, potencias, medias, redondeo, logaritmos y trigonometría. El botón <strong>f</strong> del panel abre la referencia de funciones.",
        "<strong>Portapapeles.</strong> Pulsa <kbd>Intro</kbd> mientras editas una expresión, o haz clic en el botón de copiar. Con la calculadora enfocada y sin texto de la expresión seleccionado, <kbd>Comando–C</kbd> también copia el resultado.",
      ],
      link: "Prueba expresiones y funciones de la calculadora",
      linkSuffix: ".",
    },
    resultFormat: {
      heading: "Elegir decimales y separadores",
      body: "<strong>Decimales</strong> ofrece ajustes de 0 a 15, con 10 de forma predeterminada. Elige un punto o una coma como separador decimal, y una coma, un punto o ningún separador de grupos. Estos ajustes se aplican a los resultados que se muestran y se copian. Escribe siempre los decimales con un punto en las expresiones.",
    },
    startupAndLanguage: {
      heading: "Abrir al iniciar sesión y elegir idioma",
      paragraphs: [
        "Activa <strong>Abrir al iniciar sesión</strong> para tener EvaBar lista al iniciar sesión. Si macOS pide aprobación, usa <strong>Permitir en Ajustes del Sistema</strong> para abrir el ajuste correspondiente.",
        "EvaBar usa el idioma del sistema de forma predeterminada. En <strong>Idioma</strong>, elige inglés, chino simplificado, chino tradicional, japonés, coreano, alemán, francés, español, portugués de Brasil o italiano.",
      ],
    },
  },
  articles: {
    calcbar: {
      title: "Alternativa a CalcBar 1.6 para Mac — EvaBar",
      heading: "CalcBar 1.6 frente a EvaBar",
      description:
        "Compara CalcBar 1.6 y EvaBar en precio, compatibilidad con macOS, precisión con números grandes, resultados largos, idiomas de la interfaz y Liquid Glass.",
      body: `Si usas CalcBar 1.6 para hacer cálculos rápidos mientras trabajas, EvaBar te resultará familiar. Con las dos apps puedes abrir una calculadora con un atajo, escribir una expresión completa y fijar el panel sobre otras ventanas. Si estás pensando en actualizar macOS, comprueba qué compilaciones puede ejecutar tu Mac.

## Diferencias principales

| Tema | CalcBar 1.6 | EvaBar |
| --- | --- | --- |
| Precio y distribución | Antes se vendía en el Mac App Store | Descargas gratuitas a través de GitHub Releases, con el código fuente bajo la licencia MIT |
| Versión mínima de macOS | macOS 11.1 | macOS 13 |
| Apple silicon | Compilación Intel mediante Rosetta en las versiones de macOS compatibles hasta macOS 27 | Descarga nativa para Apple silicon (<code>arm64</code>) |
| Precisión con números grandes | Muestra resultados en doble precisión, que pueden redondear los enteros grandes. | Conserva los dígitos de los enteros grandes en la aritmética decimal. <code>9007199254740992 + 1</code> da <strong>9,007,199,254,740,993</strong> con comas como separador de grupos. |
| Resultados largos | El campo de resultado recorta el texto que supera su ancho. | El panel se amplía y ajusta el resultado en tantas líneas como sean necesarias. |
| Idiomas de la interfaz | Inglés en la ficha archivada. | Usa el idioma del sistema de forma predeterminada. Elige entre <a href="/features/#startup-and-language">10 idiomas de interfaz</a> en Preferencias. |
| Aspecto | Aspecto original del panel. | Cambia entre <a href="/features/#appearance">Liquid Glass nativo y vidrio esmerilado clásico</a> en macOS 26 y versiones posteriores. Las versiones anteriores compatibles usan vidrio esmerilado clásico. |

<p class="resource-source">La compatibilidad y el comportamiento de los resultados se basan en el paquete de CalcBar 1.6 inspeccionado (compilación 2.6). La información sobre el precio y los idiomas procede de la <a href="https://calcbar-k25x9c.appstor.io/">ficha archivada de CalcBar</a>.</p>

## Rosetta y macOS 28 en Apple silicon

En un Mac con Apple silicon, CalcBar 1.6 depende de Rosetta para ejecutar su compilación Intel. Apple afirma que, a partir de macOS 28, Rosetta solo estará disponible para ciertos juegos antiguos. Con esa política, se prevé que CalcBar 1.6 deje de funcionar en Apple silicon.

<p class="resource-source"><a href="https://support.apple.com/es-es/102527">Información de Apple sobre Rosetta y las apps basadas en Intel</a>.</p>

## Configura EvaBar en tu Mac

1. Abre <strong>menú Apple → Acerca de este Mac</strong> para confirmar que usas macOS 13 o posterior y comprobar si tu Mac tiene Apple silicon o un procesador Intel.
2. <a href="/#download">Descarga la compilación de EvaBar</a> que corresponde a tu procesador, descomprímela y mueve la app a Aplicaciones.
`,
    },
    spotlight: {
      title: "Calculadora de Spotlight del Mac frente a EvaBar",
      heading: "Calculadora de Spotlight del Mac frente a EvaBar",
      description:
        "Descubre cómo gestiona Spotlight los cálculos y las conversiones rápidas y cómo EvaBar mantiene una calculadora flotante visible mientras trabajas.",
      body: `Para un cálculo rápido, pulsa el atajo predeterminado de Spotlight, <kbd>Comando–Espacio</kbd>, y escribe <code>144/12</code> para ver <strong>12</strong> en la ventana de búsqueda. También puedes introducir una conversión de la misma forma, por ejemplo <code>25 cm in inches</code>.

Cuando trabajas con varios cálculos en una hoja de cálculo, viene bien mantener la expresión y el resultado a la vista al moverte entre celdas. Para ese flujo de trabajo, EvaBar tiene un panel flotante que puedes fijar sobre la hoja de cálculo.

## Spotlight y EvaBar en comparación

| Tarea | Spotlight | EvaBar |
| --- | --- | --- |
| Atajo predeterminado | <kbd>Comando–Espacio</kbd> | <kbd>Control–Mayúsculas–Espacio</kbd>. También puedes hacer clic en el icono de la barra de menús. |
| Dónde aparecen los resultados | En la ventana de búsqueda de Spotlight. | En un panel flotante que puedes fijar sobre tu espacio de trabajo. |
| Cálculos | Expresiones matemáticas y conversiones de divisas, temperatura y medidas. | Expresiones matemáticas con funciones como <code>avg()</code> y <code>log()</code>. Pulsa <kbd>Intro</kbd> para copiar el resultado. |
| Configuración | Integrada en macOS. | App gratuita y de código abierto para macOS 13 o posterior. |

<p class="resource-source">Consulta la guía de Apple sobre <a href="https://support.apple.com/es-es/guide/mac-help/mchldd6ba066/mac">cálculos y conversiones en Spotlight</a>.</p>

## Calcula la media de cada fila de una hoja de cálculo

Supón que cada fila necesita la media de tres mediciones. Con la hoja de cálculo abierta, abre EvaBar y haz clic en el candado para fijarla. Introduce <code>avg(12,18,24)</code> y pulsa <kbd>Intro</kbd> para copiar <strong>18</strong>.

Haz clic en la celda que necesite el resultado y pégalo. El panel fijado sigue visible, así que puedes volver a hacer clic en el campo de la expresión e introducir las mediciones de la siguiente fila.
`,
    },
    appleCalculator: {
      title: "Calculadora de Apple frente a EvaBar para Mac",
      heading: "Calculadora de Apple frente a EvaBar",
      description:
        "Compara la app Calculadora integrada en macOS con EvaBar en atajo global, fijado siempre visible, barra de menús y precisión decimal exacta.",
      body: `La app Calculadora integrada en macOS es ideal para el teclado clásico, los modos científico y programador y las conversiones. Sin embargo, para cálculos rápidos mientras trabajas en otra app, cambiar de ventana rompe el ritmo.

EvaBar complementa la Calculadora del sistema viviendo en tu barra de menús como una barra flotante pensada para el teclado que puedes fijar sobre cualquier ventana.

## Calculadora de Apple y EvaBar en comparación

| Función | Calculadora de Apple | EvaBar |
| --- | --- | --- |
| Cómo se abre | Aplicaciones, Dock o Spotlight | Atajo global (<kbd>Control–Mayúsculas–Espacio</kbd>) o icono de la barra de menús |
| Siempre visible | Ventana estándar que queda detrás al cambiar de app | Un clic en el candado fija la barra sobre cualquier ventana |
| Estilo de entrada | Teclado con botones, modos científico/programador y Notas matemáticas | Barra de expresiones en directo de una línea con más de 22 funciones |
| Copiar resultados | Copiar manualmente con <kbd>Comando–C</kbd> | Pulsa <kbd>Intro</kbd> para copiar el resultado con formato al instante |
| Formato numérico | Sigue la configuración regional | Decimales (0–15) y separadores personalizados |
| Precio y disponibilidad | Preinstalada en macOS | Gratuita, código abierto (MIT), sin conexión, macOS 13+ |

## Cuándo usar cada calculadora

Usa la **Calculadora de Apple** para el modo Programador (hexadecimal/binario), conversiones de divisas y unidades o Notas matemáticas multilínea.

Usa **EvaBar** cuando quieras una calculadora siempre visible en Mac que se abra con un atajo global, conserve la precisión decimal exacta en números grandes y copie con <kbd>Intro</kbd>.

## Empieza con EvaBar

1. <a href="/#download">Descarga EvaBar</a> para Mac con Apple silicon o Intel.
2. Pulsa <kbd>Control–Mayúsculas–Espacio</kbd>, escribe <code>(480 + 96) / 3</code> y pulsa <kbd>Intro</kbd>.
3. Fija el panel con el candado o explora todas las <a href="/features/">funciones y preferencias</a>.
`,
    },
    numiSoulver: {
      title: "Alternativa gratuita a Numi y Soulver para Mac — EvaBar",
      heading: "Numi y Soulver frente a EvaBar",
      description:
        "Compara calculadoras bloc de notas como Numi y Soulver con EvaBar, una calculadora gratuita y de código abierto para la barra de menús del Mac.",
      body: `Las calculadoras tipo bloc de notas como Soulver y Numi convierten los cálculos en documentos multilínea con variables, lenguaje natural y conversiones de divisas o unidades.

Si sobre todo buscas una calculadora ligera y gratuita para la barra de menús que aparezca sobre cualquier app, evalúe una expresión con exactitud y copie el resultado con una tecla, EvaBar se centra justo en ese flujo.

## Calculadoras bloc de notas y EvaBar en comparación

| Aspecto | Numi / Soulver | EvaBar |
| --- | --- | --- |
| Flujo principal | Bloc de notas multilínea con variables y lenguaje natural | Barra flotante de una línea para cálculos instantáneos |
| Lenguaje natural y unidades | Admite divisas, zonas horarias y unidades | Enfocada en expresiones matemáticas, decimales exactos y funciones |
| Espacio en pantalla | Ventana de documento dedicada (Soulver también ofrece modo barra de menús) | Barra compacta que puedes fijar u ocultar haciendo clic fuera |
| Atajo y copia | Configurable según la app | Atajo global integrado (<kbd>Control–Mayúsculas–Espacio</kbd>) y copia con <kbd>Intro</kbd> |
| Precio y licencia | Soulver es de pago; Numi es código abierto con versiones/extensiones de pago | Totalmente gratuita y de código abierto bajo licencia MIT |
| Diseño | Editores de bloc propios | AppKit nativo con Liquid Glass en macOS 26+, 10 iconos y 10 idiomas |

## Elige la herramienta adecuada

Elige **Soulver** o **Numi** para hojas multilínea con referencias entre líneas o conversiones frecuentes en lenguaje natural.

Elige **EvaBar** si prefieres una calculadora de Mac gratuita, abierta y discreta que mantenga exactitud decimal y envíe el resultado directo al portapapeles.

## Prueba EvaBar ahora

<a href="/#download">Descarga EvaBar para macOS 13+</a> o consulta la <a href="/guides/calculator-expressions/">referencia completa de expresiones y funciones</a>.
`,
    },
    floating: {
      title: "Cómo usar una calculadora flotante en el Mac — EvaBar",
      heading: "Cómo usar una calculadora flotante en el Mac",
      description:
        "Abre EvaBar con Control–Mayúsculas–Espacio, fija la calculadora flotante sobre otras ventanas del Mac y pulsa Intro para copiar el resultado.",
      figureAlt: "La calculadora flotante de EvaBar con el aspecto Liquid Glass",
      body: `## Abre la calculadora con un atajo de teclado

1. <a href="/#download">Descarga EvaBar</a> para tu Mac, descomprímela y mueve la app a Aplicaciones. Requiere macOS 13 o posterior.
2. En Aplicaciones, abre <strong>EvaBar</strong>. Si macOS bloquea la beta, <a href="#open-beta">sigue los pasos para el primer inicio que aparecen abajo</a>.
3. Cambia a la app en la que estés trabajando y pulsa el atajo predeterminado, <kbd>Control–Mayúsculas–Espacio</kbd>, para abrir la calculadora. También puedes hacer clic en el icono de EvaBar en la barra de menús cuando esté visible.
4. Escribe <code>(480 + 96) / 3</code>. El resultado se actualiza mientras escribes. Pulsa <kbd>Intro</kbd> para copiar <strong>192</strong> y pégalo donde lo necesites.

<!-- figure -->

## Mantén la calculadora sobre las demás ventanas

Si tienes más valores que calcular, haz clic en el candado antes de volver a tu hoja de cálculo, editor o navegador. La calculadora sigue visible mientras pegas resultados y resuelves las expresiones restantes.

Cuando termines, desbloquea el panel para que un clic fuera lo cierre. También puedes pulsar <kbd>Esc</kbd> mientras la calculadora tiene el foco. Si Preferencias o el panel de funciones están abiertos, <kbd>Esc</kbd> los cierra primero. Con esos paneles cerrados, <kbd>Esc</kbd> oculta la calculadora.

## Cambia el atajo o abre la app al iniciar sesión

Para usar otro atajo de teclado, abre <strong>… → Preferencias</strong> y empieza a grabar en <strong>Atajo global</strong>. Pulsa una combinación que incluya <kbd>Control</kbd>, <kbd>Opción</kbd> o <kbd>Comando</kbd>. Si la app indica que el atajo no está disponible, prueba con otra combinación.

Ya que estás en Preferencias, también puedes activar <strong>Abrir al iniciar sesión</strong> para tener EvaBar lista al iniciar sesión.

<section aria-labelledby="open-beta">

<h2 id="open-beta">Abre la beta de EvaBar por primera vez</h2>

Las descargas beta de <a href="https://github.com/MichaelChene/EvaBar/releases">GitHub Releases de EvaBar</a> están firmadas de forma ad hoc. No tienen firma de Apple Developer ID ni notarización, por lo que macOS puede bloquear el primer inicio.

1. Abre la app desde Aplicaciones una vez y descarta el aviso.
2. Abre <strong>Ajustes del Sistema → Privacidad y seguridad</strong> y baja hasta <strong>Seguridad</strong>.
3. Si macOS ofrece <strong>Abrir de todos modos</strong> para tu copia de EvaBar de GitHub Releases, selecciónalo y luego confirma y autentícate si se te pide.

Si macOS indica que la app <strong>está dañada y no se puede abrir</strong>, descarga un ZIP nuevo desde GitHub Releases y extráelo de nuevo. Intenta abrir la copia nueva y usa <strong>Abrir de todos modos</strong> si macOS muestra la app en <strong>Privacidad y seguridad</strong>.

Si la copia nueva sigue sin abrirse, <a href="https://github.com/MichaelChene/EvaBar/issues">informa del problema</a> con tu versión de macOS y el procesador de tu Mac.

<p class="resource-source"><a href="https://support.apple.com/es-es/102445">Información de Apple sobre cómo abrir apps en el Mac</a>.</p>

</section>
`,
    },
    expressions: {
      title: "Expresiones y funciones de la calculadora para Mac — EvaBar",
      heading: "Expresiones y funciones de la calculadora en el Mac",
      description:
        "Prueba expresiones de EvaBar para descuentos, medias, restos, logaritmos y trigonometría. Aprende a dar formato a los resultados que copias.",
      body: `Escribe una expresión completa en la calculadora de la barra de menús de EvaBar para ver cómo se actualiza la respuesta mientras escribes. Usa un punto para los decimales y comas entre los argumentos de las funciones.

## Expresiones para probar

| Tarea | Expresión | Resultado |
| --- | --- | --- |
| Aplicar un 15 % de descuento a 240 | <code>240 * (1 - 15 / 100)</code> | 204 |
| Calcular la media de tres valores | <code>avg(12,18,24)</code> | 18 |
| Obtener un resto | <code>17 % 5</code> | 2 |
| Combinar una potencia y una raíz cuadrada | <code>2^3 + sqrt(81)</code> | 17 |
| Usar un logaritmo en base 3 | <code>log(81,3)</code> | 4 |
| Calcular el seno de 30 grados | <code>sin(30 * pi / 180)</code> | 0.5 |

El ejemplo del descuento divide entre 100 para convertir el 15 % en un decimal. Para calcular el importe del descuento en sí, introduce <code>240 * 15 / 100</code> y obtendrás <strong>36</strong>. Usa el operador <code>%</code> cuando quieras el resto de una división, como en <code>17 % 5</code>.

En el ejemplo del seno, <code>30 * pi / 180</code> convierte 30 grados en radianes. Usa la misma conversión siempre que pases un ángulo en grados a <code>sin()</code>, <code>cos()</code> o <code>tan()</code>.

## Referencia completa de operadores y funciones

Abre el panel **f** dentro de EvaBar para consultar estas funciones en cualquier momento.

| Categoría | Sintaxis | Descripción |
| --- | --- | --- |
| Operadores | <code>+</code> <code>-</code> <code>*</code> <code>/</code> <code>%</code> <code>^</code> | Suma, resta, multiplicación, división, resto y potencia |
| Aritmética y constantes | <code>abs(x)</code> <code>sqrt(x)</code> <code>pow(x,y)</code> <code>mod(x,y)</code> <code>ln(x)</code> <code>log(x,y)</code> <code>pi</code> | Valor absoluto, raíz cuadrada, potencia, resto, logaritmo natural, logaritmo en base y y π |
| Estadística y redondeo | <code>min(x,y,...)</code> <code>max(x,y,...)</code> <code>avg(x,y,...)</code> <code>round(x)</code> <code>floor(x)</code> <code>ceil(x)</code> | Mínimo, máximo, media, redondeo más cercano, hacia abajo y hacia arriba |
| Trigonometría (radianes) | <code>sin(x)</code> <code>cos(x)</code> <code>tan(x)</code> <code>arcsin(x)</code> <code>arccos(x)</code> <code>arctan(x)</code> <code>atan2(y,x)</code> | Funciones trigonométricas e inversas (alias <code>asin</code>, <code>acos</code>, <code>atan</code>) |

## Precisión decimal exacta y símbolos pegados

EvaBar usa aritmética decimal exacta para decimales finitos y enteros grandes: <code>0.1 + 0.2</code> devuelve exactamente <strong>0.3</strong> y <code>9007199254740992 + 1</code> da <strong>9,007,199,254,740,993</strong> sin redondeo binario.

También puedes pegar fórmulas con <code>×</code>, <code>÷</code>, <code>−</code>, <code>π</code> o notación científica como <code>1.5e6</code>.

## Controla el formato de los resultados copiados

Cuando tengas la respuesta, pulsa <kbd>Intro</kbd> para copiarla. Si necesitas un formato concreto para una hoja de cálculo o un informe, abre <strong>… → Preferencias</strong> y ajusta el número de decimales (0–15) y los separadores decimal y de grupos. El formato se aplica tanto a los resultados mostrados como a los copiados. Sigue usando un punto al introducir un decimal en una expresión, aunque el resultado muestre una coma. Consulta <a href="/features/#result-format">preferencias de formato del resultado</a>.
`,
    },
  },
};
