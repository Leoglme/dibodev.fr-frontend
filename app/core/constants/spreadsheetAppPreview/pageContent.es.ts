import type { DibodevSpreadsheetAppPreviewPageContent } from '~/core/types/DibodevSpreadsheetAppPreviewPage'
import {
  APPIZY_SOURCE,
  APPSHEET_PRICING_SOURCE,
  EXCEL_COAUTHORING_SOURCE,
  POWER_APPS_PRICING_SOURCE,
} from '~/core/constants/spreadsheetAppPreview/pageShared'
import { NBSP } from '~/core/constants/typography'

export const SPREADSHEET_APP_PREVIEW_PAGE_ES: DibodevSpreadsheetAppPreviewPageContent = {
  meta: {
    title: 'Convertir un Excel en aplicación web: vista previa gratis',
    description:
      'Suelta un archivo Excel o CSV: se abre como herramienta de equipo, con estados, retrasos y vista por persona. El archivo se queda en tu navegador.',
    inLanguage: 'es-ES',
    schemaAbout: 'Convertir un archivo Excel o CSV en una aplicación web de equipo',
  },
  breadcrumbLabel: 'Excel como aplicación web',
  applicationName: 'Vista previa de un archivo Excel como aplicación web',
  shareImage: {
    titleLines: ['Tu archivo Excel', 'como aplicación web'],
    highlight: 'como aplicación web',
    subtitle: 'Suéltalo y mira el resultado: estados, retrasos, vista por persona',
    badge: 'Gratis, el archivo se queda contigo',
    alt: 'Convertir un archivo Excel en aplicación web: vista previa gratis en el navegador, en dibodev.fr',
  },
  hero: {
    titleBefore: 'Convertir un archivo Excel ',
    titleHighlight: 'en aplicación web',
    titleAfter: ': la vista previa',
    intro:
      'Suelta tu archivo: se abre como herramienta de equipo, con un estado por línea, los retrasos primero y una vista por persona.',
    reassurances: ['Gratis, sin registro', 'Tu archivo se queda en tu navegador', 'Excel y CSV'],
    aboutTitle: 'Sobre la vista previa',
    description:
      'Un archivo Excel compartido suele acabar igual: varias versiones, un filtro que molesta al compañero y nadie sabe quién ha tratado qué. La vista previa muestra en qué se convierte la misma lista dentro de una aplicación: cada línea tiene un estado, un comentario y un historial, cada persona puede ver solo las suyas, y el archivo siguiente se suelta sin perder el seguimiento. Es una vista previa, no una conversión: las fórmulas y las macros no se recuperan, y no se guarda nada al cerrar la página.',
    authorIntro: 'Herramienta preparada por',
    authorBio:
      'desarrollador freelance cerca de Rennes (Francia). Sustituyo archivos Excel por aplicaciones web para pequeñas y medianas empresas, a distancia.',
  },
  preview: {
    dropZoneTitle: 'Suelta tu archivo Excel o CSV',
    dropZoneText: 'Una lista con una fila de títulos: pedidos, recordatorios, intervenciones, tareas…',
    dropZoneButton: 'Elegir un archivo',
    nextFileTitle: 'Suelta el archivo siguiente',
    nextFileText: 'La misma lista, actualizada. Tus estados y comentarios se quedan en sus líneas.',
    nextFileButton: 'Elegir el archivo siguiente',
    readingLabel: 'Leyendo el archivo…',
    formatsNote: `.xlsx, .xlsm, .csv o .txt, 15${NBSP}MB como máximo`,
    privacyNote: 'Lo lee tu navegador. Tu archivo no se envía ni se guarda.',
    errors: {
      tooBig: `Este archivo supera los 15${NBSP}MB. Guarda una copia solo con la hoja útil y suéltala.`,
      legacyExcel: 'Es el formato antiguo de Excel (.xls). Guarda una copia como «Libro de Excel (.xlsx)» y suéltala.',
      passwordProtected: 'Este archivo se abre con contraseña. Guarda una copia sin contraseña y suéltala.',
      unsupportedFile: 'Este formato no se lee aquí (.xlsb, .ods, PDF…). Guarda la tabla en .xlsx o en CSV y suéltala.',
      browserTooOld:
        'Tu navegador es demasiado antiguo para abrir un archivo .xlsx. Actualízalo o guarda la tabla en CSV.',
      unreadable:
        'Tu navegador no consigue abrir este archivo. Ciérralo en Excel o cópialo en tu escritorio y vuelve a soltarlo.',
      empty: 'No encuentro ninguna tabla en este archivo. Hace falta una fila de títulos y al menos una línea debajo.',
    },
    exampleLabel: 'Ejemplo, con datos inventados',
    ownFileLabel: 'Tu archivo, abierto como aplicación',
    backToExampleButton: 'Cerrar mi archivo',
    nextFileNoticeTemplate:
      'Archivo siguiente leído. Líneas encontradas con su seguimiento: {kept}. Nuevas: {added}. Desaparecidas: {removed}.',
    otherListNotice:
      'Este archivo tiene otras columnas, o ninguna línea en común: es una lista nueva y el seguimiento empieza de cero.',
    truncatedNoteTemplate: 'La vista previa se detiene en las {count} primeras líneas del archivo.',
    columnSettings: {
      title: 'Las columnas',
      text: 'La herramienta ha adivinado para qué sirve cada columna. Corrígelo si hace falta.',
      sheetLabel: 'Hoja',
      roleLabels: {
        title: 'Título de la línea',
        subtitle: 'Debajo del título',
        person: 'Persona que sigue la línea',
        category: 'Filtro',
        date: 'Fecha que vigilar',
      },
      noColumnLabel: 'Ninguna',
      deadlineLabel: 'Es una fecha límite: señalar los retrasos',
    },
    contactPrompt: {
      title: 'Abrirla a todo el equipo',
      text: `Aquí estás solo y no se guarda nada. Para lo mismo con cuentas, permisos y datos guardados, descríbeme el archivo: primera opinión gratuita en 48${NBSP}h.`,
      button: 'Describir mi archivo',
    },
  },
  method: {
    eyebrow: 'Modo de uso',
    title: 'Cuatro pasos, un minuto',
    intro: '',
    steps: [
      {
        label: 'Archivo',
        title: 'Guárdalo en .xlsx o en CSV',
        description:
          'Una hoja con una fila de títulos. Una exportación del ERP también sirve, incluso con un título y una fecha encima de la tabla.',
      },
      {
        label: 'Soltar',
        title: 'Suéltalo en la página',
        description: 'Tu navegador lo lee en el momento. Las hojas ocultas se dejan fuera y tú eliges cuál abrir.',
      },
      {
        label: 'Columnas',
        title: 'Comprueba las columnas',
        description:
          'La herramienta encuentra la persona, la fecha límite y la descripción a partir de los títulos. Tú cambias lo que haya adivinado mal.',
      },
      {
        label: 'Continuar',
        title: 'Suelta el archivo siguiente',
        description:
          'Las líneas se reconocen por su número (pedido, factura, expediente): las nuevas se añaden y los estados se quedan en su sitio.',
      },
    ],
  },
  comparison: {
    eyebrow: 'Lo que la vista previa no hace',
    title: 'Archivo compartido, vista previa, aplicación real',
    intro: 'La vista previa sirve para decidir, no para trabajar.',
    criterionLabel: 'Lo que necesitas',
    columns: ['Excel compartido', 'Esta vista previa', 'Aplicación entregada'],
    rows: [
      {
        label: 'Trabajar entre varios',
        cells: [
          { state: 'partial', text: `Con Microsoft${NBSP}365 y un archivo en OneDrive o SharePoint` },
          { state: 'no', text: 'Solo tú, en tu navegador' },
          { state: 'yes', text: 'Una cuenta por persona, en ordenador y en teléfono' },
        ],
      },
      {
        label: 'Ver solo tus líneas',
        cells: [
          { state: 'partial', text: 'Un filtro que pones tú' },
          { state: 'partial', text: 'Una vista por persona, sin cuenta' },
          { state: 'yes', text: 'Permisos por persona o por equipo' },
        ],
      },
      {
        label: 'Saber quién ha cambiado qué',
        cells: [
          { state: 'partial', text: `Con Microsoft${NBSP}365, un panel muestra los últimos cambios` },
          { state: 'partial', text: 'Por línea, durante la visita' },
          { state: 'yes', text: 'Por línea, guardado en el tiempo' },
        ],
      },
      {
        label: 'Recuperar la exportación siguiente',
        cells: [
          { state: 'no', text: 'Hay que copiar o cotejar a mano' },
          { state: 'yes', text: 'El seguimiento se queda en sus líneas' },
          { state: 'yes', text: 'El seguimiento se queda y la importación se comprueba' },
        ],
      },
      {
        label: 'Conservar cálculos y macros',
        cells: [
          { state: 'yes', text: 'Es lo suyo' },
          { state: 'no', text: 'Los resultados sí, las fórmulas y las macros no' },
          { state: 'yes', text: 'Tus reglas reescritas y comprobadas con tus cifras' },
        ],
      },
      {
        label: 'Guardar los datos',
        cells: [
          { state: 'yes', text: 'En el archivo' },
          { state: 'no', text: 'No se guarda nada' },
          { state: 'yes', text: 'En un servidor en Francia o en Europa, con copias de seguridad' },
        ],
      },
    ],
  },
  alternatives: {
    anchorId: 'sin-desarrollador',
    eyebrow: 'Sin desarrollador',
    title: 'Cuatro formas de hacerlo tú mismo',
    intro: 'Si tu necesidad es sencilla, empieza por ahí. Páginas oficiales leídas el 29 de diciembre de 2026.',
    facts: [
      {
        contextLabel: `Con una suscripción a Microsoft${NBSP}365`,
        title: 'El archivo compartido, bien guardado',
        text: 'Un libro guardado en OneDrive o en SharePoint en línea se modifica entre varios a la vez. Para un equipo pequeño y una sola tabla, suele bastar.',
        sourceName: EXCEL_COAUTHORING_SOURCE.name,
        sourceUrl: EXCEL_COAUTHORING_SOURCE.url,
      },
      {
        contextLabel: `17,30${NBSP}€ sin IVA por usuario y mes en Francia`,
        title: 'Microsoft Power Apps',
        text: `Crea una aplicación sin código a partir de un archivo Excel o CSV. Es el precio de la licencia Premium, pagada por año. La mayoría de los planes de Microsoft${NBSP}365 para empresas ya incluyen un uso sencillo.`,
        sourceName: POWER_APPS_PRICING_SOURCE.name,
        sourceUrl: POWER_APPS_PRICING_SOURCE.url,
      },
      {
        contextLabel: `De 5 a 20${NBSP}$ por usuario y mes`,
        title: 'Google AppSheet',
        text: `Crea una aplicación a partir de una hoja de cálculo. Las pruebas son gratuitas hasta 10 usuarios, y el plan de 10${NBSP}$ está incluido en la mayoría de los planes de pago de Google Workspace.`,
        sourceName: APPSHEET_PRICING_SOURCE.name,
        sourceUrl: APPSHEET_PRICING_SOURCE.url,
      },
      {
        contextLabel: 'Gratis para empezar',
        title: 'Appizy',
        text: 'Convierte una hoja de cálculo en una calculadora en línea, para compartirla o integrarla en una web. Práctico cuando el archivo calcula, menos cuando sigue una lista.',
        sourceName: APPIZY_SOURCE.name,
        sourceUrl: APPIZY_SOURCE.url,
      },
    ],
    calloutEmphasizedIntro: 'Cuándo compensa un desarrollo a medida:',
    calloutText:
      'varios equipos con permisos distintos, reglas escondidas en macros, una exportación del ERP que recuperar cada día, o una suscripción por usuario que sube con el equipo.',
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Antes de soltar tu archivo',
    questions: [
      {
        question: '¿Mi archivo se envía a algún sitio?',
        answer:
          'No. Tu navegador lo abre en tu dispositivo, y la página no envía ni el archivo, ni su nombre, ni una sola de sus celdas. Las estadísticas de la web guardan el tipo de archivo (Excel o CSV), el número de hojas, líneas y columnas, si se ha encontrado una columna de personas o una fecha límite y, cuando un archivo no se lee, por qué. Al cerrar la página, todo desaparece.',
      },
      {
        question: '¿Se puede convertir automáticamente un archivo Excel en aplicación?',
        answer:
          'En parte. Power Apps y AppSheet crean una primera aplicación a partir de una tabla, y un convertidor como Appizy publica una calculadora en línea. Pero ninguno conoce tus reglas: quién puede validar, cuándo una línea va con retraso, para qué sirve una macro. Ese trabajo es el que da una aplicación que un equipo usa de verdad.',
      },
      {
        question: '¿Qué pasa con las fórmulas y las macros?',
        answer: `La vista previa toma el resultado de las fórmulas, no las fórmulas, y no ejecuta ninguna macro. En una aplicación a medida, cada regla se lee, se reescribe y se comprueba con tus cifras. Si tu archivo contiene macros, otra herramienta gratuita de esta web te dice cuáles dependen de VBScript, que Windows${NBSP}11 va a desactivar por defecto.`,
      },
      {
        question: '¿Y si mi archivo viene de SAP, de Sage o de EBP?',
        answer:
          'Si se guarda en .xlsx, en CSV o en texto, se abre aquí como los demás. Es el caso en que este tipo de herramienta ayuda más: la exportación del día siguiente se suelta encima y el seguimiento del equipo se conserva. Dibodev puede crear esta herramienta al lado del ERP, a partir de sus exportaciones, sin modificar nada en él.',
      },
      {
        question: '¿Se puede hacer una aplicación móvil?',
        answer:
          'Una aplicación web ya se abre en un teléfono, en el navegador, y se añade a la pantalla de inicio. Prueba la vista previa desde el tuyo. Una aplicación publicada en el App Store y en Google Play es otro proyecto, útil sobre todo para trabajar sin red.',
      },
      {
        question: '¿Qué archivos se leen?',
        answer: `Los libros .xlsx y .xlsm, y los archivos .csv o .txt separados por punto y coma, comas, tabulaciones o barras verticales, hasta 15${NBSP}MB y 5.000 líneas. Las líneas de totales se dejan fuera. Un archivo antiguo .xls, un .xlsb o un .ods se guarda antes en .xlsx, desde Excel o LibreOffice.`,
      },
      {
        question: '¿Cuánto cuesta la aplicación real?',
        answer: `De 2.500 a 7.000${NBSP}€ para una sola lista compartida a partir de una exportación, como en esta vista previa. De 5.000 a 15.000${NBSP}€ cuando hay varias pantallas, reglas de cálculo o macros que rehacer. Se paga una sola vez, con un presupuesto por opciones. El mantenimiento, si lo quieres, va de 100 a 300${NBSP}€ al mes. La primera opinión es gratuita, en 48${NBSP}h, por correo. Precios sin IVA (20${NBSP}% en Francia).`,
      },
    ],
  },
  contactCta: {
    title: 'Descríbeme tu archivo',
    description: `Qué sigue, cuántas personas lo abren, qué falla. Primera opinión gratuita en 48${NBSP}h, por correo, y después un presupuesto por opciones.`,
    button: 'Describir mi archivo',
    serviceLinkLabel: 'Cómo sustituyo un archivo Excel',
  },
  mobileBar: {
    text: '¿Un archivo Excel compartido que da problemas?',
    button: 'Describir mi archivo',
  },
}
