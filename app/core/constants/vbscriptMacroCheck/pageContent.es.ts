import type { DibodevVbscriptMacroCheckPageContent } from '~/core/types/DibodevVbscriptMacroCheckPage'
import { NBSP } from '~/core/constants/typography'
import { VBA_PROJECTS_SOURCE, VBSCRIPT_FAQ_SOURCE } from '~/core/constants/vbscriptMacroCheck/pageShared'

export const VBSCRIPT_MACRO_CHECK_PAGE_ES: DibodevVbscriptMacroCheckPageContent = {
  meta: {
    title: 'Fin de VBScript en Windows 11: comprueba tus macros Excel',
    description:
      'Microsoft desactivará VBScript por defecto en Windows 11 en 2027. Suelta tu archivo Excel: la herramienta gratuita muestra las macros afectadas y qué hacer.',
    inLanguage: 'es-ES',
    schemaAbout:
      'Macros de Excel que dependen de VBScript, desactivado por defecto con la actualización de 2027 de Windows 11',
  },
  breadcrumbLabel: 'Macros de Excel y VBScript',
  applicationName: 'Comprobación de macros de Excel antes del fin de VBScript',
  shareImage: {
    titleLines: ['¿Tus macros de Excel', 'dependen de VBScript?'],
    highlight: 'VBScript?',
    subtitle: 'Windows 11 lo desactivará por defecto en 2027: comprueba tu archivo',
    badge: 'Gratis, el archivo se queda contigo',
    alt: '¿Tus macros de Excel dependen de VBScript? Comprobación gratis en el navegador, en dibodev.fr',
  },
  hero: {
    titleBefore: '¿Tus macros de Excel dependen de ',
    titleHighlight: 'VBScript',
    titleAfter: '?',
    intro: `Microsoft prevé desactivarlo por defecto en la actualización de 2027 de Windows${NBSP}11. Suelta tu archivo: la herramienta muestra las líneas afectadas.`,
    reassurances: ['Gratis, sin registro', 'Tu archivo se queda en tu navegador', 'No se ejecuta ninguna macro'],
    aboutTitle: 'Sobre la comprobación',
    description:
      'VBScript es un lenguaje antiguo de Windows que Microsoft retira en tres fases. VBA, el lenguaje de las macros de Excel, no desaparece, pero una macro puede pasar por VBScript sin que nadie lo sepa: lanza un pequeño archivo .vbs, o usa sus expresiones regulares, que buscan un patrón en un texto (una dirección de correo, un código). La herramienta lee el texto de tus macros, módulo por módulo, y busca esos pasajes. No ejecuta nada y no corrige nada: te dice dónde mirar.',
    authorIntro: 'Herramienta preparada por',
    authorBio:
      'desarrollador freelance cerca de Rennes (Francia). Sustituyo archivos Excel con macros por aplicaciones web para pequeñas y medianas empresas, a distancia.',
  },
  checker: {
    dropZoneTitle: 'Suelta tu archivo Excel',
    dropZoneText: 'Un libro de Excel, un complemento, un documento de Word o un script.',
    dropZoneButton: 'Elegir un archivo',
    readingLabel: 'Leyendo las macros…',
    formatsNote: `.xlsm, .xlam, .xlsb, .xls, .docm, .bas, .vbs…, 25${NBSP}MB como máximo`,
    privacyNote: 'Lo lee tu navegador. Tu archivo no se envía ni se guarda, y sus macros no se ejecutan.',
    errors: {
      tooBig: `Este archivo supera los 25${NBSP}MB. Guarda una copia sin los datos y suéltala: las macros bastan.`,
      passwordProtected: 'Este archivo se abre con contraseña. Guarda una copia sin contraseña y suéltala.',
      unsupportedFile:
        'Este archivo no se lee aquí. En el editor de VBA (Alt + F11), copia el código del módulo y pégalo más abajo.',
      browserTooOld:
        'Tu navegador es demasiado antiguo para abrir este archivo. Actualízalo, o pega el código de la macro más abajo.',
      unreadable:
        'Tu navegador no consigue abrir este archivo. Ciérralo en Excel o cópialo en tu escritorio y vuelve a soltarlo.',
      empty: 'Aquí no hay nada que leer. Suelta otro archivo, o pega el código de una macro.',
    },
    pastedCodeLabel: 'O pega el código de una macro',
    pastedCodePlaceholder: 'Sub Recordatorios() …',
    pastedCodeButton: 'Comprobar este código',
    pastedCodeModuleName: 'Código pegado',
    ownCodeLabel: 'El código que has pegado',
    exampleLabel: 'Ejemplo, con un archivo inventado',
    ownFileTemplate: 'Tu archivo: {name}',
    backToExampleButton: 'Borrar',
    report: {
      verdicts: {
        stops: {
          title: 'Algunas macros se pararán sin VBScript',
          text: 'Lanzan un script, o el propio VBScript. En un PC pasado a la versión de 2027 de Windows 11, habrá que reactivar VBScript a mano, o reescribir estas líneas.',
        },
        toCheck: {
          title: 'Líneas que comprobar a mano',
          text: 'Quizá pasan por VBScript. El texto de la macro no basta para saberlo.',
        },
        dependsOnOffice: {
          title: 'Todo depende de tu versión de Office',
          text: 'Estas macros usan las expresiones regulares de VBScript, que buscan un patrón en un texto. Con Microsoft 365 en versión 2508 o posterior, seguirán funcionando. Con una versión anterior, se pararán.',
        },
        clear: {
          title: 'Ningún rastro de VBScript',
          text: 'Nada, en el texto de estas macros, pasa por VBScript. Su desactivación no debería pararlas.',
        },
      },
      noMacro: { title: 'Este archivo no tiene macros', text: 'El fin de VBScript no cambia nada para él.' },
      impactLabels: { stops: 'Se para', toCheck: 'Por comprobar', dependsOnOffice: 'Según Office' },
      usages: {
        scriptFile: {
          title: 'Se usa un script .vbs',
          advice: 'Hay que reescribirlo en VBA dentro del libro, o en PowerShell.',
        },
        scriptMention: {
          title: 'Se menciona un archivo .vbs',
          advice:
            'Esta línea no lo lanza. Busca qué lo abre: otra macro, un acceso directo, una tarea de Windows. Ese se parará.',
        },
        namedEngine: {
          title: 'Se llama a VBScript por su nombre',
          advice: 'La parte confiada a VBScript hay que reescribirla en VBA.',
        },
        scriptHost: {
          title: 'Se lanza wscript o cscript',
          advice: 'Mira qué archivo abre: un .vbs se parará, un .js no está afectado.',
        },
        scriptControl: {
          title: 'Se crea un objeto ScriptControl',
          advice: 'Mira su propiedad Language: si indica VBScript, dejará de funcionar.',
        },
        scriptComponent: {
          title: 'Se usa un archivo .wsf, .wsc o .hta',
          advice: 'Ábrelo con el Bloc de notas: si está escrito en VBScript, se parará.',
        },
        regExpObject: {
          title: 'Las expresiones regulares de VBScript',
          advice:
            'En Excel, Archivo > Cuenta muestra tu versión: a partir de la 2508, estas líneas funcionan sin VBScript.',
        },
        regExpReference: {
          title: 'La referencia «VBScript Regular Expressions» está marcada',
          advice: 'Misma regla: a partir de la versión 2508 de Office, el proyecto sigue funcionando. Antes, se para.',
        },
        excel4Macros: {
          title: 'Macros de Excel 4, más antiguas que VBA',
          advice:
            'La herramienta no lee sus fórmulas. En Excel, abre las hojas de macros, a veces ocultas, y busca .vbs o wscript.',
        },
      },
      placeTemplate: '{module}, línea {line}',
      wholeProjectLabel: 'Todo el archivo',
      hiddenPlacesTemplate: 'Y {count} líneas más del mismo tipo.',
      unaffectedObjectsTemplate: 'Visto también, y no afectado: {objects}.',
      readSummaryTemplate: 'Módulos leídos: {modules}. Líneas de código: {lines}.',
      limitNote:
        'La herramienta lee el texto de las macros. No ve un nombre de script construido por trozos, ni los otros archivos que abre la macro.',
    },
    contactPrompt: {
      title: '¿Y si este archivo fuera una aplicación?',
      text: `Sin macros ni VBScript, abierta a todo el equipo en un navegador. Cuéntame qué hace: primera opinión gratuita en 48${NBSP}h.`,
      button: 'Describir mi archivo',
    },
  },
  exampleProject: {
    referencePaths: [],
    hasExcel4Macros: false,
    modules: [
      {
        name: 'Recordatorios',
        code: `Option Explicit

Sub EnviarRecordatorios()
    Dim hoja As Worksheet
    Set hoja = ThisWorkbook.Worksheets("Facturas")
    hoja.Calculate

    Shell "wscript.exe ""C:\\Herramientas\\enviar_recordatorios.vbs""", vbHide
    MsgBox "Recordatorios enviados"
End Sub`,
      },
      {
        name: 'Controles',
        code: `Option Explicit

Function EsUnCorreo(texto As String) As Boolean
    Dim patron As Object
    Set patron = CreateObject("VBScript.RegExp")
    patron.Pattern = "^[^@ ]+@[^@ ]+\\.[a-z]+$"
    EsUnCorreo = patron.Test(texto)
End Function`,
      },
      {
        name: 'Archivo',
        code: `Option Explicit

Sub ArchivarExportaciones()
    Dim ficheros As Object
    Set ficheros = CreateObject("Scripting.FileSystemObject")
    ficheros.MoveFile "C:\\Exportaciones\\*.csv", "C:\\Exportaciones\\Archivo\\"
End Sub`,
      },
    ],
  },
  effects: {
    anchorId: 'que-se-para',
    eyebrow: 'Qué cambia',
    title: 'Qué se para, qué se queda',
    intro: 'Según las páginas de Microsoft, leídas el 29 de diciembre de 2026.',
    rowHeadingLabel: 'En la macro',
    columnLabels: ['Con VBScript desactivado', 'Qué hacer'],
    rows: [
      {
        label: 'Un archivo .vbs lanzado por Shell o wscript',
        cells: [{ text: 'Se para.' }, { text: 'Reescribir el script en VBA, o en PowerShell.' }],
      },
      {
        label: 'CreateObject("VBScript.RegExp")',
        cells: [
          { text: 'Funciona con Microsoft 365 a partir de la versión 2508. Antes, se para.' },
          { text: 'Actualizar Office.' },
        ],
      },
      {
        label: 'La referencia «Microsoft VBScript Regular Expressions»',
        cells: [
          { text: 'Misma regla, según la versión de Office.' },
          { text: 'Actualizar Office. En una macro nueva, New RegExp basta, sin referencia.' },
        ],
      },
      {
        label: 'ScriptControl, archivos .wsf, .wsc o .hta',
        cells: [
          { text: 'Se para si el script está escrito en VBScript.', note: 'Microsoft no menciona estos casos.' },
          { text: 'Abrir el script y mirar su lenguaje.' },
        ],
      },
      {
        label: 'FileSystemObject y Dictionary',
        cells: [
          { text: 'No cambia nada.', note: 'Respuesta de Microsoft, 15 de septiembre de 2025.' },
          { text: 'Nada que hacer.' },
        ],
      },
      {
        label: 'WScript.Shell y WScript.Network',
        cells: [
          { text: 'No cambia nada.', note: 'Microsoft solo retira un archivo: vbscript.dll.' },
          { text: 'Nada que hacer.' },
        ],
      },
      {
        label: 'El resto del código VBA',
        cells: [{ text: 'Sigue funcionando.' }, { text: 'Nada que hacer.' }],
      },
    ],
  },
  timeline: {
    anchorId: 'calendario',
    eyebrow: 'El calendario de Microsoft',
    title: 'VBScript se va en tres fases',
    intro: 'Un PC solo se ve afectado el día en que pasa a una versión de Windows publicada en 2027 o después.',
    facts: [
      {
        contextLabel: 'Desde el 1 de octubre de 2024',
        title: 'Sigue ahí, activado por defecto',
        text: 'Desde Windows 11 versión 24H2, VBScript es una característica opcional, ya instalada. No cambia nada para tus macros.',
        sourceName: VBSCRIPT_FAQ_SOURCE.name,
        sourceUrl: VBSCRIPT_FAQ_SOURCE.url,
      },
      {
        contextLabel: 'Previsto en 2027',
        title: 'Desactivado por defecto',
        text: 'Con la actualización anual de Windows 11 prevista en 2027, y Windows Server 2028. VBScript sigue disponible, pero hay que reactivarlo a mano.',
        sourceName: VBSCRIPT_FAQ_SOURCE.name,
        sourceUrl: VBSCRIPT_FAQ_SOURCE.url,
      },
      {
        contextLabel: 'Versiones publicadas después de 2027',
        title: 'Retirado de Windows',
        text: 'VBScript ya no está. Las macros que dependen de él se paran, sin vuelta atrás.',
        sourceName: VBSCRIPT_FAQ_SOURCE.name,
        sourceUrl: VBSCRIPT_FAQ_SOURCE.url,
      },
      {
        contextLabel: 'Microsoft 365, versión 2508',
        title: 'Las expresiones regulares pasan a VBA',
        text: 'Office incluye ahora su propia versión de RegExp. Las macros que la usan ya no necesitan VBScript, si Office está al día.',
        sourceName: VBA_PROJECTS_SOURCE.name,
        sourceUrl: VBA_PROJECTS_SOURCE.url,
      },
    ],
    calloutEmphasizedIntro: 'El consejo de Microsoft:',
    calloutText:
      'haber terminado antes de la segunda fase, es decir, antes de la actualización de 2027. Reactivar VBScript solo sirve para ganar tiempo.',
  },
  method: {
    eyebrow: 'Qué hacer',
    title: 'Cuatro pasos, en este orden',
    intro: '',
    steps: [
      {
        label: 'Localizar',
        title: 'Comprueba cada archivo con macros',
        description:
          'Libros compartidos, complementos, plantillas de Word, pequeños scripts .vbs guardados en un servidor. Anota quién los usa.',
      },
      {
        label: 'Actualizar',
        title: 'Pasa Office a la versión 2508 o posterior',
        description:
          'En Excel, Archivo > Cuenta muestra la versión. Para las expresiones regulares, a menudo no hay nada más que hacer.',
      },
      {
        label: 'Reescribir',
        title: 'Sustituye los scripts .vbs',
        description: 'Su contenido suele caber en unas líneas de VBA, o de PowerShell para las tareas de Windows.',
      },
      {
        label: 'Probar',
        title: 'Quita VBScript en un PC de prueba',
        description:
          'Configuración > Sistema > Características opcionales: quita VBScript y ejecuta tus macros una por una.',
      },
    ],
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'VBScript, VBA y tus archivos',
    questions: [
      {
        question: '¿Las macros de Excel van a desaparecer con VBScript?',
        answer:
          'No. VBScript y VBA son dos lenguajes distintos. Microsoft retira VBScript de Windows; VBA, el de las macros de Excel, se queda en Office. Solo se ven afectadas las macros que pasan por VBScript: las que lanzan un archivo .vbs y las que usan sus expresiones regulares con una versión de Office demasiado antigua.',
      },
      {
        question: '¿Cuándo se desactivará VBScript en mi PC?',
        answer:
          'El día en que tu PC pase a la versión anual de Windows 11 prevista en 2027, o a una posterior. Según Microsoft (página del 11 de diciembre de 2026), las versiones publicadas entre 2024 y 2026 mantienen VBScript activado hasta el final de su propio soporte. No se ha anunciado ningún día exacto.',
      },
      {
        question: '¿Cómo reactivar VBScript en Windows 11?',
        answer:
          "En Configuración > Sistema > Características opcionales, haz clic en Ver características, busca VBScript y agrégalo. En PowerShell, abierto como administrador: Add-WindowsCapability -Online -Name 'VBSCRIPT~~~~'. Funcionará mientras Microsoft no haya retirado VBScript de Windows.",
      },
      {
        question: '¿Cómo ver qué usa VBScript en un PC?',
        answer:
          'Windows 11 lo registra desde la versión 24H2. Abre el Visor de eventos, luego Registros de Windows > Aplicación, y filtra por el origen VBScriptDeprecationAlert, evento 4096. El mensaje indica el programa. Una lista vacía no prueba nada: Microsoft avisa de que las alertas repetidas se ocultan y las antiguas se borran.',
      },
      {
        question: '¿Y con Office 2019, 2021 o 2024?',
        answer:
          'Microsoft solo habla de Microsoft 365, a partir de la versión 2508. Para una versión de Office comprada una sola vez, lo más seguro es probar: desactiva VBScript en un PC de prueba y ejecuta la macro.',
      },
      {
        question: '¿Se envía mi archivo a algún sitio?',
        answer:
          'No. Tu navegador lo lee en tu dispositivo. La página no envía el archivo, ni su nombre, ni una sola línea de código. Las estadísticas de la web guardan el veredicto, el número de módulos leídos y de casos distintos encontrados, si has soltado un archivo o pegado código y, cuando un archivo no se lee, por qué.',
      },
      {
        question: '¿Qué archivos sabe leer la herramienta?',
        answer: `Los archivos de Office con macros, antiguos y recientes (.xlsm, .xlam, .xlsb, .xls, .docm, .doc, .pptm…), los módulos exportados (.bas, .cls, .frm) y los scripts .vbs, hasta 25${NBSP}MB. Una base de Access no se lee aquí: abre el editor de VBA con Alt + F11, copia el código y pégalo en la página.`,
      },
      {
        question: '¿Y si ya nadie sabe modificar estas macros?',
        answer: `Suele ser el momento de sustituir el archivo. Dibodev puede convertirlo en una aplicación web, reglas incluidas, de 5.000 a 15.000${NBSP}€ para la mayoría de las herramientas, que se pagan una sola vez. La primera opinión es gratuita, en 48${NBSP}h, por correo. Precios sin IVA (20${NBSP}% en Francia).`,
      },
    ],
  },
  contactCta: {
    title: '¿Un archivo con macros del que depende todo?',
    description: `Cuéntame qué hace y cuántas personas lo usan. Primera opinión gratuita en 48${NBSP}h, por correo, y después un presupuesto por opciones.`,
    button: 'Describir mi archivo',
    serviceLinkLabel: 'Cómo sustituyo un archivo Excel',
  },
  mobileBar: {
    text: '¿Un archivo con macros que sustituir?',
    button: 'Describir mi archivo',
  },
}
